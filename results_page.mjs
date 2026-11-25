import { escapeHtml, renderSharedShell } from "./site_shell.mjs";
import {
  ORG_ID,
  WEBSITE_ID,
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildVideoObjectsSchema,
  toCanonicalUrl
} from "./seo_schemas.mjs";

/**
 * Verified YouTube video interviews with parents and students.
 * Add new YouTube stories here — both the editorial story sequence and VideoObject JSON-LD update automatically.
 */
export const VIDEO_STORIES = Object.freeze([
  {
    id: "seema-sameepa",
    student: "Seema (Parent of Sameepa)",
    posterTag: "Parent Interview • Watch",
    role: "Parent",
    school: "Scored a 5 on AP Physics at Age 14",
    subject: "AP Physics & Computer Science",
    outcomeBadge: "5 on AP Physics at 14",
    youtubeId: "--BvlNsYR94",
    thumbCrop: { y: 0.5 },
    avatar: "./testimonies/seema.png",
    initials: "SS",
    programHref: "./programs/ap-physics-1.html",
    programLabel: "AP Physics 1 Options",
    storyBaseline: "9th grade (age 14), taking AP Physics early and wanting real understanding rather than memorized formulas",
    storyCadence: "Weekly sessions working through unfamiliar physics problems step by step",
    storyResult: "Scored a 5 on AP Physics at 14 and moved into AP Computer Science at 15",
    quote:
      "I wanted a mentor who teaches concepts, not shortcuts. MasterYourCourses showed Sameepa how to think through problems instead of memorizing formulas. Her confidence exploded—she earned a 5 on AP Physics at just 14 and dove straight into computer science at 15."
  },
  {
    id: "rizwan-nabeel",
    student: "Rizwan (Parent of Nabeel)",
    posterTag: "Parent Interview • Watch",
    role: "Parent",
    school: "C to A in 5 Weeks • 5 on AP Physics",
    subject: "AP Physics",
    outcomeBadge: "C to A + AP 5",
    youtubeId: "TzrkTogLW80",
    avatar: "",
    initials: "RN",
    programHref: "./programs/ap-physics-1.html",
    programLabel: "AP Physics 1 Options",
    storyBaseline: "11th grade AP Physics, stuck at a C in class and losing confidence",
    storyCadence: "Weekly sessions with guided practice problems tailored to his school topics",
    storyResult: "Raised his class grade from a C to an A in five weeks and scored a 5 on the AP exam",
    quote:
      "Before we met MasterYourCourses, Nabeel dreaded physics and was stuck at a C. Within five weeks the one-on-one coaching, gentle guidance, and perfectly matched practice raised his class grade to an A. He now looks forward to every session—and even asks for more problems. He scored a 5 on the AP Exam."
  },
  {
    id: "nisha-maya",
    student: "Nisha & Maya",
    posterTag: "Parent & Student • Watch",
    role: "Parent",
    school: "Parent & AP Biology Student",
    subject: "AP Biology",
    outcomeBadge: "Stronger AP Bio Grades",
    youtubeId: "cUZIoMVWJos",
    avatar: "",
    initials: "NM",
    programHref: "./programs/ap-biology.html",
    programLabel: "AP Biology Options",
    storyBaseline: "Feeling overwhelmed by the fast pace and heavy reading load in AP Biology",
    storyCadence: "Weekly sessions that broke each unit into clear, manageable lessons",
    storyResult: "Grades improved right away, with calm, steady confidence through the rest of the year",
    quote:
      "Maya was overwhelmed by the sheer volume of AP Biology content, but the weekly sessions broke it down into manageable, structured lessons. Her grades improved instantly, and the supportive guidance was a lifesaver. We couldn't have survived the year without it!"
  },
  {
    id: "hitaishi",
    student: "Hitaishi",
    posterTag: "Student Interview • Watch",
    role: "Student",
    school: "5s in AP Physics 1, Physics C & Chemistry • USAPhO Silver Medalist",
    subject: "AP Physics 1 & C, AP Chem & F=ma",
    outcomeBadge: "AP 5s + USAPhO Silver",
    youtubeId: "oUU0tRbVKiY",
    avatar: "",
    initials: "HC",
    programHref: "./programs/ap-physics-c-mechanics.html",
    programLabel: "AP Physics C Options",
    storyBaseline: "Preparing across AP Physics 1, AP Physics C, AP Chemistry, and the F=ma Physics Olympiad",
    storyCadence: "Weekly sessions covering AP Physics C problem packets, AP Chemistry, and Olympiad mechanics",
    storyResult: "5s in AP Physics 1, Physics C & Chemistry • Cleared F=ma, USAPhO Silver, IAAC Gold & MIT summer program",
    quote:
      "Yes, he got 5 in all APs… During summer Hitu got a Silver in USAPhO! He also got an Honor Roll in USAAIO Olympiads and is going to the International Championship, won a Gold in the IAAC International Astronomy and Astrophysics Competition, and finished his summer program at MIT.",
    quoteCredit: "Update from Hitaishi’s mother on WhatsApp"
  },
  {
    id: "sawar-sanj",
    student: "Sawar & Sanj",
    posterTag: "AP Biology • Watch",
    role: "Student",
    school: "Both Scored a 5 on AP Biology",
    subject: "AP Biology",
    outcomeBadge: "B- to A+ • Both Scored 5",
    youtubeId: "Q9d0cr_SZig",
    avatar: "",
    initials: "SS",
    programHref: "./programs/ap-biology.html",
    programLabel: "AP Biology Options",
    quote:
      "MasterYourCourses gave us everything our school class didn't—clear explanations, tons of practice, and a positive space to ask questions. The mix of short content lessons, weekly Q&As, and constant MCQ/FRQ drills pushed our grades from the B- range to consistent A+ 100s, and we walked into the exam confident. We both came out with a 5 on AP Bio—something that felt impossible before this program."
  },
  {
    id: "shivam-maji",
    student: "Shivam Maji",
    posterTag: "NYU Admit • Watch",
    role: "Student",
    school: "Admitted to New York University (NYU)",
    subject: "AP Calculus BC & AP Chemistry",
    outcomeBadge: "C to A+ • Admitted to NYU",
    youtubeId: "OXvoto-nhnY",
    thumbCrop: { y: 0.5 },
    avatar: "./testimonies/shivammaji.png",
    initials: "SM",
    programHref: "./programs/ap-calculus-bc.html",
    programLabel: "AP Calculus BC Options",
    quote:
      "I was struggling in my core classes, but the 1-on-1 mentorship completely turned things around. Jumping from a C to an A+ gave me the confidence to apply to NYU—and I got in!"
  },
  {
    id: "aryan",
    student: "Aryan",
    posterTag: "AP Physics • Watch",
    role: "Student",
    school: "Scored a 5 on AP Physics • Preparing for F=ma",
    subject: "AP Physics",
    outcomeBadge: "5 on AP Physics",
    youtubeId: "QQX4S97b_j0",
    thumbCrop: { x: 0.32 },
    avatar: "",
    initials: "AR",
    programHref: "./programs/ap-physics-c-mechanics.html",
    programLabel: "AP Physics C Options",
    quote:
      "I liked that he gave lots of challenging practice problems. In class we moved much slower, but here I learned ahead, knew exactly what I was doing, and gained deeper intuition. I scored a 5 on AP Physics and now I'm preparing for the F=ma exam."
  },
  {
    id: "edrik",
    student: "Edrik",
    posterTag: "AP Exam Prep • Watch",
    role: "Student",
    school: "Scored a 5 on AP Exam",
    subject: "AP Practice & Mock Exams",
    outcomeBadge: "5 on AP Exam",
    youtubeId: "cEfGnov3ykU",
    avatar: "",
    initials: "ED",
    programHref: "./programs/ap-biology.html",
    programLabel: "AP Biology Options",
    quote:
      "The practice questions were the best, especially the ones for every unit and the practice exams leading up to the actual exam. I think I would have been surprised if I did not get a five."
  },
  {
    id: "esther",
    student: "Esther",
    posterTag: "AP Exam Prep • Watch",
    role: "Student",
    school: "Scored a 5 on AP Exam",
    subject: "AP Study Guides & Mock Exams",
    outcomeBadge: "5 on AP Exam",
    youtubeId: "u5SM9AtcJd0",
    avatar: "",
    initials: "ES",
    programHref: "./programs/ap-biology.html",
    programLabel: "AP Biology Options",
    quote:
      "Master Your Courses was really helpful. The study guide and the prep tests for every unit helped a lot with prepping for the AP exam. The mock exams and live classes were especially beneficial because I could ask questions. These resources definitely prepared me well, and getting a 5 was definitely a big accomplishment for me."
  },
  {
    id: "bobby",
    student: "Bobby",
    posterTag: "High School AP • Watch",
    role: "Student",
    school: "High School AP Student",
    subject: "AP STEM Mentorship",
    outcomeBadge: "Higher Class Grades",
    youtubeId: "BKex7kU8LZo",
    avatar: "",
    initials: "BB",
    programHref: "./programs/ap-chemistry.html",
    programLabel: "AP Chemistry Options",
    quote:
      "MasterYourCourses gave me questions that looked just like my teacher's—heavy on application—and the chat feature meant I could get help even when class wasn't in session. My grade rose fast, and those tough AP problems finally started to make sense."
  }
]);

/**
 * Unfiltered WhatsApp & in-portal mentor messages interleaved between video rows.
 * Preserves full phone portrait ratio without cropping across all 6 screenshots (3 per break).
 */
export const MESSAGE_PROOFS = Object.freeze([
  {
    platform: "WhatsApp",
    eyebrow: "Parent message",
    result: "5s in All AP Exams • USAPhO Silver",
    title: "“Yes, he got 5 in all APs”",
    summary: "Hitaishi’s mother shares that Hitu earned 5s across AP Physics 1, AP Physics C, and AP Chemistry, before going on to clear F=ma, win a USAPhO Silver medal, and attend an MIT summer program.",
    imageSrc: "./testimonies/pMessages1.png",
    width: 1320,
    height: 2868,
    imageAlt: "WhatsApp conversation in which Hitaishi's mother confirms Hitu earned 5 in all AP exams and asks about Olympiad preparation"
  },
  {
    platform: "WhatsApp",
    eyebrow: "Parent message",
    result: "AMC 10: 108 • AIME Qualifier",
    title: "Qualified for the AIME, even with a fever",
    summary: "Srikar’s parent Satya shares that even after taking the AMC 10 with a fever, he scored a 108 with near-perfect accuracy and qualified for the AIME.",
    imageSrc: "./testimonies/AMC10.jpg",
    width: 589,
    height: 1280,
    screenTone: "dark",
    imageAlt: "WhatsApp conversation with Srikar's parent Satya sharing an AMC 10 score of 108 and AIME qualification"
  },
  {
    platform: "WhatsApp",
    eyebrow: "Parent message",
    result: "University Scholarship • 4.0 GPA",
    title: "From Math Functions to a 4.0 GPA on scholarship",
    summary: "The Bodak family in Markham checks in over the holidays to share that after help with Math Functions, Bryce earned a tennis scholarship at OUAZ in Arizona and finished his first college semester with a 4.0 GPA.",
    imageSrc: "./testimonies/Bryce.jpg",
    width: 719,
    height: 1280,
    aspectClass: "aspect-[719/1280]",
    imageAlt: "WhatsApp holiday message from the Bodak family sharing Bryce's university tennis scholarship in Arizona and 4.0 first-semester GPA"
  },
  {
    platform: "MYC Portal Mentor Chat",
    eyebrow: "Student message",
    result: "Chapter 4 test • Grade 98",
    title: "A 98 on the Chapter 4 test",
    summary: "A student messages Ms. Emily in the student portal right after an FRQ review session helped them score a 98 on their chapter test.",
    imageSrc: "./testimonies/pMessages3.png",
    width: 1320,
    height: 2868,
    imageAlt: "In-portal mentor chat on masteryourcourses.com sharing a chapter test grade of 98 after an FRQ practice session"
  },
  {
    platform: "Messenger",
    eyebrow: "Parent message",
    result: "AP Physics 2 • Perfect Score 5",
    title: "“Can’t believe he got a perfect score”",
    summary: "Abhiram’s parent Sunil shares the congratulatory email from Abhiram’s school physics teacher celebrating his perfect 5 on AP Physics 2.",
    imageSrc: "./testimonies/Abhiram.jpg",
    width: 589,
    height: 1280,
    screenTone: "dark",
    imageAlt: "Parent message from Sunil sharing the school teacher's email congratulating Abhiram on a perfect score of 5 in AP Physics 2"
  },
  {
    platform: "MYC Portal Mentor Chat",
    eyebrow: "Student message",
    result: "AP Biology • Score 5",
    title: "“I’m proud to say I got a 5 in AP Biology”",
    summary: "Aya shares her official College Board score card in the student portal and thanks her teacher for the patience and encouragement all year.",
    imageSrc: "./testimonies/Aya.jpg",
    width: 589,
    height: 1280,
    screenTone: "dark",
    imageAlt: "In-portal message on masteryourcourses.com from Aya sharing her official score of 5 in AP Biology"
  },
  {
    platform: "WhatsApp",
    eyebrow: "Score report message",
    result: "AP Calculus AB: 5 • AP Chemistry: 5",
    title: "Two AP 5s on score release morning",
    summary: "A student sends over official College Board score reports for AP Calculus AB and AP Chemistry and thanks Matt, Elena, and the team.",
    imageSrc: "./testimonies/pMessages2.png",
    width: 1320,
    height: 2868,
    imageAlt: "WhatsApp conversation showing official College Board scores of 5 in both AP Calculus AB and AP Chemistry"
  },
  {
    platform: "MYC Portal Mentor Chat",
    eyebrow: "Student message",
    result: "Precalculus final • 94%",
    title: "94% on the Precalculus final",
    summary: "A student writes to Mr. Stollman in the portal to share a 94% on their semester Precalculus final.",
    imageSrc: "./testimonies/pMessages4.png",
    width: 1320,
    height: 2868,
    imageAlt: "In-portal mentor chat on masteryourcourses.com sharing a 94 percent score on a precalculus final and thanking their mentor"
  }
]);

/**
 * Structured 3-step progress case studies showing how weekly teaching plans turn grades around.
 * Distinct from the 3 featured parent video spotlights above.
 */
export const CASE_STUDIES = Object.freeze([
  {
    id: "case-shivam",
    phase: 1,
    student: "Shivam Maji",
    parentLine: "Admitted to New York University (NYU)",
    subject: "AP Calculus BC & AP Chemistry",
    format: "Weekly Sessions",
    timeline: "Full School Year",
    beforeLabel: "C in Calc BC • B in Chem",
    afterLabel: "A in Both • Admitted to NYU",
    steps: [
      { label: "At the start", detail: "Taking AP Calculus BC and AP Chemistry at the same time had pulled Shivam’s grades down right before college applications." },
      { label: "Week by week", detail: "Weekly sessions matched to his school syllabus, clear summary notes, and quick help on homework questions between classes." },
      { label: "By the end", detail: "Brought both AP classes up to an A and earned admission to New York University." }
    ],
    videoIndex: 5,
    programHref: "./programs/ap-calculus-bc.html",
    programLabel: "Compare AP Calculus BC Options"
  },
  {
    id: "case-sawar-sanj",
    phase: 1,
    student: "Sawar & Sanj",
    parentLine: "High School AP Biology",
    subject: "AP Biology",
    format: "Weekly Sessions & Practice",
    timeline: "Semester to May Exam",
    beforeLabel: "B- Range on Unit Tests",
    afterLabel: "A+ Class Tests • Both Scored 5",
    steps: [
      { label: "At the start", detail: "School lectures moved quickly, leaving gaps on harder concepts and very little practice with AP free-response questions." },
      { label: "Week by week", detail: "Short, clear unit lessons paired with weekly Q&A sessions and steady multiple-choice and FRQ practice." },
      { label: "By the end", detail: "Moved up to consistent A+ unit test scores and both earned a 5 on the AP Biology exam in May." }
    ],
    videoIndex: 4,
    programHref: "./programs/ap-biology.html",
    programLabel: "Compare AP Biology Options"
  },
  {
    id: "case-aryan",
    phase: 1,
    student: "Aryan",
    parentLine: "High School AP Physics",
    subject: "AP Physics to F=ma Prep",
    format: "Weekly Sessions",
    timeline: "AP Exam to Olympiad Prep",
    beforeLabel: "Wanted Deeper Challenge",
    afterLabel: "5 on AP Physics • F=ma Prep",
    steps: [
      { label: "At the start", detail: "His school class moved slowly and didn’t cover the harder, multi-step problems that show up on the AP exam." },
      { label: "Week by week", detail: "Studied units ahead of his school schedule with challenging physics problems that built real intuition." },
      { label: "By the end", detail: "Scored a 5 on AP Physics and moved straight into preparing for the F=ma Physics Olympiad exam." }
    ],
    videoIndex: 6,
    programHref: "./programs/ap-physics-c-mechanics.html",
    programLabel: "Compare AP Physics Options"
  }
]);

/**
 * Distinct Student Scorecard Summaries — spotlights fresh student profiles & formats
 * (On-Demand Practice Course, 1-on-1 AP Bio Grade Lift, and Math Scholarship Jump)
 * so zero names repeat from Featured Videos or Case Studies above!
 */
export const SCREENSHOT_PROOFS = Object.freeze([
  {
    id: "proof-ciara-university",
    phase: 1,
    kind: "University STEM",
    title: "Mathematical Methods: From Struggling to A+",
    subtitle: "Ciara Chisholm • Higher-Level University STEM",
    avatar: "./testimonies/ciara.jpg",
    imageSrc: "",
    imageAlt: "University Mathematical Methods struggling to A+ outcome summary for Ciara Chisholm",
    metricPrimary: "Struggling → A+",
    metricSecondary: "University Mathematical Methods",
    detailLines: [
      "Struggling with difficult concepts in a higher-level university Mathematical Methods course",
      "Worked through weekly sessions with Masoud breaking down complex methods clearly",
      "Finished the university course with an A+ and real confidence in the material"
    ],
    caption:
      "“My experience with Master Your Courses was excellent. Masoud was the reason I managed to pass, not to mention with a good grade, my mathematical methods course. He knew the material incredibly well and managed to explain the methods and concepts I was struggling with clearly. If need a tutor for higher level STEM courses in university, he is tutor you are looking for.”"
  },
  {
    id: "proof-david-bio",
    phase: 1,
    kind: "Self-Paced Practice",
    title: "AP Biology: Mid-Year 3 to a 5 in May",
    subtitle: "David • AP Biology Practice Course",
    imageSrc: "",
    imageAlt: "AP Biology diagnostic 3 to official score 5 progression for David",
    metricPrimary: "3 → 5",
    metricSecondary: "Mid-Year Check to May Exam",
    detailLines: [
      "Started the spring semester scoring around a 3 on practice checks",
      "Worked through unit quizzes and AP-style free-response questions at his own pace",
      "Earned a 5 out of 5 on the May AP Biology exam"
    ],
    caption:
      "“The practice course made studying actually fun.”"
  },
  {
    id: "proof-arushi-bio",
    phase: 1,
    kind: "Weekly Sessions",
    title: "AP Biology: Raising a School Grade From B to A",
    subtitle: "Arushi Ajmera • Tutored by Ms. Emily",
    imageSrc: "",
    imageAlt: "AP Biology B to A grade turnaround summary for Arushi Ajmera",
    metricPrimary: "B → A",
    metricSecondary: "Full-Course Grade Improvement",
    detailLines: [
      "Needed clearer explanations on fast-moving AP Biology chapters",
      "Worked through weekly sessions with Ms. Emily alongside unit videos and practice papers",
      "Raised her school grade in AP Biology from a B to an A"
    ],
    caption:
      "“My tutor Emily has a clear passion for teaching and goes overtime to explain difficult topics. My grade went from a B to an A.”"
  },
  {
    id: "proof-tony-scholarship",
    phase: 1,
    kind: "SAT Math Tutoring",
    title: "SAT Math: 420 to 740 and Merit Scholarships",
    subtitle: "Shared by Tony Lim (Parent)",
    imageSrc: "",
    imageAlt: "320-point math score improvement from 420 to 740 unlocking university scholarships",
    metricPrimary: "+320 pts",
    metricSecondary: "420 to 740 on SAT Math",
    detailLines: [
      "Started at a 420 in SAT Math and needed patient rebuilding of core concepts",
      "Worked step by step on foundational math skills and calm test-day pacing",
      "Reached a 740 (+320 points) and earned university merit scholarships"
    ],
    caption:
      "“My daughter's score improved from 420 to 740, and she even received scholarships as a result. I can't recommend them enough.”"
  }
]);

/**
 * Six sourced external reviews across Facebook and Trustpilot (balanced 3 Parents + 3 Students),
 * with key ROI phrases highlighted for skimming parents.
 * Developer note: Add `platform: "google"` entries here anytime to light up a Google filter pill automatically.
 */
export const PLATFORM_REVIEWS = Object.freeze([
  {
    id: "rev-mauli-fb",
    phase: 1,
    platform: "facebook",
    platformLabel: "Facebook",
    role: "Parent",
    name: "Mauli Shah",
    initials: "MS",
    avatar: "./testimonies/maulishah.png",
    avatarClass: "scale-[1.15] object-left",
    date: "June 6, 2023",
    dateTime: "2023-06-06",
    reviewTitle: "Patient, dedicated support in AP Physics",
    tags: ["AP Physics", "Parent Review"],
    context: "Parent of an 11th Grader • AP Physics",
    sourceUrl: "https://www.facebook.com/Masteryourcourseswithmas/",
    highlightPhrase: "worth every penny spent for his tutorial",
    excerpt:
      "I have enrolled my 11th grader for AP physics. I am very happy with the outcome. Masoud is a very soft spoken, dedicated and hardworking teacher. He works very closely with students and keeps them on track with learning. It's worth every penny spent for his tutorial. I strongly recommend his class."
  },
  {
    id: "rev-tony-trustpilot",
    phase: 1,
    platform: "trustpilot",
    platformLabel: "Trustpilot",
    role: "Parent",
    name: "Tony Lim",
    initials: "TL",
    avatar: "./assets/reviewer-placeholder.svg",
    date: "May 17, 2023",
    dateTime: "2023-05-17",
    reviewTitle: "SAT Math improved from 420 to 740",
    tags: ["SAT Math", "420 → 740", "Scholarships"],
    context: "Parent • SAT Math & Scholarships",
    sourceUrl: "https://ca.trustpilot.com/review/masteryourcourses.com",
    highlightPhrase: "improved from 420 to 740, and she even received scholarships",
    excerpt:
      "Our experience with MasterYourCourses for SAT Math was absolutely fantastic. With their help, my daughter's SAT Math score improved from 420 to 740, and she even received scholarships as a result. I can't recommend them enough for anyone looking to excel in SAT Math."
  },
  {
    id: "rev-maggie-trustpilot",
    phase: 1,
    platform: "trustpilot",
    platformLabel: "Trustpilot",
    role: "Parent",
    name: "Maggie Lau",
    initials: "ML",
    avatar: "./assets/reviewer-placeholder.svg",
    date: "June 21, 2023",
    dateTime: "2023-06-21",
    reviewTitle: "Excellent programming course",
    tags: ["Computer Science", "Parent Review"],
    context: "Parent • Computer Science & Programming",
    sourceUrl: "https://ca.trustpilot.com/review/masteryourcourses.com",
    highlightPhrase: "went above and beyond to make sure he understood the material",
    excerpt:
      "We were impressed by the level of instruction and individualized attention our son received in the programming course. The instructors went above and beyond to make sure he understood the material and was able to apply it to his projects. We're grateful for this opportunity and know that our son is well prepared for the future because of it."
  },
  {
    id: "rev-parsati-fb",
    phase: 1,
    platform: "facebook",
    platformLabel: "Facebook",
    role: "Parent",
    name: "Parsati Maji",
    initials: "PM",
    avatar: "./testimonies/parsati.jpg",
    avatarClass: "scale-[1.7] origin-[62%_22%]",
    date: "December 8, 2022",
    dateTime: "2022-12-08",
    reviewTitle: "Sincere, dedicated teachers for high schoolers",
    tags: ["High School STEM", "Parent Review"],
    context: "Parent of High Schooler • STEM Tutoring",
    sourceUrl: "https://www.facebook.com/Masteryourcourseswithmas/",
    highlightPhrase: "understand the problems behind the grades",
    excerpt:
      "I recommend this course to any high schooler. Masoud is very soft spoken & sincere, dedicated and consistent with his teachings. He tries to understand the problems behind the grades and creates strategies to fix them."
  },
  {
    id: "rev-farhana-fb",
    phase: 1,
    platform: "facebook",
    platformLabel: "Facebook",
    role: "Parent",
    name: "Farhana Hanip",
    initials: "FH",
    avatar: "./testimonies/farhana.jpg",
    date: "December 7, 2022",
    dateTime: "2022-12-07",
    reviewTitle: "Support for 10th-grade Math & Chemistry",
    tags: ["Math & Chemistry", "Parent Review"],
    context: "Parent of a 10th Grader • Math & Chemistry",
    sourceUrl: "https://www.facebook.com/Masteryourcourseswithmas/",
    highlightPhrase: "wonderful online platform, all tutors are knowledgeable & experienced",
    excerpt:
      "My 10th grader was struggling with Math & Chemistry. I found MasterYourCourses. They've wonderful online platform, all tutors are knowledgeable & experienced. We'll definitely plan to keep working."
  },
  {
    id: "rev-arushi-trustpilot",
    phase: 1,
    platform: "trustpilot",
    platformLabel: "Trustpilot",
    alsoOn: {
      platform: "google",
      platformLabel: "Google",
      sourceUrl: "https://share.google/cBL2KtR6B1Tf5YcvD"
    },
    role: "Student",
    name: "Arushi Ajmera",
    initials: "AA",
    avatar: "./assets/reviewer-placeholder.svg",
    date: "April 30, 2024",
    dateTime: "2024-04-30",
    reviewTitle: "How Master Your Courses has helped me",
    tags: ["AP Biology", "B → A Grade Lift"],
    context: "Student • AP Biology",
    sourceUrl: "https://ca.trustpilot.com/review/masteryourcourses.com",
    highlightPhrase: "my grade went from a B to an A",
    excerpt:
      "Master Your Courses has been extremely helpful to me as a student taking AP Bio. My tutor Emily has a clear passion for teaching and goes overtime to explain difficult topics. With the unit videos, practice papers, and questions, my grade went from a B to an A. I could not be more grateful."
  },
  {
    id: "rev-miranda-fb",
    phase: 1,
    platform: "facebook",
    platformLabel: "Facebook",
    role: "Student",
    name: "Miranda Blacksmith",
    initials: "MB",
    avatar: "./testimonies/miranda.jpg",
    date: "May 15, 2023",
    dateTime: "2023-05-15",
    reviewTitle: "Steady help across two Calculus courses",
    tags: ["Calculus", "Weekly Support"],
    context: "Student • Calculus",
    sourceUrl: "https://www.facebook.com/Masteryourcourseswithmas/",
    highlightPhrase: "comprehensive study materials and personalized attention",
    excerpt:
      "I have been receiving tutoring services for my calculus courses for the past few months, and my experience with MasterYourCourses has been excellent thus far. Their tutors are highly knowledgeable, and the comprehensive study materials and personalized attention have helped me master the material and achieve success in both courses."
  },
  {
    id: "rev-shivam-fb",
    phase: 1,
    platform: "facebook",
    platformLabel: "Facebook",
    alsoOn: {
      platform: "google",
      platformLabel: "Google",
      sourceUrl: "https://share.google/cBL2KtR6B1Tf5YcvD"
    },
    role: "Student",
    name: "Shivam Maji",
    initials: "SM",
    avatar: "./testimonies/shivamfacebookphoto.jpg",
    date: "May 16, 2023",
    dateTime: "2023-05-16",
    reviewTitle: "C to an A in AP Calculus BC and B to an A in AP Chemistry",
    tags: ["AP Calculus BC", "AP Chemistry"],
    context: "Student • AP Calculus BC & AP Chemistry",
    sourceUrl: "https://www.facebook.com/Masteryourcourseswithmas/",
    highlightPhrase: "going from a C to an A in AP Calculus BC and from a B to an A in AP Chemistry",
    excerpt:
      "Enrolling in Master Your Courses' Grade Boost Program for AP Chemistry and AP Calculus BC was a game-changer for me. I experienced a remarkable improvement in my grades, going from a C to an A in AP Calculus BC and from a B to an A in AP Chemistry."
  },
  {
    id: "rev-frozone-google",
    phase: 1,
    platform: "google",
    platformLabel: "Google",
    role: "Student",
    name: "ItsFrozone",
    initials: "IF",
    avatar: "./assets/reviewer-placeholder.svg",
    date: "June 6, 2023",
    dateTime: "2023-06-06",
    reviewTitle: "Physics and Math grade up nearly 10%",
    tags: ["Physics & Math", "+10% Grade Lift"],
    context: "Student • Physics & Math",
    sourceUrl: "https://share.google/cBL2KtR6B1Tf5YcvD",
    highlightPhrase: "tremendously improved my grade by almost 10%",
    excerpt:
      "Took a physics and math class that tremendously improved my grade by almost 10%!"
  },
  {
    id: "rev-velma-fb",
    phase: 1,
    platform: "facebook",
    platformLabel: "Facebook",
    role: "Student",
    name: "Velma Burke",
    initials: "VB",
    avatar: "./testimonies/velma.jpg",
    avatarClass: "object-top",
    date: "January 20, 2023",
    dateTime: "2023-01-20",
    reviewTitle: "Solving math questions independently in four months",
    tags: ["Math", "Weekly Support"],
    context: "Math Student • Weekly Sessions",
    sourceUrl: "https://www.facebook.com/Masteryourcourseswithmas/",
    highlightPhrase: "teaching methods for math makes understanding and solving math easy",
    excerpt:
      "You guys have an AMAZING skill set as TEACHERS!! Your teaching methods for math makes understanding and solving math easy! It has taken four months and I am AMAZED how I am able to understand and solve questions on my own!!"
  },
  {
    id: "rev-masumeh-fb",
    phase: 1,
    platform: "facebook",
    platformLabel: "Facebook",
    role: "Student",
    name: "Masumeh Rajaie",
    initials: "MR",
    avatar: "./testimonies/Masumeh_Rajaie.jpeg",
    avatarClass: "object-top",
    date: "December 4, 2022",
    dateTime: "2022-12-04",
    reviewTitle: "Fast responses and patient tutoring support",
    tags: ["University STEM", "Weekly Support"],
    context: "University Student • STEM Support",
    sourceUrl: "https://www.facebook.com/Masteryourcourseswithmas/",
    highlightPhrase: "Sumit one of the tutors helped me a lot with my work",
    excerpt:
      "I highly recommend Masteryourcourse. Very friendly staff. Very fast responds. Sumit one of the tutors helped me a lot with my work. Thank you so much to everyone for this amazing opportunity to get help and learn better."
  },
  {
    id: "rev-bobby-trustpilot",
    phase: 1,
    platform: "trustpilot",
    platformLabel: "Trustpilot",
    role: "Student",
    name: "Bobby Kapoor",
    initials: "BK",
    avatar: "./assets/reviewer-placeholder.svg",
    date: "May 4, 2024",
    dateTime: "2024-05-04",
    reviewTitle: "This class helped me raise my grade",
    tags: ["AP Biology", "Grade Improvement"],
    context: "Student • AP Biology",
    sourceUrl: "https://ca.trustpilot.com/review/masteryourcourses.com",
    highlightPhrase: "helped me raise my grade by a substantial amount",
    excerpt:
      "This class helped me raise my grade by a substantial amount. There is access to many resources such as classes and videos. The teaching style is great, classes are open for student questions, and there is access to many AP-style questions as well."
  }
]);

const UNIVERSITIES = Object.freeze([
  { name: "Harvard University", logo: "./universities/harvard.svg" },
  { name: "MIT", logo: "./universities/mit.svg" },
  { name: "University of Pennsylvania", logo: "./universities/penn.svg" },
  { name: "Duke University", logo: "./universities/duke.svg" },
  { name: "Northwestern University", logo: "./universities/northwestern.svg" },
  { name: "University of Notre Dame", logo: "./universities/notre-dame.svg" },
  { name: "New York University", logo: "./universities/nyu.svg" },
  { name: "University of Florida", logo: "./universities/florida.svg" },
  { name: "Ohio State University", logo: "./universities/ohio-state.svg" },
  { name: "University of Alabama", logo: "./universities/alabama.svg" }
]);

export const RESULTS_FAQS = Object.freeze([
  {
    question: "How are the 77% AP 5 rate and 98% AP 4–5 rate calculated?",
    answer:
      "Those numbers come from more than 1,200 students who completed a Master Your Courses program across our 1-on-1 tutoring, live group cohorts, and exam prep courses. The AP percentages are based on official May College Board scores reported back to us by participating families. For context, national 5-rates in most AP math and science subjects typically sit between 10% and 18%."
  },
  {
    question: "My child already has an A- or B+ in their school AP class. Do they still need exam prep?",
    answer:
      "Often, yes. Classroom unit tests usually cover one chapter at a time, while the May AP exam combines the whole year into multi-part questions and strict free-response rubrics. Starting prep early helps us spot quiet gaps while things still feel manageable, so a strong classroom student isn’t caught off guard in May."
  },
  {
    question: "My child currently has a C or B- in an AP class. Is there still time to bring their grade up before May?",
    answer:
      "In most cases, yes. Many of the students on this page started mid-year with a C or B-, including Nabeel in AP Physics, Shivam in AP Calculus BC, and Sawar and Sanj in AP Biology. We start by helping them feel steady on their very next school test, usually within a few weeks, and then build toward full AP exam practice in the spring."
  },
  {
    question: "How do you keep parents updated along the way?",
    answer:
      "You never have to guess how lessons are going. We set clear goals at the start, assign manageable practice between sessions, and check progress with regular unit quizzes and practice exams. Whenever you have a question, we are easy to reach and happy to give an honest update on where things stand."
  }
]);

function renderPlatformIcon(platform) {
  if (platform === "google") {
    return `<svg aria-hidden="true" class="w-3.5 h-3.5 shrink-0" viewBox="0 0 24 24"><path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v2.98h3.88c2.27-2.09 3.54-5.17 3.54-8.8Z"/><path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-2.98c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24Z"/><path fill="#FBBC05" d="M5.28 14.31A7.2 7.2 0 0 1 4.9 12c0-.8.14-1.58.38-2.31V6.6H1.29A11.99 11.99 0 0 0 0 12c0 1.93.46 3.77 1.29 5.4l3.99-3.09Z"/><path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.6l3.99 3.09c.95-2.85 3.6-4.94 6.72-4.94Z"/></svg>`;
  }
  if (platform === "trustpilot") {
    return `<svg aria-hidden="true" class="w-3.5 h-3.5 shrink-0 text-[#00b67a]" viewBox="0 0 24 24" fill="currentColor"><path d="M12 1.75 14.95 8.8l7.55.62-5.75 4.95 1.75 7.38L12 17.8l-6.5 3.95 1.75-7.38L1.5 9.42l7.55-.62L12 1.75Z"/></svg>`;
  }
  return `<svg aria-hidden="true" class="w-3.5 h-3.5 shrink-0 text-[#1877F2] dark:text-indigo-400" viewBox="0 0 24 24" fill="currentColor"><path d="M15.12 5.32H17V2.14A26.11 26.11 0 0 0 14.26 2c-2.72 0-4.58 1.66-4.58 4.7v2.62H6.61v3.56h3.07V22h3.68v-9.12h3.06l.46-3.56h-3.52V6.65c0-1.05.29-1.73 1.76-1.73Z"/></svg>`;
}

function highlightReviewExcerpt(excerpt, phrase) {
  const safeExcerpt = escapeHtml(excerpt);
  if (!phrase) return safeExcerpt;
  const safePhrase = escapeHtml(phrase);
  if (!safeExcerpt.includes(safePhrase)) return safeExcerpt;
  return safeExcerpt.replace(
    safePhrase,
    `<mark class="review-highlight">${safePhrase}</mark>`
  );
}

function orderResultsNarrative(markup) {
  const markers = {
    hero: "<!-- Results Hero -->",
    videos: "<!-- Family Video Stories -->",
    universities: "<!-- University Admissions -->",
    caseStudies: "<!-- Student Case Studies -->",
    reviews: "<!-- Family Reviews -->",
    faq: "<!-- Results FAQ -->",
    cta: "<!-- Closing Consultation CTA -->",
    dialog: "<!-- Outcome Details Dialog -->"
  };
  const located = Object.entries(markers)
    .map(([key, marker]) => ({ key, index: markup.indexOf(marker) }))
    .sort((a, b) => a.index - b.index);

  if (located.some(item => item.index < 0)) return markup;

  const blocks = new Map(located.map((item, index) => [
    item.key,
    markup.slice(item.index, located[index + 1]?.index ?? markup.length)
  ]));

  return [
    "hero",
    "universities",
    "videos",
    "caseStudies",
    "reviews",
    "faq",
    "cta",
    "dialog"
  ].map(key => blocks.get(key)).join("");
}

export function renderResultsPage() {
  const title = "Student Results, Parent Reviews & Success Stories";
  const description =
    "Watch parent and student interviews, read real messages from families, and see how students raised their class grades and earned 5s on AP exams with Master Your Courses.";
  const canonicalUrl = toCanonicalUrl("results.html");

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${canonicalUrl}#webpage`,
        url: canonicalUrl,
        name: `${title} — Master Your Courses`,
        description,
        isPartOf: { "@id": WEBSITE_ID },
        about: { "@id": ORG_ID },
        breadcrumb: { "@id": `${canonicalUrl}#breadcrumb` }
      },
      buildBreadcrumbSchema("results.html", ["Student Results"]),
      ...buildVideoObjectsSchema(VIDEO_STORIES),
      buildFaqSchema("results.html", RESULTS_FAQS)
    ]
  };

  /*
   * Calm Luxury Color Discipline (#11):
   * - Neutral Slate/Zinc for 85% of surfaces, eyebrows, metadata & borders
   * - Emerald strictly for verified score & grade outcomes
   * - Indigo strictly for interactive controls, play triggers & links
   */
  const extraHeadCss = `
    .results-hero-surface {
      background:
        radial-gradient(circle at 18% 0%, rgb(99 102 241 / 0.09), transparent 38rem),
        radial-gradient(circle at 84% 12%, rgb(16 185 129 / 0.06), transparent 34rem),
        hsl(var(--surface-paper));
    }
    .dark .results-hero-surface {
      background:
        radial-gradient(circle at 20% 0%, rgb(99 102 241 / 0.18), transparent 40rem),
        radial-gradient(circle at 82% 10%, rgb(16 185 129 / 0.09), transparent 34rem),
        #050811;
    }
    .results-mist-band {
      background: hsl(var(--surface-mist));
    }
    /* One navy "ink" for every always-dark band, matching the dark-theme page background family */
    .results-ink-band {
      background: #060b17;
    }
    /* Balanced headings: no single orphaned word on the last line */
    #main-heading,
    main section h2,
    main section h3,
    main section h4 {
      text-wrap: balance;
    }
    main section blockquote,
    main section p {
      text-wrap: pretty;
    }
    .dark .results-mist-band {
      background: #090d18;
    }
    .results-stat-featured {
      background: linear-gradient(160deg, #0b132b 0%, #111c3d 55%, #091124 100%);
      border: 1px solid rgb(129 140 248 / 0.35);
      box-shadow: 0 24px 56px -14px rgb(15 23 42 / 0.36);
    }
    .results-numeral {
      font-variant-numeric: tabular-nums;
      font-size: clamp(2.5rem, 5vw, 3.75rem);
      line-height: 1;
      letter-spacing: -0.03em;
    }

    /* Interleaved message breaks: one paper-light pause, one dark score reveal */
    .message-break-shell {
      background: linear-gradient(165deg, rgb(15 23 42 / 0.92) 0%, rgb(9 13 24 / 0.96) 100%);
      border: 1px solid rgb(255 255 255 / 0.11);
      box-shadow: 0 28px 64px -16px rgb(0 0 0 / 0.55);
    }
    .message-break-shell--light {
      background:
        radial-gradient(circle at 85% 0%, rgb(16 185 129 / 0.08), transparent 28rem),
        linear-gradient(165deg, #ffffff 0%, #f8fafc 100%);
      border-color: rgb(203 213 225 / 0.9);
      box-shadow: 0 26px 64px -22px rgb(15 23 42 / 0.28);
    }
    .message-proof-card {
      background: rgb(255 255 255 / 0.035);
      border: 1px solid rgb(255 255 255 / 0.1);
      transition: border-color 180ms ease, background-color 180ms ease;
    }
    .message-proof-card:hover {
      border-color: rgb(129 140 248 / 0.42);
      background: rgb(255 255 255 / 0.055);
    }
    .message-break-shell--light .message-proof-card {
      background: rgb(255 255 255 / 0.96);
      border-color: rgb(203 213 225 / 0.9);
      box-shadow: 0 18px 40px -24px rgb(15 23 42 / 0.32);
    }
    .message-break-shell--light .message-proof-card:hover {
      border-color: rgb(99 102 241 / 0.38);
      background: #ffffff;
    }
    .platform-review-card[hidden] {
      display: none !important;
    }

    /* Case Study 3-Step Vertical Progress Spine (#12) — connects strictly between circles 1→2 and 2→3 */
    .case-step-list > li:not(:last-child)::before {
      content: "";
      position: absolute;
      inset-inline-start: calc(0.75rem - 1px);
      inset-block-start: 1.625rem;
      inset-block-end: -1rem;
      inline-size: 2px;
      background: rgb(99 102 241 / 0.22);
    }
    .dark .case-step-list > li:not(:last-child)::before {
      background: rgb(129 140 248 / 0.25);
    }

    /* Official Scorecard Ledger Header for Outcome Summaries (#12) */
    .scorecard-ledger-top {
      background: linear-gradient(180deg, rgb(16 185 129 / 0.08) 0%, transparent 100%);
      border-block-end: 1px dashed rgb(148 163 184 / 0.35);
    }
    .dark .scorecard-ledger-top {
      background: linear-gradient(180deg, rgb(16 185 129 / 0.12) 0%, transparent 100%);
      border-block-end-color: rgb(255 255 255 / 0.12);
    }

    /* Pull-Quote Highlight Inside Reviews (#6) */
    mark.review-highlight {
      background: linear-gradient(180deg, transparent 58%, rgb(16 185 129 / 0.2) 58%);
      color: inherit;
      font-weight: 600;
      padding: 0;
      -webkit-box-decoration-break: clone;
      box-decoration-break: clone;
    }
    .dark mark.review-highlight {
      background: linear-gradient(180deg, transparent 58%, rgb(52 211 153 / 0.22) 58%);
      color: inherit;
    }

    /* Zero-jump choice filter pills (card guide: 2px constant border + non-color check icon) */
    .results-filter-pill {
      display: inline-flex;
      align-items: center;
      gap: 0.4rem;
      padding: 0.45rem 0.9rem;
      border-radius: 9999px;
      border: 2px solid hsl(var(--border));
      background: hsl(var(--background));
      color: hsl(var(--muted-foreground));
      font-size: 0.875rem;
      font-weight: 700;
      cursor: pointer;
      user-select: none;
      white-space: nowrap;
      transition: border-color 150ms ease, background-color 150ms ease, color 150ms ease;
    }
    .results-filter-pill:hover {
      border-color: rgb(99 102 241 / 0.45);
      color: hsl(var(--foreground));
    }
    .results-filter-pill > input[type="radio"] {
      position: absolute;
      inline-size: 1px;
      block-size: 1px;
      opacity: 0;
      pointer-events: none;
      margin: 0;
    }
    .results-filter-pill .pill-check {
      display: none;
      inline-size: 0.875rem;
      block-size: 0.875rem;
      flex-shrink: 0;
    }
    .results-filter-pill:has(> input:checked) {
      border-color: #4f46e5;
      background: rgb(79 70 229 / 0.09);
      color: #3730a3;
    }
    .dark .results-filter-pill:has(> input:checked) {
      border-color: #818cf8;
      background: rgb(129 140 248 / 0.16);
      color: #e0e7ff;
    }
    .results-filter-pill:has(> input:checked) .pill-check {
      display: inline-block;
    }
    .results-filter-pill:has(> input:focus-visible) {
      outline: 2px solid #6366f1;
      outline-offset: 2px;
    }

    @media (prefers-reduced-motion: reduce) {
      .video-story-poster img,
      .video-story-poster span {
        transition: none !important;
      }
    }

    @media (forced-colors: active) {
      .results-stat-featured,
      .message-break-shell {
        border: 2px solid CanvasText;
      }
      .results-filter-pill:has(> input:checked) {
        border-color: Highlight;
        outline: 1px solid Highlight;
      }
      mark.review-highlight {
        background: Highlight;
        color: HighlightText;
      }
    }

    /* FAQ disclosure styling */
    .results-faq details {
      border: 1px solid hsl(var(--border));
      border-radius: 1.25rem;
      background: hsl(var(--background));
      transition: border-color 180ms ease;
    }
    .results-faq details[open] {
      border-color: rgb(99 102 241 / 0.45);
    }
    .results-faq summary {
      list-style: none;
      cursor: pointer;
      padding: 1.15rem 1.35rem;
      font-family: Outfit, Inter, sans-serif;
      font-weight: 700;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 1rem;
    }
    .results-faq summary::-webkit-details-marker {
      display: none;
    }
    .results-faq details[open] .faq-chevron {
      transform: rotate(180deg);
    }

    /* Modal Dialogs (scoped to [open] so closed dialogs never display) */
    #proof-lightbox {
      padding: 0;
      border: 1px solid hsl(var(--border));
      border-radius: 1.5rem;
      background: hsl(var(--background));
      color: hsl(var(--foreground));
      inline-size: min(92dvw, 40rem);
      max-block-size: min(88dvh, 46rem);
      box-shadow: 0 32px 80px rgb(0 0 0 / 0.48);
    }
    #proof-lightbox[open] {
      display: flex;
      flex-direction: column;
    }
    #video-story-dialog {
      padding: 0;
      border: 1px solid rgb(255 255 255 / 0.14);
      border-radius: 1.5rem;
      background: #090d18;
      color: white;
      inline-size: min(94dvw, 64rem);
      max-block-size: 92dvh;
      box-shadow: 0 32px 80px rgb(0 0 0 / 0.58);
    }
    #video-story-dialog[open] {
      display: flex;
      flex-direction: column;
    }
    #video-story-dialog::backdrop {
      background: rgb(2 6 23 / 0.82);
      backdrop-filter: blur(5px);
    }
    #message-proof-dialog {
      padding: 0;
      border: 1px solid hsl(var(--border));
      border-radius: 1.5rem;
      background: hsl(var(--background));
      color: hsl(var(--foreground));
      inline-size: min(94dvw, 42rem);
      max-block-size: 92dvh;
      box-shadow: 0 32px 80px rgb(0 0 0 / 0.5);
    }
    #message-proof-dialog[open] {
      display: flex;
      flex-direction: column;
    }
    #message-proof-dialog::backdrop {
      background: rgb(2 6 23 / 0.82);
      backdrop-filter: blur(5px);
    }

    /* Internal release controls are not part of the public results experience. */
    #phase-switcher-dock {
      display: none !important;
    }
  `;

  /* Case Studies with Visual 3-Step Progress Spine (#5, #11, #12) */
  const caseStudyCardsHtml = CASE_STUDIES.slice(0, 3).map(cs => `
    <article
      class="case-study-card rounded-3xl border border-slate-200/90 dark:border-white/10 bg-white dark:bg-[#0b1222] p-6 sm:p-7 shadow-sm flex flex-col justify-between gap-6"
      ${cs.phase > 1 ? `data-phase="${cs.phase}"` : ""}
    >
      <header class="space-y-3.5">
        <div class="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold text-muted-foreground">
          <span class="rounded-full border border-border bg-muted/60 px-3 py-1 font-bold text-foreground font-display">
            ${escapeHtml(cs.subject)}
          </span>
          <span>${escapeHtml(cs.timeline)}</span>
        </div>

        <div>
          <h3 class="text-xl font-black font-display text-foreground tracking-tight">${escapeHtml(cs.student)}</h3>
          <p class="text-[13px] sm:text-sm font-medium text-muted-foreground mt-0.5">${escapeHtml(cs.parentLine)} &bull; ${escapeHtml(cs.format)}</p>
        </div>

        <dl class="rounded-2xl border border-emerald-500/25 bg-emerald-500/[0.06] dark:bg-emerald-500/[0.1] divide-y divide-emerald-500/15">
          <div class="px-4 py-2.5">
            <dt class="text-xs font-bold uppercase tracking-wider text-muted-foreground">Where They Started</dt>
            <dd class="mt-0.5 text-sm font-bold text-foreground">${escapeHtml(cs.beforeLabel)}</dd>
          </div>
          <div class="px-4 py-2.5">
            <dt class="text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">Where They Finished</dt>
            <dd class="mt-0.5 text-[15px] font-black font-display text-emerald-700 dark:text-emerald-300">${escapeHtml(cs.afterLabel)}</dd>
          </div>
        </dl>
      </header>

      <!-- Visual 3-Step Progress Spine (#12) -->
      <ol class="case-step-list flex flex-col gap-3.5 text-sm">
        ${cs.steps.map((step, sIdx) => `
          <li class="relative flex items-start gap-3">
            <span class="relative z-10 w-6 h-6 rounded-full border ${sIdx === 2 ? "border-emerald-500/45 bg-emerald-50 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300" : "border-border bg-background text-muted-foreground"} text-xs font-extrabold font-display flex items-center justify-center shrink-0 mt-0.5">${sIdx + 1}</span>
            <div class="min-w-0">
              <p class="text-xs font-extrabold uppercase tracking-wider ${sIdx === 2 ? "text-emerald-700 dark:text-emerald-300" : "text-foreground"} font-display">${escapeHtml(step.label)}</p>
              <p class="text-[13px] sm:text-sm text-muted-foreground leading-relaxed mt-0.5">${escapeHtml(step.detail)}</p>
            </div>
          </li>`).join("")}
      </ol>

      <footer class="pt-4 border-t border-border/70 flex flex-col items-start gap-2.5">
        ${cs.videoIndex >= 0 ? `
          <button
            type="button"
            data-play-story="${cs.videoIndex}"
            class="inline-flex items-center gap-1.5 text-sm font-extrabold text-indigo-600 dark:text-indigo-400 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 rounded"
          >
            <svg aria-hidden="true" class="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24"><polygon points="5 3 19 12 5 21 5 3"/></svg>
            <span>Watch ${cs.student.split(" ")[0]}’s Video</span>
          </button>` : `<span class="text-sm font-semibold text-muted-foreground">Reported Score Jump</span>`}
        <a href="${escapeHtml(cs.programHref)}" class="text-sm font-bold text-muted-foreground hover:text-foreground transition-colors">
          ${escapeHtml(cs.programLabel)}
        </a>
      </footer>
    </article>
  `).join("");

  /* Crisp HD YouTube Thumbnail (`maxresdefault.jpg` with automatic `hqdefault.jpg` fallback — #8) */
  const renderHdThumbImg = video => {
    const safeId = escapeHtml(video.youtubeId);
    const fallbackUrl = `https://i.ytimg.com/vi/${safeId}/hqdefault.jpg`;
    const img = (cls, style = "") => `<img
      src="https://i.ytimg.com/vi/${safeId}/maxresdefault.jpg"
      alt=""
      aria-hidden="true"
      loading="lazy"
      decoding="async"
      onload="if(this.naturalWidth<=120){this.onload=null;this.src='${fallbackUrl}';}"
      onerror="this.onerror=null;this.src='${fallbackUrl}';"
      class="${cls}"${style ? ` style="${style}"` : ""}
    />`;
    const crop = video.thumbCrop;
    if (!crop) {
      return img("absolute inset-0 w-full h-full object-cover opacity-80 group-hover:opacity-95 group-hover:scale-[1.02] transition duration-300");
    }
    // Footage recorded letterboxed (y) or pillarboxed (x) inside the 16:9 frame:
    // show only the real picture band, and fill the bars with a blurred copy of it.
    const fx = crop.x ?? 1;
    const fy = crop.y ?? 1;
    const insetX = ((1 - fx) / 2) * 100;
    const insetY = ((1 - fy) / 2) * 100;
    const pct = n => `${Number(n.toFixed(3))}%`;
    const ambientScale = Number((1.15 / Math.min(fx, fy)).toFixed(2));
    return `<span aria-hidden="true" class="absolute inset-0 overflow-hidden">${img(
      "absolute inset-0 w-full h-full object-cover opacity-55",
      `transform:scale(${ambientScale});filter:blur(22px) saturate(1.1)`
    )}</span>
        <span aria-hidden="true" class="absolute overflow-hidden transition-transform duration-300 group-hover:scale-[1.02]" style="inset:${pct(insetY)} ${pct(insetX)}">${img(
      "absolute max-w-none object-cover opacity-90 group-hover:opacity-100 transition-opacity duration-300",
      `width:${pct(100 / fx)};height:${pct(100 / fy)};left:${pct(-insetX / fx)};top:${pct(-insetY / fy)}`
    )}</span>`;
  };

  const renderVideoPoster = (video, idx) => `
    <div class="video-story-media aspect-video w-full rounded-2xl overflow-hidden bg-black ring-1 ring-white/15 shadow-2xl relative" data-video-shell="${idx}">
      <button
        type="button"
        data-load-video="${idx}"
        class="video-story-poster absolute inset-0 w-full h-full group focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-inset focus-visible:ring-indigo-400"
        aria-label="Play video story from ${escapeHtml(video.student)}"
      >
        ${renderHdThumbImg(video)}
        <span class="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-black/20" aria-hidden="true"></span>
        <span class="absolute inset-0 flex items-center justify-center" aria-hidden="true">
          <span class="w-16 h-16 rounded-full bg-indigo-500 text-white flex items-center justify-center shadow-xl shadow-black/40 group-hover:scale-105 transition-transform">
            <svg class="w-6 h-6 ml-1 fill-current" viewBox="0 0 24 24"><polygon points="5 3 19 12 5 21 5 3"/></svg>
          </span>
        </span>
        <span class="absolute left-4 bottom-3.5 inline-flex items-center gap-2 rounded-full bg-black/70 backdrop-blur-sm border border-white/15 px-3.5 py-1.5 text-xs font-bold text-white">
          <span class="w-2 h-2 rounded-full bg-emerald-400" aria-hidden="true"></span>
          <span>${escapeHtml(video.posterTag)}</span>
        </span>
      </button>
    </div>`;

  /* 4 Featured Family & Olympiad Video Spotlights with Scannable Fact Grid (#3) */
  const featuredVideoStoriesHtml = VIDEO_STORIES.slice(0, 4).map((video, idx) => {
    const mediaOrder = idx % 2 === 0 ? "lg:order-1" : "lg:order-2";
    const copyOrder = idx % 2 === 0 ? "lg:order-2" : "lg:order-1";
    return `
      <article id="video-story-${escapeHtml(video.id)}" data-video-story="${idx}" class="featured-video-story grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-12 items-center py-10 sm:py-14 border-t border-white/10 first:border-t-0 first:pt-0">
        <div class="lg:col-span-7 ${mediaOrder}">
          ${renderVideoPoster(video, idx)}
        </div>
        <div class="lg:col-span-5 ${copyOrder} space-y-5">
          <div class="flex flex-wrap items-center gap-2">
            <span class="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 border border-emerald-400/30 px-3 py-1 text-xs font-extrabold text-emerald-300 font-display">
              <svg aria-hidden="true" class="w-3.5 h-3.5 text-emerald-400 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>
              <span>${escapeHtml(video.outcomeBadge)}</span>
            </span>
            <span class="text-xs font-semibold text-zinc-400">${escapeHtml(video.subject)}</span>
          </div>

          <div>
            <h3 class="text-2xl sm:text-3xl font-black font-display text-white tracking-tight">${escapeHtml(video.student)}</h3>
            <p class="mt-1 text-sm font-semibold text-zinc-400">${escapeHtml(video.school)}</p>
          </div>

          <!-- Bite-Sized Scannable Metadata (#3 — zero prose overlap with quote below) -->
          <dl class="rounded-2xl border border-white/10 bg-white/[0.03] divide-y divide-white/10 text-[13px] sm:text-sm">
            <div class="px-4 py-2.5 grid grid-cols-12 gap-2">
              <dt class="col-span-4 font-bold text-zinc-400">Starting point</dt>
              <dd class="col-span-8 text-zinc-200 font-medium">${escapeHtml(video.storyBaseline)}</dd>
            </div>
            <div class="px-4 py-2.5 grid grid-cols-12 gap-2">
              <dt class="col-span-4 font-bold text-zinc-400">What we did</dt>
              <dd class="col-span-8 text-zinc-200 font-medium">${escapeHtml(video.storyCadence)}</dd>
            </div>
            <div class="px-4 py-2.5 grid grid-cols-12 gap-2">
              <dt class="col-span-4 font-bold text-emerald-400">Outcome</dt>
              <dd class="col-span-8 text-emerald-300 font-bold">${escapeHtml(video.storyResult)}</dd>
            </div>
          </dl>

          <div class="space-y-1.5 border-l-2 border-white/20 pl-4">
            <blockquote class="text-base text-zinc-300 italic leading-relaxed">&ldquo;${escapeHtml(video.quote)}&rdquo;</blockquote>
            ${video.quoteCredit ? `<p class="text-xs font-semibold text-zinc-400">${escapeHtml(video.quoteCredit)}</p>` : ""}
          </div>

          <a href="${escapeHtml(video.programHref)}" class="inline-flex items-center gap-1.5 text-sm font-bold text-indigo-400 hover:text-indigo-300 transition-colors">
            <span>Compare ${escapeHtml(video.programLabel)}</span>
          </a>
        </div>
      </article>`;
  }).join("");

  const renderAdditionalVideoStory = (video, idx) => `
      <article id="video-story-${escapeHtml(video.id)}" data-video-story="${idx}" class="video-story-card rounded-3xl border border-white/10 bg-white/[0.035] overflow-hidden flex flex-col shadow-lg shadow-black/15">
        <button
          type="button"
          data-open-video-modal="${idx}"
          class="video-story-poster relative aspect-video w-full overflow-hidden bg-black group focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-inset focus-visible:ring-indigo-400"
          aria-label="Watch video story from ${escapeHtml(video.student)}"
        >
          ${renderHdThumbImg(video)}
          <span class="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-black/20" aria-hidden="true"></span>
          <span class="absolute inset-0 flex items-center justify-center" aria-hidden="true">
            <span class="w-14 h-14 rounded-full bg-indigo-500 text-white flex items-center justify-center shadow-xl shadow-black/40 group-hover:scale-105 transition-transform">
              <svg class="w-5 h-5 ml-1 fill-current" viewBox="0 0 24 24"><polygon points="5 3 19 12 5 21 5 3"/></svg>
            </span>
          </span>
          <span class="absolute left-4 bottom-3.5 inline-flex items-center gap-1.5 rounded-full bg-black/70 backdrop-blur-sm border border-white/15 px-3 py-1 text-xs font-bold text-white">
            ${escapeHtml(video.posterTag)}
          </span>
        </button>
        <div class="p-6 flex flex-col flex-1 gap-4">
          <div class="flex flex-wrap items-center justify-between gap-2 text-xs">
            <span class="rounded-full border border-white/15 bg-white/[0.05] px-2.5 py-0.5 font-semibold text-zinc-300">${escapeHtml(video.subject)}</span>
            <span class="inline-flex items-center gap-1 font-extrabold text-emerald-400 font-display">
              <svg aria-hidden="true" class="w-3.5 h-3.5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>
              <span>${escapeHtml(video.outcomeBadge)}</span>
            </span>
          </div>
          <div>
            <h4 class="text-xl font-black font-display text-white tracking-tight">${escapeHtml(video.student)}</h4>
            <p class="mt-0.5 text-sm font-medium text-zinc-400">${escapeHtml(video.school)}</p>
          </div>
          <blockquote class="text-sm sm:text-base text-zinc-300 italic leading-relaxed border-l-2 border-white/20 pl-4 flex-1">&ldquo;${escapeHtml(video.quote)}&rdquo;</blockquote>
          <div class="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
            <a href="${escapeHtml(video.programHref)}" class="text-sm font-bold text-indigo-400 hover:text-indigo-300 transition-colors">Compare ${escapeHtml(video.programLabel)}</a>
            <button type="button" data-open-video-modal="${idx}" class="text-sm font-bold text-white hover:text-indigo-300 transition-colors">Watch Video</button>
          </div>
        </div>
      </article>`;

  const additionalVideoStoriesTopHtml = VIDEO_STORIES.slice(4, 6)
    .map((video, offset) => renderAdditionalVideoStory(video, offset + 4))
    .join("");

  const additionalVideoStoriesMiddleHtml = VIDEO_STORIES.slice(6, 8)
    .map((video, offset) => renderAdditionalVideoStory(video, offset + 6))
    .join("");

  const additionalVideoStoriesBottomHtml = VIDEO_STORIES.slice(8)
    .map((video, offset) => renderAdditionalVideoStory(video, offset + 8))
    .join("");

  /* Full portrait phone screenshots, with light and dark editorial treatments */
  const renderMessageProofCard = (proof, idx, tone = "dark") => {
    const isLight = tone === "light";
    const isDarkScreen = proof.screenTone === "dark";
    const phoneHeightClass = "h-[25.5rem] sm:h-[26rem]";
    const mediaClass = isLight
      ? "bg-slate-100 p-2.5 sm:p-3.5 border-b border-slate-200"
      : "bg-[#050915]/80 p-2.5 sm:p-3.5 border-b border-white/10";
    const frameClass = isDarkScreen
      ? (isLight ? "border-slate-800/80 bg-[#0d141b] shadow-slate-900/25" : "border-white/15 bg-[#101720] shadow-black/60")
      : (isLight ? "border-slate-200/95 bg-white shadow-slate-900/20" : "border-white/20 bg-white shadow-black/50");
    const platformClass = isLight
      ? "border-slate-200 bg-slate-50 text-slate-700"
      : "border-white/15 bg-white/[0.06] text-zinc-200";
    const resultClass = isLight ? "text-emerald-700" : "text-emerald-400";
    const titleClass = isLight ? "text-slate-950" : "text-white";
    const summaryClass = isLight ? "text-slate-600" : "text-zinc-300";

    return `
    <article class="message-proof-card rounded-[1.75rem] overflow-hidden flex flex-col">
      <button
        type="button"
        data-open-message-proof="${idx}"
        class="group flex flex-col items-stretch flex-1 w-full text-left focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-inset focus-visible:ring-indigo-400"
        aria-label="Read full ${escapeHtml(proof.eyebrow.toLowerCase())}: ${escapeHtml(proof.title)}"
      >
        <div class="w-full flex items-center justify-center ${mediaClass}">
          <div class="${phoneHeightClass} ${proof.aspectClass || "aspect-[1320/2868]"} max-w-full overflow-hidden rounded-xl sm:rounded-[1.4rem] border ${frameClass} shadow-2xl">
            <img
              src="${escapeHtml(proof.imageSrc)}"
              alt="${escapeHtml(proof.imageAlt)}"
              width="${proof.width}"
              height="${proof.height}"
              loading="lazy"
              decoding="async"
              class="block w-full h-full object-contain group-hover:scale-[1.01] transition-transform duration-300"
            />
          </div>
        </div>
        <div class="w-full p-3.5 sm:p-5 flex flex-col flex-1">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <span class="rounded-full border px-2.5 sm:px-3 py-1 text-xs font-semibold ${platformClass}">${escapeHtml(proof.platform)}</span>
            <span class="inline-flex items-center gap-1 text-xs font-extrabold ${resultClass} font-display">
              <svg aria-hidden="true" class="w-3.5 h-3.5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>
              <span>${escapeHtml(proof.result)}</span>
            </span>
          </div>
          <h4 class="mt-3 sm:mt-3.5 text-[15px] leading-snug sm:text-lg font-black font-display tracking-tight ${titleClass}">${escapeHtml(proof.title)}</h4>
          <p class="mt-2 text-sm leading-relaxed ${summaryClass} [overflow-wrap:anywhere]">${escapeHtml(proof.summary)}</p>
        </div>
      </button>
    </article>
  `;
  };

  const messageProofCardsHtml = MESSAGE_PROOFS.slice(0, 4)
    .map((proof, idx) => renderMessageProofCard(proof, idx, "light"))
    .join("");

  const scoreMessageProofCardsHtml = MESSAGE_PROOFS.slice(4)
    .map((proof, offset) => renderMessageProofCard(proof, offset + 4))
    .join("");

  /* Compact outcome ledger rows: visually distinct from the case-study card grid */
  const screenshotCardsHtml = SCREENSHOT_PROOFS.map((proof, idx) => `
    <article
      class="proof-snapshot-card rounded-3xl border border-slate-200/90 dark:border-white/10 bg-white dark:bg-[#0b1222] overflow-hidden shadow-sm md:grid md:grid-cols-12 md:items-stretch"
      ${proof.phase > 1 ? `data-phase="${proof.phase}"` : ""}
    >
      <div class="scorecard-ledger-top px-5 sm:px-6 py-5 md:col-span-3 md:border-r md:border-border/70 flex flex-col justify-center">
        <span class="w-fit rounded-full border border-border bg-background px-2.5 py-0.5 text-xs font-bold text-muted-foreground">${escapeHtml(proof.kind)}</span>
        <div class="mt-3 space-y-1">
          <span class="block ${proof.metricPrimary.length > 10 ? "text-xl sm:text-2xl leading-tight" : proof.metricPrimary.length > 8 ? "text-2xl sm:text-3xl leading-tight" : "text-3xl sm:text-4xl whitespace-nowrap"} font-black font-display text-emerald-700 dark:text-emerald-400 tracking-tight tabular-nums">${escapeHtml(proof.metricPrimary)}</span>
          <span class="block text-[13px] font-bold text-foreground">${escapeHtml(proof.metricSecondary)}</span>
        </div>
      </div>

      <div class="p-5 sm:p-6 space-y-4 md:col-span-7">
        <header class="flex items-center gap-3.5">
          ${proof.avatar ? `<img src="${escapeHtml(proof.avatar)}" alt="${escapeHtml(proof.subtitle.split("•")[0].trim())}" width="1280" height="1280" loading="lazy" decoding="async" class="w-12 h-12 sm:w-14 sm:h-14 rounded-full object-cover border border-border shadow-sm shrink-0" />` : ""}
          <div class="space-y-1 min-w-0">
            <h4 class="text-lg font-black font-display text-foreground leading-snug">${escapeHtml(proof.title)}</h4>
            <p class="text-xs font-semibold text-muted-foreground">${escapeHtml(proof.subtitle)}</p>
          </div>
        </header>

        <ul class="space-y-1.5 text-[13px] sm:text-sm text-muted-foreground">
          ${proof.detailLines.map(line => `<li class="flex items-start gap-2"><span class="text-emerald-600 dark:text-emerald-400 font-bold" aria-hidden="true">&bull;</span><span>${escapeHtml(line)}</span></li>`).join("")}
        </ul>

        <p class="text-sm text-foreground/85 italic leading-relaxed border-l-2 border-border pl-3.5">${escapeHtml(proof.caption)}</p>
      </div>

      <footer class="px-5 sm:px-6 py-4 border-t border-border/70 bg-muted/20 flex items-center justify-between gap-3 md:col-span-2 md:border-t-0 md:border-l md:flex-col md:items-start md:justify-center">
        <span class="inline-flex items-center gap-1 text-xs font-extrabold text-emerald-700 dark:text-emerald-400">
          <svg aria-hidden="true" class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>
          Student Result
        </span>
        <button
          type="button"
          data-open-proof="${idx}"
          class="text-left text-sm font-extrabold text-indigo-600 dark:text-indigo-400 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 rounded"
        >
          <span>Read Summary<span class="sr-only">: ${escapeHtml(proof.title)}</span></span>
        </button>
        <span class="text-xs font-semibold text-muted-foreground">${proof.avatar ? "Shared by student" : "Shared by family"}</span>
      </footer>
    </article>`).join("");

  /* Sourced External Reviews with Highlighted ROI Phrases & Cross-Platform Deduplication (#6, #11) */
  const reviewCardsHtml = PLATFORM_REVIEWS.map(rev => {
    const allPlatforms = [rev.platform, rev.alsoOn?.platform].filter(Boolean);
    const searchBlob = `${rev.name} ${rev.platformLabel} ${rev.alsoOn?.platformLabel || ""} ${rev.role} ${rev.context} ${rev.reviewTitle} ${rev.tags.join(" ")} ${rev.excerpt}`.toLowerCase();
    return `
      <article
        class="platform-review-card rounded-3xl border border-slate-200/90 dark:border-white/10 bg-white dark:bg-[#0b1222] p-6 shadow-sm flex flex-col gap-4"
        data-review-platform="${escapeHtml(rev.platform)}"
        data-review-platforms="${escapeHtml(allPlatforms.join(" "))}"
        data-review-role="${escapeHtml(rev.role.toLowerCase())}"
        data-review-phase="${rev.phase || 1}"
        data-review-search="${escapeHtml(searchBlob)}"
        ${rev.phase > 1 ? `data-phase="${rev.phase}"` : ""}
      >
        <header class="space-y-3">
          <div class="flex items-start justify-between gap-3">
            <div class="flex items-center gap-3 min-w-0">
              <div class="w-11 h-11 rounded-full bg-muted border border-border flex items-center justify-center overflow-hidden shrink-0 relative">
                <img
                  src="${escapeHtml(rev.avatar)}"
                  alt=""
                  aria-hidden="true"
                  loading="lazy"
                  decoding="async"
                  class="w-full h-full object-cover ${escapeHtml(rev.avatarClass || "")}"
                  onerror="this.hidden=true;"
                />
                <span aria-hidden="true" class="absolute inset-0 flex items-center justify-center text-xs font-black font-display text-foreground/75 pointer-events-none ${rev.avatar && !rev.avatar.includes("reviewer-placeholder") ? "opacity-0" : ""}">${escapeHtml(rev.initials)}</span>
              </div>
              <div class="min-w-0">
                <h3 class="text-sm font-black font-display text-foreground truncate">${escapeHtml(rev.name)}</h3>
                <p class="text-[13px] font-semibold text-muted-foreground leading-snug md:min-h-[2lh]">${escapeHtml(rev.context)}</p>
              </div>
            </div>

            <div class="shrink-0 flex flex-wrap items-center justify-end gap-1.5">
              <span class="inline-flex items-center gap-1.5 rounded-full border border-border bg-muted/40 px-2.5 py-1 text-xs font-bold text-foreground">
                ${renderPlatformIcon(rev.platform)}
                <span>${escapeHtml(rev.platformLabel)}</span>
              </span>
              ${rev.alsoOn ? `
              <span class="inline-flex items-center gap-1 rounded-full border border-border bg-muted/40 px-2 py-1 text-xs font-bold text-foreground" title="Also reviewed on ${escapeHtml(rev.alsoOn.platformLabel)}">
                ${renderPlatformIcon(rev.alsoOn.platform)}
                <span class="sr-only">and ${escapeHtml(rev.alsoOn.platformLabel)}</span>
              </span>` : ""}
            </div>
          </div>

          <div class="flex items-center justify-between gap-2">
            <div class="flex items-center gap-0.5 text-amber-400 text-sm leading-none" role="img" aria-label="5 out of 5 stars">
              <span aria-hidden="true">&#9733;&#9733;&#9733;&#9733;&#9733;</span>
            </div>
            ${rev.date
              ? `<time datetime="${escapeHtml(rev.dateTime)}" class="text-[13px] font-medium text-muted-foreground">${escapeHtml(rev.date)}</time>`
              : `<span class="text-[13px] font-medium text-muted-foreground">Verified Review</span>`}
          </div>

        </header>

        <h4 class="text-base font-black font-display text-foreground leading-snug">${escapeHtml(rev.reviewTitle)}</h4>

        <blockquote class="text-sm text-foreground/90 leading-relaxed">
          &ldquo;${highlightReviewExcerpt(rev.excerpt, rev.highlightPhrase)}&rdquo;
        </blockquote>

        <footer class="mt-auto pt-3 border-t border-border/60 flex items-center justify-between gap-2 text-xs font-semibold text-muted-foreground">
          <span>${rev.role === "Parent" ? "Parent Feedback" : "Student Feedback"}</span>
          <div class="flex items-center gap-2">
            <a href="${escapeHtml(rev.sourceUrl)}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1 font-bold text-indigo-600 dark:text-indigo-400 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 rounded">
              View on ${escapeHtml(rev.platformLabel)}
            </a>
            ${rev.alsoOn ? `
            <span aria-hidden="true" class="text-border">&bull;</span>
            <a href="${escapeHtml(rev.alsoOn.sourceUrl)}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1 font-bold text-indigo-600 dark:text-indigo-400 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 rounded">
              ${escapeHtml(rev.alsoOn.platformLabel)}
            </a>` : ""}
          </div>
        </footer>
      </article>`;
  }).join("");

  const hasGoogleReviews = PLATFORM_REVIEWS.some(r => r.platform === "google" || r.alsoOn?.platform === "google");

  const bodyHtml = `
    <!-- Results Hero -->
    <section class="results-hero-surface py-10 sm:py-14 px-6 border-b border-border/70">
      <div class="max-w-7xl mx-auto">
        <nav aria-label="Breadcrumb" class="text-[13px] sm:text-sm font-medium text-muted-foreground mb-6 flex flex-wrap items-center justify-center gap-2">
          <a href="./index.html" class="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Home</a>
          <span aria-hidden="true" class="text-slate-400">/</span>
          <span class="text-foreground font-bold" aria-current="page">Student Results</span>
        </nav>

        <div class="max-w-3xl mx-auto text-center">
          <span class="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-border bg-background/85 text-xs font-extrabold uppercase tracking-widest text-muted-foreground font-display mb-5">
            <span class="w-2 h-2 rounded-full bg-emerald-500" aria-hidden="true"></span>
            Student Results &amp; Family Stories
          </span>

          <h1 id="main-heading" tabindex="-1" class="text-3xl sm:text-5xl md:text-6xl font-black font-display tracking-tight leading-[1.06] text-foreground">
            Real Grades, Official AP&nbsp;5s, and Stories From the Families We Teach
          </h1>

          <p class="mt-5 text-base sm:text-xl text-muted-foreground leading-relaxed">
            Over 1,200 students have worked with our teachers to catch up in demanding courses, truly understand the material, and walk into exam day prepared. Below, you can hear directly from parents and students, read their messages, and see how their grades changed.
          </p>

          <div class="mt-7 flex flex-col sm:flex-row items-center justify-center gap-3">
            <button type="button" onclick="openConsultationModal()" class="w-full sm:w-auto px-7 py-3.5 rounded-full bg-indigo-600 hover:bg-indigo-500 text-white text-base font-bold transition-colors shadow-lg shadow-indigo-600/20">
              Book a Consultation
            </button>
            <a href="#video-stories" class="w-full sm:w-auto px-7 py-3.5 rounded-full border border-border bg-background/90 hover:border-indigo-500/50 text-foreground text-base font-bold transition-colors">
              Watch Family Stories
            </a>
          </div>
        </div>

        <div class="mt-10 grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4 lg:gap-5 items-stretch">
          <div class="col-span-2 sm:col-span-1 rounded-2xl border border-slate-200/90 dark:border-white/10 bg-white/95 dark:bg-[#0b1222] p-4 sm:p-6 text-center shadow-sm flex flex-col items-center justify-center">
            <p class="results-numeral font-black font-display text-foreground">1,200<span class="text-emerald-600 dark:text-emerald-400">+</span></p>
            <p class="mt-2 text-sm font-extrabold text-foreground font-display">Students Taught</p>
            <p class="mt-1 text-xs text-muted-foreground">Across U.S. &amp; Canadian high schools and universities</p>
          </div>

          <div class="results-stat-featured rounded-2xl p-4 sm:p-6 text-center flex flex-col items-center justify-center sm:-translate-y-1">
            <p class="results-numeral font-black font-display text-white">77<span class="text-emerald-400">%</span></p>
            <p class="mt-2 text-sm font-extrabold text-white font-display">Scored a 5 on AP Exams</p>
            <p class="mt-1.5 text-xs font-semibold text-emerald-300">Official May scores reported by our students</p>
          </div>

          <div class="rounded-2xl border border-slate-200/90 dark:border-white/10 bg-white/95 dark:bg-[#0b1222] p-4 sm:p-6 text-center shadow-sm flex flex-col items-center justify-center">
            <p class="results-numeral font-black font-display text-foreground">98<span class="text-emerald-600 dark:text-emerald-400">%</span></p>
            <p class="mt-2 text-sm font-extrabold text-foreground font-display">Scored a 4 or 5 on APs</p>
            <p class="mt-1 text-xs text-muted-foreground">Qualifying for college credit at most universities</p>
          </div>
        </div>

        <p class="mt-4 text-[13px] sm:text-sm text-center text-muted-foreground max-w-3xl mx-auto leading-relaxed">
          Outcome figures are based on 1,200+ students who completed Master Your Courses programs. AP percentages reflect official exam scores reported by participating students.
        </p>
      </div>
    </section>

    <!-- University Admissions -->
    <section class="py-10 px-6 border-b border-border/70 bg-background" aria-labelledby="uni-outcomes-heading">
      <div class="max-w-7xl mx-auto">
        <div class="text-center max-w-2xl mx-auto mb-6">
          <h2 id="uni-outcomes-heading" class="text-sm font-extrabold uppercase tracking-widest text-foreground font-display">
            Universities Where Our Students Have Been Admitted
          </h2>
          <p class="mt-1 text-[13px] sm:text-sm text-muted-foreground">
            Strong classroom grades and AP exam scores give students real options when college applications begin.
          </p>
        </div>
        <ul role="list" class="grid grid-cols-2 sm:grid-cols-5 gap-3 sm:gap-4 items-center" aria-label="Reported student university admissions">
          ${UNIVERSITIES.map(u => `
            <li class="h-14 rounded-2xl border border-border/70 bg-muted/25 px-4 flex items-center justify-center">
              <img src="${escapeHtml(u.logo)}" alt="${escapeHtml(u.name)}" loading="lazy" decoding="async" class="max-h-7 max-w-[112px] w-auto object-contain grayscale opacity-60 dark:opacity-75 dark:brightness-0 dark:invert" />
            </li>`).join("")}
        </ul>
        <p class="mt-4 text-center text-xs text-muted-foreground">Admissions reported by students; university logos do not imply affiliation or endorsement.</p>
      </div>
    </section>

    <!-- Student Case Studies -->
    <section id="case-studies" class="results-mist-band py-16 sm:py-20 px-6 border-b border-border/70" aria-labelledby="case-studies-heading">
      <div class="max-w-7xl mx-auto">
        <div class="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div class="max-w-2xl">
            <span class="inline-block text-xs font-extrabold uppercase tracking-widest text-muted-foreground font-display mb-2">How Progress Happens</span>
            <h2 id="case-studies-heading" class="text-3xl sm:text-4xl font-black font-display tracking-tight text-foreground">
              What a Typical Semester Looks Like
            </h2>
            <p class="mt-2 text-base text-muted-foreground leading-relaxed">
              Every student starts in a different place. Here is how three students worked with their teachers week by week, and where they finished.
            </p>
          </div>
          <button type="button" onclick="openConsultationModal()" class="shrink-0 px-6 py-3 rounded-full bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-bold transition-colors shadow-sm">
            Talk With an Academic Advisor
          </button>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-3 gap-5 max-lg:max-w-2xl max-lg:mx-auto">
          ${caseStudyCardsHtml}
        </div>

        <div id="score-snapshots" class="mt-14 sm:mt-16 pt-10 sm:pt-12 border-t border-border/80" aria-labelledby="snapshots-heading">
          <div class="max-w-3xl mb-7 sm:mb-8">
            <span class="inline-block text-xs font-extrabold uppercase tracking-widest text-muted-foreground font-display mb-2">Different Ways Families Work With Us</span>
            <h3 id="snapshots-heading" class="text-2xl sm:text-3xl font-black font-display tracking-tight text-foreground">
              Self-Paced Practice, Weekly Sessions, Exam Prep &amp; University STEM
            </h3>
            <p class="mt-2 text-base text-muted-foreground leading-relaxed">
              Not every student needs the same setup. Some prefer independent AP practice, while others work with a mentor from high school exams right into university STEM courses.
            </p>
          </div>

          <div class="space-y-4">
            ${screenshotCardsHtml}
          </div>
        </div>
      </div>
    </section>

    <!-- Family Video Stories -->
    <section id="video-stories" class="results-ink-band text-white py-16 sm:py-20 px-6 border-b border-white/10" aria-labelledby="video-stories-heading">
      <div class="max-w-7xl mx-auto">
        <div class="max-w-3xl mb-12 sm:mb-16">
          <span class="inline-block text-xs font-extrabold uppercase tracking-widest text-zinc-400 font-display mb-2">Parent &amp; Student Interviews</span>
          <h2 id="video-stories-heading" class="text-3xl sm:text-4xl font-black font-display tracking-tight text-white">
            Hear Directly From Parents and Students
          </h2>
          <p class="mt-2 text-base text-zinc-400 leading-relaxed">
            Moms, dads, and students share where things stood when they reached out, what weekly lessons looked like, and how the year finished.
          </p>
        </div>

        <div aria-label="Featured family stories">
          ${featuredVideoStoriesHtml}
        </div>

        <div class="mt-6 sm:mt-10 pt-12 border-t border-white/10">
          <div class="max-w-2xl mb-8">
            <h3 class="text-2xl sm:text-3xl font-black font-display text-white tracking-tight">More Student Stories &amp; Family Notes</h3>
            <p class="mt-2 text-base text-zinc-400 leading-relaxed">Six short student interviews alongside real WhatsApp notes and portal messages sent after unit tests and May score releases.</p>
          </div>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-5 lg:gap-6">
            ${additionalVideoStoriesTopHtml}
          </div>

          <!-- Personal Message Proof Break -->
          <aside class="message-break-shell message-break-shell--light my-8 sm:my-12 rounded-[2rem] p-5 sm:p-8 lg:p-10 text-slate-950" aria-labelledby="message-proofs-heading">
            <div class="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-6 sm:mb-8">
              <div class="max-w-2xl">
                <span class="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-bold text-slate-700 shadow-sm">
                  <span class="w-1.5 h-1.5 rounded-full bg-emerald-400" aria-hidden="true"></span>
                  WhatsApp &amp; Portal Chat
                </span>
                <h3 id="message-proofs-heading" class="mt-3.5 text-2xl sm:text-3xl font-black font-display tracking-tight text-slate-950">
                  The notes we get right after scores come out
                </h3>
                <p class="mt-2 text-base leading-relaxed text-slate-600">
                  From Hitu’s 5s across every AP exam, Srikar qualifying for the AIME, and Bryce’s 4.0 college semester on scholarship, to a 98 chapter test note sent to Ms. Emily.
                </p>
              </div>
              <p class="text-xs font-medium text-slate-500 shrink-0">
                Phone numbers are blurred for privacy. Click any message to read it full size.
              </p>
            </div>
            <div class="message-proof-grid grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 sm:gap-5">
              ${messageProofCardsHtml}
            </div>
          </aside>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-5 lg:gap-6 mt-8 sm:mt-12">
            ${additionalVideoStoriesMiddleHtml}
          </div>

          <!-- Score Message Proof Break -->
          <aside class="message-break-shell my-8 sm:my-12 rounded-[2rem] p-5 sm:p-8 lg:p-10 text-white" aria-labelledby="score-message-proofs-heading">
            <div class="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-6 sm:mb-8">
              <div class="max-w-2xl">
                <span class="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-3 py-1 text-xs font-bold text-zinc-200">
                  <span class="w-1.5 h-1.5 rounded-full bg-emerald-400" aria-hidden="true"></span>
                  Official Score Reports &amp; Finals
                </span>
                <h3 id="score-message-proofs-heading" class="mt-3.5 text-2xl sm:text-3xl font-black font-display tracking-tight text-white">
                  Checking in on AP score day and finals week
                </h3>
                <p class="mt-2 text-base leading-relaxed text-zinc-300">
                  Abhiram’s perfect AP Physics 2 score, Aya’s official 5 in AP Biology, two AP 5s in Calculus AB and Chemistry, and a 94% Precalculus final shared with Mr. Stollman.
                </p>
              </div>
              <p class="text-xs font-medium text-zinc-400 shrink-0">
                Click any message to view the full screenshot.
              </p>
            </div>
            <div class="message-proof-grid grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 sm:gap-5">
              ${scoreMessageProofCardsHtml}
            </div>
          </aside>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-5 lg:gap-6">
            ${additionalVideoStoriesBottomHtml}
          </div>
        </div>
      </div>
    </section>

    <!-- Family Reviews -->
    <section id="family-reviews" class="results-mist-band py-16 sm:py-20 px-6 border-b border-border/70" aria-labelledby="family-reviews-heading">
      <div class="max-w-7xl mx-auto">
        <div class="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div class="max-w-2xl">
            <span class="inline-block text-xs font-extrabold uppercase tracking-widest text-muted-foreground font-display mb-2">Public Reviews</span>
            <h2 id="family-reviews-heading" class="text-3xl sm:text-4xl font-black font-display tracking-tight text-foreground">
              What Families Share on Google, Trustpilot &amp; Facebook
            </h2>
            <p class="mt-2 text-base text-muted-foreground leading-relaxed">
              Unedited reviews written by parents and students across our public Google, Trustpilot, and Facebook profiles.
            </p>
          </div>

          <div class="flex flex-wrap items-center gap-2.5">
            <a href="https://share.google/cBL2KtR6B1Tf5YcvD" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 rounded-2xl border border-border bg-background px-3.5 py-2 text-xs font-bold text-foreground shadow-sm hover:border-indigo-500/45 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500">
              ${renderPlatformIcon("google")}
              <span>View Google Reviews</span>
            </a>
            <a href="https://ca.trustpilot.com/review/masteryourcourses.com" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 rounded-2xl border border-border bg-background px-3.5 py-2 text-xs font-bold text-foreground shadow-sm hover:border-indigo-500/45 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500">
              ${renderPlatformIcon("trustpilot")}
              <span>View Trustpilot Profile</span>
            </a>
            <a href="https://www.facebook.com/Masteryourcourseswithmas/" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 rounded-2xl border border-border bg-background px-3.5 py-2 text-xs font-bold text-foreground shadow-sm hover:border-indigo-500/45 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500">
              ${renderPlatformIcon("facebook")}
              <span>View Facebook Reviews</span>
            </a>
          </div>
        </div>

        <form id="reviews-filter-form" class="max-w-5xl mx-auto mb-8 flex flex-wrap items-center gap-2" onsubmit="event.preventDefault()" aria-label="Filter reviews by platform">
          <label class="results-filter-pill">
            <input type="radio" name="platform" value="all" checked />
            <svg aria-hidden="true" class="pill-check" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><path d="M20 6 9 17l-5-5"/></svg>
            <span>All Reviews</span>
          </label>
          <label class="results-filter-pill">
            <input type="radio" name="platform" value="trustpilot" />
            <svg aria-hidden="true" class="pill-check" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><path d="M20 6 9 17l-5-5"/></svg>
            ${renderPlatformIcon("trustpilot")}
            <span>Trustpilot</span>
          </label>
          <label class="results-filter-pill">
            <input type="radio" name="platform" value="facebook" />
            <svg aria-hidden="true" class="pill-check" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><path d="M20 6 9 17l-5-5"/></svg>
            ${renderPlatformIcon("facebook")}
            <span>Facebook</span>
          </label>
          ${hasGoogleReviews ? `
          <label class="results-filter-pill">
            <input type="radio" name="platform" value="google" />
            <svg aria-hidden="true" class="pill-check" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><path d="M20 6 9 17l-5-5"/></svg>
            ${renderPlatformIcon("google")}
            <span>Google</span>
          </label>` : ""}
          <p id="reviews-visible-count" class="ml-auto text-sm font-semibold text-muted-foreground">Showing ${PLATFORM_REVIEWS.length} of ${PLATFORM_REVIEWS.length} family reviews</p>
          <span id="reviews-live-announcer" class="sr-only" role="status" aria-live="polite"></span>
        </form>

        <div id="reviews-grid" class="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-5">
          ${reviewCardsHtml}
        </div>
      </div>
    </section>

    <!-- Results FAQ -->
    <section class="py-16 sm:py-20 px-6 bg-background" aria-labelledby="results-faq-heading">
      <div class="max-w-3xl mx-auto">
        <div class="text-center mb-10">
          <span class="inline-block text-xs font-extrabold uppercase tracking-widest text-muted-foreground font-display mb-2">Parent Questions</span>
          <h2 id="results-faq-heading" class="text-2xl sm:text-4xl font-black font-display tracking-tight text-foreground">
            Common Questions From Parents
          </h2>
        </div>

        <div class="results-faq space-y-3">
          ${RESULTS_FAQS.map((faq, idx) => `
            <details ${idx === 0 ? "open" : ""}>
              <summary class="text-sm sm:text-base text-foreground">
                <span>${escapeHtml(faq.question)}</span>
                <svg aria-hidden="true" class="faq-chevron w-4 h-4 text-indigo-500 shrink-0 transition-transform" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="m6 9 6 6 6-6"/></svg>
              </summary>
              <p class="px-5 pb-5 text-sm text-muted-foreground leading-relaxed">${escapeHtml(faq.answer)}</p>
            </details>`).join("")}
        </div>
      </div>
    </section>

    <!-- Closing Consultation CTA -->
    <section class="py-16 sm:py-24 results-ink-band text-white px-6 relative overflow-hidden border-t border-white/10">
      <div class="absolute top-0 left-1/2 -translate-x-1/2 w-[44rem] h-[22rem] bg-indigo-500/20 rounded-full blur-[110px] pointer-events-none"></div>
      <div class="max-w-3xl mx-auto text-center relative z-10">
        <h2 class="text-3xl sm:text-5xl font-black font-display tracking-tight leading-[1.1]">
          Let’s talk through a clear plan for your child’s courses.
        </h2>
        <p class="mt-4 text-base sm:text-lg text-zinc-400 max-w-2xl mx-auto leading-relaxed">
          Share which classes your child is taking and what they are aiming for this year. We will walk through whether 1-on-1 tutoring, a small group class, or self-paced practice makes the most sense.
        </p>
        <div class="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
          <button type="button" onclick="openConsultationModal()" class="w-full sm:w-auto px-9 py-4 rounded-full bg-indigo-500 hover:bg-indigo-400 text-white font-bold text-base transition-colors shadow-lg">
            Book a Consultation
          </button>
          <a href="./programs/index.html" class="w-full sm:w-auto px-8 py-4 rounded-full bg-white/[0.05] hover:bg-white/[0.1] border border-white/15 text-zinc-100 font-bold text-base transition-colors">
            Explore Programs
          </a>
        </div>
        <p class="mt-5 text-[13px] sm:text-sm text-zinc-400">
          A calm 15–20 minute conversation with an academic advisor &bull; Straightforward advice on courses, timelines, and next steps.
        </p>
      </div>
    </section>

    <!-- Outcome Details Dialog -->
    <dialog id="video-story-dialog" closedby="any" aria-labelledby="video-story-dialog-title">
      <div class="flex items-start justify-between gap-4 px-6 py-5 border-b border-white/10">
        <div>
          <span id="video-story-dialog-outcome" class="inline-block text-sm font-extrabold text-emerald-300 font-display">Student Outcome</span>
          <h1 id="video-story-dialog-title" class="text-xl sm:text-2xl font-black font-display text-white mt-1">Student Story</h1>
          <p id="video-story-dialog-subject" class="text-sm font-semibold text-zinc-400 mt-1"></p>
        </div>
        <form method="dialog">
          <button type="submit" value="close" autofocus aria-label="Close video story" class="w-10 h-10 rounded-full border border-white/15 flex items-center justify-center text-zinc-300 hover:bg-white/10 hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400">
            <svg aria-hidden="true" class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
          </button>
        </form>
      </div>
      <div class="overflow-y-auto p-5 sm:p-6 space-y-5">
        <div class="aspect-video w-full rounded-2xl overflow-hidden bg-black ring-1 ring-white/10">
          <iframe id="video-story-dialog-iframe" src="" title="Video testimonial" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen class="w-full h-full border-0"></iframe>
        </div>
        <p id="video-story-dialog-school" class="text-base font-bold text-emerald-300"></p>
        <blockquote id="video-story-dialog-quote" class="text-base sm:text-lg text-zinc-300 italic leading-relaxed border-l-2 border-white/20 pl-4"></blockquote>
        <div class="pt-4 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3">
          <span class="text-sm text-zinc-400">Explore the program behind this story.</span>
          <a id="video-story-dialog-program" href="./programs/index.html" class="w-full sm:w-auto px-6 py-2.5 rounded-full bg-indigo-500 hover:bg-indigo-400 text-white text-sm font-bold text-center transition-colors">View Program</a>
        </div>
      </div>
    </dialog>

    <dialog id="message-proof-dialog" closedby="any" aria-labelledby="message-proof-dialog-title">
      <div class="flex items-start justify-between gap-4 px-5 sm:px-6 py-4 border-b border-border">
        <div>
          <span id="message-proof-dialog-platform" class="inline-block text-xs font-bold text-muted-foreground font-display">Personal message</span>
          <h1 id="message-proof-dialog-title" class="text-lg sm:text-xl font-black font-display text-foreground mt-0.5">Result message</h1>
          <p id="message-proof-dialog-result" class="text-xs font-extrabold text-emerald-700 dark:text-emerald-400 mt-1"></p>
        </div>
        <form method="dialog">
          <button type="submit" value="close" autofocus aria-label="Close personal message" class="w-10 h-10 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:bg-muted hover:text-foreground transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500">
            <svg aria-hidden="true" class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
          </button>
        </form>
      </div>
      <div class="overflow-y-auto bg-slate-100 dark:bg-[#060b17] p-4 sm:p-6">
        <img id="message-proof-dialog-image" src="" alt="" width="1320" height="2868" class="w-full max-w-md h-auto mx-auto rounded-2xl border border-border bg-white object-contain shadow-sm" />
      </div>
    </dialog>

    <dialog id="proof-lightbox" closedby="any" aria-labelledby="proof-lightbox-title">
      <div class="flex items-start justify-between gap-4 px-6 pt-5 pb-4 border-b border-border">
        <div class="flex items-center gap-3.5 min-w-0">
          <img id="proof-lightbox-avatar" src="" alt="" width="1280" height="1280" hidden class="w-12 h-12 rounded-full object-cover border border-border shadow-sm shrink-0" />
          <div class="min-w-0">
            <span id="proof-lightbox-kind" class="inline-block text-xs font-bold text-muted-foreground font-display">Outcome Summary</span>
            <h1 id="proof-lightbox-title" class="text-lg sm:text-xl font-black font-display text-foreground mt-0.5">Outcome Details</h1>
            <p id="proof-lightbox-subtitle" class="text-xs font-semibold text-muted-foreground mt-0.5"></p>
          </div>
        </div>
        <form method="dialog">
          <button type="submit" value="close" autofocus aria-label="Close proof inspector" class="w-10 h-10 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:bg-muted hover:text-foreground transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500">
            <svg aria-hidden="true" class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
          </button>
        </form>
      </div>
      <div class="overflow-y-auto p-6 space-y-5">
        <img id="proof-lightbox-image" src="" alt="" hidden class="w-full rounded-2xl border border-border object-contain max-h-[52dvh]" />
        <div id="proof-lightbox-summary-card" class="rounded-2xl border border-emerald-500/30 bg-emerald-500/[0.07] p-5 space-y-3">
          <div class="flex flex-wrap items-baseline justify-between gap-2 pb-3 border-b border-emerald-500/20">
            <span id="proof-lightbox-metric-primary" class="text-3xl sm:text-4xl font-black font-display text-emerald-700 dark:text-emerald-400 tabular-nums"></span>
            <span id="proof-lightbox-metric-secondary" class="text-[13px] sm:text-sm font-bold text-foreground"></span>
          </div>
          <ul id="proof-lightbox-lines" class="space-y-2 text-sm text-foreground/90 font-medium"></ul>
        </div>
        <blockquote id="proof-lightbox-caption" class="text-sm sm:text-base italic text-muted-foreground leading-relaxed border-l-2 border-border pl-4"></blockquote>
        <div class="pt-3 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-3">
          <span class="text-xs text-muted-foreground">Questions about how this could work for your child?</span>
          <button type="button" id="proof-lightbox-consult-btn" class="w-full sm:w-auto px-6 py-2.5 rounded-full bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold transition-colors">
            Book a Consultation
          </button>
        </div>
      </div>
    </dialog>
  `;

  const extraBodyScripts = `
  <script>
    window.MYC_SHOW_PHASE_SWITCHER = false;
    (function () {
      const VIDEO_DATA = ${JSON.stringify(VIDEO_STORIES)};
      const MESSAGE_PROOF_DATA = ${JSON.stringify(MESSAGE_PROOFS)};
      const PROOF_DATA = ${JSON.stringify(SCREENSHOT_PROOFS)};

      // 1. Click-to-load video stories: keep the page light until a visitor chooses a video.
      function loadVideo(index) {
        const video = VIDEO_DATA[index];
        const shell = document.querySelector('[data-video-shell="' + index + '"]');
        if (!video || !shell || shell.querySelector("iframe")) return;

        const iframe = document.createElement("iframe");
        iframe.src = "https://www.youtube.com/embed/" + video.youtubeId + "?rel=0&autoplay=1";
        iframe.title = "Video testimonial from " + video.student;
        iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture";
        iframe.allowFullscreen = true;
        iframe.className = "absolute inset-0 w-full h-full border-0";
        shell.replaceChildren(iframe);
      }

      const videoDialog = document.getElementById("video-story-dialog");
      const videoDialogIframe = document.getElementById("video-story-dialog-iframe");
      const videoDialogTitle = document.getElementById("video-story-dialog-title");
      const videoDialogOutcome = document.getElementById("video-story-dialog-outcome");
      const videoDialogSubject = document.getElementById("video-story-dialog-subject");
      const videoDialogSchool = document.getElementById("video-story-dialog-school");
      const videoDialogQuote = document.getElementById("video-story-dialog-quote");
      const videoDialogProgram = document.getElementById("video-story-dialog-program");

      function openVideoDialog(index) {
        const video = VIDEO_DATA[index];
        if (!video || !videoDialog || !videoDialogIframe) return;
        videoDialogIframe.src = "https://www.youtube.com/embed/" + video.youtubeId + "?rel=0&autoplay=1";
        videoDialogIframe.title = "Video testimonial from " + video.student;
        if (videoDialogTitle) videoDialogTitle.textContent = video.student;
        if (videoDialogOutcome) videoDialogOutcome.textContent = video.outcomeBadge;
        if (videoDialogSubject) videoDialogSubject.textContent = video.subject;
        if (videoDialogSchool) videoDialogSchool.textContent = video.school;
        if (videoDialogQuote) videoDialogQuote.textContent = "\\u201C" + video.quote + "\\u201D";
        if (videoDialogProgram) {
          videoDialogProgram.href = video.programHref;
          videoDialogProgram.textContent = "Compare " + video.programLabel;
        }
        videoDialog.showModal();
      }

      document.querySelectorAll("[data-load-video]").forEach(btn => {
        btn.addEventListener("click", () => {
          loadVideo(Number(btn.getAttribute("data-load-video") || "0"));
        });
      });

      document.querySelectorAll("[data-open-video-modal]").forEach(btn => {
        btn.addEventListener("click", () => {
          openVideoDialog(Number(btn.getAttribute("data-open-video-modal") || "0"));
        });
      });

      videoDialog?.addEventListener("close", () => {
        videoDialog.returnValue = "";
        if (videoDialogIframe) videoDialogIframe.src = "";
      });

      const messageProofDialog = document.getElementById("message-proof-dialog");
      const messageProofDialogPlatform = document.getElementById("message-proof-dialog-platform");
      const messageProofDialogTitle = document.getElementById("message-proof-dialog-title");
      const messageProofDialogResult = document.getElementById("message-proof-dialog-result");
      const messageProofDialogImage = document.getElementById("message-proof-dialog-image");

      document.querySelectorAll("[data-open-message-proof]").forEach(btn => {
        btn.addEventListener("click", () => {
          const proof = MESSAGE_PROOF_DATA[Number(btn.getAttribute("data-open-message-proof") || "0")];
          if (!proof || !messageProofDialog || !messageProofDialogImage) return;
          if (messageProofDialogPlatform) messageProofDialogPlatform.textContent = proof.eyebrow + " • " + proof.platform;
          if (messageProofDialogTitle) messageProofDialogTitle.textContent = proof.title;
          if (messageProofDialogResult) messageProofDialogResult.textContent = proof.result;
          messageProofDialogImage.width = proof.width || 1320;
          messageProofDialogImage.height = proof.height || 2868;
          messageProofDialogImage.style.backgroundColor = proof.screenTone === "dark" ? "#101720" : "#ffffff";
          messageProofDialogImage.src = proof.imageSrc;
          messageProofDialogImage.alt = proof.imageAlt;
          messageProofDialog.showModal();
        });
      });

      messageProofDialog?.addEventListener("close", () => {
        messageProofDialog.returnValue = "";
        if (messageProofDialogImage) messageProofDialogImage.removeAttribute("src");
      });

      document.querySelectorAll("[data-play-story]").forEach(btn => {
        btn.addEventListener("click", () => {
          const targetIdx = Number(btn.getAttribute("data-play-story") || "0");
          const video = VIDEO_DATA[targetIdx];
          const story = video ? document.getElementById("video-story-" + video.id) : null;
          if (!story) return;
          const inlineShell = document.querySelector('[data-video-shell="' + targetIdx + '"]');
          if (!inlineShell) {
            openVideoDialog(targetIdx);
            return;
          }
          const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
          story.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "center" });
          loadVideo(targetIdx);
        });
      });

      // 2. Native Proof Lightbox Modal + closedBy Safari geometry fallback
      const proofDialog = document.getElementById("proof-lightbox");
      const proofAvatarEl = document.getElementById("proof-lightbox-avatar");
      const proofKindEl = document.getElementById("proof-lightbox-kind");
      const proofTitleEl = document.getElementById("proof-lightbox-title");
      const proofSubtitleEl = document.getElementById("proof-lightbox-subtitle");
      const proofImageEl = document.getElementById("proof-lightbox-image");
      const proofMetricPrimaryEl = document.getElementById("proof-lightbox-metric-primary");
      const proofMetricSecondaryEl = document.getElementById("proof-lightbox-metric-secondary");
      const proofLinesEl = document.getElementById("proof-lightbox-lines");
      const proofCaptionEl = document.getElementById("proof-lightbox-caption");

      document.querySelectorAll("[data-open-proof]").forEach(btn => {
        btn.addEventListener("click", () => {
          const item = PROOF_DATA[Number(btn.getAttribute("data-open-proof") || "0")];
          if (!item || !proofDialog) return;
          if (proofAvatarEl) {
            if (item.avatar) {
              proofAvatarEl.src = item.avatar;
              proofAvatarEl.alt = (item.subtitle || item.title).split("•")[0].trim();
              proofAvatarEl.hidden = false;
            } else {
              proofAvatarEl.removeAttribute("src");
              proofAvatarEl.hidden = true;
            }
          }
          if (proofKindEl) proofKindEl.textContent = item.kind;
          if (proofTitleEl) proofTitleEl.textContent = item.title;
          if (proofSubtitleEl) proofSubtitleEl.textContent = item.subtitle;
          if (proofImageEl) {
            if (item.imageSrc) {
              proofImageEl.src = item.imageSrc;
              proofImageEl.alt = item.imageAlt || item.title;
              proofImageEl.hidden = false;
            } else {
              proofImageEl.removeAttribute("src");
              proofImageEl.hidden = true;
            }
          }
          if (proofMetricPrimaryEl) proofMetricPrimaryEl.textContent = item.metricPrimary;
          if (proofMetricSecondaryEl) proofMetricSecondaryEl.textContent = item.metricSecondary;
          if (proofLinesEl) {
            proofLinesEl.replaceChildren(...item.detailLines.map(line => {
              const li = document.createElement("li");
              li.textContent = "• " + line;
              return li;
            }));
          }
          if (proofCaptionEl) proofCaptionEl.textContent = item.caption;
          proofDialog.showModal();
        });
      });

      proofDialog?.addEventListener("close", () => {
        proofDialog.returnValue = "";
      });

      document.getElementById("proof-lightbox-consult-btn")?.addEventListener("click", () => {
        proofDialog?.close();
        if (typeof openConsultationModal === "function") openConsultationModal();
      });

      if (typeof HTMLDialogElement !== "undefined" && !("closedBy" in HTMLDialogElement.prototype)) {
        const outside = (e, dialog) => {
          const r = dialog.getBoundingClientRect();
          return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
        };
        document.querySelectorAll('dialog[closedby="any"]').forEach(dialog => {
          let pressedOutside = false;
          dialog.addEventListener("pointerdown", e => { pressedOutside = outside(e, dialog); });
          dialog.addEventListener("pointerup", e => { if (pressedOutside && outside(e, dialog)) dialog.close(); });
        });
      }

      // 3. Multi-Platform Reviews Filter (Phase-Aware + Polite Live Region)
      const reviewForm = document.getElementById("reviews-filter-form");
      const reviewCards = [...document.querySelectorAll(".platform-review-card")];
      const reviewCountEl = document.getElementById("reviews-visible-count");
      const reviewLiveEl = document.getElementById("reviews-live-announcer");

      function applyReviewFilters({ announce = false } = {}) {
        const currentPhase = Number(document.documentElement.dataset.releasePhase || "1");
        const isXray = document.documentElement.dataset.phaseXray === "true";
        const selected = reviewForm?.querySelector('input[name="platform"]:checked')?.value || "all";

        let phaseTotal = 0;
        let visibleCount = 0;

        reviewCards.forEach(card => {
          const cardPhase = Number(card.dataset.reviewPhase || "1");
          if (!isXray && cardPhase > currentPhase) {
            card.hidden = true;
            card.classList.add("hidden");
            return;
          }
          phaseTotal += 1;
          const platforms = (card.dataset.reviewPlatforms || card.dataset.reviewPlatform || "").split(" ");
          const show = selected === "all" || platforms.includes(selected);
          card.hidden = !show;
          card.classList.toggle("hidden", !show);
          if (show) visibleCount += 1;
        });

        const summary = "Showing " + visibleCount + " of " + phaseTotal + " family reviews";
        if (reviewCountEl) reviewCountEl.textContent = summary;
        if (announce && reviewLiveEl) reviewLiveEl.textContent = summary;
      }

      reviewForm?.addEventListener("change", () => applyReviewFilters({ announce: true }));
      reviewForm?.addEventListener("input", () => applyReviewFilters({ announce: true }));
      window.addEventListener("myc:phasechange", () => applyReviewFilters({ announce: false }));
      applyReviewFilters({ announce: false });
    })();
  </script>`;

  return renderSharedShell({
    prefix: "./",
    title,
    description,
    canonicalPath: "results.html",
    noindex: false,
    jsonLd,
    extraHeadCss,
    bodyHtml: orderResultsNarrative(bodyHtml),
    extraBodyScripts
  });
}
