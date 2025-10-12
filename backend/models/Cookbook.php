<?php
include_once('../config/dbConnection.php');

class Cookbook
{
    private $conn, $stmt;

    public function getCookBookPosts()
    {
        $this->conn = Connection::connect();
        $sql = "SELECT * FROM community_posts";
        $this->stmt = $this->conn->prepare($sql);
        $this->stmt->execute();
        $row = $this->stmt->fetchAll(PDO::FETCH_ASSOC);

        if ($row) {
            return $row;
        }

        return [];
    }

    public function addCookBookPost($userId, $title, $content, $postType)
    {
        $this->conn = Connection::connect();
        $sql = "INSERT INTO community_posts (user_id, title, content, created_at, updated_at, post_type) VALUES (:ui, :tt, :ct, NOW(), NOW(), :pt)";
        $this->stmt = $this->conn->prepare($sql);
        $this->stmt->bindParam(":ui", $userId);
        $this->stmt->bindParam(":tt", $title);
        $this->stmt->bindParam(":ct", $content);
        $this->stmt->bindParam(":pt", $postType);

        if ($this->stmt->execute()) {
            return true;
        }

        return false;
    }

    public function getComments($postId)
    {
        $this->conn = Connection::connect();

        $sql = "SELECT * FROM community_post_comment WHERE community_post_id = :pi";
        $this->stmt = $this->conn->prepare($sql);
        $this->stmt->bindParam(":pi", $postId);

        $this->stmt->execute();
        $row = $this->stmt->fetchAll(PDO::FETCH_ASSOC);

        if ($row) {
            return $row;
        }

        return [];
    }

    public function updatePost($postId, $title, $content, $postType)
    {
        $this->conn = Connection::connect();

        $sql = "UPDATE community_posts SET title = :tt, content = :ct, updated_at = NOW(), post_type = :pt WHERE id = :pi";
        $this->stmt = $this->conn->prepare($sql);
        $this->stmt->bindParam(":tt", $title);
        $this->stmt->bindParam(":ct", $content);
        $this->stmt->bindParam(":pt", $postType);
        $this->stmt->bindParam(":pi", $postId);

        if ($this->stmt->execute()) {
            return true;
        }

        return false;
    }

    public function deletePost($postId)
    {
        $this->conn = Connection::connect();
        try {
            $this->conn->beginTransaction();
            $sql = "DELETE FROM community_posts WHERE id = :pi";
            $this->stmt = $this->conn->prepare($sql);
            $this->stmt->bindParam(":pi", $postId);

            $this->stmt->execute();
            $this->conn->commit();
            return true;
        } catch (Exception $e) {
            return false;
        }
    }

    public function getPostById($postId)
    {
        $this->conn = Connection::connect();
        $sql = "SELECT * FROM community_posts WHERE id = :pi";
        $this->stmt = $this->conn->prepare($sql);
        $this->stmt->bindParam(":pi", $postId);
        $this->stmt->execute();
        $row = $this->stmt->fetch(PDO::FETCH_ASSOC);

        if ($row) {
            return $row;
        }

        return false;
    }

    public function getResources($type)
    {
        $this->conn = Connection::connect();
        $sql = "SELECT * FROM resources WHERE type = :ty";
        $this->stmt = $this->conn->prepare($sql);
        $this->stmt->bindParam(":ty", $type);
        $this->stmt->execute();
        $row = $this->stmt->fetchAll(PDO::FETCH_ASSOC);

        if ($row) {
            return $row;
        }

        return [];
    }

    public function getCulinaryResourceById($resourceId)
    {
        $this->conn = Connection::connect();
        $sql = "SELECT * FROM resources WHERE id = :ri";
        $this->stmt = $this->conn->prepare($sql);
        $this->stmt->bindParam(":ri", $resourceId);
        $this->stmt->execute();
        $row = $this->stmt->fetch(PDO::FETCH_ASSOC);

        if ($row) {
            return $row;
        }

        return false;
    }

    public function addComment($userId, $postId, $comment)
    {
        $this->conn = Connection::connect();

        $sql = "INSERT INTO community_post_comment (user_id, community_post_id, comment, created_at) VALUES (:ui, :cpi, :cm, NOW())";
        $this->stmt = $this->conn->prepare($sql);
        $this->stmt->bindParam(":ui", $userId);
        $this->stmt->bindParam(":cpi", $postId);
        $this->stmt->bindParam(":cm", $comment);

        if ($this->stmt->execute()) {
            return true;
        }

        return false;
    }

    public function editComment($comment, $commentId)
    {
        $this->conn = Connection::connect();

        $sql = "UPDATE community_post_comment SET comment = :cm WHERE id = :ci";
        $this->stmt = $this->conn->prepare($sql);
        $this->stmt->bindParam(":cm", $comment);
        $this->stmt->bindParam(":ci", $commentId);

        if ($this->stmt->execute()) {
            return true;
        }

        return false;
    }

    public function deleteComment($commentId)
    {
        $this->conn = Connection::connect();

        $sql = "DELETE FROM community_post_comment WHERE id = :ci";
        $this->stmt = $this->conn->prepare($sql);
        $this->stmt->bindParam(":ci", $commentId);

        if ($this->stmt->execute()) {
            return true;
        }

        return false;
    }

    public function giveReaction($userId, $postId) {
        $this->conn = Connection::connect();

        $sql = "INSERT INTO community_post_react (user_id, community_post_id) VALUEs (:ui, :cpi)";
        $this->stmt = $this->conn->prepare($sql);
        $this->stmt->bindParam(":ui", $userId);
        $this->stmt->bindParam(":cpi", $postId);

        if ($this->stmt->execute()) {
            return true;
        }

        return false;
    }

    public function removeReaction($userId, $postId) {
        $this->conn = Connection::connect();

        $sql = "DELETE FROM community_post_react WHERE user_id = :ui AND community_post_id = :cpi";
        $this->stmt = $this->conn->prepare($sql);
        $this->stmt->bindParam(":ui", $userId);
        $this->stmt->bindParam(":cpi", $postId);

        if ($this->stmt->execute()) {
            return true;
        }

        return false;
    }

    public function getReactions($postId) {
        $this->conn = Connection::connect();

        $sql = "SELECT user_id FROM community_post_react WHERE community_post_id = :pi";
        $this->stmt = $this->conn->prepare($sql);
        $this->stmt->bindParam(":pi", $postId);
        $this->stmt->execute();
        $row = $this->stmt->fetchAll(PDO::FETCH_ASSOC);

        if ($row) {
            return $row;
        }

        return [];
    }

    public function addContactMessage($name, $email, $subject, $message) {
        $this->conn = Connection::connect();

        $sql = "INSERT INTO contact_messages (name, email, subject, message, created_at) VALUES (:na, :em, :sb, :ms, NOW())";
        $this->stmt = $this->conn->prepare($sql);
        $this->stmt->bindParam(":na", $name);
        $this->stmt->bindParam(":em", $email);
        $this->stmt->bindParam(":sb", $subject);
        $this->stmt->bindParam(":ms", $message);

        if ($this->stmt->execute()) {
            return true;
        }

        return false;
    }
}
