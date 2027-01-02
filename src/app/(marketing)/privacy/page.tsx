import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage, LegalSection, MailLink } from "@/components/legal/LegalPage";
import { site } from "@/lib/site";
import type { TocItem } from "@/types";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Multi-jurisdiction privacy notice (UK, EU, US, India) for Global Vertex Ltd retail customers, app users, website development clients and SaaS customers.",
  alternates: { canonical: "/privacy" },
};

const toc: TocItem[] = [
  { id: "priv-controller", label: "1. Data Controller & Contact" },
  { id: "priv-collection", label: "2. Data We Collect" },
  { id: "priv-use", label: "3. How & Why We Use Data" },
  { id: "priv-services", label: "4. Website Development & SaaS" },
  { id: "priv-uk", label: "5. UK Disclosures (UK GDPR & DUAA)" },
  { id: "priv-eu", label: "6. EU / EEA Disclosures (EU GDPR)" },
  { id: "priv-us", label: "7. US Disclosures (CCPA / CPRA & COPPA)" },
  { id: "priv-india", label: "8. India Disclosures (DPDPA 2023)" },
  { id: "priv-transfers", label: "9. International Transfers & Retention" },
  { id: "priv-security", label: "10. Security, Children & Changes" },
];

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      intro="Multi-jurisdiction privacy notice for Global Vertex Ltd online retail customers, mobile app users, website development clients and SaaS customers."
      toc={toc}
      badges={
        <>
          <span className="rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700">
            Updated: January 2027
          </span>
          <span className="rounded-full border border-slate-200 bg-slate-100 px-2.5 py-1 font-mono text-xs text-slate-600">
            UK &middot; EU &middot; US &middot; India
          </span>
        </>
      }
    >
      <LegalSection id="priv-controller" title="1. Data Controller & Contact Information" first>
        <p>
          This Privacy Policy explains how <strong>{site.name}</strong> (&quot;we&quot;, &quot;us&quot;, &quot;our&quot;)
          collects, uses, shares, and protects personal data when you visit our website, contact us, purchase goods
          through our UK online retail channels, use our mobile applications (including <strong>Number Ninjas</strong>,{" "}
          <strong>FitVertex</strong>, and <strong>Talk Vertex</strong>), commission website development services from
          us, or use our software-as-a-service (SaaS) products (including the <strong>Trend Insights Engine</strong>{" "}
          and <strong>Print-on-Demand Connector</strong>).
        </p>
        <p>
          Our <strong>RemindMe</strong> app for Android shows ads from Google AdMob and has its own{" "}
          <Link href="/privacy/mobile-app/remindme" className="font-medium text-blue-600 underline">
            RemindMe Privacy Policy
          </Link>
          . If this page and that policy differ, including about ads and the legal basis for them, the RemindMe
          Privacy Policy applies to that app.
        </p>
        <div className="break-anywhere space-y-1 rounded-xl border border-slate-200 bg-slate-50 p-4 text-xs sm:text-sm">
          <p>
            <strong>Data Controller / Data Fiduciary:</strong> {site.name} (Registered in {site.jurisdiction}, Company
            No. {site.companyNumber})
          </p>
          <p>
            <strong>Registered Office:</strong> {site.registeredOffice}
          </p>
          <p>
            <strong>Privacy &amp; Grievance Contact:</strong> <MailLink email={site.email} />
          </p>
        </div>
      </LegalSection>

      <LegalSection id="priv-collection" title="2. Personal Data We Collect">
        <ul className="list-disc space-y-2 pl-5">
          <li>
            <strong>Retail &amp; Order Data:</strong> Name, billing/delivery address, email address, order items, and
            payment confirmation metadata (card details are processed securely by PCI-DSS compliant payment gateways; we
            do not store full card numbers).
          </li>
          <li>
            <strong>Mobile App &amp; Account Data:</strong> Account identifiers, in-app preferences, user-generated
            content (where applicable), and support correspondence.
          </li>
          <li>
            <strong>Device &amp; Diagnostics Data:</strong> Operating system version, device model, app version, crash
            logs, and anonymised performance telemetry used strictly to maintain app stability. In RemindMe,
            Google&apos;s ads service also collects device, diagnostic and advertising data to show and measure ads
            and to prevent fraud, as the{" "}
            <Link href="/privacy/mobile-app/remindme" className="font-medium text-blue-600 underline">
              RemindMe Privacy Policy
            </Link>{" "}
            explains.
          </li>
          <li>
            <strong>Store &amp; Purchase Receipts:</strong> Non-financial transaction tokens provided by Apple App Store
            or Google Play to verify in-app purchases or subscriptions.
          </li>
          <li>
            <strong>Enquiries &amp; Early-Access Sign-ups:</strong> Your name, email address, company name (optional),
            the topic you choose and your message when you use our contact or enquiry forms, and your email address and
            chosen product or platform when you register for early access.
          </li>
          <li>
            <strong>Website Development Client Data:</strong> Contact and billing details of you and your team, project
            briefs, correspondence, and any content, logins or access credentials you provide so we can build, launch
            or maintain your website.
          </li>
          <li>
            <strong>SaaS Account &amp; Usage Data:</strong> Account and workspace details, subscription and billing
            records (payments are processed by third-party payment providers; we do not store full card numbers),
            product usage and audit logs, and data from stores or services you choose to connect.
          </li>
        </ul>
      </LegalSection>

      <LegalSection id="priv-use" title="3. How & Why We Process Personal Data">
        <p>We process personal data only where a valid legal basis applies:</p>
        <ul className="list-disc space-y-2 pl-5">
          <li>
            <strong>Contract Performance:</strong> Fulfilling online retail orders, dispatching print-on-demand
            products, delivering core mobile app functionality, carrying out website development projects, and
            providing SaaS subscriptions you have signed up for.
          </li>
          <li>
            <strong>Steps Before a Contract:</strong> Replying to your enquiries and preparing quotes or proposals at
            your request.
          </li>
          <li>
            <strong>Legal Obligation:</strong> Maintaining statutory accounting, tax, VAT/GST, and consumer protection
            records.
          </li>
          <li>
            <strong>Legitimate Interests:</strong> Securing our infrastructure, preventing fraud, and fixing software
            defects—balanced against your fundamental rights.
          </li>
          <li>
            <strong>Consent:</strong> Optional analytics, marketing communications, or non-essential cookies/SDKs,
            which you may withdraw at any time.
          </li>
        </ul>
      </LegalSection>

      <LegalSection id="priv-services" title="4. Website Development & SaaS Services">
        <p>
          When you are our <strong>client or customer</strong> (for example, you commission a website or subscribe to
          a SaaS product), we are the controller of the business contact, billing and account data described above.
        </p>
        <p>
          When we build, host or maintain a website for you, or when you use our SaaS products to process information
          about <strong>your own customers or users</strong>, you are the controller of that data and we act as your{" "}
          <strong>processor</strong>. In that role we:
        </p>
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            process it only on your documented instructions and under a written data processing agreement in line with
            Article 28 UK GDPR / EU GDPR;
          </li>
          <li>
            use vetted sub-processors (such as cloud hosting, database, email and payment providers) and tell you
            before adding or replacing them;
          </li>
          <li>
            keep it confidential, protect it with appropriate security measures, and help you respond to data subject
            requests and security incidents;
          </li>
          <li>delete or return it at the end of the service, unless the law requires us to keep it.</li>
        </ul>
        <p>
          If you are a customer or user of one of our clients and want to exercise your privacy rights, please contact
          that business directly; we will help them respond. We never sell client or SaaS customer data, and we do not
          use it to train models or for our own marketing.
        </p>
      </LegalSection>

      <LegalSection id="priv-uk" title="5. United Kingdom Disclosures (UK GDPR, DPA 2018 & DUAA 2025)">
        <p>
          If you are located in the United Kingdom, your personal data is protected under the UK General Data
          Protection Regulation (UK GDPR), the Data Protection Act 2018, and the Data (Use and Access) Act 2025 (DUAA
          2025).
        </p>
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            You have the right to access, rectify, erase, restrict, or port your personal data, and to object to
            processing based on legitimate interests.
          </li>
          <li>
            We honour formal data protection complaints directly via <MailLink email={site.email} /> and acknowledge
            receipt within 30 days in accordance with DUAA 2025 complaint-handling requirements.
          </li>
          <li>
            You also have the right to lodge a complaint with the UK Information Commissioner&apos;s Office (
            <a
              href="https://ico.org.uk"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 hover:underline"
            >
              ico.org.uk
            </a>
            ).
          </li>
        </ul>
      </LegalSection>

      <LegalSection id="priv-eu" title="6. European Union & EEA Disclosures (EU GDPR)">
        <p>
          For users in the European Union or European Economic Area, we process personal data in compliance with
          Regulation (EU) 2016/679 (EU GDPR).
        </p>
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            You may exercise your rights of access (Art. 15), rectification (Art. 16), erasure (Art. 17), restriction
            (Art. 18), data portability (Art. 20), and objection (Art. 21) by emailing <MailLink email={site.email} />.
          </li>
          <li>
            Where processing relies on consent, you may withdraw consent at any time without affecting the lawfulness
            of prior processing.
          </li>
          <li>You have the right to lodge a complaint with your local EU/EEA Supervisory Authority.</li>
        </ul>
      </LegalSection>

      <LegalSection id="priv-us" title="7. United States Disclosures (CCPA / CPRA & COPPA)">
        <p>
          If you are a resident of California or another US state with comprehensive privacy legislation (such as
          Virginia, Colorado, Connecticut, or Texas):
        </p>
        <ul className="list-disc space-y-1.5 pl-5">
          <li className="space-y-2">
            <p>
              <strong>Sale and Sharing of Personal Information:</strong> {site.name} does not sell your personal
              information for money. Except for ads in our RemindMe app, we do not share personal information for
              cross-context behavioural advertising.
            </p>
            <p>
              RemindMe shows ads from Google AdMob. Google&apos;s ads service collects and shares data such as the
              advertising ID of your device, your approximate location and how you use the ad. Under some US state
              laws, this may count as a &quot;sale&quot; or &quot;sharing&quot; of personal information, or as
              targeted advertising. The{" "}
              <Link href="/privacy/mobile-app/remindme" className="font-medium text-blue-600 underline">
                RemindMe Privacy Policy
              </Link>{" "}
              explains this and how to opt out.
            </p>
          </li>
          <li>
            <strong>Your US Privacy Rights:</strong> You have the right to know/access the categories and specific
            pieces of personal information we hold, request deletion or correction, and not be discriminated against
            for exercising your privacy rights.
          </li>
          <li>
            <strong>Global Privacy Control (GPC):</strong> Our web properties recognise and respect browser-based
            Global Privacy Control (GPC) opt-out signals automatically.
          </li>
          <li>
            <strong>Children&apos;s Privacy (COPPA):</strong> We do not knowingly collect personal information from
            children under 13 without verifiable parental consent. If you believe a child has provided personal data
            without consent, contact <MailLink email={site.email} /> for prompt deletion.
          </li>
        </ul>
      </LegalSection>

      <LegalSection id="priv-india" title="8. India Disclosures (DPDPA 2023 & DPDP Rules 2025)">
        <p>
          For users located in India, {site.name} acts as a <strong>Data Fiduciary</strong> under the Digital Personal
          Data Protection Act, 2023 (DPDPA 2023) and the Digital Personal Data Protection Rules, 2025.
        </p>
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            <strong>Consent &amp; Purpose Limitation:</strong> Digital personal data is processed strictly for the
            specific, lawful purposes notified to you at collection or for permitted legitimate uses.
          </li>
          <li>
            <strong>Data Principal Rights:</strong> You have the right to access a summary of your personal data and
            processing activities, request correction/completion/erasure, withdraw consent with equal ease, and
            nominate another individual to exercise your rights in the event of death or incapacity.
          </li>
          <li>
            <strong>Children&apos;s Data (Under 18):</strong> Where an app processes personal data of a child under 18
            in India, we do not engage in behavioural tracking, targeted advertising, or processing detrimental to the
            child&apos;s well-being, and require verifiable parental/guardian consent where applicable.
          </li>
          <li>
            <strong>Grievance Redressal:</strong> Contact our Grievance Officer at <MailLink email={site.email} /> with
            subject line <em>&quot;India DPDPA Grievance&quot;</em>. If unresolved, you may escalate to the Data
            Protection Board of India.
          </li>
        </ul>
      </LegalSection>

      <LegalSection id="priv-transfers" title="9. International Data Transfers & Retention">
        <p>
          Because {site.name} is based in the United Kingdom and works with global cloud, app store, and fulfillment
          partners, data may be transferred across borders. We rely on UK Adequacy Regulations, the UK International
          Data Transfer Addendum (IDTA), and EU Standard Contractual Clauses (SCCs) to safeguard international
          transfers.
        </p>
        <p>
          We retain retail transaction and client invoicing records for up to 6 years to satisfy UK HMRC statutory
          obligations. Mobile app diagnostics and support records are retained only for as long as necessary to
          provide the service or until you request account deletion. Enquiries are kept for up to 2 years after our
          last contact with you, and early-access sign-ups until the product launches or you ask us to remove you.
          SaaS account data is kept while your subscription is active and deleted within 90 days after it ends,
          unless you ask us to export it first or the law requires longer retention.
        </p>
      </LegalSection>

      <LegalSection id="priv-security" title="10. Security & Policy Updates">
        <p>
          We implement appropriate technical and organisational measures—including TLS encryption in transit,
          least-privilege access controls, and vetted sub-processors—to protect personal data against unauthorised
          access, alteration, or loss. Material changes to this policy will be posted on this page with an updated
          effective date.
        </p>
      </LegalSection>
    </LegalPage>
  );
}
