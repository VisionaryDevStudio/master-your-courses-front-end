import { escapeHtml, renderSharedShell } from "./site_shell.mjs";
import { phaseAttr } from "./release_phases.mjs";
import { CONTACT_DETAILS, buildFaqPageGraph } from "./seo_schemas.mjs";

/**
 * Categorized FAQ directory for /faq.html.
 * Note: `answerText` provides clean plain text for FAQPage JSON-LD and live keyword search;
 * `answerHtml` provides rich paragraphs and internal links for human readers.
 * Keep all <main> copy free of editorial em-dashes, "thousands of", "Small" cohort caps,
 * and "free / no-obligation" consultation wording.
 */
export const FAQ_CATEGORIES = Object.freeze([
  {
    id: "formats",
    title: "Programs & Learning Formats",
    shortLabel: "Formats",
    eyebrow: "01 • How You Learn",
    description:
      "How 1-on-1 Mentorship, Live Group Cohorts, On-Demand Practice Courses, and Textbooks fit different student goals, plus our Free Live Webinars.",
    icon: '<rect x="3" y="4" width="18" height="14" rx="2"/><path d="M8 21h8"/><path d="M12 18v3"/>',
    items: [
      {
        id: "faq-choose-format",
        defaultOpen: true,
        topics: ["formats", "tuition"],
        keywords: "1-on-1 one on one group cohort on-demand practice course compare choose difference which format",
        question: "How do we choose between 1-on-1 Mentorship, a Live Group Cohort, and an On-Demand Practice Course?",
        answerText:
          "It comes down to your student's starting point, target score, and schedule. 1-on-1 Mentorship is built for students who want custom pacing aligned to their school teacher's syllabus, targeted gap-closing, or rapid grade and score turnarounds. Live Group Cohorts suit motivated students who enjoy learning on a structured weekly calendar alongside peers preparing for the same exam date. On-Demand Practice Courses give independent learners 24/7 access to concise unit videos, worked examples, and exam-level problem sets. During an Academic Consultation, our team reviews where your student stands and recommends the strongest fit.",
        answerHtml:
          `<p>It comes down to your student’s starting point, target score, and weekly schedule:</p>
          <ul role="list" class="mt-3 space-y-2 list-disc pl-5">
            <li><strong class="text-slate-900 dark:text-white">1-on-1 Mentorship</strong> is built for students who want custom pacing matched to their school teacher’s or professor’s syllabus, targeted gap-closing, or rapid grade and exam turnarounds.</li>
            <li><strong class="text-slate-900 dark:text-white">Live Group Cohorts</strong> suit motivated students who thrive on a structured weekly calendar alongside peers preparing for the exact same AP, SAT/ACT, Olympiad, or pre-health exam date.</li>
            <li><strong class="text-slate-900 dark:text-white">On-Demand Practice Courses</strong> give independent learners 24/7 access to short unit videos, step-by-step worked examples, and exam-calibrated question banks.</li>
          </ul>
          <p class="mt-3">During an Academic Consultation, we look at your student’s current classes and timeline to recommend the clearest option, or you can compare all pathways in our <a href="./programs/index.html" class="font-semibold text-brand hover:underline">Programs Directory</a>.</p>`
      },
      {
        id: "faq-combine-formats",
        topics: ["formats", "scheduling"],
        keywords: "switch upgrade combine hybrid cohort to 1-on-1 practice bank add sessions",
        question: "Can a student combine formats or switch from a group cohort into 1-on-1 mentorship?",
        answerText:
          "Yes. Many students pair a Live Group Cohort or On-Demand Practice Course with targeted 1-on-1 sessions right before a major school unit exam, FRQ benchmark, or May exam window. And if a student starts in a cohort and later wants individualized pacing, our academic team can transition their plan smoothly while keeping all platform progress and practice history intact.",
        answerHtml:
          `<p>Yes. Many families combine formats across the school year. For example, a student might follow an On-Demand Practice Course or Live Group Cohort week to week and add targeted 1-on-1 sessions ahead of a tough school midterm or April review window.</p>
          <p class="mt-2.5">If your student begins in a cohort and you decide individualized pacing would serve them better, let our academic team know and we will transition their plan while keeping all portal progress, quiz history, and diagnostic benchmarks in place.</p>`
      },
      {
        id: "faq-difference-tutoring-agency",
        topics: ["formats", "platform"],
        keywords: "different traditional tutoring agency marketplace wyzant varsity curriculum platform",
        question: "How is Master Your Courses different from a traditional tutoring agency?",
        answerText:
          "Most tutoring agencies match you with a generalist hourly tutor and leave every lesson up to improvisation. Master Your Courses pairs specialist mentors (fewer than 3% of applicants accepted) with our own structured online learning platform, including readiness diagnostics, unit-by-unit video lessons, exam-level practice banks, shared digital whiteboards, between-class mentor chat, and clear parent updates.",
        answerHtml:
          `<p>Most agencies act as directories: they introduce an hourly tutor, and each week’s session depends on whatever worksheet the student brings that day.</p>
          <p class="mt-2.5">Master Your Courses combines <strong class="text-slate-900 dark:text-white">single-specialty mentors</strong> (fewer than 3% of applicants join our faculty) with <strong class="text-slate-900 dark:text-white">our own online learning platform</strong>: readiness diagnostics, unit-by-unit concept videos, application-heavy practice banks, shared digital whiteboards, between-class portal chat, and regular parent updates. Read more on our <a href="./about.html" class="font-semibold text-brand hover:underline">About Us</a> page.</p>`
      },
      {
        id: "faq-live-webinars",
        topics: ["formats", "timelines"],
        keywords: "free live webinars workshops events marketing preview parents students try before enrolling",
        question: "Are your Live Webinars free, and what happens during them?",
        answerText:
          "Yes, our Live Webinars are free online events open to both students and parents. During each session, one of our mentors teaches a high-impact exam topic or strategy live, answers student and parent questions, and walks through how our 1-on-1 mentorship, live group cohorts, and on-demand courses work for families who want ongoing support. Joining a webinar is an easy way to experience our teaching style firsthand before enrolling.",
        answerHtml:
          `<p>Yes, our Live Webinars are <strong class="text-slate-900 dark:text-white">free online events</strong> open to both students and parents. During each session, one of our mentors teaches a high-impact topic or exam strategy live, answers questions, and introduces how our 1-on-1 mentorship, live group cohorts, and on-demand courses work for families looking for ongoing support.</p>
          <p class="mt-2.5">It’s an easy, low-pressure way to see how we teach before enrolling.<span data-phase="3"> Check upcoming dates on our <a href="./workshops/index.html" class="font-semibold text-brand hover:underline">Free Live Workshops &amp; Webinars</a> page.</span></p>`
      },
      {
        id: "faq-textbooks-workbooks",
        topics: ["formats", "platform"],
        keywords: "textbooks books workbooks notes study guides print pdf written materials",
        question: "Do students receive structured notes, study guides, or workbooks?",
        answerText:
          "Yes. Every live 1-on-1 and cohort student receives annotated whiteboard notes from each session along with structured unit summaries and graded problem sets on our platform. We also publish dedicated concept-first textbooks and exam workbooks across AP, SAT/ACT, Competition Math, and Pre-Health tracks.",
        answerHtml:
          `<p>Yes. Students in live 1-on-1 mentorship and group cohorts receive organized unit notes, saved digital whiteboard walkthroughs from every class, and graded practice sets inside the portal.<span data-phase="3"> You can also explore our standalone <a href="./books/index.html" class="font-semibold text-brand hover:underline">Textbooks &amp; Exam Workbooks</a> and free <a href="./guides/index.html" class="font-semibold text-brand hover:underline">Study Guides &amp; Formula Sheets</a>.</span></p>`
      }
    ]
  },
  {
    id: "subjects",
    title: "Subjects, Exams & Timelines",
    shortLabel: "Subjects & Timelines",
    eyebrow: "02 • What & When",
    description:
      "Courses we teach across AP, SAT/ACT, Olympiads, IB, University STEM, and Pre-Health, plus when to begin for the strongest results.",
    icon: '<path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>',
    items: [
      {
        id: "faq-subjects-covered",
        topics: ["timelines"],
        keywords: "subjects courses exams grade levels ap biology chemistry physics calculus statistics sat act psat amc aime usamo f=ma usapho usaco ib mcat dat university",
        question: "Which subjects, exams, and grade levels do you cover?",
        answerText:
          "We work primarily with ambitious students from 8th grade through university and pre-med/pre-dental tracks across six core areas: (1) 22 AP courses in Sciences, Math, Computer Science, Economics, Psychology, English, and History; (2) Digital SAT, PSAT/National Merit, and ACT; (3) 12 Math, Science, and Computing Olympiads including AMC 8/10/12, MATHCOUNTS, AIME, USAMO, Waterloo CEMC, F=ma, USAPhO, USNCO, USABO, and USACO; (4) High School Honors, IB Diploma (HL & SL), and University STEM courses; (5) MCAT and DAT prep; and (6) 1-on-1 STEM Research (ISEF, Regeneron STS, paper publication) and selective admissions advising.",
        answerHtml:
          `<p>We work with students from middle school (Grade 8) through university and pre-health pathways across six core areas:</p>
          <ul role="list" class="mt-3 space-y-1.5 list-disc pl-5">
            <li><strong class="text-slate-900 dark:text-white">22 AP Courses:</strong> AP Biology, Chemistry, Physics 1/2/C, Calculus AB/BC, Precalculus, Statistics, Computer Science A &amp; Principles, Micro/Macroeconomics, Psychology, English, U.S./World History, Government, and Human Geography.</li>
            <li><strong class="text-slate-900 dark:text-white">College Entrance &amp; Merit Exams:</strong> Digital SAT, PSAT/NMSQT (National Merit), and ACT.</li>
            <li><strong class="text-slate-900 dark:text-white">12 Math, Science &amp; CS Olympiads:</strong> AMC 8/10/12, MATHCOUNTS, AIME, USA(J)MO, Waterloo CEMC/Euclid, F=ma, USAPhO, USNCO, USABO, and USACO.</li>
            <li><strong class="text-slate-900 dark:text-white">School, IB &amp; University STEM:</strong> High School Honors, IB Diploma (HL &amp; SL), Calculus I to III, Linear Algebra, General &amp; Organic Chemistry, and University Physics.</li>
            <li><strong class="text-slate-900 dark:text-white">Pre-Health, Research &amp; Admissions:</strong> MCAT, DAT, independent research papers, Regeneron STS / ISEF science fairs, and selective U.S., Canadian, and BS/MD admissions.</li>
          </ul>
          <p class="mt-3">Browse every subject on our <a href="./programs/index.html" class="font-semibold text-brand hover:underline">All Programs</a> page.</p>`
      },
      {
        id: "faq-when-to-start",
        topics: ["timelines"],
        keywords: "when to start best time fall winter spring timeline weeks before ap sat amc mcat",
        question: "When is the best time to start preparing for AP exams, the Digital SAT, or STEM competitions?",
        answerText:
          "Starting earlier takes off time pressure and builds lasting understanding. For AP courses, students who start in the fall or winter stay ahead of their school unit tests, earn strong class grades all year, and enter April already fluent, though we also run focused spring AP review intensives. For the Digital SAT or ACT, starting 10 to 16 weeks before a target test date gives plenty of room for diagnostics, skill drills, and full-length mock exams. For AMC, AIME, F=ma, and Olympiads, steady multi-month training makes the biggest difference on unfamiliar multi-step problems.",
        answerHtml:
          `<p>Earlier preparation takes off last-minute stress and lets concepts sink in properly:</p>
          <ul role="list" class="mt-3 space-y-2 list-disc pl-5">
            <li><strong class="text-slate-900 dark:text-white">AP Courses:</strong> Starting in fall or winter helps students stay a step ahead of tough school unit tests, protect their GPA all year, and reach April calm and ready. We also run focused spring exam review intensives from February through May.</li>
            <li><strong class="text-slate-900 dark:text-white">Digital SAT &amp; ACT:</strong> Beginning <strong class="text-slate-900 dark:text-white">10 to 16 weeks</strong> ahead of your target test date leaves enough runway for diagnostic cycles, targeted grammar/math drills, and timed mock tests.</li>
            <li><strong class="text-slate-900 dark:text-white">AMC, AIME, F=ma &amp; Olympiads:</strong> Non-routine contest intuition compounds over months, so summer, fall, and year-round training give students the clearest edge.</li>
          </ul>`
      },
      {
        id: "faq-school-grade-vs-exam",
        topics: ["timelines", "formats"],
        keywords: "raise grade c to a b to a gpa unit test midterm school teacher syllabus behind",
        question: "Can you help raise my child’s school class grade right now, or is this only for May exam prep?",
        answerText:
          "Both. Many families first come to us mid-semester when a fast-moving AP, Honors, IB, or university STEM class drops a student into the B or C range. In 1-on-1 Mentorship, we align directly to your student's school syllabus and upcoming unit tests to rebuild missing foundations fast, while simultaneously building the application skills needed for a 5 in May. You can see verified C-to-A and B-to-A stories on our Student Results page.",
        answerHtml:
          `<p>Both. Many families first reach out mid-semester when a fast-paced AP, Honors, IB, or university STEM course has pulled a capable student down into the C or B range.</p>
          <p class="mt-2.5">In 1-on-1 Mentorship, your mentor aligns directly to your student’s school syllabus and upcoming chapter tests to turn class grades around quickly while building the deep conceptual fluency needed for a 5 on the official exam. See real C-to-A and B-to-A turnarounds from families among the 1,200+ students we have helped on our <a href="./results.html" class="font-semibold text-brand hover:underline">Student Results</a> page.</p>`
      },
      {
        id: "faq-sat-vs-act",
        topics: ["timelines"],
        keywords: "digital sat vs act psat national merit desmos adaptive which test",
        question: "How should my student decide between the Digital SAT and the ACT?",
        answerText:
          "The adaptive Digital SAT gives more time per question, features shorter single-paragraph reading passages, and includes a built-in Desmos graphing calculator on all math modules. The ACT uses non-adaptive linear sections, rewards fast reading speed, and includes dedicated geometry/trigonometry emphasis and data-interpretation passages. Comparing baseline diagnostic scores on both exams is the fastest, most objective way to pick the test that plays to your student's natural strengths.",
        answerHtml:
          `<p>The two exams reward slightly different habits:</p>
          <ul role="list" class="mt-3 space-y-1.5 list-disc pl-5">
            <li><strong class="text-slate-900 dark:text-white">Digital SAT:</strong> Section-adaptive (Module 1 performance routes Module 2 difficulty), shorter single-paragraph reading items, more time per question, and a built-in Desmos graphing calculator throughout Math.</li>
            <li><strong class="text-slate-900 dark:text-white">ACT:</strong> Non-adaptive scoring, faster per-question pacing, broader geometry and precalculus coverage, and rapid chart/experiment data interpretation.</li>
          </ul>
          <p class="mt-3">If your student is unsure, taking a timed diagnostic for each exam makes the higher-ceiling path immediately clear, and 10th or 11th graders preparing for the Digital SAT also gain direct preparation for the <strong class="text-slate-900 dark:text-white">PSAT/NMSQT National Merit</strong> cutoff.</p>`
      },
      {
        id: "faq-ib-and-university",
        topics: ["timelines", "mentors"],
        keywords: "ib diploma hl sl math aa ai internal assessment ia extended essay university calculus organic chemistry college",
        question: "Do you support IB Diploma (HL and SL) students and university STEM courses?",
        answerText:
          "Yes. For IB Diploma students, our mentors provide 1-on-1 coaching across IB Mathematics AA and AI (HL and SL), IB Physics, IB Chemistry, IB Biology, and IB Economics, covering Paper 1, Paper 2, Paper 3 past-exam strategy as well as structured, ethical guidance on Internal Assessments (IAs). For university students, graduate-level researchers and doctors tutor Calculus I to III, Linear Algebra, Differential Equations, General and Organic Chemistry, Biochemistry, Physics, and Statistics matched to your professor's syllabus.",
        answerHtml:
          `<p>Yes. For <strong class="text-slate-900 dark:text-white">IB Diploma</strong> students, we offer 1-on-1 mentorship across IB Math AA/AI (HL &amp; SL), IB Physics, IB Chemistry, IB Biology, and IB Economics, covering Papers 1 to 3 alongside structured, ethical coaching on Internal Assessments (IAs).</p>
          <p class="mt-2.5">For <strong class="text-slate-900 dark:text-white">undergraduate and pre-med students</strong>, university instructors, PhD researchers, and doctors provide syllabus-matched 1-on-1 tutoring across Calculus I to III, Linear Algebra, Differential Equations, General &amp; Organic Chemistry, Physics, Biochemistry, and Statistics.</p>`
      },
      {
        id: "faq-research-and-prehealth",
        topics: ["timelines", "mentors"],
        keywords: "stem research paper publication isef regeneron sts mcat dat medical dental admissions",
        question: "How do your STEM Research, Olympiad, and MCAT/DAT programs work?",
        answerText:
          "In our Competition tracks, former Olympiad medalists and researchers train students on proof writing, mechanics derivations, chemical mechanisms, and algorithms for AMC/AIME/USAMO, F=ma/USAPhO, USNCO, USABO, and USACO. In 1-on-1 Research Mentorship, PhD faculty guide students through literature review, quantitative or computational modeling, manuscript writing, or Regeneron STS / ISEF project defense. For pre-health students, MD, DMD, and science faculty lead structured MCAT and DAT preparation plus medical and dental admissions advising.",
        answerHtml:
          `<p>Each advanced track pairs students directly with specialists who have competed, published, or practiced in that exact arena:</p>
          <ul role="list" class="mt-3 space-y-1.5 list-disc pl-5">
            <li><strong class="text-slate-900 dark:text-white">Olympiads:</strong> Proof discovery, multi-step problem sets, and past-contest walkthroughs for AMC/AIME/USAMO, Waterloo Euclid, F=ma/USAPhO, USNCO, USABO, and USACO.</li>
            <li><strong class="text-slate-900 dark:text-white">1-on-1 STEM Research:</strong> Topic scoping, modeling, formal paper drafting, and live judge Q&amp;A defense for Regeneron STS, ISEF, and research supplements with PhD researchers.</li>
            <li><strong class="text-slate-900 dark:text-white">MCAT, DAT &amp; Pre-Health:</strong> Passage-based science review, CARS, and PAT spatial coaching led by MD, DMD, and academic science mentors.</li>
          </ul>`
      }
    ]
  },
  {
    id: "mentors",
    title: "Mentors & Matching",
    shortLabel: "Mentors",
    eyebrow: "03 • Who Teaches",
    description:
      "How we vet fewer than 3% of applicants, match your student with a true subject specialist, and stand behind every match.",
    icon: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="m16 11 2 2 4-4"/>',
    items: [
      {
        id: "faq-who-are-mentors",
        topics: ["mentors"],
        keywords: "who are mentors qualifications credentials acceptance rate 3% teachers phd doctors vetted",
        question: "Who are your mentors, and how selective is your hiring process?",
        answerText:
          "Fewer than 3% of mentor applicants join Master Your Courses. Every candidate submits a recorded whiteboard teaching audition, completes a live subject-depth interview with our academic team, and passes academic credential and background verification before meeting a student. Our 50+ mentors include certified AP and IB teachers, university lecturers, PhD and MSc researchers, doctors, and Olympiad medalists, among them a 2025-26 National Virtual Teacher of the Year and a UBC Killam Teaching Award recipient.",
        answerHtml:
          `<p>Fewer than <strong class="text-slate-900 dark:text-white">3% of applicants</strong> join our faculty. Before teaching a single session, every mentor passes a four-part review: a recorded whiteboard teaching audition, a live subject-depth and pedagogy interview, academic degree verification, and a background check.</p>
          <p class="mt-2.5">Our 50+ mentors include certified AP and IB classroom teachers, university instructors, PhD and M.Sc. researchers, doctors, and national Olympiad medalists, including a <strong class="text-slate-900 dark:text-white">2025–26 National Virtual Teacher of the Year</strong> and a <strong class="text-slate-900 dark:text-white">UBC Killam Teaching Award</strong> recipient. Meet members of our leadership faculty on our <a href="./about.html#faculty-credentials" class="font-semibold text-brand hover:underline">About Us</a> page.</p>`
      },
      {
        id: "faq-mentor-matching",
        topics: ["mentors"],
        keywords: "matching how matched rematch switch tutor chemistry fit specialist one subject",
        question: "How are 1-on-1 students matched with a mentor, and what if the fit isn’t right?",
        answerText:
          "Every mentor at Master Your Courses teaches strictly within their single core subject specialty, never across five unrelated subjects. We match your student deliberately based on their exact course or exam, current baseline, personality, and schedule. If the teaching style or chemistry ever feels less than ideal, simply let our academic team know and we will rematch your student promptly.",
        answerHtml:
          `<p>Every mentor teaches strictly within <strong class="text-slate-900 dark:text-white">one primary subject specialty</strong> rather than juggling unrelated subjects. Our academic team matches 1-on-1 students deliberately around four factors: exact course or exam, starting baseline, learning personality, and weekly availability.</p>
          <p class="mt-2.5">If the teaching style or chemistry ever feels less than ideal, let our academic team know at any point and we will <strong class="text-slate-900 dark:text-white">rematch your student promptly</strong> with another vetted specialist.</p>`
      },
      {
        id: "faq-same-mentor",
        topics: ["mentors", "scheduling"],
        keywords: "same mentor every week dedicated consistent rotating drop-in tutor continuity",
        question: "Will my student work with the same mentor every week?",
        answerText:
          "Yes. In 1-on-1 Mentorship, your student works consistently with their dedicated mentor week after week, not a rotating drop-in pool. That continuity means your mentor knows how your student thinks, remembers which algebra or conceptual traps tripped them up last month, and tracks every school test and mock exam across the semester.",
        answerHtml:
          `<p>Yes. We do not use drop-in tutor queues. Your student works with the <strong class="text-slate-900 dark:text-white">same dedicated mentor every week</strong>, so their mentor knows how they think, spots recurring habits immediately, and paces lessons around their exact school test calendar.</p>`
      },
      {
        id: "faq-academic-integrity",
        topics: ["mentors", "platform"],
        keywords: "homework help shortcuts first principles independent understanding cramming memorization",
        question: "Do mentors just help finish homework, or do they teach students to solve unfamiliar problems on their own?",
        answerText:
          "Our goal is independent mastery, never homework dependency. Memorized steps fall apart the moment a teacher or AP exam phrases a problem from a new angle. Mentors check prerequisite gaps first, teach why a concept works from first principles, walk through clear examples, and then watch your student solve application-level problems independently on the shared whiteboard until the skill sticks.",
        answerHtml:
          `<p>Our entire teaching approach is built for <strong class="text-slate-900 dark:text-white">independent exam execution</strong>, not homework crutches. Memorized procedures fall apart as soon as an AP free-response question or university exam frames a concept from an unfamiliar angle.</p>
          <p class="mt-2.5">Mentors check prerequisite foundations first, explain why each principle works in plain English, model step-by-step examples, and then have the student work through application-heavy problems live on the whiteboard until they can explain the reasoning themselves.</p>`
      }
    ]
  },
  {
    id: "platform",
    title: "Learning Platform, Practice & Parent Updates",
    shortLabel: "Platform & Practice",
    eyebrow: "04 • Inside the Portal",
    description:
      "How online whiteboard classes, unit videos, exam-level practice banks, between-class chat, and parent updates work together.",
    icon: '<rect x="2" y="3" width="20" height="14" rx="2"/><path d="m8 21 4-4 4 4"/><path d="m9 10 2 2 4-4"/>',
    items: [
      {
        id: "faq-online-sessions-work",
        topics: ["platform", "scheduling"],
        keywords: "online sessions how work location united states canada international zoom whiteboard remote",
        question: "Where do your students live, and how do live online sessions work?",
        answerText:
          "Students join Master Your Courses from across the United States, Canada, and internationally. All 1-on-1 mentorship and live group cohort sessions take place online in an interactive classroom with a real-time two-way digital whiteboard where both mentor and student sketch diagrams, annotate graphs, write equations, and dissect exam passages live without losing evening hours to commuting.",
        answerHtml:
          `<p>Students join us from across the <strong class="text-slate-900 dark:text-white">United States, Canada, and internationally</strong>. Every 1-on-1 and cohort class runs live online with a shared, two-way digital whiteboard where mentor and student draw free-body diagrams, work through calculus steps, mark up experimental passages, and save clean lesson notes automatically, with zero commute time.</p>`
      },
      {
        id: "faq-platform-resources",
        topics: ["platform", "formats"],
        keywords: "online resources practice bank unit videos mock exams frq questions portal",
        question: "What online study tools and practice materials do students get alongside live classes?",
        answerText:
          "Depending on the program, students gain access to readiness diagnostics, concise unit-by-unit concept videos, worked examples, application-heavy multiple-choice and free-response question banks calibrated to real teacher tests and official exams, timed mock checkpoints, and saved whiteboard notes inside their student portal.",
        answerHtml:
          `<p>Depending on the program track, students get a full suite of structured study tools inside the Master Your Courses platform:</p>
          <ul role="list" class="mt-3 space-y-1.5 list-disc pl-5">
            <li><strong class="text-slate-900 dark:text-white">Readiness Diagnostics</strong> that pinpoint missing prerequisites early.</li>
            <li><strong class="text-slate-900 dark:text-white">Unit Video Lessons</strong> to preview upcoming school chapters or review before a test.</li>
            <li><strong class="text-slate-900 dark:text-white">Exam-Calibrated Question Banks</strong> featuring application-focused MCQs and rubric-scored FRQs modeled on tough teacher tests and official exams.</li>
            <li><strong class="text-slate-900 dark:text-white">Full-Length Timed Mock Exams</strong> to lock in test-day pacing well before exam week.</li>
          </ul>
          <p data-phase="3" class="mt-3">Students can also try sample quizzes, score calculators, and study guides anytime in our <a href="./resources/index.html" class="font-semibold text-brand hover:underline">Free Learning Hub</a>.</p>`
      },
      {
        id: "faq-between-class-help",
        topics: ["platform", "mentors"],
        keywords: "between sessions portal chat stuck homework question mid-week support messaging",
        question: "What if my student gets stuck on a problem between weekly sessions?",
        answerText:
          "1-on-1 and cohort students don't have to stay stuck for six days waiting for their next class. Through portal chat, students can message their mentor between sessions with a snapshot of their work on a tough homework or practice problem and get targeted guidance to keep moving forward.",
        answerHtml:
          `<p>Students never have to lose a whole week of study momentum over a five-minute roadblock. Through <strong class="text-slate-900 dark:text-white">between-class portal chat</strong>, enrolled students can send a photo of their work on a tough practice problem and receive focused guidance from their mentor before their next live class.</p>`
      },
      {
        id: "faq-parent-updates",
        topics: ["platform"],
        keywords: "parent updates progress reports dashboard visibility attendance mock scores",
        question: "How do parents stay informed about progress, attendance, and mock exam scores?",
        answerText:
          "Parents never have to guess how sessions are going. We keep families updated on topics covered, homework completion, diagnostic and mock exam score trends, and upcoming exam milestones, and parents can also create a linked Parent Account to view progress and manage enrollments directly.",
        answerHtml:
          `<p>Parents never have to wait until a report card to know whether tutoring is working. We share clear updates covering units mastered, homework follow-through, mock exam score benchmarks, and recommended focus areas ahead of upcoming tests. Parents can also <a href="./signup.html" class="font-semibold text-brand hover:underline">create a linked Parent Account</a> to follow weekly progress in one place.</p>`
      },
      {
        id: "faq-tech-requirements",
        topics: ["platform"],
        keywords: "device equipment ipad tablet stylus laptop webcam technical setup requirements",
        question: "What device or setup does my student need for online sessions?",
        answerText:
          "Any modern laptop, desktop, or tablet with a reliable internet connection, microphone, and web browser works smoothly. For math, physics, and chemistry, an iPad, Surface, or inexpensive drawing tablet with a stylus makes live whiteboard problem-solving especially natural, though students joining from a standard laptop can also write directly on screen or share work effortlessly.",
        answerHtml:
          `<p>Any modern laptop, desktop, or tablet with a stable internet connection, microphone, and current browser works right out of the box. For calculation-heavy courses like Calculus, Physics, or Organic Chemistry, an iPad or inexpensive USB pen tablet makes writing on the shared whiteboard extra smooth, though a standard laptop works well too.</p>`
      }
    ]
  },
  {
    id: "scheduling",
    title: "Scheduling, Attendance & Busy Calendars",
    shortLabel: "Scheduling",
    eyebrow: "05 • Weekly Rhythm",
    description:
      "How sessions fit around varsity athletics, clubs, travel, time zones, missed classes, and school exam weeks.",
    icon: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4"/><path d="M8 2v4"/><path d="M3 10h18"/>',
    items: [
      {
        id: "faq-busy-schedules",
        topics: ["scheduling"],
        keywords: "flexible schedule evenings weekends sports clubs robotics time zones busy",
        question: "How flexible is scheduling around varsity sports, clubs, and busy school weeks?",
        answerText:
          "Most of our students juggle multiple AP or IB courses alongside athletics, music, robotics, debate, or research. 1-on-1 Mentorship schedules around your family's calendar, including afternoons, evenings, and weekends across North American and international time zones, and frequency can be dialed up before midterms or May exams and dialed back during lighter weeks.",
        answerHtml:
          `<p>Nearly all of our students balance demanding course loads alongside athletics, music, robotics, or research. <strong class="text-slate-900 dark:text-white">1-on-1 Mentorship</strong> schedules around your family’s calendar across weekday afternoons, evenings, and weekends in all North American and international time zones, and you can add extra review sessions ahead of major midterms or May exams.</p>`
      },
      {
        id: "faq-rescheduling-policy",
        topics: ["scheduling", "formats"],
        keywords: "missed class reschedule cancel recording replay cohort conflict sick travel",
        question: "What happens if my student needs to reschedule a 1-on-1 session or misses a live cohort class?",
        answerText:
          "For 1-on-1 Mentorship, families can reschedule sessions with advance notice whenever a school event, tournament, or illness comes up. For Live Group Cohorts, every live class is recorded and posted alongside the mentor's completed whiteboard notes and weekly practice set, so a student with an occasional schedule conflict can watch the replay, complete the drill set, and ask follow-up questions in portal chat.",
        answerHtml:
          `<p>Life and school calendars shift, so both live formats have built-in flexibility:</p>
          <ul role="list" class="mt-3 space-y-1.5 list-disc pl-5">
            <li><strong class="text-slate-900 dark:text-white">1-on-1 Mentorship:</strong> Sessions can be rescheduled with advance notice when tournaments, school events, or illness arise, and moved to another open slot with your mentor.</li>
            <li><strong class="text-slate-900 dark:text-white">Live Group Cohorts:</strong> Every class is recorded and uploaded with the mentor’s annotated board notes and weekly practice set, so students can catch up cleanly and ask questions in portal chat.</li>
          </ul>`
      },
      {
        id: "faq-weekly-time-commitment",
        topics: ["scheduling"],
        keywords: "hours per week homework workload time commitment outside class how much study",
        question: "How many hours per week should a student expect to spend outside of class?",
        answerText:
          "We prioritize focused, high-yield practice over busywork. Most students attend 1 to 2 hours of live instruction per subject each week and complete 45 to 90 minutes of targeted, exam-level practice problems tailored to their exact weak spots. During peak exam countdown windows (such as 4 to 6 weeks before the SAT, AMC, AP exams, or MCAT), we map out a clear mock-exam schedule that fits alongside schoolwork.",
        answerHtml:
          `<p>We value focused, high-yield practice over volume busywork. During a standard school week, most students spend <strong class="text-slate-900 dark:text-white">1 to 2 hours in live instruction</strong> per subject plus <strong class="text-slate-900 dark:text-white">45 to 90 minutes of targeted practice</strong> chosen specifically to close their weak spots, often saving them hours they previously spent stuck on school homework.</p>`
      },
      {
        id: "faq-diagnostic-start",
        topics: ["scheduling", "platform"],
        keywords: "diagnostic assessment placement test baseline first session how start",
        question: "Does every student start with a diagnostic assessment?",
        answerText:
          "Yes. Whether a student is preparing for AP Calculus BC, the Digital SAT, AMC 10, or MCAT, we start by checking prerequisite fluency and baseline exam performance. That way your student never wastes hours reviewing units they already know, and every week focuses on the concepts and question types with the highest score return.",
        answerHtml:
          `<p>Yes. Checking prerequisites and baseline readiness at the start prevents wasted weeks on topics your student already knows well and surfaces hidden foundational gaps early, such as trig or algebraic manipulation inside AP Physics, before those gaps cost points on harder units.</p>`
      }
    ]
  },
  {
    id: "tuition",
    title: "Consultations, Enrollment & Tuition",
    shortLabel: "Tuition & Start",
    eyebrow: "06 • Getting Started",
    description:
      "What happens during an Academic Consultation, how plans and tuition work, how quickly you can start, and school partnerships.",
    icon: '<path d="M12 2v20"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>',
    items: [
      {
        id: "faq-consultation-expect",
        topics: ["tuition"],
        keywords: "academic consultation what to expect parent student attend prepare call advisor",
        question: "What happens during an Academic Consultation, and should my student attend with me?",
        answerText:
          "The Academic Consultation is a focused 20-to-30-minute planning conversation with our Academic Advisory Team for families mapping out an upcoming semester or exam cycle. We review your student's current courses, recent grades or practice scores, target universities or score benchmarks, and timeline, then outline a concrete recommended format, weekly cadence, and mentor match. Having both a parent and student join is great, though parents are welcome to attend solo first.",
        answerHtml:
          `<p>The Academic Consultation is a focused planning conversation with our Academic Advisory Team for families mapping out their student’s upcoming semester or exam cycle. Together we review:</p>
          <ol class="mt-3 space-y-1.5 list-decimal pl-5">
            <li>Current school courses, syllabus pace, and recent grades or test scores.</li>
            <li>Target exam scores, competition goals, or university pathways.</li>
            <li>Weekly schedule and whether 1-on-1 Mentorship, a Live Group Cohort, or an On-Demand Practice Course gives the strongest return.</li>
          </ol>
          <p class="mt-3">Having both a parent and student join is helpful so we hear directly from your student, though parents frequently join on their own first.</p>`
      },
      {
        id: "faq-how-tuition-works",
        topics: ["tuition", "formats"],
        keywords: "pricing cost tuition plans rates packages fees self-serve cohort 1-on-1",
        question: "How do plans, enrollment, and tuition work across your different formats?",
        answerText:
          "Each format is structured around the level of live specialist support involved: Textbooks and On-Demand Practice Courses offer straightforward self-serve enrollment; Live Group Cohorts carry seasonal course tuition covering weekly live classes, recordings, and full practice-platform access; and 1-on-1 Mentorship plans are tailored during your Academic Consultation around subject complexity, weekly cadence, and exam timeline, with platform access included and no surprise registration fees.",
        answerHtml:
          `<p>Plans are structured around how much live specialist instruction your student needs:</p>
          <ul role="list" class="mt-3 space-y-1.5 list-disc pl-5">
            <li><strong class="text-slate-900 dark:text-white">On-Demand Practice Courses &amp; Textbooks:</strong> Direct self-serve access for independent study.</li>
            <li><strong class="text-slate-900 dark:text-white">Live Group Cohorts:</strong> Seasonal cohort tuition that includes weekly live classes, replays, and full practice-platform access.</li>
            <li><strong class="text-slate-900 dark:text-white">1-on-1 Mentorship:</strong> Custom plans mapped out during your Academic Consultation around subject level, weekly session frequency, and target exam date, with platform resources and portal chat included.</li>
          </ul>
          <p class="mt-3"><span data-phase="3">See our <a href="./pricing.html" class="font-semibold text-brand hover:underline">Plans &amp; Tuition Overview</a> or book</span><span class="phase-before-3">Book</span> an Academic Consultation for a tailored recommendation.</p>`
      },
      {
        id: "faq-how-fast-start",
        topics: ["tuition", "scheduling"],
        keywords: "how fast quickly start urgent exam next week midterm 48 hours onboarding",
        question: "How quickly can my student get started, especially before an upcoming midterm or exam?",
        answerText:
          "Very quickly. Self-paced resources and accounts can be set up right away, and most 1-on-1 Mentorship students are matched with their specialist mentor and holding their first live session within 48 to 72 hours of their Academic Consultation.",
        answerHtml:
          `<p>Most 1-on-1 students are matched with their specialist mentor and holding their <strong class="text-slate-900 dark:text-white">first live session within 48 to 72 hours</strong> of their Academic Consultation. If your student has an urgent unit exam or midterm coming up this week, mention your test date when booking or <a href="./contact.html" class="font-semibold text-brand hover:underline">contact our academic desk</a> directly so we can prioritize scheduling.</p>`
      },
      {
        id: "faq-schools-districts",
        topics: ["tuition"],
        keywords: "schools districts teachers bulk textbooks purchase order po department licensing bootcamps",
        question: "Do you partner with schools, academic departments, or classroom educators?",
        answerText:
          "Yes. We work with high schools, academic departments, STEM clubs, and parent organizations to provide classroom textbook and workbook sets, section licensing for our AP, SAT/ACT, and Olympiad practice banks, and school-sponsored spring AP or SAT review clinics, with Purchase Order (PO) support available.",
        answerHtml:
          `<p>Yes. We partner with schools, STEM departments, competition clubs, and parent groups across North America for classroom textbook sets, practice-platform licensing, and seasonal AP, SAT, or Olympiad review clinics, with full school Purchase Order (PO) support. <span data-phase="3">Visit <a href="./schools.html" class="font-semibold text-brand hover:underline">For Schools &amp; Educators</a> or email</span><span class="phase-before-3">Email us at</span> <a href="mailto:${escapeHtml(CONTACT_DETAILS.email)}" class="font-semibold text-brand hover:underline">${escapeHtml(CONTACT_DETAILS.email)}</a>.</p>`
      }
    ]
  }
]);

export const ALL_FAQ_ITEMS = Object.freeze(
  FAQ_CATEGORIES.flatMap(category =>
    category.items.map(item => ({
      question: item.question,
      answer: item.answerText
    }))
  )
);

const QUICK_TOPIC_CHIPS = Object.freeze([
  { value: "all", label: "All Topics" },
  { value: "formats", label: "1-on-1 vs. Cohorts" },
  { value: "timelines", label: "Subjects & Timelines" },
  { value: "mentors", label: "Mentor Matching" },
  { value: "platform", label: "Platform & Practice" },
  { value: "scheduling", label: "Missed Classes & Pacing" },
  { value: "tuition", label: "Consultations & Tuition" }
]);

const QUICK_JUMP_CARDS = Object.freeze([
  {
    href: "#faq-choose-format",
    badge: "Most Asked",
    title: "1-on-1 vs. Cohort vs. On-Demand",
    summary: "How to pick the right learning format for your student’s baseline and schedule."
  },
  {
    href: "#faq-mentor-matching",
    badge: "<3% Faculty",
    title: "Mentor Matching & Rematch Policy",
    summary: "Single-specialty matching and what happens if the chemistry isn’t ideal."
  },
  {
    href: "#faq-when-to-start",
    badge: "Exam Runway",
    title: "When to Start AP, SAT & Olympiad Prep",
    summary: "Ideal timelines for year-long A+ grades vs. targeted exam countdowns."
  },
  {
    href: "#faq-consultation-expect",
    badge: "First Step",
    title: "Inside an Academic Consultation",
    summary: "What we review together and how fast your student can begin."
  }
]);

const FORMAT_COMPARISON_ROWS = Object.freeze([
  {
    feature: "Best For",
    oneOnOne: "Custom school syllabus alignment, rapid grade lifts, or bespoke exam pacing",
    cohort: "Structured weekly momentum with peers targeting the same exam date",
    onDemand: "Independent learners who want 24/7 concept videos and exam practice"
  },
  {
    feature: "Live Instruction",
    oneOnOne: "Private 1-on-1 sessions on a two-way digital whiteboard",
    cohort: "Interactive weekly live cohort classes + full session replays",
    onDemand: "Self-paced recorded unit lessons & worked-example walkthroughs"
  },
  {
    feature: "Practice & Mock Exams",
    oneOnOne: "Full question bank + custom problem sets reviewed 1-on-1",
    cohort: "Weekly graded problem sets + timed mock exam checkpoints",
    onDemand: "Unit-by-unit MCQ/FRQ banks, step-by-step solutions & mocks"
  },
  {
    feature: "Between-Class Support",
    oneOnOne: "Direct mentor portal chat + parent progress updates",
    cohort: "Portal Q&A support + posted whiteboard notes",
    onDemand: "Written & video step-by-step explanations on every problem"
  },
  {
    feature: "How to Get Started",
    oneOnOne: "Book an Academic Consultation",
    cohort: "Cohort Enrollment or Academic Consultation",
    onDemand: "Create a Student or Parent Account"
  }
]);

const ICON_ARROW =
  '<svg aria-hidden="true" class="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>';

export function renderFaqPage() {
  const title = "Frequently Asked Questions";
  const description =
    "Answers for parents and students on 1-on-1 mentorship, live cohorts, on-demand courses, mentor matching, scheduling, platform tools, and tuition.";

  const jsonLd = buildFaqPageGraph({
    routePath: "faq.html",
    breadcrumb: ["FAQ"],
    title,
    description,
    faqs: ALL_FAQ_ITEMS
  });

  const totalQuestions = ALL_FAQ_ITEMS.length;
  const totalCategories = FAQ_CATEGORIES.length;

  const extraHeadCss = `
    /* Balanced headings and clean paragraph Rag */
    #main-heading,
    main section h2,
    main section h3 {
      text-wrap: balance;
    }
    main section p,
    main section li,
    main section td {
      text-wrap: pretty;
    }

    /* Hide internal release-phase switcher on public FAQ page */
    #phase-switcher-dock {
      display: none !important;
    }

    /* Ensure [hidden] always wins over Tailwind display utilities */
    [data-faq-category][hidden],
    .faq-item[hidden],
    #faq-empty-state[hidden],
    #faq-search-clear[hidden],
    #faq-reset-filters[hidden] {
      display: none !important;
    }

    /* Search control sizing for comfortable desktop and coarse touch input */
    .faq-search-input {
      font: inherit;
      font-size: max(1rem, 1em);
      min-block-size: 3.25rem;
      box-sizing: border-box;
    }
    @media (pointer: coarse) {
      .faq-search-input {
        min-block-size: 3.5rem;
      }
    }
    .faq-search-input::-webkit-search-cancel-button {
      display: none;
    }

    /* Topic filter chips */
    .faq-chip-scroller {
      position: relative;
      display: flex;
      gap: 0.5rem;
      overflow-x: auto;
      scroll-snap-type: x proximity;
      scrollbar-width: none;
    }
    .faq-chip-scroller::-webkit-scrollbar {
      display: none;
    }
    .faq-chip-btn {
      scroll-snap-align: start;
      min-block-size: 2.5rem;
      padding: 0.45rem 0.95rem;
      border-radius: 9999px;
      border: 1px solid rgb(203 213 225 / 0.95);
      background: #ffffff;
      color: rgb(71 85 105);
      font-size: 0.8125rem;
      font-weight: 700;
      white-space: nowrap;
      transition: border-color 150ms ease, background-color 150ms ease, color 150ms ease;
    }
    .dark .faq-chip-btn {
      border-color: rgb(255 255 255 / 0.12);
      background: #0b1222;
      color: rgb(212 212 216);
    }
    .faq-chip-btn:hover {
      border-color: rgb(var(--color-brand) / 0.5);
      color: rgb(15 23 42);
    }
    .dark .faq-chip-btn:hover {
      color: #ffffff;
    }
    .faq-chip-btn[aria-pressed="true"] {
      background: rgb(var(--color-brand));
      border-color: rgb(var(--color-brand));
      color: #ffffff;
    }
    .dark .faq-chip-btn[aria-pressed="true"] {
      background: rgb(var(--color-brand));
      border-color: rgb(var(--color-brand));
      color: #060b17;
    }
    .faq-chip-btn:focus-visible {
      outline: 2px solid rgb(var(--color-brand));
      outline-offset: 2px;
    }

    /* Scrollspy sticky category rail (native scroll-target-group + IntersectionObserver fallback) */
    #faq-category-nav {
      scroll-target-group: auto;
    }
    .faq-cat-link {
      border-inline-start: 3px solid transparent;
      transition: background-color 150ms ease, color 150ms ease, border-color 150ms ease;
    }
    #faq-category-nav a:is(:target-current, .target-current) {
      border-inline-start-color: rgb(var(--color-brand));
      background-color: rgb(var(--color-brand) / 0.09);
      color: rgb(15 23 42);
      font-weight: 800;
    }
    .dark #faq-category-nav a:is(:target-current, .target-current) {
      background-color: rgb(var(--color-brand) / 0.16);
      color: #ffffff;
    }
    #faq-category-nav a:is(:target-current, .target-current) .faq-cat-count {
      background-color: rgb(var(--color-brand));
      color: #ffffff;
    }
    .dark #faq-category-nav a:is(:target-current, .target-current) .faq-cat-count {
      color: #060b17;
    }

    /* Expand all / Collapse all per-category control */
    .faq-toggle-all-btn[aria-expanded="true"] .expand,
    .faq-toggle-all-btn[aria-expanded="false"] .collapse {
      display: none;
    }

    /* Accessible non-exclusive <details> accordion with leading mask chevron & intrinsic height transition */
    .faq-item {
      border: 1px solid rgb(226 232 240 / 0.95);
      border-radius: 1.25rem;
      background: #ffffff;
      transition: border-color 180ms ease, background-color 180ms ease;
    }
    .dark .faq-item {
      border-color: rgb(255 255 255 / 0.1);
      background: #0b1222;
    }
    .faq-item:hover {
      border-color: rgb(var(--color-brand) / 0.4);
    }
    .faq-item[open] {
      border-color: rgb(var(--color-brand) / 0.48);
    }
    .dark .faq-item[open] {
      background: #121b30;
    }
    .faq-item > summary {
      list-style: none;
      display: flex;
      align-items: flex-start;
      gap: 0.875rem;
      padding: 1.2rem 1.35rem;
      cursor: pointer;
      font-family: "Outfit", sans-serif;
      font-size: 1.0625rem;
      font-weight: 700;
      line-height: 1.38;
      color: rgb(15 23 42);
      border-radius: 1.25rem;
    }
    .dark .faq-item > summary {
      color: #ffffff;
    }
    .faq-item > summary::-webkit-details-marker {
      display: none;
    }
    .faq-item > summary:focus-visible {
      outline: 2px solid rgb(var(--color-brand));
      outline-offset: -2px;
    }
    /* Marker placed directly before the question label for effortless vertical scanning and magnification */
    .faq-item > summary::before {
      content: "";
      inline-size: 1.15rem;
      block-size: 1.15rem;
      margin-block-start: 0.18rem;
      flex-shrink: 0;
      background-color: rgb(var(--color-brand));
      -webkit-mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2.6' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E") no-repeat center / contain;
      mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2.6' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E") no-repeat center / contain;
      rotate: -90deg;
    }
    .faq-item > summary:dir(rtl)::before {
      rotate: 90deg;
    }
    .faq-item[open] > summary::before {
      rotate: 0deg;
    }
    .faq-item::details-content {
      interpolate-size: allow-keywords;
      overflow: clip;
      contain: layout;
    }
    .faq-item:not([open])::details-content {
      block-size: 0;
    }
    .faq-answer-shell {
      padding: 0 1.35rem 1.3rem 3.375rem;
    }
    @media (max-width: 639px) {
      .faq-item > summary {
        padding: 1.05rem 1.1rem;
        font-size: 1rem;
      }
      .faq-answer-shell {
        padding: 0 1.1rem 1.15rem 1.1rem;
      }
    }
    @media (prefers-reduced-motion: no-preference) {
      .faq-item > summary::before {
        transition: rotate 0.2s ease;
      }
      .faq-item::details-content {
        transition: block-size, content-visibility, display;
        transition-duration: 0.26s;
        transition-timing-function: cubic-bezier(0.22, 1, 0.36, 1);
        transition-behavior: allow-discrete;
      }
    }
  `;

  const bodyHtml = `
    <!-- 1. FAQ Hero, Instant Search & Popular Quick-Jumps -->
    <section class="surface-hero surface-full-bleed relative overflow-hidden pt-12 pb-14 sm:pt-16 sm:pb-20 border-b border-slate-200/90 dark:border-white/10">
      <div class="max-w-7xl mx-auto px-6 relative z-10">
        <nav aria-label="Breadcrumb" class="text-xs sm:text-sm font-medium text-slate-500 dark:text-zinc-400 mb-6 flex flex-wrap items-center gap-2">
          <a href="./index.html" class="hover:text-brand transition-colors">Home</a>
          <span aria-hidden="true" class="text-slate-400">/</span>
          <span class="text-slate-950 dark:text-white font-bold" aria-current="page">FAQ</span>
        </nav>

        <div class="max-w-3xl">
          <span class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand/10 border border-brand/20 text-brand text-xs font-extrabold uppercase tracking-widest font-display mb-5">
            Answers for Parents &amp; Students
          </span>

          <h1 id="main-heading" tabindex="-1" class="text-3xl sm:text-5xl lg:text-[3.4rem] font-black font-display tracking-tight leading-[1.08] text-slate-950 dark:text-white">
            Frequently Asked <span class="text-brand">Questions</span>
          </h1>

          <p class="mt-5 text-base sm:text-xl text-slate-600 dark:text-zinc-300 leading-relaxed">
            Straight answers on how our 1-on-1 mentorship, live group cohorts, on-demand courses, specialist mentor matching, and online learning platform work for families.
          </p>
        </div>

        <!-- Semantic <search> Landmark for Keyword & Topic Filtering -->
        <search aria-label="Search and filter frequently asked questions" class="mt-8 sm:mt-10 rounded-3xl border border-slate-200/90 dark:border-white/10 bg-slate-50/90 dark:bg-navy-900 p-4 sm:p-6 shadow-sm">
          <form id="faq-filter-form" class="space-y-4">
            <div class="relative">
              <label for="faq-search-input" class="visually-hidden">Search questions by keyword, subject, or exam</label>
              <svg aria-hidden="true" class="w-5 h-5 text-slate-400 dark:text-zinc-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
              <input
                type="search"
                id="faq-search-input"
                name="q"
                autocomplete="off"
                placeholder="Search by topic, course, or keyword (e.g., AP Physics, rematch, missed class, SAT, IB, tuition)..."
                class="faq-search-input w-full rounded-2xl border border-slate-300/90 dark:border-white/15 bg-white dark:bg-navy-950 pl-12 pr-24 text-slate-950 dark:text-white placeholder:text-slate-400 dark:placeholder:text-zinc-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
              />
              <button
                type="button"
                id="faq-search-clear"
                hidden
                class="absolute right-2.5 top-1/2 -translate-y-1/2 min-h-[36px] px-3 py-1 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-navy-800 dark:hover:bg-white/15 text-xs font-bold text-slate-700 dark:text-zinc-200 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
              >
                Clear
              </button>
            </div>

            <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div class="faq-chip-scroller" role="group" aria-label="Filter questions by topic">
                ${QUICK_TOPIC_CHIPS.map(
                  (chip, idx) => `
                <button
                  type="button"
                  data-faq-chip="${escapeHtml(chip.value)}"
                  aria-pressed="${idx === 0 ? "true" : "false"}"
                  class="faq-chip-btn"
                >${escapeHtml(chip.label)}</button>`
                ).join("")}
              </div>

              <div class="flex items-center justify-between sm:justify-end gap-3 shrink-0 text-xs font-semibold text-slate-500 dark:text-zinc-400">
                <span id="faq-visible-count" aria-hidden="true">Showing all ${totalQuestions} questions across ${totalCategories} categories</span>
                <button
                  type="button"
                  id="faq-reset-filters"
                  hidden
                  class="text-xs font-bold text-brand hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand rounded"
                >
                  Reset filters
                </button>
              </div>
            </div>
            <p id="faq-live-announcer" role="status" aria-live="polite" aria-atomic="true" class="visually-hidden"></p>
          </form>
        </search>

        <!-- 4 Most-Asked Quick-Jump Cards -->
        <div class="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          ${QUICK_JUMP_CARDS.map(
            card => `
          <a href="${escapeHtml(card.href)}" data-faq-jump class="group rounded-2xl border border-slate-200/90 dark:border-white/10 bg-white dark:bg-navy-900 hover:border-brand/50 dark:hover:bg-navy-800 p-4 sm:p-5 flex flex-col justify-between transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand">
            <div>
              <span class="inline-block text-[10px] font-extrabold uppercase tracking-widest text-brand font-display">${escapeHtml(card.badge)}</span>
              <h2 class="mt-1 text-sm sm:text-base font-black font-display text-slate-950 dark:text-white group-hover:text-brand transition-colors">${escapeHtml(card.title)}</h2>
              <p class="mt-1.5 text-xs text-slate-600 dark:text-zinc-400 leading-relaxed">${escapeHtml(card.summary)}</p>
            </div>
            <span class="mt-3.5 pt-2.5 border-t border-slate-200/70 dark:border-white/10 inline-flex items-center justify-between text-xs font-bold text-brand">
              <span>Jump to answer</span>
              <span aria-hidden="true" class="group-hover:translate-x-0.5 transition-transform">&rarr;</span>
            </span>
          </a>`
          ).join("")}
        </div>
      </div>
    </section>

    <!-- 2. Categorized FAQ Directory with Sticky Scrollspy Rail -->
    <section aria-labelledby="faq-directory-heading" class="surface-mist surface-full-bleed section-space-major border-b border-slate-200/90 dark:border-white/10">
      <div class="max-w-7xl mx-auto px-6">
        <h2 id="faq-directory-heading" class="visually-hidden">Browse Questions by Category</h2>

        <!-- Mobile / Tablet Category Jump Strip -->
        <nav aria-label="Jump to FAQ category" class="lg:hidden mb-8 -mx-6 px-6 overflow-x-auto flex gap-2 pb-2">
          ${FAQ_CATEGORIES.map(
            cat => `
          <a href="#cat-${escapeHtml(cat.id)}" class="shrink-0 min-h-[40px] inline-flex items-center gap-2 px-3.5 py-2 rounded-full border border-slate-200/90 dark:border-white/10 bg-white dark:bg-navy-900 text-xs font-bold text-slate-800 dark:text-zinc-200 hover:border-brand/50 hover:text-brand transition-colors">
            <span>${escapeHtml(cat.shortLabel)}</span>
            <span data-cat-count-mobile="${escapeHtml(cat.id)}" class="px-1.5 py-0.5 rounded-full bg-slate-100 dark:bg-navy-800 text-[11px] font-extrabold text-slate-600 dark:text-zinc-300">${cat.items.length}</span>
          </a>`
          ).join("")}
        </nav>

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 xl:gap-12 items-start">
          <!-- Desktop Sticky Scrollspy Rail & Advisor Card -->
          <aside aria-label="FAQ categories and direct academic support" class="hidden lg:block lg:col-span-4 sticky top-24 space-y-5">
            <div class="rounded-3xl border border-slate-200/90 dark:border-white/10 bg-white dark:bg-navy-900 p-5 shadow-sm">
              <p class="px-3 text-[11px] font-extrabold uppercase tracking-widest text-slate-500 dark:text-zinc-400 font-display mb-2.5">
                Categories
              </p>
              <nav id="faq-category-nav" aria-label="FAQ categories" class="space-y-1">
                ${FAQ_CATEGORIES.map(
                  (cat, idx) => `
                <a
                  href="#cat-${escapeHtml(cat.id)}"
                  data-cat-nav="${escapeHtml(cat.id)}"
                  aria-current="${idx === 0 ? "true" : "false"}"
                  class="faq-cat-link flex items-center justify-between gap-3 rounded-r-xl px-3.5 py-2.5 text-sm font-semibold text-slate-600 dark:text-zinc-300 hover:bg-slate-100/90 dark:hover:bg-navy-800 hover:text-slate-950 dark:hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
                >
                  <span class="flex items-center gap-2.5 min-w-0">
                    <svg aria-hidden="true" class="w-4 h-4 shrink-0 text-brand" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${cat.icon}</svg>
                    <span class="truncate">${escapeHtml(cat.title)}</span>
                  </span>
                  <span data-cat-count="${escapeHtml(cat.id)}" class="faq-cat-count shrink-0 px-2 py-0.5 rounded-full bg-slate-100 dark:bg-navy-800 text-xs font-bold text-slate-600 dark:text-zinc-300">${cat.items.length}</span>
                </a>`
                ).join("")}
              </nav>
            </div>

            <!-- Direct Advisor Support Card -->
            <div class="rounded-3xl border border-slate-200/90 dark:border-white/10 bg-white dark:bg-navy-900 p-6 shadow-sm">
              <div class="flex items-center justify-between gap-3">
                <div class="flex -space-x-2 shrink-0">
                  <img src="./mentors/zoey-card-400.webp" alt="" width="36" height="36" loading="lazy" class="w-9 h-9 rounded-full object-cover object-center ring-2 ring-white dark:ring-navy-900 bg-slate-200 dark:bg-navy-800" />
                  <img src="./mentors/piri-card.webp" alt="" width="36" height="36" loading="lazy" class="w-9 h-9 rounded-full object-cover object-center ring-2 ring-white dark:ring-navy-900 bg-slate-200 dark:bg-navy-800" />
                  <img src="./mentors/sherri-card-400.webp" alt="" width="36" height="36" loading="lazy" class="w-9 h-9 rounded-full object-cover object-center ring-2 ring-white dark:ring-navy-900 bg-slate-200 dark:bg-navy-800" />
                </div>
                <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-success/10 text-success text-[11px] font-bold font-display">
                  <span class="w-1.5 h-1.5 rounded-full bg-emerald-500" aria-hidden="true"></span>
                  1-Day Reply
                </span>
              </div>

              <h3 class="mt-4 text-lg font-black font-display text-slate-950 dark:text-white">
                Don’t see your exact question?
              </h3>
              <p class="mt-1.5 text-xs sm:text-sm text-slate-600 dark:text-zinc-300 leading-relaxed">
                Our academic advisors reply directly (never a call center) and can map out options for your student’s exact course load.
              </p>

              <div class="mt-5 space-y-2.5">
                <button
                  type="button"
                  data-open-consultation
                  class="w-full min-h-[44px] px-5 py-2.5 rounded-full bg-brand hover:opacity-95 text-white dark:text-navy-950 text-sm font-black font-display inline-flex items-center justify-center gap-2 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2"
                >
                  <span>Book a Consultation</span>${ICON_ARROW}
                </button>
                <a
                  href="./contact.html"
                  class="w-full min-h-[44px] px-5 py-2.5 rounded-full border border-slate-300/90 dark:border-white/15 bg-slate-50 hover:bg-slate-100 dark:bg-navy-950 dark:hover:bg-navy-800 text-slate-900 dark:text-zinc-100 text-sm font-bold inline-flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
                >
                  Send Us a Message
                </a>
              </div>

              <div class="mt-4 pt-4 border-t border-slate-200/80 dark:border-white/10 space-y-1 text-xs text-slate-500 dark:text-zinc-400">
                <p>Email: <a href="mailto:${escapeHtml(CONTACT_DETAILS.email)}" class="font-semibold text-slate-800 dark:text-zinc-200 hover:text-brand">${escapeHtml(CONTACT_DETAILS.email)}</a></p>
                <p>Phone: <a href="${escapeHtml(CONTACT_DETAILS.phoneHref)}" class="font-semibold text-slate-800 dark:text-zinc-200 hover:text-brand">${escapeHtml(CONTACT_DETAILS.phoneDisplay)}</a></p>
              </div>
            </div>
          </aside>

          <!-- Right Column: 6 FAQ Category Sections -->
          <div class="lg:col-span-8 space-y-12 sm:space-y-14">
            ${FAQ_CATEGORIES.map(
              cat => `
            <section
              id="cat-${escapeHtml(cat.id)}"
              data-faq-category="${escapeHtml(cat.id)}"
              aria-labelledby="heading-${escapeHtml(cat.id)}"
              tabindex="-1"
              class="scroll-mt-28 focus:outline-none"
            >
              <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-4 mb-5 border-b border-slate-300/80 dark:border-white/10">
                <div>
                  <span class="inline-block text-xs font-extrabold uppercase tracking-widest text-brand font-display">${escapeHtml(cat.eyebrow)}</span>
                  <h2 id="heading-${escapeHtml(cat.id)}" class="mt-1 text-2xl sm:text-[1.85rem] font-black font-display tracking-tight text-slate-950 dark:text-white">
                    ${escapeHtml(cat.title)}
                  </h2>
                  <p class="mt-1.5 text-sm sm:text-base text-slate-600 dark:text-zinc-300 leading-relaxed max-w-2xl">
                    ${escapeHtml(cat.description)}
                  </p>
                </div>
                <button
                  type="button"
                  commandfor="faq-list-${escapeHtml(cat.id)}"
                  command="--toggle-all"
                  aria-expanded="false"
                  class="faq-toggle-all-btn self-start sm:self-auto shrink-0 min-h-[38px] px-3.5 py-1.5 rounded-full border border-slate-300/90 dark:border-white/15 bg-white dark:bg-navy-900 hover:border-brand/50 text-xs font-bold text-slate-700 dark:text-zinc-200 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
                >
                  <span class="expand">Expand all<span class="visually-hidden"> in ${escapeHtml(cat.title)}</span></span>
                  <span class="collapse">Collapse all<span class="visually-hidden"> in ${escapeHtml(cat.title)}</span></span>
                </button>
              </div>

              <div id="faq-list-${escapeHtml(cat.id)}" class="faq-accordion-group space-y-3">
                ${cat.items
                  .map(item => {
                    const searchCorpus = `${cat.title} ${item.question} ${item.answerText} ${item.keywords}`.toLowerCase();
                    return `
                <details
                  id="${escapeHtml(item.id)}"
                  class="faq-item scroll-mt-28"
                  data-faq-topics="${escapeHtml(item.topics.join("|"))}"
                  data-faq-search="${escapeHtml(searchCorpus)}"${item.defaultOpen ? ' open data-default-open="true"' : ""}
                >
                  <summary>${escapeHtml(item.question)}</summary>
                  <div class="faq-answer-shell">
                    <div class="text-[15px] text-slate-600 dark:text-zinc-300 leading-relaxed">
                      ${item.answerHtml}
                    </div>
                    <div class="mt-4 pt-3 border-t border-slate-200/70 dark:border-white/10 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-zinc-400">
                      <span>Category: <strong class="font-semibold text-slate-700 dark:text-zinc-300">${escapeHtml(cat.shortLabel)}</strong></span>
                      <button
                        type="button"
                        data-copy-faq-link="#${escapeHtml(item.id)}"
                        class="min-h-[32px] px-2.5 py-1 rounded-lg hover:bg-slate-100 dark:hover:bg-navy-900 text-xs font-bold text-brand inline-flex items-center gap-1.5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
                      >
                        <svg aria-hidden="true" class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>
                        <span data-copy-label>Copy link</span><span class="visually-hidden"> to ${escapeHtml(item.question)}</span>
                      </button>
                    </div>
                  </div>
                </details>`;
                  })
                  .join("")}
              </div>
            </section>`
            ).join("")}

            <!-- Empty Search State -->
            <div id="faq-empty-state" hidden class="rounded-3xl border border-slate-200/90 dark:border-white/10 bg-white dark:bg-navy-900 p-8 sm:p-10 text-center">
              <p class="text-xs font-extrabold uppercase tracking-widest text-brand font-display">No Matching Questions</p>
              <h3 class="mt-2 text-xl sm:text-2xl font-black font-display text-slate-950 dark:text-white">
                We couldn’t find an exact match for <span id="faq-empty-query" class="text-brand">your search</span>
              </h3>
              <p class="mt-2 text-sm sm:text-base text-slate-600 dark:text-zinc-300 max-w-lg mx-auto leading-relaxed">
                Try a broader keyword (such as <strong class="text-slate-900 dark:text-white">AP</strong>, <strong class="text-slate-900 dark:text-white">SAT</strong>, <strong class="text-slate-900 dark:text-white">mentor</strong>, or <strong class="text-slate-900 dark:text-white">schedule</strong>), or ask our academic team directly.
              </p>
              <div class="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3">
                <button
                  type="button"
                  id="faq-empty-reset"
                  class="w-full sm:w-auto min-h-[44px] px-6 py-2.5 rounded-full bg-slate-950 text-white dark:bg-white dark:text-navy-950 text-sm font-bold transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
                >
                  Show All ${totalQuestions} Questions
                </button>
                <a
                  href="./contact.html"
                  class="w-full sm:w-auto min-h-[44px] px-6 py-2.5 rounded-full border border-slate-300 dark:border-white/15 bg-slate-50 dark:bg-navy-950 hover:bg-slate-100 dark:hover:bg-navy-800 text-slate-900 dark:text-zinc-100 text-sm font-bold inline-flex items-center justify-center transition-colors"
                >
                  Ask Our Academic Team
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 3. At-a-Glance Learning Format Matrix -->
    <section id="format-comparison" aria-labelledby="format-comparison-heading" class="surface-indigo surface-full-bleed section-space-major border-b border-slate-200/90 dark:border-white/10 scroll-mt-24">
      <div class="max-w-7xl mx-auto px-6">
        <div class="max-w-3xl mb-8 sm:mb-10">
          <span class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand/10 border border-brand/20 text-brand text-xs font-extrabold uppercase tracking-widest font-display mb-4">
            Quick Reference
          </span>
          <h2 id="format-comparison-heading" class="text-2xl sm:text-4xl font-black font-display tracking-tight text-slate-950 dark:text-white">
            Compare Our Three Ways to Learn Side by Side
          </h2>
          <p class="mt-3 text-base sm:text-lg text-slate-600 dark:text-zinc-300 leading-relaxed">
            Every program runs on the same first-principles curriculum and exam-calibrated platform so students can choose the level of live mentorship they need.
          </p>
        </div>

        <div class="overflow-x-auto rounded-3xl border border-slate-200/90 dark:border-white/10 bg-white dark:bg-navy-900 shadow-sm">
          <table class="w-full min-w-[40rem] text-left border-collapse text-sm">
            <caption class="visually-hidden">Side-by-side comparison of 1-on-1 Mentorship, Live Group Cohorts, and On-Demand Courses at Master Your Courses</caption>
            <thead>
              <tr class="border-b border-slate-200/90 dark:border-white/10 bg-slate-50/90 dark:bg-navy-950">
                <th scope="col" class="py-4 px-5 font-black font-display text-slate-950 dark:text-white w-44">Feature</th>
                <th scope="col" class="py-4 px-5 font-black font-display text-brand">1-on-1 Mentorship</th>
                <th scope="col" class="py-4 px-5 font-black font-display text-slate-950 dark:text-white">Live Group Cohorts</th>
                <th scope="col" class="py-4 px-5 font-black font-display text-slate-950 dark:text-white">On-Demand Courses</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-200/80 dark:divide-white/10">
              ${FORMAT_COMPARISON_ROWS.map(
                row => `
              <tr>
                <th scope="row" class="py-4 px-5 font-bold text-slate-950 dark:text-white align-top">${escapeHtml(row.feature)}</th>
                <td class="py-4 px-5 text-slate-700 dark:text-zinc-200 align-top bg-brand/[0.03] dark:bg-brand/[0.05]">${escapeHtml(row.oneOnOne)}</td>
                <td class="py-4 px-5 text-slate-600 dark:text-zinc-300 align-top">${escapeHtml(row.cohort)}</td>
                <td class="py-4 px-5 text-slate-600 dark:text-zinc-300 align-top">${escapeHtml(row.onDemand)}</td>
              </tr>`
              ).join("")}
            </tbody>
          </table>
        </div>

        <div data-phase="3" class="mt-5 rounded-2xl border border-slate-200/90 dark:border-white/10 bg-white/90 dark:bg-navy-900 px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <p class="text-sm text-slate-600 dark:text-zinc-300 leading-relaxed">
            <strong class="font-bold text-slate-950 dark:text-white">Want to see our mentors teach before enrolling?</strong> Join one of our free live webinars for parents and students, where we teach an exam topic live, answer questions, and introduce our programs.
          </p>
          <a href="./workshops/index.html" class="shrink-0 text-sm font-bold text-brand hover:underline inline-flex items-center gap-1.5">
            <span>Browse Free Live Webinars</span>
            <span aria-hidden="true">&rarr;</span>
          </a>
        </div>
      </div>
    </section>

    <!-- 4. Closing Consultation & Next-Steps Section -->
    <section aria-labelledby="faq-closing-heading" class="surface-hero surface-full-bleed section-space-major">
      <div class="max-w-7xl mx-auto px-6">
        <div class="rounded-[2rem] border border-white/10 bg-navy-950 text-white px-7 py-10 sm:px-12 sm:py-14 text-center relative overflow-hidden shadow-xl">
          <div class="relative z-10 max-w-2xl mx-auto">
            <span class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-indigo-200 text-xs font-extrabold uppercase tracking-widest font-display mb-4">
              Still Have Questions?
            </span>
            <h2 id="faq-closing-heading" class="text-[1.8rem] sm:text-[2.5rem] font-black font-display leading-[1.1] text-white">
              Let’s Map Out the Right Plan for Your Student
            </h2>
            <p class="mt-3.5 text-base sm:text-lg text-zinc-300 leading-relaxed">
              Share your student’s current classes, target scores, and exam dates, and our academic team will recommend the clearest format and mentor match.
            </p>
            <div class="mt-7 flex flex-col sm:flex-row items-center justify-center gap-3.5">
              <button
                type="button"
                data-open-consultation
                class="w-full sm:w-auto min-h-[48px] px-7 py-3.5 rounded-full bg-indigo-500 hover:bg-indigo-400 text-white text-base font-black font-display inline-flex items-center justify-center gap-2 transition-colors shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-300"
              >
                <span>Book a Consultation</span>${ICON_ARROW}
              </button>
              <a
                href="./contact.html"
                class="w-full sm:w-auto min-h-[48px] px-6 py-3.5 rounded-full border border-white/15 bg-white/5 hover:bg-white/10 text-zinc-100 text-base font-bold inline-flex items-center justify-center gap-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-300"
              >
                <span>Message Our Team</span>
              </a>
            </div>

            <div class="mt-8 pt-6 border-t border-white/10 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs sm:text-sm font-bold text-zinc-300">
              <a href="./programs/index.html" class="hover:text-white transition-colors">Explore All Programs &rarr;</a>
              <a href="./results.html" class="hover:text-white transition-colors">See Student Results &rarr;</a>
              <a href="./resources/index.html"${phaseAttr("resources/index.html")} class="hover:text-white transition-colors">Free Learning Hub &rarr;</a>
              <a href="./pricing.html"${phaseAttr("pricing.html")} class="hover:text-white transition-colors">Plans &amp; Tuition &rarr;</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;

  const extraBodyScripts = `
  <script>
    (function () {
      // 1. Consultation modal triggers
      document.querySelectorAll("[data-open-consultation]").forEach(btn => {
        btn.addEventListener("click", () => {
          if (typeof window.openConsultationModal === "function") window.openConsultationModal();
        });
      });

      const form = document.getElementById("faq-filter-form");
      const searchInput = document.getElementById("faq-search-input");
      const clearBtn = document.getElementById("faq-search-clear");
      const resetBtn = document.getElementById("faq-reset-filters");
      const emptyResetBtn = document.getElementById("faq-empty-reset");
      const emptyState = document.getElementById("faq-empty-state");
      const emptyQueryEl = document.getElementById("faq-empty-query");
      const visibleCountEl = document.getElementById("faq-visible-count");
      const announcerEl = document.getElementById("faq-live-announcer");
      const chipBtns = [...document.querySelectorAll("[data-faq-chip]")];
      const categories = [...document.querySelectorAll("[data-faq-category]")];
      const items = [...document.querySelectorAll(".faq-item")];
      const totalQuestions = items.length;
      const totalCategories = categories.length;

      let activeTopic = "all";
      let hadActiveQuery = false;
      let announceTimer = 0;

      // Keep Expand all / Collapse all button aria-expanded synced with visible items in a category
      function syncCategoryToggleButton(listEl) {
        if (!listEl) return;
        const sec = listEl.closest("[data-faq-category]");
        const btn = sec?.querySelector(".faq-toggle-all-btn");
        if (!btn) return;
        const visibleItems = [...listEl.querySelectorAll(":scope > details")].filter(d => !d.hidden);
        const allOpen = visibleItems.length > 0 && visibleItems.every(d => d.open);
        btn.setAttribute("aria-expanded", String(allOpen));
      }

      function syncAllCategoryToggleButtons() {
        document.querySelectorAll(".faq-accordion-group").forEach(syncCategoryToggleButton);
      }

      function toggleCategoryDetails(listEl, triggerBtn) {
        if (!listEl || !triggerBtn) return;
        const shouldExpand = triggerBtn.getAttribute("aria-expanded") !== "true";
        for (const details of listEl.querySelectorAll(":scope > details")) {
          if (!details.hidden) details.open = shouldExpand;
        }
        syncCategoryToggleButton(listEl);
      }

      // Declarative Invoker Commands (--toggle-all) + fallback for browsers without commandForElement
      document.addEventListener("command", event => {
        if (event.command !== "--toggle-all") return;
        toggleCategoryDetails(event.target, event.source);
      }, { capture: true });

      if (!Object.hasOwn(HTMLButtonElement.prototype, "commandForElement")) {
        document.querySelectorAll('[command="--toggle-all"]').forEach(btn => {
          btn.addEventListener("click", () => {
            const targetId = btn.getAttribute("commandfor");
            const listEl = targetId ? document.getElementById(targetId) : null;
            toggleCategoryDetails(listEl, btn);
          });
        });
      }

      document.addEventListener("toggle", event => {
        const target = event.target;
        if (!(target instanceof HTMLDetailsElement) || !target.classList.contains("faq-item")) return;
        syncCategoryToggleButton(target.parentElement);
      }, { capture: true });

      // 2. Live Search & Topic Chip Filtering
      function applyFaqFilters({ announce = false, debounceAnnounce = false } = {}) {
        const rawQuery = (searchInput?.value || "").trim();
        const query = rawQuery.toLowerCase();
        const terms = query ? query.split(/\\s+/).filter(Boolean) : [];
        const hasQuery = terms.length > 0;

        if (clearBtn) clearBtn.hidden = rawQuery.length === 0;

        let matchedCount = 0;
        let visibleCategoryCount = 0;

        items.forEach(item => {
          const topics = (item.dataset.faqTopics || "").split("|").filter(Boolean);
          const topicMatch = activeTopic === "all" || topics.includes(activeTopic);
          const haystack = item.dataset.faqSearch || "";
          const queryMatch = !hasQuery || terms.every(term => haystack.includes(term));
          const show = topicMatch && queryMatch;
          item.hidden = !show;

          if (show) {
            matchedCount += 1;
            if (hasQuery && rawQuery.length >= 2) {
              item.open = true;
            } else if (hadActiveQuery && !hasQuery) {
              item.open = item.hasAttribute("data-default-open");
            }
          }
        });
        hadActiveQuery = hasQuery && rawQuery.length >= 2;

        categories.forEach(sec => {
          const catId = sec.dataset.faqCategory || "";
          const catVisible = [...sec.querySelectorAll(".faq-item")].filter(d => !d.hidden).length;
          sec.hidden = catVisible === 0;
          if (catVisible > 0) visibleCategoryCount += 1;

          const countBadge = document.querySelector(\`[data-cat-count="\${catId}"]\`);
          if (countBadge) countBadge.textContent = String(catVisible);
          const mobileBadge = document.querySelector(\`[data-cat-count-mobile="\${catId}"]\`);
          if (mobileBadge) mobileBadge.textContent = String(catVisible);
          const navLink = document.querySelector(\`[data-cat-nav="\${catId}"]\`);
          if (navLink) navLink.hidden = catVisible === 0;
        });

        syncAllCategoryToggleButtons();

        if (emptyState) emptyState.hidden = matchedCount > 0;
        if (emptyQueryEl) {
          emptyQueryEl.textContent = rawQuery ? \`“\${rawQuery}”\` : "that filter";
        }

        const isFiltered = hasQuery || activeTopic !== "all";
        if (resetBtn) resetBtn.hidden = !isFiltered;

        const summary = isFiltered
          ? \`Showing \${matchedCount} of \${totalQuestions} questions\`
          : \`Showing all \${totalQuestions} questions across \${totalCategories} categories\`;

        if (visibleCountEl) visibleCountEl.textContent = summary;

        if (announce && announcerEl) {
          clearTimeout(announceTimer);
          const message = matchedCount === 0
            ? \`No questions matched \${rawQuery || activeTopic}.\`
            : \`\${summary} across \${visibleCategoryCount} \${visibleCategoryCount === 1 ? "category" : "categories"}.\`;
          if (debounceAnnounce) {
            announceTimer = window.setTimeout(() => {
              announcerEl.textContent = message;
            }, 320);
          } else {
            announcerEl.textContent = message;
          }
        }
      }

      function setActiveChip(topicValue, { announce = true } = {}) {
        activeTopic = topicValue;
        chipBtns.forEach(btn => {
          btn.setAttribute("aria-pressed", String(btn.dataset.faqChip === topicValue));
        });
        applyFaqFilters({ announce });
      }

      function resetAllFaqFilters({ focusSearch = false } = {}) {
        if (searchInput) searchInput.value = "";
        activeTopic = "all";
        chipBtns.forEach(btn => {
          btn.setAttribute("aria-pressed", String(btn.dataset.faqChip === "all"));
        });
        items.forEach(item => {
          item.open = item.hasAttribute("data-default-open");
        });
        hadActiveQuery = false;
        applyFaqFilters({ announce: true });
        if (focusSearch) searchInput?.focus();
      }

      form?.addEventListener("submit", event => {
        event.preventDefault();
        applyFaqFilters({ announce: true });
      });

      searchInput?.addEventListener("input", () => {
        applyFaqFilters({ announce: true, debounceAnnounce: true });
      });

      clearBtn?.addEventListener("click", () => {
        if (searchInput) searchInput.value = "";
        applyFaqFilters({ announce: true });
        searchInput?.focus();
      });

      resetBtn?.addEventListener("click", () => resetAllFaqFilters({ focusSearch: true }));
      emptyResetBtn?.addEventListener("click", () => resetAllFaqFilters({ focusSearch: true }));

      chipBtns.forEach(btn => {
        btn.addEventListener("click", () => {
          setActiveChip(btn.dataset.faqChip || "all", { announce: true });
        });
      });

      // 3. Deep-link opening for #faq-* hashes and hero quick-jump cards
      function openHashTarget(hash, { moveFocus = false } = {}) {
        if (!hash || !hash.startsWith("#")) return;
        const id = hash.slice(1);
        if (!id) return;
        const el = document.getElementById(id);
        if (!el) return;

        if (el instanceof HTMLDetailsElement && el.classList.contains("faq-item")) {
          if (el.hidden) resetAllFaqFilters({ focusSearch: false });
          el.open = true;
          syncCategoryToggleButton(el.parentElement);
          const summary = el.querySelector(":scope > summary");
          const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
          el.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
          if (moveFocus) summary?.focus({ preventScroll: true });
        }
      }

      document.querySelectorAll("[data-faq-jump]").forEach(link => {
        link.addEventListener("click", event => {
          const href = link.getAttribute("href") || "";
          if (href.startsWith("#faq-")) {
            event.preventDefault();
            history.pushState(null, "", href);
            openHashTarget(href, { moveFocus: true });
          }
        });
      });

      window.addEventListener("hashchange", () => {
        openHashTarget(window.location.hash, { moveFocus: true });
      });

      // 4. Copy-link buttons inside answer footers
      document.querySelectorAll("[data-copy-faq-link]").forEach(btn => {
        btn.addEventListener("click", async () => {
          const hash = btn.getAttribute("data-copy-faq-link") || "";
          const url = new URL(window.location.href);
          url.hash = hash;
          const labelSpan = btn.querySelector("[data-copy-label]");
          try {
            if (navigator.clipboard?.writeText) {
              await navigator.clipboard.writeText(url.toString());
            } else {
              window.location.hash = hash;
            }
            if (labelSpan) {
              const prev = labelSpan.textContent;
              labelSpan.textContent = "Link copied";
              window.setTimeout(() => { labelSpan.textContent = prev; }, 1800);
            }
            if (announcerEl) announcerEl.textContent = "Copied direct link to question.";
          } catch (_) {
            window.location.hash = hash;
          }
        });
      });

      // 5. Scrollspy: sync aria-current with native CSS scroll-target-group or IntersectionObserver fallback
      const navLinks = [...document.querySelectorAll("#faq-category-nav a")];
      const supportsScrollTargetGroup = typeof CSS !== "undefined" && CSS.supports?.("scroll-target-group: auto");

      if (supportsScrollTargetGroup) {
        const syncNativeScrollspy = () => {
          const active = document.querySelector("#faq-category-nav a:target-current");
          if (!active) return;
          navLinks.forEach(link => {
            link.setAttribute("aria-current", link === active ? "true" : "false");
          });
        };
        syncNativeScrollspy();
        document.addEventListener("scrollend", syncNativeScrollspy, { passive: true });
      } else if ("IntersectionObserver" in window && categories.length) {
        const setActiveNav = id => {
          navLinks.forEach(link => {
            const match = link.getAttribute("href") === \`#\${id}\`;
            link.classList.toggle("target-current", match);
            link.setAttribute("aria-current", match ? "true" : "false");
          });
        };
        setActiveNav(categories[0].id);
        const spyObserver = new IntersectionObserver(
          entries => {
            entries.forEach(entry => {
              if (entry.isIntersecting && !entry.target.hidden) {
                setActiveNav(entry.target.id);
              }
            });
          },
          { rootMargin: "-25% 0px -60% 0px", threshold: 0 }
        );
        categories.forEach(sec => spyObserver.observe(sec));
      }

      // 6. Hydrate initial URL query params (?q=... & ?topic=...) and initial #hash
      const params = new URLSearchParams(window.location.search);
      const initialQ = params.get("q");
      const initialTopic = params.get("topic");
      if (initialQ && searchInput) searchInput.value = initialQ;
      if (initialTopic && chipBtns.some(b => b.dataset.faqChip === initialTopic)) {
        activeTopic = initialTopic;
        chipBtns.forEach(btn => {
          btn.setAttribute("aria-pressed", String(btn.dataset.faqChip === initialTopic));
        });
      }
      applyFaqFilters({ announce: false });
      if (window.location.hash) {
        openHashTarget(window.location.hash, { moveFocus: false });
      }
    })();
  </script>`;

  return renderSharedShell({
    prefix: "./",
    title,
    description,
    canonicalPath: "faq.html",
    noindex: false,
    jsonLd,
    extraHeadCss,
    bodyHtml,
    extraBodyScripts
  });
}
