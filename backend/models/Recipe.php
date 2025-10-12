<?php
include_once '../config/dbConnection.php';

class Recipe
{
    private $conn, $stmt;

    public function getRecipes()
    {
        $this->conn = Connection::connect();
        $sql = "
            SELECT 
                r.*,
                COUNT(f.id) as favoritesCount
            FROM recipes r
            LEFT JOIN users u ON r.user_id = u.id
            LEFT JOIN recipe_ratings rr ON rr.recipe_id = r.id
            LEFT JOIN favorite_recipes f ON f.recipe_id = r.id
            GROUP BY r.id
            ORDER BY r.created_at DESC;
        ";
        $this->stmt = $this->conn->prepare($sql);

        $this->stmt->execute();
        $row = $this->stmt->fetchAll(PDO::FETCH_ASSOC);

        if ($row) {
            return $row;
        }

        return [];
    }

    public function addRecipe($userId, $cuisineId, $title, $difficulty, $vegan, $servings, $ingredients, $steps, $notes, $imageUrl, $tags, $description, $cookTime)
    {
        $this->conn = Connection::connect();
        try {
            $this->conn->beginTransaction();
            $sql = "
            INSERT INTO recipes 
            (user_id, cuisine_id, title, description, cook_time, difficulty, vegan, servings, ingredients, steps, notes, image_url, created_at, updated_at) 
            VALUES
            (:ui, :ci, :tt, :de, :ct, :df, :vg, :sr, :in, :st, :no, :iu, NOW(), NOW())
        ";
            $this->stmt = $this->conn->prepare($sql);
            $this->stmt->bindParam(":ui", $userId);
            $this->stmt->bindParam(":ci", $cuisineId);
            $this->stmt->bindParam(":tt", $title);
            $this->stmt->bindParam(":df", $difficulty);
            $this->stmt->bindParam(":vg", $vegan);
            $this->stmt->bindParam(":sr", $servings);
            $this->stmt->bindParam(":in", $ingredients);
            $this->stmt->bindParam(":st", $steps);
            $this->stmt->bindParam(":no", $notes);
            $this->stmt->bindParam(":iu", $imageUrl);
            $this->stmt->bindParam(":de", $description);
            $this->stmt->bindParam(":ct", $cookTime);

            $this->stmt->execute();
            $recipeId = $this->conn->lastInsertId();

            $tagsArr = json_decode($tags);
            if (!empty($tagsArr)) {
                $sql = "INSERT INTO recipe_tags (recipe_id, tag_id) VALUES (:ri, :ti)";
                $this->stmt = $this->conn->prepare($sql);
                foreach ($tagsArr as $tagId) {
                    $this->stmt->execute([
                        ':ri' => $recipeId,
                        ':ti' => $tagId
                    ]);
                }
            }

            $this->conn->commit();
            return true;
        } catch (Exception $e) {
            $this->conn->rollBack();
            return false;
        }
    }


    public function getRecipeById($recipeId)
    {
        $this->conn = Connection::connect();

        $sql = "SELECT * FROM recipes WHERE id = :ri";
        $this->stmt = $this->conn->prepare($sql);
        $this->stmt->bindParam(":ri", $recipeId);
        $this->stmt->execute();
        $row = $this->stmt->fetch(PDO::FETCH_ASSOC);

        if ($row) {
            return $row;
        }

        return false;
    }

    public function getUserRecipes($userId)
    {
        $this->conn = Connection::connect();

        $sql = "SELECT * FROM recipes WHERE user_id = :ui";
        $this->stmt = $this->conn->prepare($sql);
        $this->stmt->bindParam(":ui", $userId);
        $this->stmt->execute();
        $row = $this->stmt->fetchAll(PDO::FETCH_ASSOC);

        if ($row) {
            return $row;
        }

        return [];
    }

    public function updateRecipe($cuisineId, $title, $difficulty, $vegan, $servings, $ingredients, $steps, $notes, $imageUrl, $recipeId, $cookTime, $tags, $description)
    {
        $this->conn = Connection::connect();
        try {
            $this->conn->beginTransaction();
            $sql = "UPDATE recipes SET cuisine_id = :ci, title = :tt, difficulty = :di, vegan = :vg, servings = :sr, ingredients = :ig, steps = :st, notes = :nt, image_url = :iu, cook_time = :ct, description = :de, updated_at = NOW() WHERE id = :ri";
            $this->stmt = $this->conn->prepare($sql);
            $this->stmt->bindParam(":ci", $cuisineId);
            $this->stmt->bindParam(":tt", $title);
            $this->stmt->bindParam(":di", $difficulty);
            $this->stmt->bindParam(":vg", $vegan);
            $this->stmt->bindParam(":sr", $servings);
            $this->stmt->bindParam(":ig", $ingredients);
            $this->stmt->bindParam(":st", $steps);
            $this->stmt->bindParam(":nt", $notes);
            $this->stmt->bindParam(":iu", $imageUrl);
            $this->stmt->bindParam(":ri", $recipeId);
            $this->stmt->bindParam(":ct", $cookTime);
            $this->stmt->bindParam(":de", $description);

            $this->stmt->execute();

            $tagsArr = json_decode($tags);
            if (!empty($tagsArr)) {
                $sql = "DELETE FROM recipe_tags WHERE recipe_id = :ri";
                $stmtDel = $this->conn->prepare($sql);
                $stmtDel->bindParam(":ri", $recipeId);
                $stmtDel->execute();

                $sql2 = "INSERT INTO recipe_tags (recipe_id, tag_id) VALUES (:ri, :ti)";
                $stmt2 = $this->conn->prepare($sql2);
                $stmt2->bindParam(":ri", $recipeId);
                foreach ($tagsArr as $tag) {
                    $stmt2->bindParam(":ti", $tag);
                    $stmt2->execute();
                }
            }

            $this->conn->commit();
            return true;
        } catch (Exception $e) {
            $this->conn->rollBack();
            return false;
        }
    }

    public function deleteRecipe($recipeId)
    {
        $this->conn = Connection::connect();
        try {
            $this->conn->beginTransaction();
            $sql = "DELETE FROM recipes WHERE id = :ri";
            $this->stmt = $this->conn->prepare($sql);
            $this->stmt->bindParam(":ri", $recipeId);

            $this->stmt->execute();
            $this->conn->commit();
            return true;
        } catch (Exception $e) {
            return false;
        }
    }

    public function getTags()
    {
        $this->conn = Connection::connect();
        $sql = "SELECT * FROM tags";
        $this->stmt = $this->conn->prepare($sql);

        $this->stmt->execute();
        $row = $this->stmt->fetchAll(PDO::FETCH_ASSOC);

        if ($row) {
            return $row;
        }

        return [];
    }

    public function getCuisines()
    {
        $this->conn = Connection::connect();
        $sql = "SELECT * FROM cuisines";
        $this->stmt = $this->conn->prepare($sql);

        $this->stmt->execute();
        $row = $this->stmt->fetchAll(PDO::FETCH_ASSOC);

        if ($row) {
            return $row;
        }

        return [];
    }

    public function setFavorite($userId, $recipeId)
    {
        $this->conn = Connection::connect();

        $sql = "INSERT INTO favorite_recipes (user_id, recipe_id, created_at) VALUES (:ui, :ri, NOW())";
        $this->stmt = $this->conn->prepare($sql);
        $this->stmt->bindParam(":ui", $userId);
        $this->stmt->bindParam(":ri", $recipeId);

        if ($this->stmt->execute()) {
            return true;
        }

        return false;
    }

    public function unSetFavorite($userId, $recipeId)
    {
        $this->conn = Connection::connect();

        $sql = "DELETE FROM favorite_recipes WHERE user_id = :ui AND recipe_id = :ri";
        $this->stmt = $this->conn->prepare($sql);
        $this->stmt->bindParam(":ui", $userId);
        $this->stmt->bindParam(":ri", $recipeId);

        if ($this->stmt->execute()) {
            return true;
        }

        return false;
    }

    public function getRecipeTags($recipeId)
    {
        $this->conn = Connection::connect();
        $sql = "
            SELECT tg.id, tg.name FROM tags tg
            JOIN recipe_tags rt ON rt.tag_id = tg.id
            WHERE rt.recipe_id = :ri
        ";
        $this->stmt = $this->conn->prepare($sql);
        $this->stmt->bindParam(":ri", $recipeId);
        $this->stmt->execute();
        $row = $this->stmt->fetchAll(PDO::FETCH_ASSOC);

        if ($row) {
            return $row;
        }

        return [];
    }

    public function insertRating($recipeId, $userId, $rating)
    {
        $this->conn = Connection::connect();

        $sql = "
            INSERT INTO recipe_ratings (recipe_id, user_id, rating, created_at)
            VALUES ( :ri, :ui, :ra, NOW())
            ON DUPLICATE KEY
            UPDATE rating = :ra, created_at = NOW()
        ";
        $this->stmt = $this->conn->prepare($sql);
        $this->stmt->bindParam(":ri", $recipeId);
        $this->stmt->bindParam(":ui", $userId);
        $this->stmt->bindParam(":ra", $rating);

        if ($this->stmt->execute()) {
            return true;
        }

        return false;
    }

    public function deleteRating($recipeId, $userId)
    {
        $this->conn = Connection::connect();

        $sql = "DELETE FROM recipe_ratings WHERE recipe_id = :ri AND user_id = :ui";
        $this->stmt = $this->conn->prepare($sql);
        $this->stmt->bindParam(":ri", $recipeId);
        $this->stmt->bindParam(":ui", $userId);

        if ($this->stmt->execute()) {
            return true;
        }

        return false;
    }

    public function getRating($recipeId)
    {
        $this->conn = Connection::connect();
        $sql = "SELECT * FROM recipe_ratings WHERE recipe_id = :ri";
        $this->stmt = $this->conn->prepare($sql);
        $this->stmt->bindParam(":ri", $recipeId);
        $this->stmt->execute();
        $row = $this->stmt->fetchAll(PDO::FETCH_ASSOC);

        if ($row) {
            return $row;
        }

        return [];
    }

    public function getAverageRating($recipeId)
    {
        $this->conn = Connection::connect();
        $sql = "SELECT AVG(rating) AS avgRating FROM recipe_ratings WHERE recipe_id = :ri";
        $this->stmt = $this->conn->prepare($sql);
        $this->stmt->bindParam(":ri", $recipeId);
        $this->stmt->execute();
        $row = $this->stmt->fetch(PDO::FETCH_ASSOC);

        if ($row && $row['avgRating'] !== null) {
            return round((float)$row['avgRating'], 2);
        }

        return 0;
    }

    public function addComment($recipeId, $userId, $comment)
    {
        $this->conn = Connection::connect();

        $sql = "INSERT INTO recipe_comments (recipe_id, user_id, comment, created_at) VALUES (:ri, :ui, :cm, NOW())";
        $this->stmt = $this->conn->prepare($sql);
        $this->stmt->bindParam(":ri", $recipeId);
        $this->stmt->bindParam(":ui", $userId);
        $this->stmt->bindParam(":cm", $comment);

        if ($this->stmt->execute()) {
            return true;
        }

        return false;
    }

    public function editComment($comment, $commentId)
    {
        $this->conn = Connection::connect();

        $sql = "UPDATE recipe_comments SET comment =  :cm WHERE id = :id";
        $this->stmt = $this->conn->prepare($sql);
        $this->stmt->bindParam(":cm", $comment);
        $this->stmt->bindParam(":id", $commentId);

        if ($this->stmt->execute()) {
            return true;
        }

        return false;
    }

    public function deleteComment($commentId)
    {
        $this->conn = Connection::connect();

        $sql = "DELETE FROM recipe_comments WHERE id = :id";
        $this->stmt = $this->conn->prepare($sql);
        $this->stmt->bindParam(":id", $commentId);

        if ($this->stmt->execute()) {
            return true;
        }

        return false;
    }

    public function getComments($recipeId)
    {
        $this->conn = Connection::connect();
        $sql = "SELECT * FROM recipe_comments WHERE recipe_id = :ri";
        $this->stmt = $this->conn->prepare($sql);
        $this->stmt->bindParam(":ri", $recipeId);
        $this->stmt->execute();
        $row = $this->stmt->fetchAll(PDO::FETCH_ASSOC);

        if ($row) {
            return $row;
        }

        return [];
    }

    public function getFavorites($recipeId)
    {
        $this->conn = Connection::connect();

        $sql = "SELECT * FROM favorite_recipes WHERE recipe_id = :ri";
        $this->stmt = $this->conn->prepare($sql);
        $this->stmt->bindParam(":ri", $recipeId);
        $this->stmt->execute();
        $row = $this->stmt->fetchAll(PDO::FETCH_ASSOC);

        if ($row) {
            return $row;
        }

        return [];
    }

    public function getSavedRecipes($userId)
    {
        $this->conn = Connection::connect();
        $sql = "
            SELECT r.* FROM favorite_recipes fr
            JOIN recipes r ON 
            fr.recipe_id = r.id 
            WHERE fr.user_id = :ui
        ";
        $this->stmt = $this->conn->prepare($sql);
        $this->stmt->bindParam(":ui", $userId);
        $this->stmt->execute();
        $row = $this->stmt->fetchAll(PDO::FETCH_ASSOC);

        if ($row) {
            return $row;
        }

        return [];
    }
}
