import LegalLayout from "@/components/legal/LegalLayout";

const Fulfillment = () => {
  return (
    <LegalLayout title="Fulfillment Policy" lastUpdated="January 5, 2025">
      <p>
        At Proximity LLC, we are committed to delivering high-quality digital marketing services—including SEO, Google Ads, Facebook Ads, web design, and more—to help your business grow. Please review the following policies regarding fulfillment and cancellations.
      </p>

      <h2>Fulfillment Policy</h2>
      <p>
        Service fulfillment begins immediately after your scheduled onboarding call. During this call, we gather all necessary details to begin delivering the agreed-upon services. By proceeding with Proximity LLC, you acknowledge that fulfillment has officially begun once this call takes place.
      </p>

      <h2>Proposal Contract</h2>
      <p>
        All service details, including terms, deliverables, and pricing, will be outlined in a formal proposal contract. This contract must be reviewed and signed by the client to indicate agreement before any services are provided.
      </p>

      <h2>No Refund Policy</h2>
      <p>
        Due to the nature of digital marketing services, we do not offer refunds under any circumstances. All payments made are final and non-refundable.
      </p>

      <h2>Cancellation Policy</h2>
      <p>
        To cancel your services with Proximity LLC, you must provide at least 30 days' notice prior to your next billing cycle. This notice can be submitted via email to{" "}
        <a href="mailto:proximityctai@gmail.com">proximityctai@gmail.com</a> or through the communication channel established during onboarding. Failure to provide the required notice will result in a full charge for the upcoming month's services.
      </p>

      <h2>No Guarantee of Results</h2>
      <p>
        While we strive to deliver the best possible outcomes for our clients, we do not guarantee specific results from our services. Success in digital marketing depends on numerous variables, including industry trends, competition, and external platform algorithms—many of which are beyond our control.
      </p>

      <h2>Responsibility Disclaimer</h2>
      <p>
        Proximity LLC will not be held liable for issues outside of our control, such as account suspensions on platforms like Google Business. However, we are committed to supporting our clients and will work at no additional cost to help resolve such issues to the best of our ability.
      </p>

      <p className="text-sm text-muted-foreground pt-8">
        Copyright © {new Date().getFullYear()} Proximity LLC. All rights reserved.
      </p>
    </LegalLayout>
  );
};

export default Fulfillment;
