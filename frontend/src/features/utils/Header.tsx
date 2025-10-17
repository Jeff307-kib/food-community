import React, { useState } from "react";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { User2Icon, MenuIcon, XIcon, ChevronRightIcon } from "lucide-react";
import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";
import { useSelector } from "react-redux";
import type { RootState } from "@/app/store";

import JoinCommunityModal from "@/features/utils/JoinCommunityModal";
import RegisterModal from "@/features/user/RegisterModal";
import LoginModal from "@/features/user/LoginModal";
import { useLogout } from "@/hooks/useLogout";

interface ListItemProps {
  title: string;
  to: string;
  children: React.ReactNode;
  className?: string;
}

const ListItem = React.forwardRef<HTMLAnchorElement, ListItemProps>(
  ({ title, to, children, className }, ref) => (
    <li>
      <NavigationMenuLink asChild>
        <Link
          to={to}
          ref={ref}
          className={cn(
            "block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground",
            className
          )}
        >
          <div className="text-sm font-medium leading-none">{title}</div>
          <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
            {children}
          </p>
        </Link>
      </NavigationMenuLink>
    </li>
  )
);
ListItem.displayName = "ListItem";

export default function HeaderNav() {
  const [registerOpen, setRegisterOpen] = useState(false);
  const [loginOpen, setLoginOpen] = useState(false);
  const logout = useLogout();

  console.log(
    "User State",
    useSelector((state: RootState) => state.auth)
  );
  const { user } = useSelector((state: RootState) => state.auth);

  const handleRegister = () => {
    setRegisterOpen(!registerOpen);
  };

  const handleLogin = () => {
    setLoginOpen(!loginOpen);
  };

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const toggleMobileMenu = () => setMobileMenuOpen(!mobileMenuOpen);

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-card shadow-sm px-2 md:px-6">
      <JoinCommunityModal register={handleRegister} login={handleLogin} />
      <RegisterModal
        open={registerOpen}
        setOpen={handleRegister}
        login={handleLogin}
      />
      <LoginModal
        open={loginOpen}
        setOpen={handleLogin}
        register={handleRegister}
      />
      <div className="container flex items-center justify-between h-16 md:px-0">
        {/* Logo */}
        <Link
          to="/"
          className="text-2xl font-bold text-food transition-colors"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          Food Fusion
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex md:items-center md:space-x-6">
          <NavigationMenu>
            <NavigationMenuList className="flex space-x-4">
              <NavigationMenuItem>
                <Link
                  to="/recipes"
                  className={navigationMenuTriggerStyle()}
                  onClick={() =>
                    window.scrollTo({ top: 0, behavior: "smooth" })
                  }
                >
                  Recipes
                </Link>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <Link
                  to="/cookbook"
                  className={navigationMenuTriggerStyle()}
                  onClick={() =>
                    window.scrollTo({ top: 0, behavior: "smooth" })
                  }
                >
                  Community Cookbook
                </Link>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <NavigationMenuTrigger>Resources</NavigationMenuTrigger>
                <NavigationMenuContent>
                  <ul className="grid w-[400px] gap-3 p-4 md:w-[500px] md:grid-cols-2 lg:w-[600px]">
                    <ListItem
                      to="/educationalResource"
                      title="Educational Resources"
                    >
                      Learn about cooking techniques, nutrition, and food
                      science.
                    </ListItem>
                    <ListItem to="/culinaryResource" title="Culinary Resources">
                      Explore kitchen tools, ingredient guides, and meal
                      planning tips.
                    </ListItem>
                  </ul>
                </NavigationMenuContent>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <Link
                  to="/aboutUs"
                  className={navigationMenuTriggerStyle()}
                  onClick={() =>
                    window.scrollTo({ top: 0, behavior: "smooth" })
                  }
                >
                  About Us
                </Link>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <Link
                  to="/contactUs"
                  className={navigationMenuTriggerStyle()}
                  onClick={() =>
                    window.scrollTo({ top: 0, behavior: "smooth" })
                  }
                >
                  Contact Us
                </Link>
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>

          {/* Desktop Avatar Dropdown */}
          {user ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  className="relative h-9 w-9 rounded-full cursor-pointer"
                >
                  <Avatar className="h-9 w-9">
                    <AvatarImage src="/avatars/01.png" alt="@shadcn" />
                    <AvatarFallback>
                      <User2Icon className="h-5 w-5" />
                    </AvatarFallback>
                  </Avatar>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-56" align="end" forceMount>
                <DropdownMenuLabel className="font-normal">
                  <div className="flex flex-col space-y-1">
                    <p className="text-sm font-medium leading-none">
                      {user?.name}
                    </p>
                    <p className="text-xs leading-none text-muted-foreground">
                      {user?.email}
                    </p>
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem>
                  <Link to="1" className="w-full">
                    View Profile
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem onClick={logout}>Logout</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <Button className="cursor-pointer" onClick={handleLogin}>
              Login
            </Button>
          )}
        </div>

        {/* Mobile / Tablet Hamburger & User Menu (FIXED) */}
        <div className="flex md:hidden items-center space-x-2">
          {/* Conditional rendering for mobile user/login */}
          {user ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="relative h-9 w-9 rounded-full">
                  <Avatar className="h-9 w-9">
                    <AvatarImage src="/avatars/01.png" alt="@shadcn" />
                    <AvatarFallback>
                      <User2Icon className="h-5 w-5" />
                    </AvatarFallback>
                  </Avatar>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-56" align="end" forceMount>
                <DropdownMenuLabel className="font-normal">
                  <div className="flex flex-col space-y-1">
                    <p className="text-sm font-medium leading-none">
                      {user?.name}
                    </p>
                    <p className="text-xs leading-none text-muted-foreground">
                      {user?.email}
                    </p>
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem>
                  <Link to="1" className="w-full"> {/* Changed 'to' prop for consistency with desktop */}
                    View Profile
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem onClick={logout}>Logout</DropdownMenuItem> {/* Added onClick={logout} handler */}
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <Button className="cursor-pointer" onClick={handleLogin}>
              Login
            </Button>
          )}

          <Button
            variant="ghost"
            onClick={toggleMobileMenu}
            className="p-2 rounded-md"
          >
            {mobileMenuOpen ? (
              <XIcon className="h-6 w-6" />
            ) : (
              <MenuIcon className="h-6 w-6" />
            )}
          </Button>
        </div>
      </div>

      {/* Mobile Menu with Smooth Transition */}
      <nav
        className={`md:hidden bg-card border-t border-gray-200 transition-all duration-300 ease-in-out overflow-hidden ${
          mobileMenuOpen ? "max-h-screen opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <ul className="flex flex-col px-4 py-2 space-y-1">
          <li>
            <Link to="/recipes" className="block p-2 rounded hover:bg-accent">
              Recipes
            </Link>
          </li>
          <li>
            <Link
              to="/cookbook"
              className="block p-2 rounded hover:bg-accent"
            >
              Community Cookbook
            </Link>
          </li>
          <li>
            <details className="group">
              <summary className="flex justify-between items-center cursor-pointer p-2 rounded hover:bg-accent">
                Resources
                <span className="transition-transform group-open:rotate-90">
                  <ChevronRightIcon className="h-4 w-4" />
                </span>
              </summary>
              <ul className="pl-4 mt-1 space-y-1">
                <li>
                  <Link
                    to="/educationalResource"
                    className="block p-2 rounded hover:bg-accent"
                  >
                    Educational Resources
                  </Link>
                </li>
                <li>
                  <Link
                    to="/culinaryResource"
                    className="block p-2 rounded hover:bg-accent"
                  >
                    Culinary Resources
                  </Link>
                </li>
              </ul>
            </details>
          </li>
          <li>
            <Link to="/aboutUs" className="block p-2 rounded hover:bg-accent">
              About Us
            </Link>
          </li>
          <li>
            <Link
              to="/contactUs"
              className="block p-2 rounded hover:bg-accent"
            >
              Contact Us
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  );
}