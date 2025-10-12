const TermsOfService = () => {
  return (
    <div className="max-w-4xl mx-auto px-6 py-16 space-y-8">
      <h1 className="text-3xl font-bold text-food">Terms of Service</h1>
      <p className="text-gray-700">
        Welcome to FoodFusion! By using our website, you agree to comply with
        these Terms of Service.
      </p>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Account Responsibility</h2>
        <p className="text-gray-700">
          You are responsible for maintaining the confidentiality of your
          account information and for all activities under your account.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">User Content</h2>
        <p className="text-gray-700">
          You retain ownership of the content you submit, but by posting it on
          FoodFusion, you grant us a license to display it publicly.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Prohibited Activities</h2>
        <ul className="list-disc list-inside text-gray-700">
          <li>Posting harmful, offensive, or illegal content.</li>
          <li>Attempting to hack or disrupt our platform.</li>
          <li>Impersonating other users or entities.</li>
        </ul>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Termination</h2>
        <p className="text-gray-700">
          We may suspend or terminate your account if you violate these Terms.
          Termination does not limit our legal rights or remedies.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Changes to Terms</h2>
        <p className="text-gray-700">
          We reserve the right to update these Terms at any time. Updated Terms
          will be posted on this page.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Contact Us</h2>
        <p className="text-gray-700">
          If you have questions about these Terms, contact us at
          <a
            href="mailto:support@foodfusion.com"
            className="text-food underline"
          >
            {" "}
            support@foodfusion.com
          </a>
          .
        </p>
      </section>
    </div>
  );
};

export default TermsOfService;
