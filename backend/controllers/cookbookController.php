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
                $posts[$key]['comments'] = $comments;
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

    function deletePost() {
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
}
