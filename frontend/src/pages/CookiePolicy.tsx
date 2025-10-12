import { Link } from "react-router-dom";

const CookiePolicy= () => {
  return (
    <div className="max-w-5xl mx-auto px-4 py-12 space-y-10">
      {/* Page Title */}
      <h1 className="text-4xl font-bold text-food mb-6 text-center">
        Cookie Policy
      </h1>

      {/* Introduction */}
      <section className="space-y-4">
        <p>
          Welcome to FoodFusion! This Cookie Policy explains how we use cookies
          and similar technologies when you visit our website. By using our
          site, you agree to the use of cookies as described in this policy.
        </p>
      </section>

      {/* What are cookies */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">What Are Cookies?</h2>
        <p>
          Cookies are small text files that are stored on your device when you
          visit a website. They help websites remember information about your
          visit, which can make your experience better and more personalized.
        </p>
      </section>

      {/* How we use cookies */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">How We Use Cookies</h2>
        <ul className="list-disc list-inside space-y-2">
          <li>
            <strong>Essential cookies:</strong> Required for the website to
            function properly (e.g., login sessions, security).
          </li>
          <li>
            <strong>Performance cookies:</strong> Help us understand how visitors
            use the site to improve functionality and speed.
          </li>
          <li>
            <strong>Functional cookies:</strong> Remember your preferences and
            provide a better user experience (e.g., language selection).
          </li>
          <li>
            <strong>Marketing cookies:</strong> Help us deliver relevant content
            and offers.
          </li>
        </ul>
      </section>

      {/* Managing cookies */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Managing Cookies</h2>
        <p>
          You can control cookies through your browser settings. You can choose
          to block or delete cookies, but please note that some parts of the
          website may not function properly if cookies are disabled.
        </p>
      </section>

      {/* Contact */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Contact Us</h2>
        <p>
          If you have any questions about our Cookie Policy, please{" "}
          <Link
            to="/contact"
            className="text-food hover:underline font-semibold"
          >
            contact us
          </Link>
          .
        </p>
      </section>
    </div>
  );
};

export default CookiePolicy;
