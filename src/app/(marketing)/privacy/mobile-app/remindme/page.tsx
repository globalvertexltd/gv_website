// Made by tools/make_web_pages.py in the RemindMe project. Change the text there, not here.
import type { Metadata } from "next";
import { LegalPage, LegalSection, MailLink } from "@/components/legal/LegalPage";
import { site } from "@/lib/site";
import type { TocItem } from "@/types";

export const metadata: Metadata = {
  title: "RemindMe Privacy Policy",
  description: "How the RemindMe reminder app for Android handles your information.",
  alternates: { canonical: "/privacy/mobile-app/remindme" },
};

const toc: TocItem[] = [
  { id: "the-short-version", label: "1. The short version" },
  { id: "who-we-are", label: "2. Who we are" },
  { id: "what-is-handled-and-why", label: "3. What is handled, and why" },
  { id: "ads", label: "4. Ads" },
  { id: "google-drive-backup", label: "5. Google Drive backup" },
  { id: "voice-announcement", label: "6. Voice announcement" },
  { id: "reminders-on-a-locked-phone", label: "7. Reminders on a locked phone" },
  { id: "adding-a-reminder-by-voice", label: "8. Adding a reminder by voice" },
  { id: "purchases", label: "9. Purchases" },
  { id: "permissions", label: "10. Permissions" },
  { id: "who-information-is-shared-with", label: "11. Who information is shared with" },
  { id: "other-countries", label: "12. Other countries" },
  { id: "how-long-information-is-kept", label: "13. How long information is kept" },
  { id: "security", label: "14. Security" },
  { id: "how-to-delete-your-data", label: "15. How to delete your data" },
  { id: "your-rights", label: "16. Your rights" },
  { id: "children", label: "17. Children" },
  { id: "changes-to-this-policy", label: "18. Changes to this policy" },
];

export default function Page() {
  return (
    <LegalPage
      title="RemindMe Privacy Policy"
      intro="How the RemindMe reminder app for Android handles your information."
      toc={toc}
      badges={
        <span className="rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700">
          Updated: 2 January 2027
        </span>
      }
    >
<LegalSection id="the-short-version" title="1. The short version" first>
<ul className="list-disc space-y-1.5 pl-5">
<li>You do not need an account. Your reminders are kept on your phone, and we cannot see them.</li>
<li>If you turn on backup, a copy goes to <strong>your own</strong> Google Drive, not to us.</li>
<li>The app is free because of one small ad from Google on the main screen. It starts 30 days after you install the app. Google collects some data to show it. Your reminders are never used for ads.</li>
<li>You can remove the ad with a yearly subscription.</li>
<li>We do not use analytics tools of our own, and we do not sell your reminders or your contact details.</li>
</ul>
</LegalSection>
<LegalSection id="who-we-are" title="2. Who we are">
<p>This policy explains how the RemindMe app for Android (&quot;RemindMe&quot;, &quot;the app&quot;) handles your information. RemindMe is provided by {site.name} (&quot;we&quot;, &quot;us&quot;), a company registered in England and Wales (company number {site.companyNumber}), at {site.registeredOffice}. We are the data controller for the information described here, except where we say that another company is responsible.</p>
<p>For any privacy question or complaint, write to <MailLink email={site.email} />. If this policy differs from the general privacy policy on our website, this one applies to RemindMe.</p>
</LegalSection>
<LegalSection id="what-is-handled-and-why" title="3. What is handled, and why">
<div className="overflow-x-auto rounded-xl border border-slate-200" role="region" aria-label="Table" tabIndex={0}>
<table className="w-full min-w-[34rem] text-left text-xs sm:text-sm">
<thead className="bg-slate-50"><tr><th scope="col" className="px-3 py-2 font-semibold text-obsidian">Information</th><th scope="col" className="px-3 py-2 font-semibold text-obsidian">Why</th><th scope="col" className="px-3 py-2 font-semibold text-obsidian">Legal basis (UK and EU GDPR)</th></tr></thead>
<tbody><tr className="border-t border-slate-200 align-top"><td className="px-3 py-2"><strong>Your reminders and settings:</strong> titles, notes, subtasks, categories, dates, times, repeats, completed tasks and app settings. Kept on your phone.</td><td className="px-3 py-2">To save your reminders and alert you</td><td className="px-3 py-2">Performance of our contract with you, where data protection law applies</td></tr>
<tr className="border-t border-slate-200 align-top"><td className="px-3 py-2"><strong>Google Drive backup, only if you turn it on:</strong> a copy of the above, your phone&apos;s make and model, the number of tasks, the date, and a random code that tells your phones apart. The email address of the Google account you choose is kept on your phone.</td><td className="px-3 py-2">To back up and restore your reminders</td><td className="px-3 py-2">Performance of our contract with you: you ask for this feature</td></tr>
<tr className="border-t border-slate-200 align-top"><td className="px-3 py-2"><strong>Ads, from 30 days after installing:</strong> see &quot;Ads&quot; below</td><td className="px-3 py-2">To show an ad, measure it and prevent fraud, which pays for the free app</td><td className="px-3 py-2">Your consent, where the law requires it. Otherwise our legitimate interest in paying for the app</td></tr>
<tr className="border-t border-slate-200 align-top"><td className="px-3 py-2"><strong>Your answer about ads.</strong> Kept on your phone. Where Google&apos;s form is shown, Google also handles the answer.</td><td className="px-3 py-2">To respect your choice</td><td className="px-3 py-2">Legal obligation</td></tr>
<tr className="border-t border-slate-200 align-top"><td className="px-3 py-2"><strong>The country of your mobile network and SIM card,</strong> or your phone&apos;s region setting. Read on your phone. We do not store it or send it to ourselves.</td><td className="px-3 py-2">To apply the right privacy rules for ads</td><td className="px-3 py-2">Legal obligation, and our legitimate interest in following local law</td></tr>
<tr className="border-t border-slate-200 align-top"><td className="px-3 py-2"><strong>Remove Ads subscription:</strong> whether you have it and whether it renews, and the order details that Google Play shows us, such as the order number, date, amount and country. We never see your card details.</td><td className="px-3 py-2">To remove the ad, restore your subscription, give refunds and keep accounts</td><td className="px-3 py-2">Performance of our contract with you, and legal obligation for accounts</td></tr>
<tr className="border-t border-slate-200 align-top"><td className="px-3 py-2"><strong>Emails you send us:</strong> your address and message. The app suggests adding the app version, Android version and phone model, or your order number for a refund. You can delete these before sending.</td><td className="px-3 py-2">To reply and solve your problem</td><td className="px-3 py-2">Our legitimate interest in supporting users, and legal obligation for data requests</td></tr>
</tbody>
</table>
</div>
<p>Google Play may also give us summary reports about installs, crashes and ratings. Google collects these under its own privacy policy and your phone&apos;s settings.</p>
</LegalSection>
<LegalSection id="ads" title="4. Ads">
<p>For the first 30 days after you install the app, it shows no ads and does not start Google&apos;s ads service. After that, one ad from Google AdMob may appear on the main screen. There is never an ad on an alarm.</p>
<p>To show, choose and measure ads, and to prevent fraud, Google&apos;s ads service automatically collects and shares:</p>
<ul className="list-disc space-y-1.5 pl-5">
<li><strong>approximate location,</strong> worked out from your IP address. The app does not ask for your phone&apos;s location</li>
<li><strong>how you use the ad and the app,</strong> such as opening the app and tapping an ad</li>
<li><strong>technical information,</strong> such as crash logs, how fast the app starts and battery use</li>
<li><strong>identifiers,</strong> such as your phone&apos;s advertising ID, the app set ID and, where they apply, other identifiers for signed-in accounts</li>
</ul>
<p>This data is encrypted while it is sent. Google and its advertising partners use it under their own privacy policies, and Google is an independent data controller for it. Read <a href="https://policies.google.com/technologies/partner-sites" className="font-medium text-blue-600 hover:underline">how Google uses information from sites or apps that use its services</a>.</p>
<p><strong>We never give Google&apos;s ads service your reminders,</strong> your Google Drive backup or your emails to us.</p>
<h3 className="pt-2 font-display text-base font-bold text-obsidian">Your choices about ads</h3>
<ul className="list-disc space-y-1.5 pl-5">
<li><strong>UK, European Economic Area and Switzerland:</strong> before any ad is requested, Google&apos;s form asks for your consent and lists the partners. If you refuse, you may see no ad, or an ad that is not based on your profile.</li>
<li><strong>India:</strong> if Google&apos;s form does not apply, the app asks you itself. If you choose <strong>No thanks</strong>, there is no ad.</li>
<li><strong>United States and other countries:</strong> unless your mobile network and SIM card show only the UK or India, we ask Google to use restricted data processing, which limits how it uses data to choose ads. Where US state law gives you the right to opt out of the &quot;sale&quot; or &quot;sharing&quot; of personal information, or of targeted advertising, you can use Privacy choices when it is shown, or write to us.</li>
<li><strong>Change your mind at any time:</strong> open the menu, then <strong>Settings</strong>, then <strong>Privacy choices</strong>. It is shown where these choices apply, also while you have a subscription. Withdrawing consent does not affect what happened before.</li>
<li><strong>Remove the ad:</strong> open the menu and tap <strong>Remove Ads</strong>. While the subscription is active, the app does not request ads. Each time it opens afresh, it still asks Google whether you have privacy choices to show, so that you can change an earlier answer.</li>
<li><strong>Reset or delete your advertising ID</strong> in your phone&apos;s settings, usually under Privacy, then Ads.</li>
</ul>
<h3 className="pt-2 font-display text-base font-bold text-obsidian">Age check in some US states</h3>
<p>Some US states require app stores to share a user&apos;s age range with apps. If your phone may be in the United States, the app asks Google Play each time it opens afresh, from the first day, whether this applies. Only if it does, the app then asks Google Play for your age range. Google Play may ask you about this. The age range is used only to turn off ads and purchases for people under 18. If we get no answer, ads and purchases also stay off. We do not store the age range or pass it on.</p>
</LegalSection>
<LegalSection id="google-drive-backup" title="5. Google Drive backup">
<p>Backup is off until you turn it on in <strong>Settings</strong>, under <strong>Account Sync</strong>. You choose the Google account and agree on Google&apos;s own screen. The app then saves your reminders and settings to a hidden folder in <strong>your</strong> Google Drive that only this app can open. It cannot see your other files. We have no access to your Drive or your backups.</p>
<p>The app keeps the backups of the last 7 days that have one, for each phone. Google stores them under <a href="https://policies.google.com/privacy" className="font-medium text-blue-600 hover:underline">its privacy policy</a>.</p>
<p>RemindMe uses information received from Google Drive only to provide backup and restore. Its use follows the <a href="https://developers.google.com/terms/api-services-user-data-policy" className="font-medium text-blue-600 hover:underline">Google API Services User Data Policy</a>, including the Limited Use requirements. It is never used for ads, sold, or read by us.</p>
<p>Backups are made while the app is open. A change made from a notification is saved the next time you open the app.</p>
<p><strong>To take back access,</strong> open <strong>Settings</strong>, then <strong>Account Sync</strong>, and tap <strong>Remove Google access</strong> while backup is on. You can also do this in your <a href="https://myaccount.google.com/connections" className="font-medium text-blue-600 hover:underline">Google Account</a>. Turning backup off, deleting the backups or uninstalling the app does not take back the access.</p>
<p><strong>Other phone backups:</strong> the app asks Android not to include its data in your phone&apos;s normal backup or when moving to a new phone. To keep your reminders, use the Google Drive backup.</p>
</LegalSection>
<LegalSection id="voice-announcement" title="6. Voice announcement">
<p>This is off until you agree to it. The app asks you once you have a reminder that will ring, and you can change your answer at any time in <strong>Settings</strong>, under <strong>Speak time and task</strong>.</p>
<p>When it is on, RemindMe gives one sentence, with the time and the name of the task, to the text-to-speech app on your phone just before a reminder rings. That app, often Google&apos;s, says it aloud. RemindMe uses only voices that the text-to-speech app marks as working without the internet. If there is none, the reminder rings without a voice.</p>
<p>The text-to-speech app works under its own provider&apos;s privacy policy, and may send that provider technical information about how it is used. Anyone near your phone can hear the announcement.</p>
</LegalSection>
<LegalSection id="reminders-on-a-locked-phone" title="7. Reminders on a locked phone">
<p>When a reminder rings, its title and note are shown in a notification and on the alarm screen, also while the phone is locked. Anyone who can see your phone can read them. To prevent this, turn on <strong>Hide task details</strong> in <strong>Settings</strong>. Notifications, and the alarm screen of a locked phone, then show only that there is a reminder and when it is due. If the spoken announcement is on, it still says the name of the task.</p>
</LegalSection>
<LegalSection id="adding-a-reminder-by-voice" title="8. Adding a reminder by voice">
<p>When you tap the microphone, your phone&apos;s own speech app opens, listens, and gives RemindMe only the text. RemindMe does not record you and does not have microphone permission. The speech app, often Google&apos;s, may send your voice to its provider under that provider&apos;s privacy policy.</p>
</LegalSection>
<LegalSection id="purchases" title="9. Purchases">
<p>Google Play handles payment, and we do not receive your card details. When you open the app, it asks Google Play whether you have Remove Ads. Google Play&apos;s payment software may also send technical information to Google. See <a href="https://policies.google.com/privacy" className="font-medium text-blue-600 hover:underline">Google&apos;s privacy policy</a>.</p>
</LegalSection>
<LegalSection id="permissions" title="10. Permissions">
<div className="overflow-x-auto rounded-xl border border-slate-200" role="region" aria-label="Table" tabIndex={0}>
<table className="w-full min-w-[34rem] text-left text-xs sm:text-sm">
<thead className="bg-slate-50"><tr><th scope="col" className="px-3 py-2 font-semibold text-obsidian">Permission</th><th scope="col" className="px-3 py-2 font-semibold text-obsidian">Why</th></tr></thead>
<tbody><tr className="border-t border-slate-200 align-top"><td className="px-3 py-2">Notifications, and alarms on the full screen</td><td className="px-3 py-2">To alert you when a reminder is due</td></tr>
<tr className="border-t border-slate-200 align-top"><td className="px-3 py-2">Exact alarms</td><td className="px-3 py-2">To ring at the right time</td></tr>
<tr className="border-t border-slate-200 align-top"><td className="px-3 py-2">Start after a restart, keep the phone awake, run while ringing, vibrate</td><td className="px-3 py-2">So alarms still work once the phone is unlocked after a restart, and can sound and vibrate</td></tr>
<tr className="border-t border-slate-200 align-top"><td className="px-3 py-2">Internet and network state</td><td className="px-3 py-2">For ads, Google Drive backup, and purchases</td></tr>
<tr className="border-t border-slate-200 align-top"><td className="px-3 py-2">Basic phone state</td><td className="px-3 py-2">Added by Google&apos;s ads service, to see the type of connection. It does not give access to your phone number or calls</td></tr>
<tr className="border-t border-slate-200 align-top"><td className="px-3 py-2">Advertising ID</td><td className="px-3 py-2">For ads, as described above</td></tr>
<tr className="border-t border-slate-200 align-top"><td className="px-3 py-2">Google Play billing</td><td className="px-3 py-2">To subscribe to Remove Ads</td></tr>
</tbody>
</table>
</div>
<p>The app does not ask for your contacts, location, camera, microphone, photos or files. You can turn off notifications in your phone&apos;s settings, but reminders may then not alert you.</p>
</LegalSection>
<LegalSection id="who-information-is-shared-with" title="11. Who information is shared with">
<ul className="list-disc space-y-1.5 pl-5">
<li><strong>Google,</strong> for ads, consent, purchases and, if you turn it on, Google Drive backup.</li>
<li><strong>Google&apos;s advertising partners,</strong> as listed in the consent form where it is shown.</li>
<li><strong>Our email provider,</strong> when you write to us.</li>
<li><strong>Authorities or advisers,</strong> where the law requires it or to protect legal rights.</li>
<li><strong>A buyer or successor,</strong> if our business or the app is transferred, subject to this policy.</li>
</ul>
<p>We do not make automated decisions about you that have legal or similarly significant effects.</p>
</LegalSection>
<LegalSection id="other-countries" title="12. Other countries">
<p>RemindMe is offered in the United Kingdom, the United States and India. The parts of this policy about the European Economic Area and Switzerland are there for people who travel or live there while using it.</p>
<p>Google, its partners and our email provider may process information outside the UK and the European Economic Area. Where we are responsible for the transfer, we rely on adequacy regulations or decisions, or on approved safeguards such as the UK International Data Transfer Agreement or Addendum and the EU Standard Contractual Clauses. Write to us for a copy of the safeguards that apply.</p>
</LegalSection>
<LegalSection id="how-long-information-is-kept" title="13. How long information is kept">
<div className="overflow-x-auto rounded-xl border border-slate-200" role="region" aria-label="Table" tabIndex={0}>
<table className="w-full min-w-[34rem] text-left text-xs sm:text-sm">
<thead className="bg-slate-50"><tr><th scope="col" className="px-3 py-2 font-semibold text-obsidian">Information</th><th scope="col" className="px-3 py-2 font-semibold text-obsidian">How long</th></tr></thead>
<tbody><tr className="border-t border-slate-200 align-top"><td className="px-3 py-2">Reminders and settings on your phone</td><td className="px-3 py-2">Until you delete them or uninstall the app. You can choose to have old completed tasks deleted automatically</td></tr>
<tr className="border-t border-slate-200 align-top"><td className="px-3 py-2">Safety copy made before you restore a backup</td><td className="px-3 py-2">On your phone, until you undo the restore, the next restore replaces it, or you uninstall the app</td></tr>
<tr className="border-t border-slate-200 align-top"><td className="px-3 py-2">Google Drive backups</td><td className="px-3 py-2">The last 7 days with a backup, for each phone. <strong>They stay in your Google Drive after you uninstall the app,</strong> until you delete them</td></tr>
<tr className="border-t border-slate-200 align-top"><td className="px-3 py-2">Your answer about ads</td><td className="px-3 py-2">On your phone, until you change it or uninstall the app</td></tr>
<tr className="border-t border-slate-200 align-top"><td className="px-3 py-2">Data collected by Google for ads</td><td className="px-3 py-2">As described in Google&apos;s privacy policy</td></tr>
<tr className="border-t border-slate-200 align-top"><td className="px-3 py-2">Purchase records</td><td className="px-3 py-2">As long as tax and accounting law requires, normally 6 years after the end of the financial year</td></tr>
<tr className="border-t border-slate-200 align-top"><td className="px-3 py-2">Support emails</td><td className="px-3 py-2">Up to 2 years after our last contact</td></tr>
</tbody>
</table>
</div>
</LegalSection>
<LegalSection id="security" title="14. Security">
<p>Your reminders are kept in the app&apos;s private storage on your phone. Backups, ads and purchases use encrypted connections. No method of storage or sending is completely secure, so protect your phone with a screen lock, and do not keep passwords or other very sensitive details in your reminders.</p>
</LegalSection>
<LegalSection id="how-to-delete-your-data" title="15. How to delete your data">
<ul className="list-disc space-y-1.5 pl-5">
<li><strong>Reminders:</strong> delete them in the app, or uninstall the app to remove everything it keeps on your phone.</li>
<li><strong>Google Drive backups:</strong> before you uninstall, open <strong>Settings</strong>, then <strong>Account Sync</strong>, then <strong>Delete all backups from Google Drive</strong>. You can also delete the app&apos;s hidden data in Google Drive&apos;s own settings, under Manage apps.</li>
<li><strong>Emails and other information we hold:</strong> write to us and ask.</li>
</ul>
</LegalSection>
<LegalSection id="your-rights" title="16. Your rights">
<p>Depending on where you live, you may have the right to access, correct, delete or receive a copy of your personal information, to restrict or object to its use, and to withdraw consent. You can object to any use based on our legitimate interests. To use these rights, write to <MailLink email={site.email} />. We reply within one month where UK or EU law applies, and within the time the law sets elsewhere. We will not treat you worse for using your rights.</p>
<p>We cannot see the reminders on your phone or in your Google Drive, so only you can view, change or delete those. For data that Google holds, use your <a href="https://myaccount.google.com/" className="font-medium text-blue-600 hover:underline">Google account settings</a> or contact Google.</p>
<p>If you have a complaint, please write to us first so that we can put it right. You can also complain to the <a href="https://ico.org.uk/make-a-complaint/" className="font-medium text-blue-600 hover:underline">UK Information Commissioner&apos;s Office</a> or to the data protection authority where you live.</p>
</LegalSection>
<LegalSection id="children" title="17. Children">
<p>RemindMe is made for adults aged 18 and over, and is not directed at children. If you believe a child has given us personal information, write to us and we will delete it.</p>
</LegalSection>
<LegalSection id="changes-to-this-policy" title="18. Changes to this policy">
<p>We will post any change on this page and update the date at the top. We will make significant changes clear before they apply, for example in the app&apos;s update notes, and ask for consent where the law requires it.</p>
</LegalSection>
    </LegalPage>
  );
}
