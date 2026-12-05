import { createFileRoute, Link } from "@tanstack/react-router";
import LegalPage from "@/components/gd/LegalPage";
import { seo } from "@/components/gd/seo";

export const Route = createFileRoute("/privacy")({
  component: PrivacyPolicyPage,
  head: () => seo({
    title: "Privacy Policy | Grand Designs",
    description: "How Grand Designs collects, uses, and protects your personal data, project files, and business information, and the privacy rights you have.",
    path: "/privacy",
    breadcrumbs: [{ name: "Privacy Policy", path: "/privacy" }],
  }),
});

function PrivacyPolicyPage() {
  return (
    <LegalPage
      current="/privacy"
      eyebrow="Legal · Privacy"
      title="Privacy Policy"
      lede="What information we collect, how we use and protect it, and the choices you have."
      sections={[
        { title: "Overview", body: <p>Grand Designs ("we," "us," "our") respects your privacy. This policy explains what information we collect through our website and in the course of providing our brand identity, web engineering, digital marketing, and AI automation services, how we use and share it, and your choices. It applies to clients, prospective partners, and website visitors.</p> },
        { title: "Information We Collect", body: (
          <ul>
            <li><strong>Information you give us:</strong> name, business email, phone, billing details, company name; your project brief, brand specifications, API credentials, and other project materials; correspondence; and reviews or testimonials.</li>
            <li><strong>Payment information:</strong> processed securely by our certified third-party payment processors — we do not store full card numbers or sensitive banking data.</li>
            <li><strong>Automatic information:</strong> IP address, browser and device type, pages viewed, referring pages, and timestamps, collected via cookies and performance analytics.</li>
            <li><strong>From third parties:</strong> information from payment gateways, analytics providers, and advertising platforms (Google Ads, Meta) you ask us to integrate.</li>
          </ul>
        ) },
        { title: "How We Use Your Information", body: <p>We use your information to provide and deliver our digital services and fulfill project scopes; process payments and prevent fraud; communicate with you and provide engineering support; operate, secure, and improve our web infrastructure and services; send administrative project notifications; comply with legal obligations; and, with your explicit permission, showcase deployed websites or brand designs in our portfolio.</p> },
        { title: "How We Share Information", body: <p>We do not sell your personal or corporate information. We share it only with: vetted infrastructure providers (cloud hosting, database providers, payment gateways, and verified developers who assist in delivering your project); advertising platforms you direct us to configure; authorities where required by law; and a successor in the event of a merger or corporate acquisition. We never disclose your unreleased brand assets, source code, or proprietary business concepts.</p> },
        { title: "Cookies", body: <p>We use cookies to operate the site, remember preferences, measure traffic, and (where permitted) support advertising. You can manage cookies through your browser settings and any cookie banner we display. Blocking some cookies may affect how the site works.</p> },
        { title: "Data Retention & Security", body: <p>We keep personal information only as long as needed to provide our services and meet legal, tax, and accounting obligations, then delete or anonymize it. We use reasonable safeguards to protect your information, but no method of transmission or storage is fully secure. You're responsible for keeping any account credentials confidential.</p> },
        { title: "Your Privacy Rights", body: <p><strong>Texas residents (Texas Data Privacy and Security Act):</strong> subject to the TDPSA, you may confirm and access the personal data we hold about you, correct inaccuracies, request deletion, obtain a portable copy, and opt out of targeted advertising, any "sale" of personal data, or certain profiling — and appeal if we decline a request. Residents of other states or countries may have similar rights. To exercise any right, contact our team via <Link to="/contact">Executive Support</Link>; we'll verify and respond within the time the law requires. We won't discriminate against you for exercising these rights.</p> },
        { title: "Marketing Choices", body: <p>You can opt out of marketing emails anytime via the unsubscribe link or by emailing us; we'll still send necessary transactional messages about your orders. If we send text messages, we do so only with the consent the law requires, and you can reply STOP to opt out.</p> },
        { title: "Children's Privacy", body: <p>Our website and services are for adults and not directed to children under 13, and we don't knowingly collect their information. If you believe a child provided us information, contact us and we'll delete it.</p> },
        { title: "International Users", body: <p>We're based in the United States, and your information is processed here and in other countries that may have different data-protection laws than yours. Where additional regional requirements apply, we'll honor them.</p> },
        { title: "Changes", body: <p>We may update this policy from time to time and will post the revised version with a new "Last updated" date.</p> },
      ]}
    />
  );
}
