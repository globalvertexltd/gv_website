// Made by tools/make_web_pages.py in the RemindMe project. Change the text there, not here.
import type { Metadata } from "next";
import { LegalPage, LegalSection, MailLink } from "@/components/legal/LegalPage";
import { site } from "@/lib/site";
import type { TocItem } from "@/types";

export const metadata: Metadata = {
  title: "RemindMe Terms of Use",
  description: "The terms for using the RemindMe reminder app for Android.",
  alternates: { canonical: "/reminders/terms.html" },
};

const toc: TocItem[] = [
  { id: "the-short-version", label: "1. The short version" },
  { id: "who-we-are", label: "2. Who we are" },
  { id: "who-can-use-it", label: "3. Who can use it" },
  { id: "what-you-may-do", label: "4. What you may do" },
  { id: "alarms-and-reminders", label: "5. Alarms and reminders" },
  { id: "your-reminders-and-backups", label: "6. Your reminders and backups" },
  { id: "voice-features", label: "7. Voice features" },
  { id: "reminders-on-a-locked-phone", label: "8. Reminders on a locked phone" },
  { id: "ads", label: "9. Ads" },
  { id: "remove-ads-and-refunds", label: "10. Remove Ads and refunds" },
  { id: "other-companies-services", label: "11. Other companies' services" },
  { id: "changes-and-ending", label: "12. Changes and ending" },
  { id: "our-responsibility-to-you", label: "13. Our responsibility to you" },
  { id: "law-and-complaints", label: "14. Law and complaints" },
];

export default function Page() {
  return (
    <LegalPage
      title="RemindMe Terms of Use"
      intro="The terms for using the RemindMe reminder app for Android."
      toc={toc}
      badges={
        <span className="rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700">
          Updated: 2 January 2027
        </span>
      }
    >
<LegalSection id="the-short-version" title="1. The short version" first>
<ul className="list-disc space-y-1.5 pl-5">
<li>RemindMe is free to use, with one small ad on the main screen that starts 30 days after you install it. You can remove the ad with a yearly subscription, which renews until you cancel it.</li>
<li>Alarms can fail for reasons outside the app. <strong>Do not rely on RemindMe alone for anything where a missed reminder could cause harm.</strong></li>
<li>Your reminders belong to you. Keep a backup of the ones that matter.</li>
<li>Nothing here takes away the rights the law gives you as a consumer.</li>
</ul>
</LegalSection>
<LegalSection id="who-we-are" title="2. Who we are">
<p>RemindMe for Android (&quot;RemindMe&quot;, &quot;the app&quot;) is provided by {site.name} (&quot;we&quot;, &quot;us&quot;), a company registered in England and Wales (company number {site.companyNumber}), at {site.registeredOffice}. You can write to us at <MailLink email={site.email} />.</p>
<p>These terms are the agreement between you and us for using RemindMe. If they differ from the general terms on our website, these apply to RemindMe. Please do not use the app if you do not agree with them. Our <a href="https://globalvertex.co.uk/privacy/mobile-app/remindme" className="font-medium text-blue-600 hover:underline">privacy policy</a> explains how your information is handled. It is not part of this agreement.</p>
</LegalSection>
<LegalSection id="who-can-use-it" title="3. Who can use it">
<p>RemindMe is made for adults aged 18 and over. It is offered in the United Kingdom, the United States and India.</p>
</LegalSection>
<LegalSection id="what-you-may-do" title="4. What you may do">
<p>You may install and use RemindMe on Android devices that you own or control, for your own use. This permission is personal to you, is not exclusive and cannot be sold or passed on.</p>
<p>You must not:</p>
<ul className="list-disc space-y-1.5 pl-5">
<li>copy, sell or share the app, or publish a changed version of it</li>
<li>take the app apart to find its source code, except where the law allows this</li>
<li>use the app to break the law, or try to get around its ads or purchases</li>
</ul>
<p>The app, its name and its design belong to us or to those who license them to us. Parts of it that are open source stay under their own licences.</p>
</LegalSection>
<LegalSection id="alarms-and-reminders" title="5. Alarms and reminders">
<p>We work hard to make reminders ring on time, but no phone app can promise it. A reminder may be late, quiet or missing, for example when:</p>
<ul className="list-disc space-y-1.5 pl-5">
<li>the phone is switched off, has no battery, or has restarted and has not been unlocked yet. This can happen at night, after an automatic update</li>
<li>notifications are blocked, or battery saving stops the app</li>
<li>the alarm volume is down, or Do Not Disturb or the app&apos;s Quiet Hours are on</li>
<li>the phone&apos;s date, time or time zone is wrong</li>
<li>the app was force-stopped, or the phone&apos;s software has a fault</li>
</ul>
<p><strong>RemindMe is not a medical, safety or emergency product.</strong> Do not use it as your only reminder for medicine, care, safety checks, legal deadlines or anything else where missing it could harm someone or cost a lot. Open <strong>Alarm health check</strong> in the app&apos;s menu to look for common problems.</p>
</LegalSection>
<LegalSection id="your-reminders-and-backups" title="6. Your reminders and backups">
<p>Your reminders belong to you, and we cannot see them. They are kept on your phone and are deleted if you uninstall the app, so we cannot recover them for you.</p>
<p>You can turn on a backup to your own Google Drive in <strong>Settings</strong>, under <strong>Account Sync</strong>. It saves changes only while the app is open. A change made from a notification is saved the next time you open the app. You are responsible for turning it on and for checking that it works. Avoid storing passwords or other very sensitive details in your reminders.</p>
</LegalSection>
<LegalSection id="voice-features" title="7. Voice features">
<p>Adding a task by voice and speaking a task aloud use the speech apps on your phone, which other companies provide. They can make mistakes, so check a task before you save it. Anyone near your phone may hear a spoken reminder.</p>
</LegalSection>
<LegalSection id="reminders-on-a-locked-phone" title="8. Reminders on a locked phone">
<p>A reminder shows its title and note on the screen, also while the phone is locked, so other people may see them. To prevent this, turn on <strong>Hide task details</strong> in <strong>Settings</strong>.</p>
</LegalSection>
<LegalSection id="ads" title="9. Ads">
<p>Google AdMob provides the ad. We do not choose or check each ad, and an ad does not mean that we recommend the product. If you buy something from an advertiser, your agreement is with them.</p>
</LegalSection>
<LegalSection id="remove-ads-and-refunds" title="10. Remove Ads and refunds">
<p><strong>Remove Ads</strong> is an optional yearly subscription. It removes the ad from the app while it is active. The other features are the same with or without it.</p>
<ul className="list-disc space-y-1.5 pl-5">
<li><strong>Price:</strong> Google Play shows the price for a year, with any tax, before you pay.</li>
<li><strong>Renewal:</strong> you pay for one year at a time. The subscription renews every year, and Google Play takes the payment, until you cancel. If the price changes, Google Play tells you before you pay the new price and, where the law or its rules require it, asks you to agree.</li>
<li><strong>How to cancel:</strong> in the app, open the menu, tap <strong>Remove Ads</strong>, then <strong>Manage or cancel subscription</strong>. You can also cancel in Google Play under <strong>Payments and subscriptions</strong>. Cancel before the renewal date to avoid the next payment. Uninstalling the app does not cancel it. The ad stays away until the end of the year you paid for, and then comes back.</li>
<li><strong>Payment:</strong> Google Play takes the payment, and its own terms apply to that as well.</li>
<li><strong>A new phone:</strong> the subscription belongs to the Google account that paid. Sign in to Google Play with the same account, then tap <strong>Restore subscription</strong> in the app.</li>
<li><strong>Refunds:</strong> you can have a full refund if you ask within 14 days of your first payment or of any yearly renewal. You do not need to give a reason. In the app, tap <strong>Remove Ads</strong>, then <strong>Ask for a refund</strong>, or write to <MailLink email={site.email} /> with your order number. You can also ask through <a href="https://support.google.com/googleplay/answer/2479637" className="font-medium text-blue-600 hover:underline">Google Play</a>. We then end the subscription and the ad comes back. After 14 days, you can still cancel the next renewal, and you keep any right to a refund that the law gives you.</li>
</ul>
<p><strong>If you live in the UK,</strong> the law may also give you a right to cancel within 14 days of buying and of each yearly renewal. The refund above is for everyone and does not replace that right. The Consumer Rights Act 2015 also says digital content must be of satisfactory quality, fit for its purpose and as described. If it is not, you may be entitled to a repair or replacement, or to some or all of your money back. Consumers elsewhere have the rights that their own law gives them.</p>
</LegalSection>
<LegalSection id="other-companies-services" title="11. Other companies' services">
<p>RemindMe works with services from other companies, such as Google Play, Google Drive, Google AdMob and your phone&apos;s speech apps. Their own terms apply, and we do not control them. A feature that depends on one of them may stop if that service changes or ends.</p>
</LegalSection>
<LegalSection id="changes-and-ending" title="12. Changes and ending">
<ul className="list-disc space-y-1.5 pl-5">
<li><strong>The app:</strong> we may update it to fix problems, improve it or follow the law. We may also stop offering it. If you have bought Remove Ads, we will not take it away during a year you have paid for, unless the law, a security problem or the end of a service we depend on makes us. If we do, we will refund the part of the year you could not use. Your legal rights stay the same.</li>
<li><strong>These terms:</strong> we may change them for the same reasons. We will post the new version here with a new date, and make important changes clear before they apply. If you do not agree, you can stop using the app.</li>
<li><strong>You</strong> can end this agreement at any time by uninstalling the app. If you have a subscription, cancel it in Google Play as well.</li>
<li><strong>We</strong> may end your permission to use the app if you seriously break these terms.</li>
</ul>
</LegalSection>
<LegalSection id="our-responsibility-to-you" title="13. Our responsibility to you">
<p><strong>Nothing in these terms limits our responsibility where the law does not allow it.</strong> That includes death or personal injury caused by our negligence, fraud, and your legal rights as a consumer about digital content.</p>
<p>If we break these terms or do not use reasonable care and skill, we are responsible for the loss that this foreseeably causes you. If faulty digital content that we supply damages your phone or other digital content because we did not use reasonable care and skill, we will repair the damage or pay you compensation, as the law requires.</p>
<p>As far as the law allows, we are not responsible for:</p>
<ul className="list-disc space-y-1.5 pl-5">
<li>loss that neither of us could have expected when you started using the app</li>
<li>loss that you could have avoided by following our advice, such as keeping a backup or using a second reminder for something important</li>
<li>loss caused by events outside our reasonable control, including faults in your phone, its software or another company&apos;s service</li>
<li>business losses, because the app is for personal use</li>
</ul>
</LegalSection>
<LegalSection id="law-and-complaints" title="14. Law and complaints">
<p>If something goes wrong, please write to us first at <MailLink email={site.email} /> so that we can put it right.</p>
<p>The law of England and Wales applies to these terms. If you are a consumer, you also keep the protection of the mandatory laws of the place where you live, and you may be able to bring a claim in your local courts. In the UK, people in Scotland and Northern Ireland can use the courts there.</p>
<p>If a court finds that one part of these terms does not apply, the rest still does.</p>
</LegalSection>
    </LegalPage>
  );
}
