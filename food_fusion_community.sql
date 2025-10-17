-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Oct 17, 2025 at 04:17 PM
-- Server version: 10.4.32-MariaDB
-- PHP Version: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `food_fusion_community`
--

-- --------------------------------------------------------

--
-- Table structure for table `community_posts`
--

CREATE TABLE `community_posts` (
  `id` int(11) NOT NULL,
  `user_id` int(11) NOT NULL,
  `title` varchar(255) NOT NULL,
  `content` text NOT NULL,
  `created_at` datetime NOT NULL,
  `updated_at` datetime NOT NULL,
  `post_type` enum('Tip','Experience','Question') NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `community_posts`
--

INSERT INTO `community_posts` (`id`, `user_id`, `title`, `content`, `created_at`, `updated_at`, `post_type`) VALUES
(4, 8, 'Cooking Tip', 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Quidem qui quod ullam tenetur praesentium ratione doloribus, sequi error? Quas impedit odio laboriosam repellat voluptas perferendis beatae officiis magnam nam reiciendis?', '2025-10-04 15:38:22', '2025-10-04 15:38:22', 'Tip'),
(5, 8, 'Experience of my cooking journey ', 'Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry\'s standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.\r\n\r\n', '2025-10-04 15:44:31', '2025-10-04 15:44:31', 'Experience'),
(6, 8, 'How to make Pasta tastier?', 'blah blah blah...\r\n', '2025-10-08 12:13:40', '2025-10-08 12:13:57', 'Question'),
(9, 14, 'My First Try at Homemade Chicken Shawarma — Totally Worth the Effort!', 'I finally decided to take on a Middle Eastern classic — Chicken Shawarma — and wow, what an experience! The marination alone made my kitchen smell incredible: cumin, coriander, paprika, and lemon all blending together perfectly.\r\n\r\nCooking it was surprisingly straightforward, but the magic happened once I grilled the chicken — smoky, juicy, and full of flavor. The garlic yogurt sauce tied everything together beautifully (though I may have added a little extra garlic... no regrets 😂).\r\n\r\nWrapped it all up in warm pita bread with onions, tomatoes, and parsley — and honestly, it tasted better than takeout. Definitely a recipe I’ll make again!\r\n\r\nIf anyone’s hesitating to try making shawarma at home — do it. It’s easier than it looks and 100% satisfying. 🌯🔥', '2025-10-14 12:58:02', '2025-10-14 12:58:02', 'Experience');

-- --------------------------------------------------------

--
-- Table structure for table `community_post_comment`
--

CREATE TABLE `community_post_comment` (
  `id` int(11) NOT NULL,
  `user_id` int(11) NOT NULL,
  `community_post_id` int(11) NOT NULL,
  `comment` text NOT NULL,
  `created_at` datetime NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `community_post_comment`
--

INSERT INTO `community_post_comment` (`id`, `user_id`, `community_post_id`, `comment`, `created_at`) VALUES
(1, 8, 4, 'This is comment. I don\'t think so mate.', '2025-10-08 18:38:48'),
(3, 9, 4, 'Wow ', '2025-10-09 09:45:45'),
(4, 8, 5, 'One', '2025-10-09 11:22:42'),
(5, 14, 4, 'Can you tell me more about it, please?', '2025-10-14 12:59:20');

-- --------------------------------------------------------

--
-- Table structure for table `community_post_react`
--

CREATE TABLE `community_post_react` (
  `id` int(11) NOT NULL,
  `user_id` int(11) NOT NULL,
  `community_post_id` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `community_post_react`
--

INSERT INTO `community_post_react` (`id`, `user_id`, `community_post_id`) VALUES
(3, 9, 4),
(10, 9, 6),
(11, 9, 5),
(12, 9, 4),
(22, 14, 4);

-- --------------------------------------------------------

--
-- Table structure for table `contact_messages`
--

CREATE TABLE `contact_messages` (
  `id` int(11) NOT NULL,
  `name` varchar(255) NOT NULL,
  `email` varchar(255) NOT NULL,
  `subject` varchar(255) NOT NULL,
  `message` text NOT NULL,
  `created_at` datetime NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `contact_messages`
--

INSERT INTO `contact_messages` (`id`, `name`, `email`, `subject`, `message`, `created_at`) VALUES
(1, 'Sai', 'wunna@gmail.com', 'tag', 'add more tag', '2025-10-10 00:11:34'),
(5, 'John', 'd', 'ddddd', 'ddddd', '2025-10-11 12:18:25'),
(6, 'Sai', 'sai@gmail.com', 'Add more Tags and Cuisine Types', 'I want you guys to add more of the tags like drink and beverages. And also more cuisine types. Those are very necessary. I want you guys to do that ASAP.', '2025-10-14 13:18:02');

-- --------------------------------------------------------

--
-- Table structure for table `cuisines`
--

CREATE TABLE `cuisines` (
  `id` int(11) NOT NULL,
  `name` varchar(255) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `cuisines`
--

INSERT INTO `cuisines` (`id`, `name`) VALUES
(1, 'Italian'),
(2, 'Chinese'),
(3, 'Indian'),
(4, 'Japanese'),
(5, 'Burmese'),
(6, 'Thai'),
(7, 'American'),
(8, 'French'),
(9, 'Mexican'),
(10, 'Mediterranean'),
(11, 'Middle Eastern'),
(12, 'Korean'),
(13, 'African'),
(14, 'Spanish'),
(15, 'Other'),
(16, 'British');

-- --------------------------------------------------------

--
-- Table structure for table `favorite_recipes`
--

CREATE TABLE `favorite_recipes` (
  `id` int(11) NOT NULL,
  `user_id` int(11) NOT NULL,
  `recipe_id` int(11) NOT NULL,
  `created_at` datetime NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `favorite_recipes`
--

INSERT INTO `favorite_recipes` (`id`, `user_id`, `recipe_id`, `created_at`) VALUES
(9, 8, 9, '2025-10-08 12:22:25'),
(11, 8, 8, '2025-10-11 15:17:20');

-- --------------------------------------------------------

--
-- Table structure for table `recipes`
--

CREATE TABLE `recipes` (
  `id` int(11) NOT NULL,
  `user_id` int(11) NOT NULL,
  `cuisine_id` int(11) NOT NULL,
  `title` varchar(255) NOT NULL,
  `description` varchar(255) NOT NULL,
  `cook_time` float NOT NULL,
  `difficulty` enum('Easy','Medium','Hard') NOT NULL,
  `vegan` tinyint(1) NOT NULL,
  `servings` int(11) NOT NULL,
  `ingredients` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin NOT NULL CHECK (json_valid(`ingredients`)),
  `steps` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin NOT NULL CHECK (json_valid(`steps`)),
  `notes` text NOT NULL,
  `image_url` varchar(255) NOT NULL,
  `created_at` datetime NOT NULL,
  `updated_at` datetime NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `recipes`
--

INSERT INTO `recipes` (`id`, `user_id`, `cuisine_id`, `title`, `description`, `cook_time`, `difficulty`, `vegan`, `servings`, `ingredients`, `steps`, `notes`, `image_url`, `created_at`, `updated_at`) VALUES
(7, 8, 1, 'Classic Carbonara', 'Creamy Pasta for your taste.', 45, 'Medium', 0, 1, '[{\"name\":\"Spaghetti \",\"quantity\":\"1 pack\"},{\"name\":\"Guanciale \",\"quantity\":\"half a block\"},{\"name\":\"Heavy Cream\",\"quantity\":\"One Cup\"},{\"name\":\"Parmesan \",\"quantity\":\"A generous amount\"},{\"name\":\"Black Pepper\",\"quantity\":\"1 tsp\"},{\"name\":\"Salt\",\"quantity\":\"2 tsp\"}]', '[\"Prepare the Guanciale\",\"Fry the Guanciale\",\"Boil the spaghetti about 7 minutes\",\"Then, put the pan to low heat \",\"Mix the Spaghetti with guanciale\",\"Add salt, pepper, cream and then shred the parmesan \"]', 'You could use bacon if you do not have guanciale.', 'uploads/recipes/68cea312ec4555.20034589.jpg', '2025-09-20 19:20:27', '2025-09-20 19:20:27'),
(8, 8, 4, 'Chicken Katsu (Fried Chicken)', 'This is the easiest friend chicken version.', 45, 'Easy', 0, 2, '[{\"name\":\"Chick Breat\",\"quantity\":\"1 piece\"},{\"name\":\"Salt\",\"quantity\":\"1 tsp\"},{\"name\":\"Pepper\",\"quantity\":\"1 tsp\"},{\"name\":\"Breadcrumbs\",\"quantity\":\"A generous amount\"},{\"name\":\"egg\",\"quantity\":\"1\"}]', '[\"Slice the chicken into two piece \",\"Pound the chicken\",\"Season the chicken well with salt and pepper\",\"Left the chicken about 10 to 15 minutes\",\"Then soak the chicken with flour\",\"Soak in the egg\",\"Stick with Breadcrumgs\",\"Fired each about 10 minutes\"]', 'You can make Japanese Curry to eat along with.', 'uploads/recipes/68cecd845c8148.74552035.jpg', '2025-09-20 22:21:32', '2025-09-25 09:32:48'),
(9, 9, 15, 'Sunny Side Up (Fried Egg)', 'This egg is the best.', 7, 'Easy', 0, 1, '[{\"name\":\"Egg\",\"quantity\":\"1\"},{\"name\":\"Oil\",\"quantity\":\"1 cup\"},{\"name\":\"Salt\",\"quantity\":\"tsp\"},{\"name\":\"black pepper\",\"quantity\":\"1tsp\"}]', '[\"Heat the pan\",\"Put the oil in\",\"fry the egg with low heat\",\"season the egg\",\"eat the egg\"]', 'You can make as many as you want', 'uploads/recipes/68cf9f53bb94b7.33501470.jpg', '2025-09-21 13:16:43', '2025-09-21 13:17:01'),
(10, 8, 1, 'Pizza', 'You can make pizza.', 45, 'Medium', 0, 3, '[{\"name\":\"Flour\",\"quantity\":\"2 cup\"},{\"name\":\"Tomato sauce\",\"quantity\":\"2 cup\"}]', '[\"Knead the dough\",\"Spread Sauce\"]', 'You can add any meat if you want.', 'uploads/recipes/68d2438ae7f122.32349617.jpg', '2025-09-23 13:21:54', '2025-09-23 13:22:08'),
(11, 8, 4, 'Chicken Miso Ramen', 'A warm and savory Japanese noodle soup featuring tender chicken, umami-rich miso broth, and chewy ramen noodles topped with a soft-boiled egg and fresh vegetables. Perfect for a cozy night in or when you want that restaurant-quality comfort in your own ki', 35, 'Medium', 0, 2, '[{\"name\":\"Chicken Stock\",\"quantity\":\"4 Cups\"},{\"name\":\"Miso Paste\",\"quantity\":\"2 tbsp\"},{\"name\":\"Soy Sauce\",\"quantity\":\"1 tbsp\"},{\"name\":\"Mirin\",\"quantity\":\"1 tbsp\"},{\"name\":\"Sesame Oil\",\"quantity\":\"1tbsp\"},{\"name\":\"Minced Garlic\",\"quantity\":\"1 Clove\"},{\"name\":\"Grated Ginger\",\"quantity\":\"1tsp\"},{\"name\":\"Boneless Chicken Thighs\",\"quantity\":\"2\"},{\"name\":\"Salt and Pepper\",\"quantity\":\"To Taste\"},{\"name\":\"Oil\",\"quantity\":\"1 tsp\"},{\"name\":\"Ramen Noodles\",\"quantity\":\"2 portions(150g each)\"},{\"name\":\"Soft-boiled eggs\",\"quantity\":\"2\"},{\"name\":\"Corn Kernels\",\"quantity\":\"1/2 Cup\"},{\"name\":\"Sliced Mushrooms (sliced)\",\"quantity\":\"1/2 Cup\"},{\"name\":\"Green Onions (Chopped)\",\"quantity\":\"1/2 Cup\"},{\"name\":\"Nori (seaweed)\",\"quantity\":\"1 Sheet\"},{\"name\":\"Chili oil\",\"quantity\":\"As Desired\"},{\"name\":\"Sesame Seeds\",\"quantity\":\"As Desired\"},{\"name\":\"Bean Sprouts\",\"quantity\":\"As Desired\"}]', '[\"Season the chicken with salt and pepper.\",\"Heat oil in a pan and sear the chicken on both sides until golden.\",\"Add a splash of chicken stock and cover for 5–7 minutes until cooked through. Slice into strips.\",\"In a pot, heat sesame oil and sauté garlic and ginger until fragrant.\",\"Add chicken stock, miso paste, soy sauce, and mirin. Stir until the miso dissolves completely.\",\"Simmer gently for 10 minutes — don’t boil, or the miso’s flavor will flatten.\",\"In a separate pot, cook ramen noodles according to package instructions. Drain and set aside.\",\"Divide noodles between two bowls.\",\"Pour hot broth over the noodles.\",\"Add sliced chicken, soft-boiled egg halves, mushrooms, corn, and green onions.\",\"Garnish with nori strips and optional toppings.\"]', 'Mirin is optional for a bit of sweetness.\r\nChicken breasts can be used instead of thighs. \r\nChili oil, sesame seeds and bean sprouts are optional toppings. It\'s ok to not have those ingredients.', 'uploads/recipes/68e7b38d58aa58.41828919.jpg', '2025-10-09 19:37:25', '2025-10-09 19:37:25'),
(12, 11, 15, 'Chocolate Avocado Mousse', 'A rich and creamy chocolate dessert made entirely from plant-based ingredients. Avocados provide a silky texture, while cocoa and a touch of sweetener make it decadently chocolaty. Perfect for a quick vegan dessert that feels gourmet.', 40, 'Medium', 0, 3, '[{\"name\":\"Avocado (ripe)\",\"quantity\":\"1 large\"},{\"name\":\"Unsweetened Cocoa Powder\",\"quantity\":\"3 tbsp\"},{\"name\":\"Maple Syrup\",\"quantity\":\"3-4 tbsp (adjust to taste)\"},{\"name\":\"Vanilla Extract\",\"quantity\":\"1 tsp\"},{\"name\":\"Plant-based milk (almon, oat, soy - to adjust consistency)\",\"quantity\":\"2-3 tbsp\"},{\"name\":\"Salt \",\"quantity\":\"A pinch\"},{\"name\":\"Fresh Berries\",\"quantity\":\"Optional for toppings\"},{\"name\":\"Coconut whipped cream \",\"quantity\":\"Optional for toppings\"},{\"name\":\"Shaved Dark Chocolate or Cocoa nibs\",\"quantity\":\"Optional for toppings\"}]', '[\"Cut the avocado in half, remove the pit, and scoop the flesh into a blender or food processor.\",\"Add cocoa powder, maple syrup, vanilla extract, salt, and 2–3 tbsp plant-based milk to the blender.\",\"Blend until smooth and creamy. Adjust sweetness or milk for desired consistency.\",\"Transfer mousse to serving cups or bowls.\",\"Refrigerate for at least 20–30 minutes to firm up.\",\"Top with fresh berries, coconut whipped cream, or shaved chocolate before serving.\"]', 'Total prep + chilling time: ~30–40 minutes.\r\nUse a very ripe avocado for the smoothest texture.\r\nIf you like it extra rich, add a small square of melted vegan dark chocolate while blending.\r\nKeeps well in the fridge for up to 2 days.', 'uploads/recipes/68e7b796ba6e88.11996815.jpg', '2025-10-09 19:54:38', '2025-10-09 19:54:38'),
(13, 11, 16, 'Beef Wellington', 'A show-stopping centerpiece dish featuring a tender beef fillet encased in a savory mushroom duxelles and puff pastry. Crispy on the outside, juicy and pink inside — a true test of precision, timing, and skill. Perfect for impressing your community!', 70, 'Hard', 0, 3, '[{\"name\":\"Center-cut Beef Fillet (tenderloin)\",\"quantity\":\"400-500g\"},{\"name\":\"Salt and Pepper \",\"quantity\":\"To Taste\"},{\"name\":\"Olive Oil\",\"quantity\":\"2 tbsp\"},{\"name\":\"Dijon Mustard\",\"quantity\":\"1 tsp\"},{\"name\":\"Mushrooms (button or cremini)\",\"quantity\":\"250g (Finely chopped)\"},{\"name\":\"Small Shallot (minced)\",\"quantity\":\"1\"},{\"name\":\"Garlic (minced)\",\"quantity\":\"1 clove\"},{\"name\":\"Thyme Leaves\",\"quantity\":\"1 tsp\"},{\"name\":\"Prosciutto\",\"quantity\":\"6-8 slices\"},{\"name\":\"Puff Pastry\",\"quantity\":\"1 sheet (enought to wrapp the fillet)\"},{\"name\":\"Egg (beaten, for egg wash)\",\"quantity\":\"1\"},{\"name\":\"Flour \",\"quantity\":\"For dusting\"}]', '[\"Season beef fillet with salt and pepper.\",\"Heat olive oil in a pan over high heat. Sear the fillet on all sides until browned (about 2–3 minutes per side).\",\"Brush fillet with Dijon mustard and let rest for 10 minutes.\",\"Heat olive oil in a pan over medium heat.\",\"Sauté shallots and garlic until fragrant.\",\"Add finely chopped mushrooms and thyme. Cook until all moisture evaporates. Season with salt and pepper. Cool slightly.\",\"Lay prosciutto slices on a sheet of cling film. Spread mushroom duxelles evenly over prosciutto.\",\"Place beef fillet on top and carefully roll using the cling film. Chill in fridge for 10 minutes to set shape.\",\"Roll out puff pastry and wrap the beef roll completely. Seal edges and brush with beaten egg.\",\"Preheat oven to 200°C (390°F).\",\"Place Wellington on a baking tray and brush with more egg wash.\",\"Bake for 25–30 minutes until pastry is golden.\",\"Let rest for 5–10 minutes before slicing.\"]', 'Total time: ~1 hour 15 minutes (including resting/chilling)\r\n\r\nUse a meat thermometer: 50–52°C for medium-rare.\r\n\r\nDon’t rush the mushroom duxelles — drying them out is key to avoid soggy pastry.\r\n\r\nChilling before wrapping in puff pastry keeps the shape tight.', 'uploads/recipes/68e7ba3a0912f3.82936245.jpg', '2025-10-09 20:05:54', '2025-10-09 20:05:54'),
(14, 9, 2, 'Stir-Fried Garlic Bok Choy with Tofu', 'A quick and healthy Chinese stir-fry featuring tender bok choy, crispy tofu, and aromatic garlic. Light, flavorful, and perfect as a side or main with rice.', 15, 'Easy', 0, 2, '[{\"name\":\"Firm Tofu\",\"quantity\":\"200g (cubed)\"},{\"name\":\"Bok Choy\",\"quantity\":\"1 bunch (about 300g)\"},{\"name\":\"Garlic (minced) \",\"quantity\":\"2 clove\"},{\"name\":\"Soy Sauce\",\"quantity\":\"1tbsp\"},{\"name\":\"Sesame Oil\",\"quantity\":\"1 tsp\"},{\"name\":\"Vegetable Oil\",\"quantity\":\"1 tbsp\"},{\"name\":\"Salt and Pepper\",\"quantity\":\"To Taste\"},{\"name\":\"Chili Flakes or sliced chili for heat\",\"quantity\":\"Optional\"}]', '[\"Pat tofu dry.\",\"Heat vegetable oil in a pan over medium-high heat.\",\"Fry tofu cubes until golden on all sides. Remove and set aside.\",\"In the same pan, add a bit more oil if needed.\",\"Sauté garlic until fragrant.\",\"Add bok choy and stir-fry until just tender, 2–3 minutes.\",\"Return tofu to the pan.\",\"Add soy sauce, sesame oil, salt, and pepper. Toss gently to combine.\",\"Optional: sprinkle chili flakes for a little heat.\"]', 'Total cooking time: ~10–15 minutes\r\n\r\nDon’t overcook bok choy — it should remain slightly crisp.\r\n\r\nFirm tofu works best; silken tofu will fall apart.\r\n\r\nServe immediately with steamed rice or noodles.', 'uploads/recipes/68e7c096721187.41497486.jpg', '2025-10-09 20:33:02', '2025-10-09 20:33:02'),
(15, 9, 2, 'Peking Duck', 'Peking Duck is a traditional Chinese dish known for its crispy skin, tender meat, and rich aroma. Served with pancakes, hoisin sauce, and scallions, it’s a celebratory dish that showcases the mastery of roasting and flavor layering.', 150, 'Hard', 0, 4, '[{\"name\":\"Whole Duck\",\"quantity\":\"2–2.5 kg\"},{\"name\":\"Maltose Or Honey\",\"quantity\":\"2 Tbsp\"},{\"name\":\"Chinese Five-Spice Powder\",\"quantity\":\"2 Tbsp\"},{\"name\":\"Salt\",\"quantity\":\"1 Tsp\"},{\"name\":\"Rice Vinegar\",\"quantity\":\"2–3 Tbsp\"},{\"name\":\"Soy Sauce\",\"quantity\":\"2–3 Tbsp\"},{\"name\":\"Scallions, Sliced For Garnish\",\"quantity\":\"1 Bunch\"},{\"name\":\"Cucumber, Julienned For Garnish\",\"quantity\":\"1\"},{\"name\":\"Chinese Pancakes (Store-Bought Or Homemade)\",\"quantity\":\"10–12\"},{\"name\":\"Hoisin Sauce\",\"quantity\":\"For Serving\"}]', '[\"Mix five-spice powder and salt. Rub over the duck inside and out.\",\"Brush skin with maltose or honey mixed with a little warm water.\",\"Hang or place duck in a well-ventilated spot (or in front of a fan) to dry overnight. This helps achieve the signature crispy skin.\",\"Preheat oven to 180°C (350°F).\",\"Place duck on a rack in a roasting pan.\",\"Roast for ~1 hour, basting occasionally with the honey/maltose glaze.\",\"Increase oven to 220°C (430°F) for the last 10–15 minutes to crisp the skin.\",\"Warm pancakes according to package instructions.\",\"Slice scallions and cucumber.\",\"Carve crispy duck slices.\",\"Serve with pancakes, hoisin sauce, and garnishes.\",\"Diners assemble their own rolls with duck, sauce, and vegetables.\"]', 'Total time: ~2–2.5 hours (excluding overnight drying)\r\n\r\nDrying the skin overnight is key for crispiness.\r\n\r\nA small torch can be used to crisp the skin further if needed.\r\n\r\nThis dish is as much about presentation as flavor — slicing thinly is crucial.', 'uploads/recipes/68e7c1bab494e4.44038810.jpg', '2025-10-09 20:37:54', '2025-10-09 20:37:54'),
(16, 14, 11, 'Chicken Shawarma with Garlic Yogurt Sauce', 'A classic Middle Eastern dish made of marinated chicken cooked to perfection and served with a tangy garlic yogurt sauce inside soft pita bread. Bursting with spices and flavor, it’s a street-food favorite turned gourmet experience.', 40, 'Medium', 0, 3, '[{\"name\":\"Boneless Chicken Thighs (Or Breasts)\",\"quantity\":\"500g\"},{\"name\":\"Olive Oil\",\"quantity\":\"4 Tbsp\"},{\"name\":\"Ground Cumin\",\"quantity\":\"1 Tsp\"},{\"name\":\"Ground Coriander\",\"quantity\":\"1 Tsp\"},{\"name\":\"Paprika\",\"quantity\":\"1 Tsp\"},{\"name\":\"Turmeric\",\"quantity\":\"½ Tsp\"},{\"name\":\"Ground Cinnamon\",\"quantity\":\"½ Tsp\"},{\"name\":\"Garlic, Minced\",\"quantity\":\"3 Cloves\"},{\"name\":\"Juice Of Lemon\",\"quantity\":\"2\"},{\"name\":\"Salt And Pepper\",\"quantity\":\"To Taste\"},{\"name\":\"Plain Greek Yogurt (Or Vegan Yogurt Alternative)\",\"quantity\":\"½ Cup\"},{\"name\":\"Pita Breads Or Flatbreads\",\"quantity\":\"3–4\"},{\"name\":\"Small Red Onion, Sliced\",\"quantity\":\"1\"},{\"name\":\"Tomato, Diced\",\"quantity\":\"1\"},{\"name\":\"Fresh Parsley, Chopped\",\"quantity\":\"As Wanted\"},{\"name\":\"Pickles Or Tahini Drizzle\",\"quantity\":\"Optional\"}]', '[\"Marinate The Chicken (15 Minutes + 1–2 Hours Resting):\",\"Combine olive oil, lemon juice, garlic, and all spices in a bowl.\",\"Add chicken and coat well.\",\"Cover and refrigerate for at least 1 hour (up to overnight).\",\"Cook The Chicken (10–15 Minutes):\",\"Heat a grill pan or skillet over medium-high heat.\",\"Cook chicken 5–7 minutes per side until golden and fully cooked.\",\"Rest for 5 minutes, then slice thinly.\",\"Prepare The Garlic Yogurt Sauce (5 Minutes):\",\"Mix yogurt, garlic, lemon juice, olive oil, and salt. Chill until serving.\",\"Assemble The Shawarma (5 Minutes):\",\"Warm pita bread.\",\"Add sliced chicken, sauce, onion, tomato, and parsley.\",\"Wrap and serve immediately.\"]', 'Total Time: ~30–40 Minutes (Plus Marination)\r\n\r\nFor a smokier flavor, grill the chicken over charcoal.\r\n\r\nCan substitute chicken with lamb, beef, or tofu for variation.\r\n\r\nServe with fries or salad for a complete meal.', 'uploads/recipes/68ede6c499abb9.82929676.jpg', '2025-10-14 12:29:32', '2025-10-14 12:29:32');

-- --------------------------------------------------------

--
-- Table structure for table `recipe_comments`
--

CREATE TABLE `recipe_comments` (
  `id` int(11) NOT NULL,
  `recipe_id` int(11) NOT NULL,
  `user_id` int(11) NOT NULL,
  `comment` text NOT NULL,
  `created_at` datetime NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `recipe_comments`
--

INSERT INTO `recipe_comments` (`id`, `recipe_id`, `user_id`, `comment`, `created_at`) VALUES
(1, 8, 8, 'This is the first comment for recipes. ', '2025-09-26 10:46:08'),
(2, 8, 8, 'This is the second comment. Testing if it would re-render or not.', '2025-09-26 11:04:21'),
(3, 8, 9, 'Wow, nice Recipe, mate!', '2025-09-26 11:05:09'),
(4, 9, 8, 'I Love Egg!', '2025-09-26 21:07:35'),
(5, 8, 8, 'Good', '2025-10-01 12:49:08'),
(6, 9, 8, 'Great', '2025-10-01 12:49:29'),
(8, 8, 8, 'This is new comment', '2025-10-08 12:24:16'),
(9, 15, 14, 'Your Recipe is very Legit. Thanks a lot. I\'ve tried that recipe with my family this weekend.', '2025-10-14 12:45:31');

-- --------------------------------------------------------

--
-- Table structure for table `recipe_ratings`
--

CREATE TABLE `recipe_ratings` (
  `id` int(11) NOT NULL,
  `recipe_id` int(11) NOT NULL,
  `user_id` int(11) NOT NULL,
  `rating` int(11) NOT NULL,
  `created_at` datetime NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `recipe_ratings`
--

INSERT INTO `recipe_ratings` (`id`, `recipe_id`, `user_id`, `rating`, `created_at`) VALUES
(8, 7, 8, 3, '2025-09-25 11:23:56'),
(10, 9, 8, 5, '2025-10-08 12:46:36'),
(11, 7, 9, 5, '2025-09-25 11:25:05'),
(12, 9, 9, 1, '2025-09-25 11:27:15'),
(18, 15, 14, 4, '2025-10-14 12:44:09');

-- --------------------------------------------------------

--
-- Table structure for table `recipe_tags`
--

CREATE TABLE `recipe_tags` (
  `id` int(11) NOT NULL,
  `recipe_id` int(11) NOT NULL,
  `tag_id` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `recipe_tags`
--

INSERT INTO `recipe_tags` (`id`, `recipe_id`, `tag_id`) VALUES
(4, 7, 18),
(17, 9, 18),
(18, 9, 16),
(21, 10, 12),
(22, 10, 9),
(23, 10, 1),
(24, 8, 7),
(25, 8, 8),
(26, 8, 9),
(27, 8, 18),
(28, 11, 5),
(29, 12, 1),
(30, 14, 2),
(31, 14, 1),
(32, 14, 13),
(33, 14, 16),
(34, 14, 19),
(35, 15, 5),
(36, 15, 11),
(37, 15, 17),
(38, 16, 5),
(39, 16, 9),
(40, 16, 18);

-- --------------------------------------------------------

--
-- Table structure for table `resources`
--

CREATE TABLE `resources` (
  `id` int(11) NOT NULL,
  `title` varchar(255) NOT NULL,
  `content` text DEFAULT NULL,
  `image_url` varchar(255) DEFAULT NULL,
  `file_url` varchar(255) DEFAULT NULL,
  `type` enum('Culinary','Educational') NOT NULL,
  `created_at` datetime DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `resources`
--

INSERT INTO `resources` (`id`, `title`, `content`, `image_url`, `file_url`, `type`, `created_at`) VALUES
(11, 'Classic French Omelette', 'Making a French omelette is about precision, patience, and a touch of finesse. Unlike the fluffy American diner omelette, the French version is soft, tender, and slightly custardy inside — almost melting in your mouth. Here’s how to master it like a chef...', '/uploads/resources/img/classic_french_omelette.webp', '/uploads/resources/file/clssic_french_omelette.pdf', 'Culinary', '2025-10-11 22:53:15'),
(12, 'Sourdough Bread Basics', 'Sourdough baking is more than just making bread — it’s a blend of science, patience, and intuition. Unlike ordinary loaves that rely on commercial yeast, sourdough uses a living culture of wild yeast and lactic acid bacteria to naturally ferment the dough, creating bread that’s deeply flavorful, aromatic, and easier to digest. Let\'s start making it...', '/uploads/resources/img/sourdough.jpg', '/uploads/resources/file/sourdough.pdf', 'Culinary', '2025-10-11 22:53:15'),
(13, 'Perfect Pasta Guide', 'This easy, step-by-step fresh pasta recipe and video will teach you how to make soft, silky homemade pasta in about 1 hour (with or without a machine). Fresh pasta is one of life’s greatest pleasures: use this versatile dough to make fettuccini, homemade lasagna noodles, ravioli, pappardelle pasta and more.', '/uploads/resources/img/pasta_guide.jpg', '/uploads/resources/file/pasta_guide.pdf', 'Culinary', '2025-10-11 22:53:15'),
(14, 'How to Season a Carbon Steel Wok', 'Embarking on your wok journey? Proper seasoning is crucial to develop a natural non-stick surface and enhance the wok\'s longevity. Begin by thoroughly cleaning the wok to remove any factory oils, then apply a thin layer of oil and heat it until it smokes. This process polymerizes the oil, creating a protective layer. Regular use and maintenance will deepen the seasoning, resulting in improved cooking performance and flavor development over time.', '/uploads/resources/img/wok.jpg', '/uploads/resources/file/wok.pdf', 'Culinary', '2025-10-11 22:53:15'),
(15, 'Practicing Your Knife Skills Safely', 'Mastering knife skills is foundational to efficient and safe cooking. Start by familiarizing yourself with the different types of knives and their specific uses. Practice fundamental cuts like julienne, dice, and chiffonade on vegetables to build confidence and precision. Always use a stable cutting surface, keep your fingers tucked, and ensure your knives are sharp. Regular practice will not only enhance your speed but also your safety and the aesthetic appeal of your dishes.', '/uploads/resources/img/knife.jpg', '/uploads/resources/file/knife.pdf', 'Culinary', '2025-10-11 22:53:15'),
(17, 'Gas Stove Safety: Essential Do\'s and Don\'ts', 'Gas stoves require careful handling to ensure safety in the kitchen. This guide outlines essential practices such as proper ventilation, regular maintenance, and safe usage tips to prevent accidents and enhance cooking efficiency.', '/uploads/resources/img/gas.jpg', '/uploads/resources/file/gas.pdf', 'Educational', '2025-10-11 22:53:15'),
(18, 'Electrical Safety in the Kitchen', 'Kitchen environments pose unique electrical hazards. This resource offers safety precautions to avoid electrical shocks and fires, including guidelines on appliance usage, outlet safety, and emergency preparedness.', '/uploads/resources/img/electric.jpg', '/uploads/resources/file/electric.pdf', 'Educational', '2025-10-11 22:53:15'),
(19, 'Sustainable Kitchen Practices: Reducing Waste', 'Adopting sustainable practices in the kitchen can significantly reduce environmental impact. This guide provides tips on minimizing food waste, choosing eco-friendly products, and implementing energy-efficient cooking methods.', '/uploads/resources/img/waste.jpg', '/uploads/resources/file/waste.pdf\r\n', 'Educational', '2025-10-11 22:53:15'),
(20, 'Reusable Kitchen Products: Benefits and Alternatives', 'Transitioning to reusable kitchen products helps reduce single-use plastic waste. This resource discusses the environmental and economic benefits of using items like cloth napkins, reusable containers, and eco-friendly cleaning tools.', '/uploads/resources/img/reusable.jpg', '/uploads/resources/file/reusable.pdf', 'Educational', '2025-10-11 22:53:15'),
(21, 'Prepping Meals the Smart Way', 'Effective meal prep is the cornerstone of a streamlined kitchen routine. Begin by planning your meals for the week, focusing on versatile ingredients that can be used across multiple dishes. Batch cook staples like grains, proteins, and vegetables, then store them in airtight containers. This approach reduces daily cooking time, minimizes food waste, and ensures you have healthy options readily available. Remember to label and date your containers to maintain freshness and organization.', '/uploads/resources/img/mealPrep.jpg', '/uploads/resources/file/mealPrep.pdf', '', NULL),
(22, 'Prepping Meals the Smart Way', 'Effective meal prep is the cornerstone of a streamlined kitchen routine. Begin by planning your meals for the week, focusing on versatile ingredients that can be used across multiple dishes. Batch cook staples like grains, proteins, and vegetables, then store them in airtight containers. This approach reduces daily cooking time, minimizes food waste, and ensures you have healthy options readily available. Remember to label and date your containers to maintain freshness and organization.', '/uploads/resources/img/mealPrep.jpg', '/uploads/resources/file/mealPrep.pdf', 'Culinary', '2025-10-12 13:30:35'),
(23, 'Building Flavor From Scratch', 'Developing depth in your dishes starts with building layers of flavor. Begin by sautéing aromatics such as onions, garlic, and ginger to release their natural oils and enhance their flavors. Incorporate herbs, spices, and acids at various stages of cooking to create a balanced profile. Taste as you go, adjusting seasoning to achieve harmony. This method transforms simple ingredients into complex, mouth-watering meals.', '/uploads/resources/img/flavor.jpg', '/uploads/resources/file/flavor.pdf', 'Culinary', '2025-10-12 13:32:51'),
(24, 'Storing Fresh Ingredients Properly', 'Proper storage is essential to maintain the freshness and nutritional value of your ingredients. Store perishable items like leafy greens and herbs in breathable containers or wrap them in damp paper towels to prolong shelf life. Keep fruits and vegetables separate, as some emit ethylene gas that can accelerate ripening. Regularly check your pantry and refrigerator for expired items, and practice the \"first in, first out\" method to ensure older items are used first.', '/uploads/resources/img/storage.jpg', '/uploads/resources/file/storage.pdf', 'Culinary', '2025-10-12 13:35:56'),
(25, 'The Role of pH and Acidity in Cooking', 'Acidity affects color, texture, and flavor. Learn why adding lemon juice can brighten vegetables, why pickling preserves food, and how controlling pH can transform sauces, marinades, and dough.', '/uploads/resources/img/ph.jpg', '/uploads/resources/file/ph.pdf', 'Educational', '2025-10-12 13:55:57');

-- --------------------------------------------------------

--
-- Table structure for table `tags`
--

CREATE TABLE `tags` (
  `id` int(11) NOT NULL,
  `name` varchar(255) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `tags`
--

INSERT INTO `tags` (`id`, `name`) VALUES
(1, 'Vegan'),
(2, 'Vegetarian'),
(3, 'Gluten-Free'),
(4, 'Keto'),
(5, 'Halal'),
(6, 'Breakfast'),
(7, 'Lunch'),
(8, 'Dinner'),
(9, 'Snack'),
(10, 'Dessert'),
(11, 'Grilled'),
(12, 'Baked'),
(13, 'Fried'),
(14, 'Steamed'),
(15, 'Raw'),
(16, 'Quick & Easy'),
(17, 'Festive'),
(18, 'Comfort Food'),
(19, 'Healthy'),
(20, 'Spicy');

-- --------------------------------------------------------

--
-- Table structure for table `users`
--

CREATE TABLE `users` (
  `id` int(11) NOT NULL,
  `name` varchar(255) NOT NULL,
  `email` varchar(255) NOT NULL,
  `password_hash` varchar(255) NOT NULL,
  `bio` text DEFAULT NULL,
  `profile_url` varchar(255) DEFAULT NULL,
  `failed_attempts` int(11) NOT NULL DEFAULT 0,
  `lock_until` datetime DEFAULT NULL,
  `created_at` datetime NOT NULL,
  `updated_at` datetime NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `users`
--

INSERT INTO `users` (`id`, `name`, `email`, `password_hash`, `bio`, `profile_url`, `failed_attempts`, `lock_until`, `created_at`, `updated_at`) VALUES
(1, 'Jane', 'jane@gmail.com', '$2y$10$bbUjmnB4CIrKM/Npi8S1Lu6fcM4VsvckJIVJDxXozHnuNzqO6pHE6', 'This is my bio', NULL, 0, NULL, '2025-09-17 13:10:47', '2025-09-20 19:59:02'),
(2, 'Smith', 'smith@gmail.com', '$2y$10$xwsOjGKaDiac/HlWRT3RjuiklSTSFDsY0dLHF0FWz.kFkpzt8XsXO', NULL, NULL, 0, NULL, '2025-09-17 13:14:19', '2025-09-17 13:14:19'),
(3, 'Jaden', 'jaden@gmail.com', '$2y$10$7toBQeZJviIv6HnpvVuYwOGDOLRoC1L/lf9jO9lMDZcmIcECToQWm', NULL, 'uploads/profiles/68ca5a439e8329.22151981.png', 0, NULL, '2025-09-17 13:20:43', '2025-09-17 13:20:43'),
(8, 'Will', 'will@gmail.com', '$2y$10$4fs2L8V5ISLRZnmWayQwLeloukkNwaoFFT2dgBORH/ZKcco8mLTai', 'What\'s Up Homie! I\'m Will. OG Will !', 'uploads/profiles/68d6a723150074.76910054.jpg', 0, NULL, '2025-09-17 13:57:34', '2025-09-26 21:15:55'),
(9, 'Nay Chi (Your Noona)', 'naychi@gmail.com', '$2y$10$QPyBPmKiZCazVjlbG2UCQ.pR2tA8aZl2OPdJLCyaR93xYJMyCIsTK', 'I am you cook! Call me Noonna!!!!', 'uploads/profiles/68cf9eb7491d63.54563988.jpg', 0, NULL, '2025-09-21 13:13:40', '2025-09-21 13:20:15'),
(10, 'Wunna', 'wunna@gmail.com', '$2y$10$kzZhy3QB3kgItnVTEunqc.5lqKOSo1TmNFD00kElYzw/J/Pk53xs2', NULL, NULL, 0, NULL, '2025-09-23 13:24:29', '2025-09-23 13:24:29'),
(11, 'Gorden', 'gorden@gmail.com', '$2y$10$kXwy818L5r7jiyUl9haZ4.W.VTbp9VxVD8p1FS2SYtQM6lGdcDLkW', NULL, NULL, 0, NULL, '2025-10-09 19:39:45', '2025-10-09 19:39:45'),
(12, 'Thae Ei', 'thaethazinei@gmail.com', '$2y$10$LotDIHzcwDOiphkTBqsB3OJtAid.J2QEk4Iybtt6uhB5JYeG4ak7e', '', 'uploads/profiles/68e9f1fad74184.07117393.jpg', 0, NULL, '2025-10-11 12:26:06', '2025-10-11 12:28:18'),
(13, 'Kyaw_Min_Khant', 'kyawminkhant@gmail.com', '$2y$10$n519PzWADkT0N66UrrSBx.wgMyNj6hDn1cwUFg5Jyt2AOHqtnl55m', NULL, NULL, 0, NULL, '2025-10-13 14:35:44', '2025-10-13 14:35:44'),
(14, 'Mickey', 'mickey@gmail.com', '$2y$10$lJ/VOCfZNokwjNx.7h7hre54meoUvSss1hogBMxHNY4UTrliyxe1q', NULL, NULL, 0, NULL, '2025-10-14 10:17:07', '2025-10-14 10:17:07');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `community_posts`
--
ALTER TABLE `community_posts`
  ADD PRIMARY KEY (`id`),
  ADD KEY `user_id` (`user_id`);

--
-- Indexes for table `community_post_comment`
--
ALTER TABLE `community_post_comment`
  ADD PRIMARY KEY (`id`),
  ADD KEY `community_post_comment_ibfk_1` (`user_id`),
  ADD KEY `community_post_comment_ibfk_2` (`community_post_id`);

--
-- Indexes for table `community_post_react`
--
ALTER TABLE `community_post_react`
  ADD PRIMARY KEY (`id`),
  ADD KEY `user_id` (`user_id`),
  ADD KEY `community_post_id` (`community_post_id`);

--
-- Indexes for table `contact_messages`
--
ALTER TABLE `contact_messages`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `cuisines`
--
ALTER TABLE `cuisines`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `favorite_recipes`
--
ALTER TABLE `favorite_recipes`
  ADD PRIMARY KEY (`id`),
  ADD KEY `recipe_id` (`recipe_id`),
  ADD KEY `user_id` (`user_id`);

--
-- Indexes for table `recipes`
--
ALTER TABLE `recipes`
  ADD PRIMARY KEY (`id`),
  ADD KEY `user_id` (`user_id`),
  ADD KEY `cuisine_id` (`cuisine_id`);

--
-- Indexes for table `recipe_comments`
--
ALTER TABLE `recipe_comments`
  ADD PRIMARY KEY (`id`),
  ADD KEY `recipe_id` (`recipe_id`),
  ADD KEY `user_id` (`user_id`);

--
-- Indexes for table `recipe_ratings`
--
ALTER TABLE `recipe_ratings`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `unique_user_recipe` (`user_id`,`recipe_id`),
  ADD KEY `recipe_id` (`recipe_id`);

--
-- Indexes for table `recipe_tags`
--
ALTER TABLE `recipe_tags`
  ADD PRIMARY KEY (`id`),
  ADD KEY `recipe_id` (`recipe_id`),
  ADD KEY `tag_id` (`tag_id`);

--
-- Indexes for table `resources`
--
ALTER TABLE `resources`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `tags`
--
ALTER TABLE `tags`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`id`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `community_posts`
--
ALTER TABLE `community_posts`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=10;

--
-- AUTO_INCREMENT for table `community_post_comment`
--
ALTER TABLE `community_post_comment`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;

--
-- AUTO_INCREMENT for table `community_post_react`
--
ALTER TABLE `community_post_react`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=23;

--
-- AUTO_INCREMENT for table `contact_messages`
--
ALTER TABLE `contact_messages`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=7;

--
-- AUTO_INCREMENT for table `cuisines`
--
ALTER TABLE `cuisines`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=17;

--
-- AUTO_INCREMENT for table `favorite_recipes`
--
ALTER TABLE `favorite_recipes`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=12;

--
-- AUTO_INCREMENT for table `recipes`
--
ALTER TABLE `recipes`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=17;

--
-- AUTO_INCREMENT for table `recipe_comments`
--
ALTER TABLE `recipe_comments`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=10;

--
-- AUTO_INCREMENT for table `recipe_ratings`
--
ALTER TABLE `recipe_ratings`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=20;

--
-- AUTO_INCREMENT for table `recipe_tags`
--
ALTER TABLE `recipe_tags`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=41;

--
-- AUTO_INCREMENT for table `resources`
--
ALTER TABLE `resources`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=26;

--
-- AUTO_INCREMENT for table `tags`
--
ALTER TABLE `tags`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=21;

--
-- AUTO_INCREMENT for table `users`
--
ALTER TABLE `users`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=15;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `community_posts`
--
ALTER TABLE `community_posts`
  ADD CONSTRAINT `community_posts_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `community_post_comment`
--
ALTER TABLE `community_post_comment`
  ADD CONSTRAINT `community_post_comment_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `community_post_comment_ibfk_2` FOREIGN KEY (`community_post_id`) REFERENCES `community_posts` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `community_post_react`
--
ALTER TABLE `community_post_react`
  ADD CONSTRAINT `community_post_react_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `community_post_react_ibfk_2` FOREIGN KEY (`community_post_id`) REFERENCES `community_posts` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `favorite_recipes`
--
ALTER TABLE `favorite_recipes`
  ADD CONSTRAINT `favorite_recipes_ibfk_1` FOREIGN KEY (`recipe_id`) REFERENCES `recipes` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `favorite_recipes_ibfk_2` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `recipes`
--
ALTER TABLE `recipes`
  ADD CONSTRAINT `recipes_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `recipes_ibfk_2` FOREIGN KEY (`cuisine_id`) REFERENCES `cuisines` (`id`);

--
-- Constraints for table `recipe_comments`
--
ALTER TABLE `recipe_comments`
  ADD CONSTRAINT `recipe_comments_ibfk_1` FOREIGN KEY (`recipe_id`) REFERENCES `recipes` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `recipe_comments_ibfk_2` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `recipe_ratings`
--
ALTER TABLE `recipe_ratings`
  ADD CONSTRAINT `recipe_ratings_ibfk_1` FOREIGN KEY (`recipe_id`) REFERENCES `recipes` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `recipe_ratings_ibfk_2` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `recipe_tags`
--
ALTER TABLE `recipe_tags`
  ADD CONSTRAINT `recipe_tags_ibfk_1` FOREIGN KEY (`recipe_id`) REFERENCES `recipes` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `recipe_tags_ibfk_2` FOREIGN KEY (`tag_id`) REFERENCES `tags` (`id`);
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
