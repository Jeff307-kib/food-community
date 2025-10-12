const PrivacyPolicy = () => {
  return (
    <div className="max-w-4xl mx-auto px-6 py-16 space-y-8">
      <h1 className="text-3xl font-bold text-food">Privacy Policy</h1>
      <p className="text-gray-700">
        At FoodFusion, your privacy is important to us. This Privacy Policy explains how we collect, use, and protect your information when you use our website.
      </p>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Information We Collect</h2>
        <ul className="list-disc list-inside text-gray-700">
          <li>Account information like name, email, and password.</li>
          <li>Content you submit, such as recipes and posts.</li>
          <li>Usage data including cookies and browsing activity.</li>
        </ul>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">How We Use Your Information</h2>
        <ul className="list-disc list-inside text-gray-700">
          <li>To provide and improve our services.</li>
          <li>To personalize your experience on FoodFusion.</li>
          <li>To communicate updates, promotions, and important notices.</li>
        </ul>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Cookies</h2>
        <p className="text-gray-700">
          We use cookies to enhance your experience, analyze site usage, and provide personalized content. You can choose to disable cookies in your browser settings.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Data Protection</h2>
        <p className="text-gray-700">
          We implement appropriate security measures to protect your data. However, no method of transmission over the internet is completely secure.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Contact Us</h2>
        <p className="text-gray-700">
          If you have questions about this Privacy Policy, you can contact us at 
          <a href="mailto:support@foodfusion.com" className="text-food underline"> support@foodfusion.com</a>.
        </p>
      </section>
    </div>
  );
};

export default PrivacyPolicy;
