import { createFileRoute, Link } from "@tanstack/react-router";
import LegalPage from "@/components/gd/LegalPage";
import { seo } from "@/components/gd/seo";

export const Route = createFileRoute("/nda")({
  component: NdaPage,
  head: () => seo({
    title: "Confidentiality & NDA | Grand Designs",
    description: "Automatic, mutual non-disclosure terms that protect your brand assets, code, project briefs, and business information on every Grand Designs project.",
    path: "/nda",
    breadcrumbs: [{ name: "Confidentiality & NDA", path: "/nda" }],
  }),
});

function NdaPage() {
  return (
    <LegalPage
      current="/nda"
      eyebrow="Legal · Automatic NDA"
      title="Confidentiality & NDA"
      lede="Mutual non-disclosure terms that apply automatically to every project and conversation."
      sections={[
        { title: "Built Into Every Engagement", body: <p>Confidentiality is built into every project. This Confidentiality/NDA applies automatically — with no separate signature needed — as soon as you place an order, share creative briefs or codebase credentials with us, or begin discussing a prospective project, whichever comes first. If you'd prefer a separately signed custom enterprise NDA, we're happy to execute one. These terms are mutual: they protect both you and us.</p> },
        { title: "What's Confidential", body: <p>"Confidential Information" means any non-public information one party shares with the other, in any form, that is marked confidential or that a reasonable person would understand to be confidential. For you, this expressly includes your unreleased brand assets, trademark applications, design systems, software codebases, database schematics, API keys, customer lists, and financial or marketing data. For us, it includes our non-public methods, engineering architectures, pricing calculators, and proprietary agency workflows.</p> },
        { title: "How We Handle It", body: <p>Each party agrees to: use the other's Confidential Information only to discuss and carry out the work; protect it with at least reasonable care; and not disclose it to anyone except employees, freelancers, subcontractors, or advisors who need it for the project and who are bound by confidentiality obligations at least as protective as these. We won't use your Confidential Information to compete with you or against your interests.</p> },
        { title: "What's Not Covered", body: <p>These obligations don't apply to information that is or becomes public through no fault of the receiving party; was already lawfully known without a duty of confidentiality; is independently developed without using the Confidential Information; or is lawfully received from a third party without restriction.</p> },
        { title: "If Disclosure Is Legally Required", body: <p>A party may disclose Confidential Information if required by law or valid legal process, but — where legally allowed — will give the other party prompt notice and reasonable cooperation to seek protection, and will disclose only what's required.</p> },
        { title: "Ownership", body: <p>Confidential Information stays the property of the party that shared it. This NDA grants no rights or licenses except as needed to carry out the work. Ownership of your finished deliverables is covered by our <Link to="/terms">Terms of Service</Link> and <Link to="/royalty-policy">Royalty &amp; Ownership Policy</Link>.</p> },
        { title: "How Long It Lasts", body: <p>These obligations apply to information shared before, during, and after a project. They continue for as long as the information stays confidential — and for trade secrets, for as long as they remain trade secrets under the law. For other Confidential Information, the obligations last at least five (5) years after the last disclosure.</p> },
        { title: "Return or Destruction", body: <p>On written request or when the project ends, each party will return or securely destroy the other's Confidential Information, except for copies required by law or kept in routine backups, which stay subject to this NDA.</p> },
        { title: "Remedies", body: <p>Both parties agree that unauthorized use or disclosure of Confidential Information can cause serious harm that money alone can't fix, so the affected party may seek injunctive or other equitable relief in addition to any other remedy available.</p> },
      ]}
    />
  );
}
