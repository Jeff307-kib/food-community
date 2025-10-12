import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-200 mt-20">
      <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Brand & About */}
        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-food">FoodFusion</h2>
          <p className="text-gray-400">
            Share, discover, and celebrate food with a vibrant community of home
            cooks and food lovers.
          </p>
        </div>

        {/* Links: Quick + Legal */}
        <div className="flex gap-12">
          {/* Quick Links */}
          <div className="space-y-2">
            <h3 className="text-lg font-semibold text-white">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/recipes" className="hover:text-food transition-colors" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
                  Recipes
                </Link>
              </li>
              <li>
                <Link to="/cookbook" className="hover:text-food transition-colors" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
                  Community
                </Link>
              </li>
              <li>
                <Link to="/educationalResource" className="hover:text-food transition-colors" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
                  Educational Resources
                </Link>
              </li>
              <li>
                <Link to="/culinaryResource" className="hover:text-food transition-colors" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
                  Culinary Resources
                </Link>
              </li>
              <li>
                <Link to="/aboutUs" className="hover:text-food transition-colors" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contactUs" className="hover:text-food transition-colors" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal Links */}
          <div className="space-y-2">
            <h3 className="text-lg font-semibold text-white">Legal</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/cookiePolicy" className="hover:text-food transition-colors" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
                  Cookie Policy
                </Link>
              </li>
              <li>
                <Link to="/privacyPolicy" className="hover:text-food transition-colors" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/termsOfService" className="hover:text-food transition-colors" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
                  Terms of Service
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Social / Contact */}
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-white">Follow Us</h3>
          <div className="flex items-center gap-4">
            <a href="https://x.com" className="hover:text-food transition-colors">🐦 X</a>
            <a href="https://facebook.com" className="hover:text-food transition-colors">📘 Facebook</a>
            <a href="https://instagram.com" className="hover:text-food transition-colors">📸 Instagram</a>
          </div>
          <p className="text-gray-400 text-sm mt-4">
            &copy; {new Date().getFullYear()} FoodFusion. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
