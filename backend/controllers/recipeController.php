<?php
session_start();
include_once '../models/Recipe.php';
include_once '../models/User.php';

class recipeController
{
    private $recipe, $user;

    public function __construct()
    {
        $this->recipe = new Recipe();
        $this->user = new User();
    }

    function getRecipes()
    {
        try {
            $recipes = $this->recipe->getRecipes();

            foreach ($recipes as $index => $recipe) {
                $tags = $this->recipe->getRecipeTags($recipe['id']);
                $recipes[$index]['tags'] = $tags;

                $user = $this->user->fetchUserById($recipe['user_id']);
                $recipes[$index]['user'] = $user;

                $avgRating = $this->recipe->getAverageRating($recipe['id']);
                $recipes[$index]['avgRating'] = $avgRating;

                $favorites = $this->recipe->getFavorites($recipe['id']);
                $recipes[$index]['favorites'] = $favorites;

                unset($recipes[$index]['user_id']);
            }

            echo json_encode([
                'success' => true,
                'message' => 'Recipes Fetched Successfully!',
                'data' => $recipes,
            ]);
        } catch (Exception $e) {
            http_response_code(500);
            echo json_encode(['error' => 'Unexpected Error occured: ' . $e->getMessage()]);
        }
    }

    function addRecipe()
    {
        if (empty($_POST['cuisine_id']) || empty($_POST['title']) || empty($_POST['difficulty']) || empty($_POST['vegan']) || empty($_POST['servings']) || empty($_POST['ingredients']) || empty($_POST['steps']) || empty($_POST['notes'])) {
            http_response_code(400);
            echo json_encode(['error' => 'Please make sure to fill all fields and select appropriate contents.']);
            return;
        }

        try {
            $userId = $_SESSION['userId'];
            $cuisine_id = $_POST['cuisine_id'];
            $title = trim($_POST['title']);
            $cookTime = floatval($_POST['cookTime']);
            $tags = $_POST['tags'];
            $description = $_POST['description'];
            $difficulty = $_POST['difficulty'];
            $vegan = $_POST['vegan'];
            $servings = $_POST['servings'];
            $ingredients = $_POST['ingredients'];
            $steps = $_POST['steps'];
            $notes = trim($_POST['notes']);

            $image = null;
            if (isset($_FILES['image']) && $_FILES['image']['error'] === 0) {
                $uploadDir = __DIR__ . '/../public/uploads/recipes/';
                $fileName = basename($_FILES['image']['name']);
                $fileTmpName = $_FILES['image']['tmp_name'];
                $fileSize = $_FILES['image']['size'];

                $maxFileSize = 5 * 1024 * 1024;

                if ($fileSize > $maxFileSize) {
                    http_response_code(413);
                    echo json_encode(['error' => 'File is too large. Maximum size is 15MB']);
                }

                $fileExt = strtolower(pathinfo($fileName, PATHINFO_EXTENSION));
                $allowed = array("jpg", "jpeg", "png");

                if (!in_array($fileExt, $allowed)) {
                    http_response_code(400);
                    echo json_encode(['error' => 'Only jgp, jpeg and png files are allowed.']);
                    return;
                }

                $newFileName = uniqid("", true) . "." . $fileExt;
                $uploadFileDestination = $uploadDir . $newFileName;

                if (!move_uploaded_file($fileTmpName, $uploadFileDestination)) {
                    http_response_code(500);
                    echo json_encode(['error' => 'Error moving the file!']);
                    return;
                }

                $image = 'uploads/recipes/' . $newFileName;
            }

            $this->recipe->addRecipe($userId, $cuisine_id, $title, $difficulty, $vegan, $servings, $ingredients, $steps, $notes, $image, $tags, $description, $cookTime);

            echo json_encode([
                'success' => true,
                'message' => 'Recipe added successfully!',
            ]);
        } catch (Exception $e) {
            http_response_code(500);
            echo json_encode(['error' => 'Unexpected Error Occured: ' . $e->getMessage()]);
        }
    }

    function getRecipeById()
    {
        $recipeId = $_GET['recipeId'];

        try {
            $recipe = $this->recipe->getRecipeById($recipeId);

            $tags = $this->recipe->getRecipeTags($recipe['id']);
            $user = $this->user->fetchUserById($recipe['user_id']);
            $ratings = $this->recipe->getRating($recipe['id']);
            $avgRating = $this->recipe->getAverageRating($recipe['id']);

            $comments = $this->recipe->getComments($recipe['id']);

            foreach ($comments as $key => $comment) {
                $commentUser = $this->user->fetchUserById($comment['user_id']);

                unset($comments[$key]['user_id']);
                $comments[$key]['user'] = $commentUser;
            }

            $favorites = $this->recipe->getFavorites($recipe['id']);


            unset($recipe['user_id']);
            $recipe['user'] = $user;
            $recipe['tags'] = $tags;
            $recipe['rating'] = $ratings;
            $recipe['avgRating'] = $avgRating;
            $recipe['comments'] = $comments;
            $recipe['favorites'] = $favorites;

            echo json_encode([
                'success' => true,
                'message' => 'Recipe fetched Successfully!',
                'data' => $recipe,
            ]);
        } catch (Exception $e) {
            http_response_code(500);
            echo json_encode(['error' => 'Unexpected Error Occured: ' . $e->getMessage()]);
        }
    }

    function updateRecipe()
    {
        try {
            if (empty($_POST['recipeId'])) {
                http_response_code(400);
                echo json_encode(['error' => 'Missing Recipe Id!']);
                return;
            }
            $recipeId = $_POST['recipeId'];
            $currentRecipe = $this->recipe->getRecipeById($recipeId);
            $currentTags = $this->recipe->getRecipeTags($recipeId);

            $cuisineId = $_POST['cuisineId'] ?? $currentRecipe['cuisine_id'];
            $title = trim($_POST['title']) ?? $currentRecipe['title'];
            $cookTime = trim($_POST['cookTime']) ?? $currentRecipe['cook_time'];
            $tags = $_POST['tags'] ?? $currentTags;
            $description = $_POST['description'] ?? $currentRecipe['description'];
            $difficulty = $_POST['difficulty'] ?? $currentRecipe['difficulty'];
            $vegan = $_POST['vegan'] ?? $currentRecipe['vegan'];
            $servings = $_POST['servings'] ?? $currentRecipe['servings'];
            $ingredients = $_POST['ingredients'] ?? $currentRecipe['ingredients'];
            $steps = $_POST['steps'] ?? $currentRecipe['steps'];
            $notes = trim($_POST['notes']) ?? $currentRecipe['notes'];

            $image = $currentRecipe['image_url'] ?? null;

            if (isset($_FILES['image']) && $_FILES['image']['error'] === 0) {
                $uploadDir = __DIR__ . '/../public/uploads/recipes';
                $fileName = basename($_FILES['image']['name']);
                $fileTmpName = $_FILES['image']['tmp_name'];
                $fileSize = $_FILES['imgae']['size'];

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

                $newFileName = uniqid('', true) . '.' . $fileExt;
                $uploadFileDestination = $uploadDir . $newFileName;

                if (!move_uploaded_file($fileTmpName, $uploadFileDestination)) {
                    http_response_code(500);
                    echo json_encode(['error' => "Error moving the file!"]);
                    return;
                }

                $image = 'uploads/recipes/' . $newFileName;
            }

            if ($this->recipe->updateRecipe($cuisineId, $title, $difficulty, $vegan, $servings, $ingredients, $steps, $notes, $image, $recipeId, $cookTime, $tags, $description)) {
                if (isset($_FILES['image']) && $_FILES['image']['error'] === 0) {
                    $oldImage = $currentRecipe['image_url'];

                    if (!empty($oldImage)) {
                        $oldImagePath = __DIR__ . '/../public/' . $oldImage;
                        if (file_exists($oldImagePath)) {
                            unlink($oldImagePath);
                        }
                    }
                }

                $updatedRecipe = $this->recipe->getRecipeById($recipeId);

                echo json_encode([
                    'success' => true,
                    'message' => "Recipe updated Successfully!",
                    'data' => $updatedRecipe,
                ]);
            }
        } catch (Exception $e) {
            http_response_code(500);
            echo json_encode(['error' => 'Unexpected Error Occured: ' . $e->getMessage()]);
        }
    }

    function deleteRecipe()
    {
        $data = json_decode(file_get_contents("php://input"), true);

        if (empty($data['recipeId'])) {
            http_response_code(400);
            echo json_encode(['error' => 'Missing Recipe Id!']);
            return;
        }

        try {
            $recipeId = $data['recipeId'];
            $currentRecipe = $this->recipe->getRecipeById($recipeId);

            if ($this->recipe->deleteRecipe($recipeId)) {
                $imagePath = __DIR__ . '/../public/' . $currentRecipe['image_url'];

                if (file_exists($imagePath)) {
                    unlink($imagePath);
                }

                echo json_encode([
                    'success' => true,
                    'message' => 'Recipe Deleted Successfully!',
                ]);
            }
        } catch (Exception $e) {
            http_response_code(500);
            echo json_encode(['error' => 'Unexpected Error Occured: ' . $e->getMessage()]);
        }
    }

    function getTags()
    {
        try {
            $tags = $this->recipe->getTags();

            echo json_encode([
                'success' => true,
                'message' => "Tags fetched successfully",
                'data' => $tags,
            ]);
        } catch (Exception $e) {
            http_response_code(500);
            echo json_encode(['error' => 'Unexpected Error Occured: ' . $e->getMessage()]);
        }
    }

    function getCuisines()
    {
        try {
            $cuisines = $this->recipe->getCuisines();

            echo json_encode([
                'success' => true,
                'message' => "Cuisines fetched successfully",
                'data' => $cuisines,
            ]);
        } catch (Exception $e) {
            http_response_code(500);
            echo json_encode(['error' => 'Unexpected Error Occured: ' . $e->getMessage()]);
        }
    }

    function setFavorite()
    {
        $data = json_decode(file_get_contents('php://input'), true);

        if (empty($data['userId']) || empty($data['recipeId'])) {
            http_response_code(400);
            echo json_encode(['error' => 'Missing User Id or Recipe Id!']);
            return;
        }

        try {
            $userId = $data['userId'];
            $recipeId = $data['recipeId'];

            $this->recipe->setFavorite($userId, $recipeId);
            echo json_encode([
                'success' => true,
                'message' => 'Recipe set as favorite!',
            ]);
        } catch (Exception $e) {
            http_response_code(500);
            echo json_encode(['error' => 'Unexpected Error Occured: ' . $e->getMessage()]);
        }
    }

    function unSetFavorite()
    {
        $data = json_decode(file_get_contents('php://input'), true);

        if (empty($data['userId']) || empty($data['recipeId'])) {
            http_response_code(400);
            echo json_encode(['error' => 'Missing User Id or Recipe Id!']);
            return;
        }

        try {
            $userId = $data['userId'];
            $recipeId = $data['recipeId'];

            $this->recipe->unSetFavorite($userId, $recipeId);
            echo json_encode([
                'success' => true,
                'message' => 'Recipe removed from favorite!',
            ]);
        } catch (Exception $e) {
            http_response_code(500);
            echo json_encode(['error' => 'Unexpected Error Occured: ' . $e->getMessage()]);
        }
    }

    function addRating()
    {
        $data = json_decode(file_get_contents('php://input'), true);

        if (
            !isset($data['rating']) ||
            !isset($data['recipe_id']) ||
            !isset($data['user_id'])
        ) {
            http_response_code(400);
            echo json_encode(['error' => 'Missing Required Values!']);
            return;
        }

        try {
            $rating = $data['rating'];
            $recipeId = $data['recipe_id'];
            $userId = $data['user_id'];

            if ($rating === "0") {
                $this->recipe->deleteRating($recipeId, $userId);
                echo json_encode([
                    'success' => true,
                    'message' => 'Rating is Deleted Successfully!',
                ]);
            } else {
                if ($this->recipe->insertRating($recipeId, $userId, $rating)) {
                    echo json_encode([
                        'success' => true,
                        'message' => 'Rating is Inerted Successfully!',
                    ]);
                }
            }
        } catch (Exception $e) {
            http_response_code(500);
            echo json_encode(['error' => "Unexpected Error Occured: " . $e->getMessage()]);
        }
    }

    function addComment()
    {
        $data = json_decode(file_get_contents("php://input"), true);

        if (empty($data['recipe_id']) || empty($data['user_id'])) {
            http_response_code(400);
            echo json_encode(['error' => "Missing Required IDs!"]);
            return;
        }

        if (empty($data['comment'])) {
            http_response_code(400);
            echo json_encode(['error' => "Please Write some comments!"]);
            return;
        }

        try {
            $recipeId = $data['recipe_id'];
            $userId = $data['user_id'];
            $comment = $data['comment'];

            $this->recipe->addComment($recipeId, $userId, $comment);
            echo json_encode([
                'success' => true,
                'message' => "Comment Added Successfully!",
            ]);
        } catch (Exception $e) {
            http_response_code(500);
            echo json_encode(['error' => "Unexpected Error Occured: " . $e->getMessage()]);
        }
    }

    function editComment()
    {
        if (empty($_POST['comment']) || empty($_POST['comment_id'])) {
            http_response_code(400);
            echo json_encode(['error' => 'Missing required Fields!']);
            return;
        }

        try {
            $comment = $_POST['comment'];
            $commentId = $_POST['comment_id'];

            $this->recipe->editComment($comment, $commentId);

            echo json_encode([
                'success' => true,
                'message' => "Comment Updated Successfully!",
            ]);
        } catch (Exception $e) {
            http_response_code(500);
            echo json_encode(['error' => "Unexpected Error Occured: " . $e->getMessage()]);
        }
    }

    function deleteComment()
    {
        $data = json_decode(file_get_contents('php://input'), true);
        if (empty($data['commentId'])) {
            http_response_code(400);
            echo json_encode(['error' => 'Missing Comment Id!']);
            return;
        }

        try {
            $commentId = $data['commentId'];

            $this->recipe->deleteComment($commentId);

            echo json_encode([
                'success' => true,
                'message' => "Comment Deleted Successfully!",
            ]);
        } catch (Exception $e) {
            http_response_code(500);
            echo json_encode(['error' => "Unexpected Error Occured: " . $e->getMessage()]);
        }
    }

    function getSavedRecipes()
    {
        if (empty($_GET['userId'])) {
            http_response_code(400);
            echo json_encode(['error' => 'Missing User Id!']);
            return;
        }

        try {
            $userId = $_GET['userId'];

            $savedRecipes = $this->recipe->getSavedRecipes($userId);

            $user = $this->user->fetchUserById($savedRecipes['user_id']);

            echo json_encode([
                'success' => true,
                'message' => "Recipes Fetched Successfully!",
                'data' => $savedRecipes,
            ]);
        } catch (Exception $e) {
            http_response_code(500);
            echo json_encode(['error' => 'Unexpected Error Occured: ' . $e->getMessage()]);
        }
    }
}
