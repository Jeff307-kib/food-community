<?php
session_start();
include_once('../models/Cookbook.php');
include_once('../models/User.php');

class CookbookController
{
    private $cookbook, $user;

    public function __construct()
    {
        $this->cookbook = new Cookbook();
        $this->user = new User();
    }

    function getCookbookPosts()
    {
        try {
            $posts = $this->cookbook->getCookBookPosts();

            foreach ($posts as $key => $post) {
                $user = $this->user->fetchUserById($post['user_id']);

                unset($posts[$key]['user_id']);
                $posts[$key]['user'] = $user;

                $comments = $this->cookbook->getComments($post['id']);

                foreach ($comments as $index => $comment) {
                    $commentUser = $this->user->fetchUserById($comment['user_id']);

                    unset($comments[$index]['user_id']);
                    $comments[$index]['user'] = $commentUser;
                }
                $posts[$key]['comments'] = $comments;

                $reactions = $this->cookbook->getReactions($post['id']);
                $posts[$key]['reactions'] = $reactions;
            }

            echo json_encode([
                'success' => true,
                'message' => 'Recipes Fetched Successfully!',
                'data' => $posts,
            ]);
        } catch (Exception $e) {
            http_response_code(500);
            echo json_encode(['error' => 'Unexpected Error occured: ' . $e->getMessage()]);
        }
    }

    function addCookbookPost()
    {

        if (!isset($_POST['title']) || !isset($_POST['content']) || !isset($_POST['postType'])) {
            http_response_code(400);
            echo json_encode(['error' => "Missing Requried Values!"]);
            return;
        }

        try {
            $title = $_POST['title'];
            $content = $_POST['content'];
            $postType = $_POST['postType'];
            $userId = $_SESSION['userId'];

            if ($this->cookbook->addCookBookPost($userId, $title, $content, $postType));

            echo json_encode([
                'success' => true,
                'message' => "Post added successfully!",
            ]);
        } catch (Exception $e) {
            http_response_code(500);
            echo json_encode(['error' => 'Unexpected Error occured: ' . $e->getMessage()]);
        }
    }

    function updatePost()
    {
        if (!isset($_POST['postId'])) {
            http_response_code(400);
            echo json_encode(['error' => 'Missing Post Id!']);
            return;
        }

        if (!isset($_POST['title']) || !isset($_POST['content']) || !isset($_POST['postType'])) {
            http_response_code(400);
            echo json_encode(['error' => 'Missing Required Fields!']);
            return;
        }

        try {
            $postId = $_POST['postId'];
            $title = $_POST['title'];
            $content = $_POST['content'];
            $postType = $_POST['postType'];

            $this->cookbook->updatePost($postId, $title, $content, $postType);

            echo json_encode([
                'success' => true,
                'message' => 'Post Updated Successfully!',
            ]);
        } catch (Exception $e) {
            http_response_code(500);
            echo json_encode(['error' => 'Unexpected Error occured: ' . $e->getMessage()]);
        }
    }

    function deletePost()
    {
        $data = json_decode(file_get_contents("php://input"), true);

        if (empty($data['postId'])) {
            http_response_code(400);
            echo json_encode(['error' => 'Missing Post Id!']);
            return;
        }

        try {
            $postId = $data['postId'];

            $this->cookbook->deletePost($postId);

            echo json_encode([
                'success' => true,
                'message' => 'Post deleted successfully!',
            ]);
        } catch (Exception $e) {
            http_response_code(500);
            echo json_encode(['error' => 'Unexpected Error occured: ' . $e->getMessage()]);
        }
    }

    function getCookbookPostByPost()
    {
        if (!isset($_GET['postId'])) {
            http_response_code(400);
            echo json_encode(['error' => 'Missing Post Id!']);
            return;
        }

        try {
            $postId = $_GET['postId'];

            $post = $this->cookbook->getPostById($postId);

            $user = $this->user->fetchUserById($post['user_id']);
            $comments = $this->cookbook->getComments($postId);

            unset($post['user_id']);
            $post['user'] = $user;


            foreach ($comments as $index => $comment) {
                $commentUser = $this->user->fetchUserById($comment['user_id']);
                unset($comments[$index]['user_id']);
                $comments[$index]['user'] = $commentUser;
            }

            $post['comments'] = $comments;

            //reactions
            $reactions = $this->cookbook->getReactions($postId);
            $post['reactions'] = $reactions;

            echo json_encode([
                'success' => true,
                'message' => "Post fetched Successfully!",
                'data' => $post,
            ]);
        } catch (Exception $e) {
            http_response_code(500);
            echo json_encode(['error' => 'Unexpected Error occured: ' . $e->getMessage()]);
        }
    }

    function getCulinaryResources()
    {
        try {
            $resources = $this->cookbook->getResources("Culinary");

            echo json_encode([
                'success' => true,
                'message' => 'Resources Fetched Successfully!',
                'data' => $resources,
            ]);
        } catch (Exception $e) {
            http_response_code(500);
            echo json_encode(['error' => 'Unexpected Error occured: ' . $e->getMessage()]);
        }
    }

    function getEducationalResources()
    {
        try {
            $resources = $this->cookbook->getResources("Educational");

            echo json_encode([
                'success' => true,
                'message' => 'Resources Fetched Successfully!',
                'data' => $resources,
            ]);
        } catch (Exception $e) {
            http_response_code(500);
            echo json_encode(['error' => 'Unexpected Error occured: ' . $e->getMessage()]);
        }
    }

    function getCulinaryResourceById()
    {
        if (!isset($_GET['resourceId'])) {
            http_response_code(400);
            echo json_encode(['error' => 'Missing Post Id!']);
            return;
        }

        try {
            $resourceId = $_GET['resourceId'];

            $resource = $this->cookbook->getCulinaryResourceById($resourceId);

            echo json_encode([
                'success' => true,
                'message' => "Resource fetched Successfully!",
                'data' => $resource,
            ]);
        } catch (Exception $e) {
            http_response_code(500);
            echo json_encode(['error' => 'Unexpected Error occured: ' . $e->getMessage()]);
        }
    }

    function addComment()
    {
        if (empty($_POST['postId']) || empty($_POST['comment'])) {
            http_response_code(400);
            echo json_encode(['error' => 'Missing Requred Fields!']);
            return;
        }

        try {
            $userId = $_SESSION['userId'];
            $postId = $_POST['postId'];
            $comment = $_POST['comment'];

            $this->cookbook->addComment($userId, $postId, $comment);

            echo json_encode([
                'success' => true,
                'message' => 'Comment Added Successfully!',
            ]);
        } catch (Exception $e) {
            http_response_code(500);
            echo json_encode(['error' => 'Unexpected Error occured: ' . $e->getMessage()]);
        }
    }

    function getComments()
    {
        if (empty($_GET['postId'])) {
            http_response_code(400);
            echo json_encode(['error' => "Missing post Id!"]);
            return;
        }

        try {
            $postId = $_GET['postId'];

            $comments = $this->cookbook->getComments($postId);

            foreach ($comments as $index => $comment) {
                $user = $this->user->fetchUserById($comment['user_id']);

                unset($comments[$index]['user_id']);
                $comments[$index]['user'] = $user;
            }

            echo json_encode([
                'success' => true,
                'message' => "Comments Fetched Successfully!",
                'data' => $comments,
            ]);
        } catch (Exception $e) {
            http_response_code(500);
            echo json_encode(['error' => 'Unexpected Error occured: ' . $e->getMessage()]);
        }
    }

    function editComment()
    {
        if (empty($_POST['comment']) || empty($_POST['comment_id'])) {
            http_response_code(400);
            echo json_encode(['error' => "Missing requreid fields!"]);
            return;
        }

        try {
            $comment = $_POST['comment'];
            $commentId = $_POST['comment_id'];

            $this->cookbook->editComment($comment, $commentId);

            echo json_encode([
                'success' => true,
                'message' => 'Comment Updated Successfully!',
            ]);
        } catch (Exception $e) {
            http_response_code(500);
            echo json_encode(['error' => 'Unexpected Error occured: ' . $e->getMessage()]);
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

            $this->cookbook->deleteComment($commentId);

            echo json_encode([
                'success' => true,
                'message' => 'Comment Deleted Successfully!',
            ]);
        } catch (Exception $e) {
            http_response_code(500);
            echo json_encode(['error' => 'Unexpected Error occured: ' . $e->getMessage()]);
        }
    }

    function giveReaction()
    {
        if (empty($_POST['postId'])) {
            http_response_code(400);
            echo json_encode(['error' => 'Missing Post Id!']);
            return;
        }

        try {
            $userId = $_SESSION['userId'];
            $postId = $_POST['postId'];

            $this->cookbook->giveReaction($userId, $postId);

            echo json_encode([
                'success' => true,
                'message' => 'Reaction added successfully!',
            ]);
        } catch (Exception $e) {
            http_response_code(500);
            echo json_encode(['error' => 'Unexpected Error occured: ' . $e->getMessage()]);
        }
    }

    function removeReaction()
    {
        if (empty($_POST['postId'])) {
            http_response_code(400);
            echo json_encode(['error' => 'Missing Post Id!']);
            return;
        }

        try {
            $userId = $_SESSION['userId'];
            $postId = $_POST['postId'];

            $this->cookbook->removeReaction($userId, $postId);

            echo json_encode([
                'success' => true,
                'message' => 'Reaction removed successfully!',
            ]);
        } catch (Exception $e) {
            http_response_code(500);
            echo json_encode(['error' => 'Unexpected Error occured: ' . $e->getMessage()]);
        }
    }

    function addContactMessage()
    {
        if (empty($_POST['name']) || empty($_POST['email']) || empty($_POST['subject']) || empty($_POST['message'])) {
            http_response_code(400);
            echo json_encode(['error' => 'Missing Requried Fields!']);
            return;
        }

        try {
            $name = $_POST['name'];
            $email = $_POST['email'];
            $subject = $_POST['subject'];
            $message = $_POST['message'];

            $this->cookbook->addContactMessage($name, $email, $subject, $message);

            echo json_encode([
                'success' => true,
                'message' => 'Message sent successfully!',
            ]);
        } catch (Exception $e) {
            http_response_code(500);
            echo json_encode(['error' => 'Unexpected Error occured: ' . $e->getMessage()]);
        }
    }
}
