import LegalLayout from "@/components/legal/LegalLayout";

const Fulfillment = () => {
  return (
    <LegalLayout title="Proximity LLC – Fulfillment Policy" lastUpdated="12/24/25">
      <p>
        This Fulfillment Policy describes how Proximity LLC delivers Services, handles billing, and manages refunds and cancellations. All service-specific terms, deliverables, and timelines are defined in the individual Proposal you sign.
      </p>

      <h2>1. Service Delivery</h2>
      <p>
        Proximity LLC provides business-to-business digital marketing services, including but not limited to:
      </p>
      <ul>
        <li>Google Business Profile optimization and management,</li>
        <li>Local SEO and AI search optimization,</li>
        <li>Google Ads management,</li>
        <li>Reputation and review management,</li>
        <li>Web design and development,</li>
        <li>Cold email outreach campaigns.</li>
      </ul>
      <p>
        Services are delivered digitally on an ongoing monthly basis, beginning on the start date stated in your signed Proposal. Onboarding typically begins within 3–5 business days of payment and contract signing.
      </p>

      <h2>2. Billing & Payment</h2>
      <ul>
        <li>Payments are processed securely through Stripe or another approved payment processor.</li>
        <li>Recurring fees are billed automatically at the interval stated in your Proposal (typically monthly).</li>
        <li>Accepted payment methods include major credit cards and ACH bank transfer where available.</li>
        <li>All prices are in U.S. Dollars (USD).</li>
      </ul>

      <h2>3. Refund Policy</h2>
      <p>
        Because our Services are custom and labor-intensive, all payments are generally <strong>non-refundable</strong> once a billing period begins.
      </p>
      <p>We will issue a refund or credit if:</p>
      <ul>
        <li>A duplicate charge occurred,</li>
        <li>You were billed the incorrect amount,</li>
        <li>A charge was processed after a valid cancellation,</li>
        <li>A clear billing error was made by Proximity LLC.</li>
      </ul>
      <p>
        Refund requests must be submitted within 30 days of the charge by emailing{" "}
        <a href="mailto:proximityct@gmail.com">proximityct@gmail.com</a>. Approved refunds are issued to the original payment method within 5–10 business days.
      </p>

      <h2>4. Cancellation</h2>
      <p>
        You may cancel Services at any time by following the cancellation instructions in your Proposal, or by sending written notice to{" "}
        <a href="mailto:proximityct@gmail.com">proximityct@gmail.com</a>.
      </p>
      <p>
        Cancellation is effective once received. Any required notice period or early termination fees are governed by your signed Proposal.
      </p>

      <h2>5. Service Modifications</h2>
      <p>
        Proximity LLC reserves the right to modify, suspend, or discontinue any aspect of the Services with reasonable notice. If a material change affects your active Proposal, we will work with you to adjust scope or provide an appropriate credit.
      </p>

      <h2>6. Customer Support</h2>
      <p>
        Active clients have access to support via email and a dedicated Slack channel. Our standard response time is within one business day.
      </p>
      <ul>
        <li>Email: <a href="mailto:proximityct@gmail.com">proximityct@gmail.com</a></li>
        <li>Phone: <a href="tel:2034564787">203-456-4787</a></li>
      </ul>

      <h2>7. Governing Documents</h2>
      <p>
        In any conflict between this Fulfillment Policy and a signed Proposal, the Proposal controls.
      </p>
    </LegalLayout>
  );
};

export default Fulfillment;
