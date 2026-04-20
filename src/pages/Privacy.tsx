import LegalLayout from "@/components/legal/LegalLayout";

const Privacy = () => {
  return (
    <LegalLayout title="Proximity LLC – Privacy Policy" lastUpdated="12/24/25">
      <p>
        This Privacy Policy explains how Proximity LLC ("we", "us", "our") collects, uses, and protects information when you use our website or Services. By using our website or Services, you agree to this Privacy Policy.
      </p>

      <h2>1. Information We Collect</h2>
      <ul>
        <li><strong>Contact Information:</strong> Name, business name, email, phone number, and address you submit through forms.</li>
        <li><strong>Account Information:</strong> Login credentials and profile data when you create an account.</li>
        <li><strong>Billing Information:</strong> Processed securely through our payment processor (e.g., Stripe). We do not store full card numbers.</li>
        <li><strong>Usage Data:</strong> Pages viewed, links clicked, device type, browser, and IP address via cookies and analytics tools.</li>
        <li><strong>Communications:</strong> Records of emails, SMS, and support conversations.</li>
      </ul>

      <h2>2. How We Use Your Information</h2>
      <ul>
        <li>To provide and improve our Services.</li>
        <li>To communicate about your account, projects, billing, and support requests.</li>
        <li>To send service updates, marketing messages, and SMS notifications you've opted into.</li>
        <li>To comply with legal obligations and prevent fraud.</li>
      </ul>

      <h2>3. SMS Communications</h2>
      <p>
        By providing your mobile number and opting in, you agree to receive SMS messages from Proximity LLC related to your account, appointments, and service updates. Message frequency varies. Message and data rates may apply.
      </p>
      <ul>
        <li>Reply <strong>STOP</strong> to unsubscribe at any time.</li>
        <li>Reply <strong>HELP</strong> for assistance.</li>
        <li>We will never sell or share your mobile number with third parties for marketing purposes.</li>
      </ul>

      <h2>4. Sharing Your Information</h2>
      <p>We share information only with:</p>
      <ul>
        <li>Service providers who help us operate (hosting, analytics, payment processing, email/SMS delivery).</li>
        <li>Authorities when required by law.</li>
        <li>A successor entity in the event of a merger, acquisition, or sale of assets.</li>
      </ul>
      <p>We do not sell your personal information.</p>

      <h2>5. Cookies & Analytics</h2>
      <p>
        We use cookies and similar technologies to understand how visitors use our site and to improve performance. You may disable cookies in your browser settings, though some features may not work properly.
      </p>

      <h2>6. Data Security</h2>
      <p>
        We use reasonable administrative, technical, and physical safeguards to protect your information. No method of transmission over the internet is 100% secure, and we cannot guarantee absolute security.
      </p>

      <h2>7. Your Rights</h2>
      <p>
        Depending on your jurisdiction, you may have the right to access, correct, delete, or export your personal data. To make a request, email{" "}
        <a href="mailto:proximityct@gmail.com">proximityct@gmail.com</a>.
      </p>

      <h2>8. Children's Privacy</h2>
      <p>Our Services are intended for businesses and are not directed to anyone under 18.</p>

      <h2>9. Changes to This Policy</h2>
      <p>
        We may update this Privacy Policy from time to time. The "Last Updated" date above reflects the latest revision. Continued use of the Services after changes means you accept the updated Policy.
      </p>

      <h2>10. Contact Us</h2>
      <p>
        Questions about this Privacy Policy? Contact us at{" "}
        <a href="mailto:proximityct@gmail.com">proximityct@gmail.com</a> or call{" "}
        <a href="tel:2034564787">203-456-4787</a>.
      </p>
    </LegalLayout>
  );
};

export default Privacy;
