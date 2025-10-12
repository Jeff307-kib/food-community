<?php
include_once '../config/dbConnection.php';

class User
{
    private $conn, $stmt;

    public function findUserByEmail($email)
    {
        $this->conn = Connection::connect();

        $sql = "SELECT * FROM users WHERE email = :em";
        $this->stmt = $this->conn->prepare($sql);
        $this->stmt->bindParam(":em", $email);
        $this->stmt->execute();

        if ($this->stmt->fetchAll(PDO::FETCH_ASSOC)) {
            return true;
        }

        return false;
    }

    public function insertUser($name, $email, $password, $profile, $bio = null)
    {
        $this->conn = Connection::connect();

        $sql = "INSERT INTO users (name, email, password_hash, bio, profile_url, created_at, updated_at) VALUES (:un, :em, :pa, :bi, :pu, NOW(), NOW())";
        $this->stmt = $this->conn->prepare($sql);
        $this->stmt->bindParam(":un", $name);
        $this->stmt->bindParam(":em", $email);
        $this->stmt->bindParam(":pa", $password);
        $this->stmt->bindParam(":bi", $bio);
        $this->stmt->bindParam(":pu", $profile);

        if ($this->stmt->execute()) {
            $userId = $this->conn->lastInsertId();
            return $userId;
        }

        return false;
    }

    public function fetchUser($email, $password)
    {
        $this->conn = Connection::connect();
        $sql = "SELECT * FROM users WHERE email = :em";
        $this->stmt = $this->conn->prepare($sql);
        $this->stmt->bindParam("em", $email);

        if ($this->stmt->execute()) {
            $row = $this->stmt->fetch(PDO::FETCH_ASSOC);
            return $row;
        }

        return false;
    }

    public function fetchUserById($userId)
    {
        $this->conn = Connection::connect();
        $sql = "SELECT id, name, email, profile_url, bio FROM users WHERE id = :ui";
        $this->stmt = $this->conn->prepare($sql);
        $this->stmt->bindParam(":ui", $userId);
        $this->stmt->execute();
        $row = $this->stmt->fetch(PDO::FETCH_ASSOC);

        if ($row) {
            return $row;
        }

        return false;
    }

    public function updateProfile($name, $email, $bio, $profile, $userId, $currentPassword = null, $newPassword = null)
    {
        $this->conn = Connection::connect();

        $sqlCheckEmail = "SELECT id FROM users WHERE email = :em AND id != :ui";
        $stmtCheckEmail = $this->conn->prepare($sqlCheckEmail);
        $stmtCheckEmail->bindParam(":em", $email);
        $stmtCheckEmail->bindParam(":ui", $userId);
        $stmtCheckEmail->execute();

        if ($stmtCheckEmail->rowCount() > 0) {
            throw new Exception("This email is already in use.");
        }

        $passwordUpdate = "";
        if ($currentPassword && $newPassword) {
            $sqlPassword = "SELECT password FROM users WHERE id = :ui";
            $stmtPassword = $this->conn->prepare($sqlPassword);
            $stmtPassword->bindParam(":ui", $userId);
            $stmtPassword->execute();
            $hashedPasswordFromDb = $stmtPassword->fetchColumn();

            if (!password_verify($currentPassword, $hashedPasswordFromDb)) {
                throw new Exception("Incorrect current password.");
            }

            $hashedNewPassword = password_hash($newPassword, PASSWORD_DEFAULT);
            $passwordUpdate = ", password = :pw";
        }

        $sqlUpdate = "UPDATE users SET name = :un, email = :em, bio = :bi, profile_url = :pu, updated_at = NOW() {$passwordUpdate} WHERE id = :ui";
        $this->stmt = $this->conn->prepare($sqlUpdate);
        $this->stmt->bindParam(":un", $name);
        $this->stmt->bindParam(":em", $email);
        $this->stmt->bindParam(":bi", $bio);
        $this->stmt->bindParam(":pu", $profile);
        $this->stmt->bindParam(":ui", $userId);
        if (isset($hashedNewPassword)) {
            $this->stmt->bindParam(":pw", $hashedNewPassword);
        }

        if ($this->stmt->execute()) {
            return true;
        }

        return false;
    }

    public function getUsers()
    {
        $this->conn = Connection::connect();
        $sql = "SELECT * FROM users";
        $this->stmt = $this->conn->prepare($sql);
        $this->stmt->execute();
        $row = $this->stmt->fetchAll(PDO::FETCH_ASSOC);

        return $row;
    }

    public function getPassword($userId)
    {
        $this->conn = Connection::connect();

        $sql = "SELECT password_hash FROM users WHERE id = :ui";
        $this->stmt = $this->conn->prepare($sql);
        $this->stmt->bindParam(":ui", $userId);
        $this->stmt->execute();
        $row = $this->stmt->fetch(PDO::FETCH_ASSOC);

        if ($row) {
            return $row;
        }

        return false;
    }

    public function changePassword($newPassword, $userId)
    {
        $this->conn = Connection::connect();

        $sql = "UPDATE users SET password_hash = :pw WHERE id = :ui";
        $this->stmt = $this->conn->prepare($sql);
        $this->stmt->bindParam(":ui", $userId);
        $this->stmt->bindParam(":pw", $newPassword);


        if ($this->stmt->execute()) {
            return true;
        }

        return false;
    }

    public function getLockUntil($email)
    {
        try {
            $this->conn = Connection::connect();
            $sql = "SELECT lock_until FROM users WHERE email = :em";
            $this->stmt = $this->conn->prepare($sql);
            $this->stmt->bindParam(":id", $email, PDO::PARAM_INT);
            $this->stmt->execute();
            $row = $this->stmt->fetch(PDO::FETCH_ASSOC);

            return $row['lock_until'] ?? null;
        } catch (PDOException $e) {
            error_log("DB Error: " . $e->getMessage());
            return null;
        }
    }

    public function resetFailedAttempts($userId)
    {
        $this->conn = Connection::connect();
        $sql = "UPDATE users SET failed_attempts = 0, lock_until = NULL WHERE id = :id";
        $this->stmt = $this->conn->prepare($sql);
        $this->stmt->bindParam(":id", $userId);
        return $this->stmt->execute();
    }

    public function updateFailedAttempts($userId, $failedAttempts)
    {
        $this->conn = Connection::connect();
        $sql = "UPDATE users SET failed_attempts = :failed_attempts WHERE id = :id";
        $this->stmt = $this->conn->prepare($sql);
        $this->stmt->bindParam(":failed_attempts", $failedAttempts, PDO::PARAM_INT);
        $this->stmt->bindParam(":id", $userId);
        return $this->stmt->execute();
    }

    public function lockAccount($userId, $lockUntilTime)
    {
        $this->conn = Connection::connect();
        $sql = "UPDATE users SET lock_until = :lock_until WHERE id = :id";
        $this->stmt = $this->conn->prepare($sql);
        $this->stmt->bindParam(":lock_until", $lockUntilTime);
        $this->stmt->bindParam(":id", $userId);
        return $this->stmt->execute();
    }
}
