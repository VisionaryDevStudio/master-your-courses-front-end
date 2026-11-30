/*
 * Legal pages: Terms of Service (including refunds and cancellations), Privacy Policy, Cookie Policy.
 * refund-policy.html is kept only as a redirect to the Terms refund section, so old links keep working.
 *
 * DRAFT FOR LEGAL REVIEW. Written from facts the business has confirmed: company details, Stripe
 * payments, the 3-day card-on-file trial, On-Demand Course pricing, charges after the trial are
 * non-refundable, cancelling from Billing & Subscription, what the forms collect, and the U.S. and
 * Canada service area. Open items for the lawyer are in LEGAL_TODO (not shown on the site).
 */
import { escapeHtml, renderSharedShell } from "./site_shell.mjs";
import { CONTACT_DETAILS, buildBreadcrumbSchema } from "./seo_schemas.mjs";

export const LEGAL_LAST_UPDATED = "November 29, 2026";

export const LEGAL_TODO = Object.freeze([
  "Confirm governing law and courts (drafted as Alberta, Canada, with consumer-law carve-outs)",
  "Confirm refund and missed-session rules for 1-on-1 plans and Live Group Cohorts (drafted: set in the written plan; delivered sessions non-refundable)",
  "Confirm On-Demand renewals are also non-refundable (drafted: yes, like the first charge after the trial)",
  "Confirm how long data is kept and where it is stored; name a privacy officer if required",
  "List any analytics, advertising or SMS tools before they are added"
]);

const CO = "Master Your Courses Inc.";
const link = (href, text) => `<a href="${href}" class="font-semibold text-brand hover:underline">${text}</a>`;
const mail = link(`mailto:${escapeHtml(CONTACT_DETAILS.email)}`, escapeHtml(CONTACT_DETAILS.email));
const contactBlock = `<p>${CO}<br />${escapeHtml(CONTACT_DETAILS.fullAddress)}<br />Email: ${mail}<br />Phone: ${link(escapeHtml(CONTACT_DETAILS.phoneHref), escapeHtml(CONTACT_DETAILS.phoneDisplay))}</p>`;
const BILLING = "<strong>Billing &amp; Subscription</strong>";

/* --------------------------------------------------------------------------- Terms of Service */
const TERMS = [
  ["about", "About These Terms", `
    <p>These Terms of Service (the “Terms”) are a binding agreement between you and ${CO} (“Master Your Courses”, “we”, “us” or “our”). They apply when you visit our website, create an account, start a free trial, enroll in a program, or use any of our learning tools, live classes, sessions, videos, practice materials or student community (together, the “Services”).</p>
    <p>By using the Services, you agree to these Terms and to our ${link("./privacy.html", "Privacy Policy")}. If you do not agree, please do not use the Services.</p>
    <p>In these Terms, “you” means the person using the Services and, where a parent or guardian enrolls a student, both the parent or guardian and the student. “Parent” includes a legal guardian.</p>`],
  ["eligibility", "Who Can Use the Services", `
    <p>Our Services are designed for middle school, high school and university students and their families in the United States and Canada.</p>
    <ul>
      <li><strong>Students under 18</strong> may use the Services only with the permission of a parent, who agrees to these Terms on the student’s behalf and is responsible for the account, including any payments.</li>
      <li><strong>Students under 13</strong> may use the Services only through an account created or approved by a parent, as described in our ${link("./privacy.html#children", "Privacy Policy")}.</li>
      <li>If you create an account for someone else, you confirm you have the authority to do so and to agree to these Terms for them.</li>
    </ul>`],
  ["accounts", "Accounts and Security", `
    <p>To use most of the Services you need an account. You can sign up with an email address and password or with your Google account.</p>
    <ul>
      <li>Give us accurate information and keep it up to date, including the email address we use for billing and trial reminders.</li>
      <li>Keep your login details private. You are responsible for activity on your account. Tell us right away at ${mail} if you think someone has accessed it without permission.</li>
      <li>Each account is for one student. Accounts may not be shared, sold or transferred, and course access may not be used by more than one student.</li>
    </ul>`],
  ["programs", "Our Programs", `
    <p>We offer three kinds of programs. What each one includes, its schedule and its price are shown on the program page or confirmed with you in writing before you pay. If the two differ, what we confirm with you in writing applies.</p>
    <ul>
      <li><strong>1-on-1 Mentorship:</strong> private sessions with a mentor, sold as plans of a set number of hours.</li>
      <li><strong>Live Group Cohorts:</strong> live classes on a set schedule with other students, plus the practice and support described for that cohort.</li>
      <li><strong>On-Demand Courses:</strong> video lessons, practice questions, written-response feedback, exams and community access that your student can use at any time, sold as a subscription.</li>
    </ul>
    <p>Some courses are available through our team rather than online checkout. When you send a request, we contact you to discuss options. Sending a request does not create an enrollment or any obligation to pay.</p>
    <p>We may update course content, schedules, features and mentors over time to keep programs current. If a change materially reduces what you paid for, we will tell you and work with you on a fair solution.</p>`],
  ["payments", "Prices and Payments", `
    <ul>
      <li>Prices are shown in U.S. dollars unless we say otherwise, and do not include taxes, which are added where required.</li>
      <li>Card payments are processed by our payment provider, Stripe. We do not store your full card number. Your use of Stripe is also subject to Stripe’s terms.</li>
      <li>By adding a payment method, you authorize us to charge it for the program or plan you choose, including recurring charges for subscriptions, until you cancel.</li>
      <li>If a payment fails, we may retry it, ask you to update your payment method, and pause access until payment is made.</li>
      <li>We may change prices in the future. Price changes for an existing subscription take effect at your next renewal, and we will tell you in advance by email.</li>
    </ul>`],
  ["trials", "Free Trials and Subscriptions", `
    <p>Our On-Demand Courses are subscriptions with a free trial. Here is how they work:</p>
    <ul>
      <li><strong>Card required.</strong> A valid payment method is required to start a free trial. A student may ask a parent to add it, in which case the trial starts once the card is saved.</li>
      <li><strong>Trial length.</strong> The free trial lasts 3 days (72 hours) from the moment it starts. The date it ends is shown when you sign up and in your account.</li>
      <li><strong>Automatic start.</strong> If you do not cancel before the trial ends, your paid plan starts automatically and your card is charged the plan price: $399 once a year for the Yearly Plan or $79 a month for the Monthly Plan (or the price shown at sign-up).</li>
      <li><strong>Automatic renewal.</strong> Your plan renews at the end of each billing period (each year or each month) and your card is charged again, until you cancel.</li>
      <li><strong>One trial per family.</strong> Free trials are for new customers. We may decline a trial if one has already been used for the same student, account or payment method.</li>
    </ul>`],
  ["refunds-and-cancellations", "Refunds and Cancellations", `
    <h3>How to cancel an On-Demand Course</h3>
    <p>You can cancel at any time in your account under ${BILLING}. You can also email ${mail} from the email address on the account. When you cancel:</p>
    <ul>
      <li><strong>During the free trial:</strong> you will not be charged. Your access ends when the trial ends.</li>
      <li><strong>After the trial:</strong> your plan will not renew. You keep access until the end of the billing period you have already paid for.</li>
    </ul>
    <h3>Refunds for On-Demand Courses</h3>
    <p><strong>Charges made after the free trial ends are non-refundable.</strong> This includes the first charge when your plan starts and each renewal charge, and it applies whether or not the course was used during that period. We do not give partial refunds or credits for unused time. To avoid being charged, cancel in ${BILLING} before your trial ends or before your next renewal date.</p>
    <h3>1-on-1 Mentorship and Live Group Cohorts</h3>
    <p>Payment, rescheduling, missed-session and refund terms for 1-on-1 plans and Live Group Cohorts depend on the plan you choose and are confirmed with you in writing before you pay. Unless your written plan says otherwise, fees for sessions or classes that have already taken place are non-refundable.</p>
    <h3>Charges you do not recognize</h3>
    <p>If you see a charge you do not recognize or believe was made in error, email ${mail} with the account email and the date of the charge. We will look into it promptly and correct any billing error. Please contact us before disputing a charge with your bank, so we can resolve it quickly.</p>
    <h3>Your rights under law</h3>
    <p>Nothing in this section limits any refund or cancellation rights you have under consumer protection laws that cannot be waived where you live.</p>`],
  ["sessions", "Sessions, Classes and Scheduling", `
    <ul>
      <li><strong>Scheduling.</strong> Session times for 1-on-1 Mentorship are agreed with your mentor or our team. Live Group Cohorts follow the published schedule for that cohort.</li>
      <li><strong>Changes and missed sessions.</strong> Rescheduling and missed-session rules are part of your written plan. Please give as much notice as you can if your student cannot attend.</li>
      <li><strong>Mentor changes.</strong> We match students with mentors based on subject and needs. If a mentor becomes unavailable, or if a match is not working, we will arrange a suitable replacement.</li>
      <li><strong>Recordings.</strong> Some live classes and sessions are recorded so students can review them. Recordings are for enrolled students only and may not be downloaded, shared or reposted.</li>
      <li><strong>Technology.</strong> Students need a reliable internet connection and a device that can run our platform. We are not responsible for sessions missed because of a student’s own equipment or connection.</li>
    </ul>`],
  ["conduct", "Student Conduct and Community Rules", `
    <p>We want every class, session and community space to be respectful and focused on learning. You agree not to:</p>
    <ul>
      <li>harass, bully, threaten or discriminate against mentors, staff or other students, or post anything offensive or inappropriate;</li>
      <li>share personal contact details publicly in the community, or ask other students for theirs;</li>
      <li>record, screenshot or share live classes, sessions or other students’ work without permission;</li>
      <li>share your login, resell access, or copy, scrape or download course materials in bulk;</li>
      <li>upload viruses or harmful code, or try to access parts of the platform you are not authorized to use;</li>
      <li>use the Services for anything unlawful.</li>
    </ul>
    <p>If these rules are broken, we may remove posts, remove a student from a class or community space, or suspend or close the account. Where the problem is serious, this may happen without a refund.</p>`],
  ["integrity", "Academic Integrity", `
    <p>We help students understand material and build skills. We do not complete graded homework, tests, exams, applications or essays for students, and the Services may not be used to cheat or to submit someone else’s work as your own. Feedback on written work is meant to help the student revise it themselves.</p>`],
  ["content", "Our Content and Your Content", `
    <h3>Our content</h3>
    <p>Lessons, videos, practice questions, explanations, notes, exams, the platform and our brand are owned by Master Your Courses or our licensors and are protected by copyright and other laws. While your account is active and paid, we give the enrolled student a personal, non-transferable license to use them for their own study. You may not copy, share, sell, publish or create other products from them.</p>
    <h3>Your content</h3>
    <p>You keep ownership of work your student submits, such as written answers and community posts. You give us permission to store, review and display that content as needed to provide the Services, for example to give feedback or show a post in the community. We will not publish a student’s work or name outside the platform without permission.</p>
    <h3>Third-party exam names</h3>
    <p>AP and SAT are trademarks of the College Board, and other exam and competition names belong to their owners. They are used only to describe the exams our programs prepare for. Master Your Courses is not affiliated with or endorsed by these organizations.</p>`],
  ["communications", "Communications", `
    <p>By creating an account, starting a trial or sending us a request, you agree that we may contact you by email, phone or text message about your request, account, trial, billing, schedule and student progress. We may also send updates about our programs, and you can opt out of those at any time using the unsubscribe link or by contacting us. Account, billing and safety messages will still be sent while you have an account. Standard message and data rates may apply to texts.</p>`],
  ["third-party", "Third-Party Services", `
    <p>The Services rely on trusted providers, such as Stripe for payments, Google for sign-in, and providers for video, email and live classes. Their services may be subject to their own terms. Our website may also link to other sites we do not control, and we are not responsible for their content.</p>`],
  ["no-guarantee", "No Guarantee of Results", `
    <p>Our mentors and materials are designed to help students learn and improve, and we share real results from past students. However, every student is different, and outcomes depend on many things outside our control, including effort, attendance and starting point. We do not guarantee any particular grade, exam score, contest result or admission outcome.</p>`],
  ["disclaimers", "Disclaimers", `
    <p>We work to keep the Services accurate, available and secure, but they are provided “as is” and “as available”. To the fullest extent the law allows, we do not promise that the Services will always be uninterrupted or error-free, and we make no warranties beyond those set out in these Terms or required by law.</p>`],
  ["liability", "Limitation of Liability", `
    <p>To the fullest extent the law allows, Master Your Courses and its team will not be liable for indirect, incidental, special or consequential losses, or for lost profits or data, arising from the Services. Our total liability for any claim relating to the Services is limited to the amount you paid us for the program or plan the claim relates to in the 12 months before the claim arose.</p>
    <p>Some places do not allow these limits, so they may not apply to you. Nothing in these Terms excludes liability that cannot be excluded by law.</p>`],
  ["indemnity", "Indemnity", `
    <p>If you break these Terms or misuse the Services, and that leads to a claim against us by someone else, you agree to cover the reasonable costs and losses that result, to the extent the law allows.</p>`],
  ["termination", "Ending Your Use of the Services", `
    <p>You can stop using the Services and cancel any subscription at any time as described in ${link("#refunds-and-cancellations", "Refunds and Cancellations")}. We may suspend or close an account if these Terms are broken, if payment is not made, or if needed to protect students, mentors or the platform. If we close an account for reasons other than a breach of these Terms, we will refund the unused portion of any prepaid fees.</p>
    <p>Sections that by their nature should continue after an account is closed, such as content ownership, refunds, limitation of liability and disputes, will continue to apply.</p>`],
  ["disputes", "Disputes and Governing Law", `
    <p>If you have a concern, please contact us first at ${mail}. Most issues can be solved quickly this way, and we will try in good faith to resolve any dispute within 30 days.</p>
    <p>These Terms are governed by the laws of the Province of Alberta and the federal laws of Canada that apply there. Any dispute that we cannot resolve together will be handled by the courts of Alberta, unless the consumer protection laws where you live give you the right to bring the claim in your own province or state, in which case you keep that right.</p>`],
  ["changes", "Changes to These Terms", `
    <p>We may update these Terms as our Services change. If we make an important change, we will update the date at the top of this page and notify account holders by email before the change takes effect. Changes do not apply to charges already made. If you do not agree with a change, you can cancel before it takes effect.</p>`],
  ["general", "General", `
    <p>These Terms, together with our Privacy Policy and any written plan we confirm with you, are the entire agreement between you and us about the Services. If any part of these Terms is found unenforceable, the rest remains in effect. If we do not enforce a term right away, we still keep the right to enforce it later. You may not transfer your rights under these Terms. We may transfer ours as part of a reorganization or sale of our business, with notice to you.</p>`],
  ["contact", "Contact Us", `<p>Questions about these Terms, billing or cancellations? We’re happy to help.</p>${contactBlock}`]
];

/* --------------------------------------------------------------------------- Privacy Policy */
const PRIVACY = [
  ["overview", "Overview", `
    <p>${CO} (“Master Your Courses”, “we”, “us”) provides tutoring, live classes and online courses to students and families in the United States and Canada. This Privacy Policy explains what personal information we collect, how we use and share it, how long we keep it, and the choices and rights you have. It applies to our website, accounts, courses, live classes, sessions and student community.</p>
    <p>Many of our students are minors, so we take particular care with their information. See ${link("#children", "Children and Students")} below.</p>`],
  ["collect", "Information We Collect", `
    <h3>Information you give us</h3>
    <ul>
      <li><strong>Request, consultation and contact forms:</strong> name, email, phone number (optional), whether you are a parent or student, the student’s grade, the program and format you are interested in, preferred start time, and any message you send.</li>
      <li><strong>Account information:</strong> name, email address and password, or the name and email from your Google account if you choose “Continue with Google”. If a student asks a parent to pay, we collect the parent’s email to send them a secure link.</li>
      <li><strong>Student information:</strong> grade, school courses and goals, and other details you choose to share to help us plan lessons.</li>
      <li><strong>Payment information:</strong> plan, billing history and billing contact details. Card details are entered directly with our payment provider, Stripe. We receive only limited details, such as the card brand, last four digits and expiry date.</li>
      <li><strong>Learning activity and content:</strong> lessons watched, practice and exam answers, scores, written work submitted for feedback, community posts and messages with mentors.</li>
      <li><strong>Live classes and sessions:</strong> attendance and, where a class or session is recorded, the recording.</li>
      <li><strong>Job applications:</strong> if you apply to teach with us, the information in your application.</li>
    </ul>
    <h3>Information collected automatically</h3>
    <ul>
      <li><strong>Device and usage information:</strong> browser type, device type, IP address, pages visited and the time of visits, collected by our servers and service providers to run and secure the site.</li>
      <li><strong>Browser storage:</strong> small items stored in your browser, such as your light or dark mode setting and keeping you signed in. See our ${link("./cookies.html", "Cookie Policy")}.</li>
    </ul>`],
  ["use", "How We Use Information", `
    <ul>
      <li><strong>To respond to you:</strong> to contact you about a request or consultation and help you choose a program.</li>
      <li><strong>To provide the Services:</strong> to create accounts, match students with mentors, run classes and sessions, deliver course content, mark written work and track progress.</li>
      <li><strong>To keep parents informed:</strong> to share progress, attendance and account updates with the parent on the account.</li>
      <li><strong>To manage payments:</strong> to start and end free trials, process charges and renewals, send receipts and trial reminders, and prevent fraud.</li>
      <li><strong>To communicate:</strong> to send service, billing and schedule messages, and, if you have not opted out, updates about our programs.</li>
      <li><strong>To improve:</strong> to understand how our materials are used and make them better.</li>
      <li><strong>To stay safe and meet legal duties:</strong> to protect students and our team, enforce our ${link("./terms.html", "Terms of Service")}, and comply with law.</li>
    </ul>
    <p>We do not sell personal information, and we do not use students’ information for targeted advertising.</p>`],
  ["share", "How We Share Information", `
    <p>We share personal information only as described here:</p>
    <ul>
      <li><strong>Mentors and staff</strong> who teach or support the student see the information they need to do so.</li>
      <li><strong>Parents</strong> on an account can see their student’s progress and account information.</li>
      <li><strong>Service providers</strong> that help us run Master Your Courses, such as payment processing (Stripe), sign-in (Google), video hosting and playback, live classes, email, scheduling and cloud hosting. They may use the information only to provide their services to us.</li>
      <li><strong>Legal and safety reasons:</strong> when required by law, or when needed to protect the safety of a student or another person.</li>
      <li><strong>Business changes:</strong> if our business is reorganized or sold, information may be transferred to the new owner, who must protect it in line with this policy.</li>
    </ul>
    <p>Other students in a class or community can see a student’s first name and anything the student chooses to post there.</p>`],
  ["children", "Children and Students", `
    <ul>
      <li>If a student is under 13, a parent must create the account or give consent before the student uses the Services. We collect only the information needed to teach the student.</li>
      <li>Parents can review their child’s information, ask us to correct or delete it, and withdraw consent at any time by emailing ${mail}. Withdrawing consent may mean the student can no longer use the Services.</li>
      <li>If we learn we have collected information from a child under 13 without a parent’s consent, we will delete it.</li>
    </ul>`],
  ["retention", "How Long We Keep Information", `
    <p>We keep personal information for as long as an account is active or as needed to provide the Services. After an account is closed, we keep information only as long as needed for legal, tax, accounting or safety reasons, or to resolve disputes, and then delete it or make it anonymous. Request details from people who do not enroll are kept only as long as needed to follow up, unless you ask us to delete them sooner.</p>`],
  ["security", "How We Protect Information", `
    <p>We use reasonable safeguards to protect personal information, including encrypted connections, access limited to people who need it, and trusted payment processing. No system is completely secure, so please keep your password private and tell us right away if you think your account has been accessed without permission.</p>`],
  ["transfers", "Where Information Is Stored", `
    <p>We are based in Canada and serve families in Canada and the United States. Our service providers may store or process information in Canada, the United States or other countries. When information is stored outside your province, state or country, it may be subject to the laws of that place.</p>`],
  ["rights", "Your Choices and Rights", `
    <p>Depending on where you live, you may have the right to:</p>
    <ul>
      <li>ask what personal information we hold about you or your student, and get a copy;</li>
      <li>ask us to correct information that is inaccurate;</li>
      <li>ask us to delete information, subject to legal limits;</li>
      <li>withdraw consent, or opt out of marketing messages at any time.</li>
    </ul>
    <p>To make a request, email ${mail}. We may need to confirm your identity first, and we will respond within the time required by the law that applies to you. You can also update account details in your account settings, and every marketing email includes an unsubscribe link. If you are not satisfied with our response, you may contact the privacy regulator where you live.</p>`],
  ["changes", "Changes to This Policy", `
    <p>We may update this policy as our Services change. If we make an important change, we will update the date at the top of this page and let account holders know by email.</p>`],
  ["contact", "Contact Us", `<p>For privacy questions or requests, contact us:</p>${contactBlock}`]
];

/* --------------------------------------------------------------------------- Cookie Policy */
const COOKIES = [
  ["what", "What Cookies and Browser Storage Are", `
    <p>Cookies are small text files a website saves in your browser. Similar tools, such as “local storage”, let a site remember settings on your device. This policy explains how ${CO} uses them on our website and platform.</p>`],
  ["how", "How We Use Them", `
    <h3>Essential</h3>
    <p>Needed for the site to work: keeping you signed in, protecting your account, and completing checkout. The site cannot work properly without these.</p>
    <h3>Preferences</h3>
    <p>Remember choices you make, such as light or dark mode and whether you have closed certain messages, so you don’t have to set them each visit.</p>
    <h3>Third-party features</h3>
    <p>Some features are provided by trusted partners that may set their own cookies when you use them:</p>
    <ul>
      <li><strong>Stripe</strong>, when you add a payment method, to process the payment securely and prevent fraud.</li>
      <li><strong>Google</strong>, if you choose “Continue with Google” to sign in.</li>
      <li><strong>Our video player</strong>, when you watch a lesson, to play the video and remember playback settings.</li>
    </ul>
    <p>We do not currently use advertising cookies. If we add analytics or advertising tools, we will update this policy and ask for your consent where the law requires it.</p>`],
  ["choices", "Your Choices", `
    <p>You can see, delete or block cookies and browser storage in your browser settings. Most browsers also let you block third-party cookies. If you block essential storage, parts of the site, such as signing in and checkout, may not work.</p>`],
  ["changes", "Changes to This Policy", `
    <p>We may update this policy as our website changes. The date at the top of the page shows when it was last updated.</p>`],
  ["contact", "Contact Us", contactBlock]
];

const PAGES = {
  "terms.html": {
    title: "Terms of Service",
    description: "The terms for using Master Your Courses, including free trials, subscriptions, billing, refunds and cancellations, sessions and student conduct.",
    intro: "Please read these terms carefully. They explain how our programs, free trials, billing, refunds and cancellations work.",
    sections: TERMS
  },
  "privacy.html": {
    title: "Privacy Policy",
    description: "How Master Your Courses collects, uses, shares and protects information from parents and students, and the choices you have.",
    intro: "How we collect, use and protect information from parents and students, and the choices you have.",
    sections: PRIVACY
  },
  "cookies.html": {
    title: "Cookie Policy",
    description: "How the Master Your Courses website uses cookies and browser storage, and how to manage them.",
    intro: "How our website uses cookies and browser storage, and how you can manage them.",
    sections: COOKIES
  }
};

export const isLegalPath = path => Object.prototype.hasOwnProperty.call(PAGES, path);
export const REFUND_REDIRECT_PATH = "refund-policy.html";
const REFUND_TARGET = "./terms.html#refunds-and-cancellations";

const LEGAL_CSS = `
    .legal-prose h2 { margin-top: 3rem; margin-bottom: 0.85rem; font-weight: 900; font-size: 1.45rem; line-height: 1.25; color: rgb(2 6 23); scroll-margin-top: 6.5rem; }
    .legal-prose h3 { margin-top: 1.5rem; margin-bottom: 0.5rem; font-weight: 800; font-size: 1.05rem; color: rgb(15 23 42); }
    .dark .legal-prose h2, .dark .legal-prose h3 { color: #fff; }
    .legal-prose > section:first-child h2 { margin-top: 0; }
    .legal-prose p + p, .legal-prose ul + p, .legal-prose p + ul { margin-top: 0.85rem; }
    .legal-prose ul { list-style: disc; padding-left: 1.25rem; display: grid; gap: 0.6rem; }
    .legal-toc a { display: block; padding: 0.3rem 0; }`;

export function renderLegalPage(path) {
  const page = PAGES[path];
  const prefix = "./";
  const toc = page.sections.map(([id, h], i) => `<li><a href="#${id}" class="text-slate-600 dark:text-zinc-300 hover:text-brand transition-colors">${i + 1}. ${escapeHtml(h)}</a></li>`).join("");
  const bodyHtml = `
    <section class="surface-hero surface-full-bleed pt-10 pb-10 sm:pt-14 sm:pb-12 border-b border-slate-200/90 dark:border-white/10">
      <div class="max-w-6xl mx-auto px-6">
        <nav aria-label="Breadcrumb" class="text-xs sm:text-sm text-slate-500 dark:text-zinc-400 flex flex-wrap items-center gap-x-2"><a href="./index.html" class="hover:text-brand transition-colors">Home</a> <span aria-hidden="true" class="text-slate-400">/</span> <span class="text-slate-900 dark:text-white font-bold" aria-current="page">${escapeHtml(page.title)}</span></nav>
        <h1 class="mt-6 text-4xl sm:text-5xl font-black font-display tracking-tight text-slate-950 dark:text-white">${escapeHtml(page.title)}</h1>
        <p class="mt-3 text-base sm:text-lg text-slate-600 dark:text-zinc-300 max-w-2xl">${escapeHtml(page.intro)}</p>
        <p class="mt-3 text-sm text-slate-500 dark:text-zinc-400">Last updated ${LEGAL_LAST_UPDATED}</p>
      </div>
    </section>
    <section class="surface-full-bleed section-space-major">
      <div class="max-w-6xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-10">
        <nav aria-label="On this page" class="lg:col-span-4">
          <div class="lg:sticky lg:top-28 rounded-2xl border border-slate-200/90 dark:border-white/10 bg-white dark:bg-navy-900 p-5">
            <p class="text-xs font-extrabold uppercase tracking-widest text-brand font-display mb-2">On This Page</p>
            <ol class="legal-toc text-sm">${toc}</ol>
          </div>
        </nav>
        <article class="legal-prose lg:col-span-8 text-base text-slate-700 dark:text-zinc-300 leading-relaxed">
          ${page.sections.map(([id, h, body], i) => `<section id="${id}" aria-labelledby="${id}-h"><h2 id="${id}-h" class="font-display">${i + 1}. ${escapeHtml(h)}</h2>${body}</section>`).join("\n          ")}
        </article>
      </div>
    </section>`;

  return renderSharedShell({
    prefix,
    title: page.title,
    description: page.description,
    canonicalPath: path,
    noindex: false,
    jsonLd: { "@context": "https://schema.org", "@graph": [buildBreadcrumbSchema(path, [page.title])] },
    extraHeadCss: LEGAL_CSS,
    bodyHtml
  });
}

/** Old refund page: forwards to the refund section of the Terms. */
export function renderRefundRedirectPage() {
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>Refunds and Cancellations — Master Your Courses</title>
  <meta name="robots" content="noindex, follow" />
  <link rel="canonical" href="https://masteryourcourses.com/terms.html#refunds-and-cancellations" />
  <meta http-equiv="refresh" content="0; url=${REFUND_TARGET}" />
  <script>location.replace("${REFUND_TARGET}");</script>
  <style>body{font-family:system-ui,sans-serif;background:#fff;color:#0f172a;padding:2rem}@media (prefers-color-scheme:dark){body{background:#060b17;color:#f8fafc}}a{color:#6366f1}</style>
</head>
<body>
  <p>Our refund and cancellation terms are now part of our <a href="${REFUND_TARGET}">Terms of Service</a>.</p>
</body>
</html>
`;
}
