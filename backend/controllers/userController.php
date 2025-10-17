<?php
session_start();
include_once '../models/User.php';

class userController
{
    private $user;

    public function __construct()
    {
        $this->user = new User();
    }

    function register()
    {
        try {
            if (empty($_POST['name']) || empty($_POST['email']) || empty($_POST['password'])) {
                http_response_code(400);
                echo json_encode(['error' => "Please fill in required fields!"]);
                return;
            }

            $name = trim($_POST['name']);
            $email = trim($_POST['email']);
            $password = $_POST['password'];

            if (!empty($_POST['bio'])) {
                $bio = $_POST['bio'];
            }

            $profileImage = null;

            if (isset($_FILES['profileImage']) && $_FILES['profileImage']['error'] === 0) {
                $uploadDir = __DIR__ . '/../public/uploads/profiles/';
                $fileName = basename($_FILES['profileImage']['name']);
                $fileTmpName = $_FILES['profileImage']['tmp_name'];
                $fileSize = $_FILES['profileImage']['size'];

                $maxFileSize = 5 * 1024 * 1024;

                if ($fileSize > $maxFileSize) {
                    http_response_code(413);
                    echo json_encode(['error' => "File is too large. Maximum size is 5MB."]);
                    return;
                }

                $fileExt = strtolower(pathinfo($fileName, PATHINFO_EXTENSION));
                $allowed = array("jpg", "jpeg", "png");

                if (!in_array($fileExt, $allowed)) {
                    http_response_code(400);
                    echo json_encode(['error' => "Only jpg, jpeg and png files are allowed!"]);
                    return;
                }

                $newFileName = uniqid("", true) . "." . $fileExt;
                $uploadFileDestination = $uploadDir . $newFileName;

                if (!move_uploaded_file($fileTmpName, $uploadFileDestination)) {
                    http_response_code(500);
                    echo json_encode(['error' => "Error moving the file!"]);
                    return;
                }
                $profileImage = 'uploads/profiles/' . $newFileName;
            }

            $hashedPassword = password_hash($password, PASSWORD_DEFAULT);

            if ($this->user->findUserByEmail($email)) {
                http_response_code(409);
                echo json_encode([
                    'error' => "This email is already in use. Please try Logging In!",
                ]);
            }

            $userId = $this->user->insertUser($name, $email, $hashedPassword, $profileImage);

            $_SESSION['userId'] = $userId;
            $user = [
                'id' => $userId,
                'name' => $name,
                'email' => $email,
                'profile_url' => $profileImage,
            ];
            echo json_encode([
                'success' => true,
                'message' => "Registration Success!",
                'data' => $user,
            ]);
        } catch (Exception $e) {
            http_response_code(500);
            echo json_encode(['error' => 'Unexpected Error Occured: ' . $e->getMessage()]);
        }
    }

    // function login()
    // {
    //     try {
    //         $data = json_decode(file_get_contents("php://input"), true);

    //         if (empty($data['email']) || empty($data['password'])) {
    //             http_response_code(400);
    //             echo json_encode(['error' => 'Please enter all fields!']);
    //             return;
    //         }

    //         $email = $data['email'];
    //         $password = $data['password'];

    //         $row = $this->user->fetchUser($email, $password);

    //         if ($row) {
    //             $lockUntil = $this->user->getLockUntil($email);

    //             if ($lockUntil != null) {

    //             }
    //             if (password_verify($password, $row['password_hash'])) {
    //                 $user = [
    //                     'id' => $row['id'],
    //                     'name' => $row['name'],
    //                     'email' => $row['email'],
    //                     'profile_url' => $row['profile_url'],
    //                     'bio' => $row['bio'],
    //                 ];
    //                 $_SESSION['userId'] = $row['id'];
    //                 echo json_encode([
    //                     'success' => true,
    //                     'message' => "Login Success!",
    //                     'data' => $user,
    //                 ]);
    //                 return;
    //             } else {
    //                 http_response_code(409);
    //                 echo json_encode(['error' => 'Invalid Email or Password!']);
    //                 return;
    //             }
    //         } else {
    //             http_response_code(400);
    //             echo json_encode(['error' => 'Invalid Email or Password!']);
    //             return;
    //         }
    //     } catch (Exception $e) {
    //         http_response_code(500);
    //         echo json_encode(['error' => 'Unexpected Error Occured: ' . $e->getMessage()]);
    //     }
    // }
    function login()
    {
        try {
            $data = json_decode(file_get_contents("php://input"), true);

            if (empty($data['email']) || empty($data['password'])) {
                http_response_code(400);
                echo json_encode(['error' => 'Please enter all fields!']);
                return;
            }

            $email = $data['email'];
            $password = $data['password'];

            $row = $this->user->fetchUser($email);

            if (!$row) {
                http_response_code(400);
                echo json_encode(['error' => 'Invalid Email or Password!']);
                return;
            }

            // --- Step 1: Check if account is locked ---
            $lockUntil = $row['lock_until']; // timestamp from DB
            $currentTime = time();
            $remainingSeconds = strtotime($lockUntil) - $currentTime;
            $remainingMinutes = floor($remainingSeconds / 60);

            if ($lockUntil && strtotime($lockUntil) > $currentTime) {
                http_response_code(403);
                echo json_encode([
                    'error' => 'Account temporarily locked. Try again after ' . $remainingMinutes . ' minutes.',
                ]);
                return;
            }

            // --- Step 2: Verify password ---
            if (password_verify($password, $row['password_hash'])) {
                // Successful login → reset failed attempts
                $this->user->resetFailedAttempts($row['id']);

                $_SESSION['userId'] = $row['id'];

                echo json_encode([
                    'success' => true,
                    'message' => "Login Success!",
                    'data' => [
                        'id' => $row['id'],
                        'name' => $row['name'],
                        'email' => $row['email'],
                        'profile_url' => $row['profile_url'],
                        'bio' => $row['bio']
                    ]
                ]);
                return;
            }

            // --- Step 3: Password is wrong → increment failed attempts ---
            $failedAttempts = $row['failed_attempts'] + 1;
            $lockTimeMinutes = 15; // block for 15 minutes
            $maxAttempts = 5;

            if ($failedAttempts >= $maxAttempts) {
                $lockUntilTime = date('Y-m-d H:i:s', strtotime("+$lockTimeMinutes minutes"));
                $this->user->lockAccount($row['id'], $lockUntilTime);
                $this->user->updateFailedAttempts($row['id'], $failedAttempts);
                 
                http_response_code(403);
                echo json_encode([
                    'error' => "Account locked due to too many failed attempts. Try again after $lockTimeMinutes minutes."
                ]);
                return;
            } else {
                // just increment failed attempts
                $this->user->updateFailedAttempts($row['id'], $failedAttempts);
                http_response_code(409);
                echo json_encode(['error' => 'Invalid Email or Password!']);
                return;
            }
        } catch (Exception $e) {
            http_response_code(500);
            echo json_encode(['error' => 'Unexpected Error Occurred: ' . $e->getMessage()]);
        }
    }


    function checkSession()
    {
        if (isset($_SESSION['userId'])) {
            $userId = $_SESSION['userId'];

            $userData = $this->user->fetchUserById($userId);

            if ($userData) {
                echo json_encode([
                    'success' => true,
                    'data' => [
                        'id' => $userData['id'],
                        'name' => $userData['name'],
                        'email' => $userData['email'],
                        'profile_url' => $userData['profile_url'],
                        'bio' => $userData['bio'],
                    ],
                ]);
            } else {
                http_response_code(404);
                echo json_encode(['error' => 'User not found.']);
            }
        } else {
            http_response_code(401);
            echo json_encode(['error' => 'Not authenticated!']);
        }
    }

    function logout()
    {
        $_SESSION = array();

        if (ini_get("session.use_cookies")) {
            $params = session_get_cookie_params();
            setcookie(
                session_name(),
                '',
                time() - 42000,
                $params["path"],
                $params["domain"],
                $params["secure"],
                $params["httponly"]
            );
        }

        session_destroy();

        echo json_encode(['success' => true, 'message' => 'Logged out successfully!']);
    }

    function editProfile()
    {
        try {
            $userId = $_SESSION['userId'];
            $currentUser = $this->user->fetchUserById($userId);

            $name = trim($_POST['name'] ?? $currentUser['name']);
            $email = trim($_POST['email'] ?? $currentUser['email']);
            $bio = trim($_POST['bio']) ?? $currentUser['bio'];


            $currentPassword = $_POST['currentPassword'] ?? null;
            $newPassword = $_POST['newPassword'] ?? null;

            $profileImage = $currentUser['profile_url'] ?? null;

            if (isset($_FILES['profileImage']) && $_FILES['profileImage']['error'] === 0) {
                $uploadDir = __DIR__ . '/../public/uploads/profiles/';
                $fileName = basename($_FILES['profileImage']['name']);
                $fileTmpName = $_FILES['profileImage']['tmp_name'];
                $fileSize = $_FILES['profileImage']['size'];

                $maxFileSize = 5 * 1024 * 1024;

                if ($fileSize > $maxFileSize) {
                    http_response_code(413);
                    echo json_encode(['error' => "File is too large. Maximum size is 5MB."]);
                    return;
                }

                $fileExt = strtolower(pathinfo($fileName, PATHINFO_EXTENSION));
                $allowed = array("jpg", "jpeg", "png");

                if (!in_array($fileExt, $allowed)) {
                    http_response_code(400);
                    echo json_encode(['error' => "Only jpg, jpeg and png files are allowed!"]);
                    return;
                }

                $newFileName = uniqid("", true) . "." . $fileExt;
                $uploadFileDestination = $uploadDir . $newFileName;

                if (!move_uploaded_file($fileTmpName, $uploadFileDestination)) {
                    http_response_code(500);
                    echo json_encode(['error' => "Error moving the file!"]);
                    return;
                }
                $profileImage = 'uploads/profiles/' . $newFileName;
            }

            if ($this->user->updateProfile($name, $email, $bio, $profileImage, $userId, $currentPassword, $newPassword)) {
                if (isset($_FILES['profileImage']) && $_FILES['profileImage']['error'] === 0) {
                    $oldProfileImage = $currentUser['profile_url'];

                    if (!empty($oldProfileImage)) {
                        $oldFilePath = __DIR__ . '/../public/' . $oldProfileImage;
                        if (file_exists($oldFilePath)) {
                            unlink($oldFilePath);
                        }
                    }
                }

                $updatedUser = $this->user->fetchUserById($userId);
                $updatedUser = [
                    'id' => $updatedUser['id'],
                    'name' => $updatedUser['name'],
                    'email' => $updatedUser['email'],
                    'profileImage' => $updatedUser['profile_url'],
                ];
                echo json_encode([
                    'success' => true,
                    'message' => "Profile Updated Successfully!",
                    'user' => $updatedUser,
                ]);
            }
        } catch (Exception $e) {
            http_response_code(500);
            echo json_encode(['error' => 'Unexpected Error Occured: ' . $e->getMessage()]);
        }
    }

    function getusers()
    {
        echo json_encode(['data' => $this->user->getUsers()]);
    }

    function getUserCount()
    {
        $users = $this->user->getUsers();
        $count = count($users);
        echo json_encode([
            'success' => true,
            'message' => 'Fetched Success.',
            'data' => $count
        ]);
    }

    function changePassword()
    {
        if (empty($_POST['oldPassword']) || empty($_POST['newPassword'])) {
            http_response_code(400);
            echo json_encode(['error' => 'Missing Required Fields!']);
            return;
        }

        try {
            $userId = $_SESSION['userId'];
            $oldPassword = $_POST['oldPassword'];
            $newPassword = $_POST['newPassword'];

            $oldData = $this->user->getPassword($userId);

            if (!password_verify($oldPassword, $oldData['password_hash'])) {
                http_response_code(400);
                echo json_encode(['error' => 'Old password is incorrect!']);
                return;
            }

            $hashedPassword = password_hash($newPassword, PASSWORD_DEFAULT);

            $this->user->changePassword($hashedPassword, $userId);

            echo json_encode([
                'success' => true,
                'message' => "Password Changed Successfully!",
            ]);
        } catch (Exception $e) {
            http_response_code(500);
            echo json_encode(['error' => 'Unexpected Error Occured: ' . $e->getMessage()]);
        }
    }
}
