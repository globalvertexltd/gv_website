import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage, LegalSection, MailLink } from "@/components/legal/LegalPage";
import { site } from "@/lib/site";
import type { TocItem } from "@/types";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description:
    "Terms governing Global Vertex Ltd's website, UK online retail store, mobile apps, website development services and SaaS products.",
  alternates: { canonical: "/terms" },
};

const toc: TocItem[] = [
  { id: "terms-about", label: "1. About Global Vertex Ltd" },
  { id: "terms-retail", label: "2. UK Online Retail & Orders" },
  { id: "terms-returns", label: "3. Cancellations & Refunds" },
  { id: "terms-apps", label: "4. Mobile App Licensing" },
  { id: "terms-web", label: "5. Website Development Services" },
  { id: "terms-saas", label: "6. SaaS Products & Subscriptions" },
  { id: "terms-ip", label: "7. Intellectual Property" },
  { id: "terms-liability", label: "8. Liability & Governing Law" },
];

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms & Conditions"
      intro="Terms governing the use of Global Vertex Ltd's website, UK online retail store, mobile apps, website development services and SaaS products."
      toc={toc}
      badges={
        <span className="rounded-full border border-slate-200 bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-600">
          England &amp; Wales Law
        </span>
      }
    >
      <LegalSection id="terms-about" title="1. About Global Vertex Ltd" first>
        <p>
          This website, our online store, our mobile applications, our website development services and our
          software-as-a-service (SaaS) products are provided by <strong>{site.name}</strong>, a company
          registered in {site.jurisdiction} (Company No. {site.companyNumber}), with registered office at{" "}
          {site.registeredOffice}. For support or legal enquiries, email <MailLink email={site.email} />.
        </p>
      </LegalSection>

      <LegalSection id="terms-retail" title="2. UK Online Retail & Order Acceptance">
        <p>
          All retail product prices are displayed clearly before checkout, including applicable UK taxes where
          required. An order constitutes an offer to purchase; a binding contract is formed once we dispatch your goods
          or send a formal dispatch confirmation email. Made-to-order and print-on-demand items are fulfilled via our
          vetted production partners.
        </p>
      </LegalSection>

      <LegalSection id="terms-returns" title="3. Cancellations, Returns & Statutory Rights">
        <p>
          Under the UK Consumer Contracts Regulations 2013, UK consumers generally have 14 days from delivery to cancel
          standard online retail orders and return unused goods in their original condition. Personalised or
          custom-made items are exempt from change-of-mind cancellation unless faulty. Nothing in these terms affects
          your statutory rights under the Consumer Rights Act 2015 for faulty or misdescribed goods.
        </p>
      </LegalSection>

      <LegalSection id="terms-apps" title="4. Mobile Application Licensing & App Stores">
        <p>
          When our mobile apps (including <strong>Number Ninjas</strong>, <strong>FitVertex</strong>, and{" "}
          <strong>Talk Vertex</strong>) are downloaded from the Apple App Store or Google Play, we grant you a limited,
          non-exclusive, non-transferable, revocable licence to use the software for personal, non-commercial use in
          accordance with the applicable store&apos;s standard End User Licence Agreement (EULA). In-app purchases and
          subscriptions are billed and managed directly by Apple or Google.
        </p>
        <p>
          Our <strong>RemindMe</strong> app for Android has its own{" "}
          <Link href="/reminders/terms.html" className="font-medium text-blue-600 underline">
            RemindMe Terms of Use
          </Link>
          , which apply to that app.
        </p>
      </LegalSection>

      <LegalSection id="terms-web" title="5. Website Development Services">
        <p>
          Each website or web application project is governed by these Terms together with the written quote or
          statement of work we agree with you, which sets out the scope, deliverables, timeline and price. If the two
          conflict, the quote or statement of work applies.
        </p>
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            <strong>Payment:</strong> We may ask for a deposit before work starts and invoice the balance in agreed
            milestones. Invoices are payable within the period stated on them.
          </li>
          <li>
            <strong>Your content and approvals:</strong> You are responsible for the text, images, logos and other
            materials you supply, and for having the right to use them. Delays in providing content, access or
            feedback may move the agreed timeline.
          </li>
          <li>
            <strong>Changes:</strong> Work outside the agreed scope is quoted and agreed in writing before we start it.
          </li>
          <li>
            <strong>Acceptance and fixes:</strong> We will fix defects in our work that you report within the support
            period stated in your quote, at no extra cost.
          </li>
          <li>
            <strong>Hosting and maintenance:</strong> Hosting, domain management, updates and ongoing support are
            optional services provided under a separate agreement or plan.
          </li>
          <li>
            <strong>Consumers:</strong> If you are a consumer, you may cancel within 14 days of agreeing the contract
            under the Consumer Contracts Regulations 2013. If you ask us to start work within that period and then
            cancel, you pay for the work done up to cancellation.
          </li>
        </ul>
      </LegalSection>

      <LegalSection id="terms-saas" title="6. SaaS Products & Subscriptions">
        <p>
          Our SaaS products are provided on a subscription basis. By creating an account you confirm that the
          information you give us is accurate and that you are authorised to accept these Terms for your business.
        </p>
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            <strong>Accounts:</strong> You are responsible for keeping your login details secure and for all activity
            under your account. Tell us promptly if you suspect unauthorised access.
          </li>
          <li>
            <strong>Fees and renewal:</strong> Subscription fees are billed in advance for each billing period and
            renew automatically until cancelled. We will give you at least 30 days&apos; notice of any price change,
            which takes effect from your next billing period.
          </li>
          <li>
            <strong>Cancellation:</strong> You can cancel at any time; cancellation takes effect at the end of your
            current billing period and fees already paid are not refunded, except where the law requires.
          </li>
          <li>
            <strong>Acceptable use:</strong> You must not use our products for anything unlawful, to send spam, to
            infringe others&apos; rights, or to attempt to disrupt, overload or gain unauthorised access to our
            systems. We may suspend accounts that breach this.
          </li>
          <li>
            <strong>Availability:</strong> We aim to keep our products available and secure, but they may be
            interrupted for maintenance, updates or reasons outside our control. We do not guarantee uninterrupted
            service.
          </li>
          <li>
            <strong>Your data:</strong> You keep all rights in the data you upload or connect. We process it only to
            provide the service and as described in our Privacy Policy, and you can export it before your subscription
            ends.
          </li>
          <li>
            <strong>Third-party services:</strong> Where a product connects to third-party platforms (such as
            print-on-demand providers or online marketplaces), your use of those platforms is also subject to their
            own terms.
          </li>
        </ul>
      </LegalSection>

      <LegalSection id="terms-ip" title="7. Intellectual Property">
        <p>
          All trademarks, brand marks, software code, designs, and content published by {site.name} remain our
          exclusive property or that of our licensors. You may not reverse-engineer, copy, redistribute, or
          commercially exploit our software or designs without prior written permission.
        </p>
        <p>
          For website development projects, once you have paid in full, you own the bespoke designs and content we
          create specifically for you. We keep ownership of our pre-existing tools, code libraries and know-how, and
          grant you a perpetual licence to use them as part of your website. Open-source components remain under their
          own licences. Our SaaS products are licensed, not sold: your subscription gives you a right to use them while
          it is active.
        </p>
      </LegalSection>

      <LegalSection id="terms-liability" title="8. Limitation of Liability & Governing Law">
        <p>
          Nothing in these Terms limits or excludes our liability for death or personal injury caused by negligence,
          fraud, or any liability that cannot lawfully be excluded under UK law. Subject to the foregoing, our digital
          services are provided on an &quot;as available&quot; basis and we are not liable for indirect or
          consequential business losses.
        </p>
        <p>
          These Terms &amp; Conditions are governed by and construed in accordance with the laws of{" "}
          <strong>England and Wales</strong>, and the courts of England and Wales shall have jurisdiction over any
          disputes (without prejudice to mandatory local consumer protection laws).
        </p>
      </LegalSection>
    </LegalPage>
  );
}
