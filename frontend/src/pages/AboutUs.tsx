import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Users, Globe, Heart } from "lucide-react";
import { Link } from "react-router-dom";

const AboutUsPage = () => {
  const team = [
    {
      name: "Alice",
      role: "Founder & Culinary Enthusiast",
      avatar: "/images/headChef.png",
      bio: "Alice started FoodFusion to connect passionate home cooks around the world and inspire creativity in the kitchen.",
    },
    {
      name: "Bob",
      role: "Recipe Curator",
      avatar: "/images/recipeDeveloper.png",
      bio: "Bob ensures every recipe is accurate, delicious, and easy to follow for our community members.",
    },
    {
      name: "Charlie",
      role: "Community Manager",
      avatar: "/images/communityManager.png",
      bio: "Charlie keeps our food-loving community engaged and helps members share tips, experiences, and questions.",
    },
    {
      name: "Dana",
      role: "Content Creator",
      avatar: "/images/contentCreator.png",
      bio: "Dana creates inspiring content, from blog posts to videos, making cooking fun and accessible for everyone.",
    },
  ];

  const values = [
    {
      title: "Community",
      description: "Fostering a supportive space for food enthusiasts.",
      icon: <Users className="w-10 h-10 text-food" />,
    },
    {
      title: "Sustainability",
      description: "Promoting eco-friendly and sustainable cooking practices.",
      icon: <Globe className="w-10 h-10 text-green-500" />,
    },
    {
      title: "Passion",
      description:
        "Celebrating creativity and love for cooking in every recipe.",
      icon: <Heart className="w-10 h-10 text-red-500" />,
    },
  ];

  return (
    <div className="w-full max-w-7xl mx-auto px-4 py-12 space-y-20">
      {/* Hero Section */}
      <section className="relative text-center h-96 rounded-3xl overflow-hidden">
        <img
          src="/images/aboutUsBanner.png"
          alt="Cooking background"
          className="absolute inset-0 w-full h-full object-cover brightness-75"
        />
        <div className="relative z-10 flex flex-col items-center justify-center h-full text-white space-y-4">
          <h1 className="text-5xl font-extrabold">Welcome to FoodFusion</h1>
          <p className="text-lg max-w-3xl">
            Connecting culinary enthusiasts worldwide to share, explore, and
            celebrate food.
          </p>
          <Link to={"/recipes"}>
            <Button size="lg" className="cursor-pointer">
              Explore Recipes
            </Button>
          </Link>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="text-center space-y-8">
        <h2 className="text-4xl font-bold">Our Vision & Mission</h2>
        <p className="max-w-3xl mx-auto text-gray-700">
          At FoodFusion, we aim to inspire creativity in the kitchen and build a
          passionate, inclusive food community. Our mission is to make cooking
          fun, accessible, and sustainable for everyone.
        </p>
        <div className="grid md:grid-cols-2 gap-6 mt-6">
          {/* Vision Card */}
          <Card className="p-6">
            <CardContent className="text-center space-y-3">
              <h3 className="text-2xl font-semibold mb-2">Our Vision</h3>
              <p className="text-gray-600">
                To create a global network of culinary enthusiasts sharing
                knowledge, recipes, and inspiration. We strive to:
              </p>
              <ul className="text-gray-600 list-disc list-inside text-left mt-2 space-y-1">
                <li>Encourage creativity and experimentation in cooking.</li>
                <li>Connect food lovers across cultures and backgrounds.</li>
                <li>Promote sustainable and healthy eating habits.</li>
                <li>
                  Provide a platform for sharing tips, experiences, and recipes.
                </li>
              </ul>
            </CardContent>
          </Card>

          {/* Mission Card */}
          <Card className="p-6">
            <CardContent className="text-center space-y-3">
              <h3 className="text-2xl font-semibold mb-2">Our Mission</h3>
              <p className="text-gray-600">
                Empowering people to cook creatively, eat sustainably, and enjoy
                a vibrant culinary lifestyle. Our focus includes:
              </p>
              <ul className="text-gray-600 list-disc list-inside text-left mt-2 space-y-1">
                <li>
                  Providing easy-to-follow and diverse recipes for all skill
                  levels.
                </li>
                <li>Sharing sustainable cooking practices to reduce waste.</li>
                <li>Fostering a supportive and inclusive food community.</li>
                <li>Encouraging home cooks to explore global cuisines.</li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Core Values */}
      <section className="space-y-8">
        <h2 className="text-4xl font-bold text-center">Our Core Values</h2>
        <div className="grid md:grid-cols-3 gap-6 mt-6">
          {values.map((v) => (
            <Card
              key={v.title}
              className="p-6 flex flex-col items-center space-y-2"
            >
              <div className="flex justify-center items-center w-full">
                {v.icon}
              </div>
              <h3 className="text-xl font-semibold">{v.title}</h3>
              <p className="text-gray-600 text-center">{v.description}</p>
            </Card>
          ))}
        </div>
      </section>

      {/* Team Section */}
      <section className="space-y-8">
        <h2 className="text-4xl font-bold text-center">Meet the Team</h2>
        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6 mt-6">
          {team.map((member) => (
            <Card
              key={member.name}
              className="p-6 flex flex-col items-center space-y-4 text-center"
            >
              {/* Bigger Avatar */}
              <Avatar className="h-32 w-32">
                {" "}
                {/* increased from h-24/w-24 */}
                <AvatarImage src={member.avatar} alt={member.name} />
                <AvatarFallback className="text-2xl">
                  {member.name.charAt(0)}
                </AvatarFallback>
              </Avatar>
              <h3 className="text-2xl font-semibold">{member.name}</h3>{" "}
              {/* slightly bigger */}
              <p className="text-gray-500 text-lg">{member.role}</p>{" "}
              {/* increased text size */}
              <p className="text-gray-600 text-sm mt-2">{member.bio}</p>
            </Card>
          ))}
        </div>
      </section>

      {/* Call-to-Action */}
      <section className="relative text-center h-64 rounded-3xl overflow-hidden">
        <img
          src="/images/shareAbout.png"
          alt="CTA background"
          className="absolute inset-0 w-full h-full object-cover brightness-75"
        />
        <div className="relative z-10 flex flex-col items-center justify-center h-full text-white space-y-4">
          <h2 className="text-3xl font-bold">Share Your Culinary Journey</h2>
          <p className="max-w-2xl">
            Join our community and share your recipes, tips, and experiences
            with passionate food lovers worldwide.
          </p>
          <Link
            to={"/recipes"}
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          >
            <Button size="lg" className="cursor-pointer">
              Share Your Recipe
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default AboutUsPage;
