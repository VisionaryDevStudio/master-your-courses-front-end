import { escapeHtml, renderSharedShell } from "./site_shell.mjs";
import { CONTACT_DETAILS, buildCoursePageGraph } from "./seo_schemas.mjs";
import { VIDEO_STORIES } from "./results_page.mjs";
import { basketItemCohort, basketItemCourse, renderAddToBasketButton } from "./basket.mjs";

/**
 * Single source of truth for AP Biology public website pricing, cohort schedules,
 * and 1-on-1 starter package options.
 * Note: Webinar campaign pages live separately as noindex URLs with attendee discounts;
 * these public website figures serve both organic enrollments and your webinar price anchor.
 */
export const AP_BIOLOGY_PRICING = Object.freeze({
  currency: "USD",
  // 34-Session Full-Curriculum Cohorts (September Yearlong & January Accelerated)
  cohort34: {
    fullPrePay: 2497,
    threePayInstallment: 849, // 3 x $849 = $2,547: a small premium over paying in full
    threeMonth: 1247,
    monthly: 447
  },
  // 10-Session Focused Cohorts (Summer Head-Start & Spring Exam Crash Course)
  summer10Session: 697,
  crash10Session: 697,
  // 1-on-1 plans: set on a consultation; the Focused Plan is the minimum
  oneOnOne: {
    focused: { hours: 10, price: 1490 },
    semester: { hours: 24, price: 3290 }
  }
});

export const SUMMER_COHORT_START_DATES = Object.freeze([
  { value: "may-19", label: "Cohort A • Starts May 19 (Tue & Thu, 7:00 PM ET)" },
  { value: "jun-02", label: "Cohort B • Starts June 2 (Tue & Thu, 7:00 PM ET)" },
  { value: "jun-16", label: "Cohort C • Starts June 16 (Tue & Thu, 7:00 PM ET)" },
  { value: "jun-30", label: "Cohort D • Starts June 30 (Tue & Thu, 7:00 PM ET)" },
  { value: "jul-14", label: "Cohort E • Starts July 14 (Tue & Thu, 7:00 PM ET)" },
  { value: "jul-28", label: "Cohort F • Starts July 28 (Tue & Thu, 7:00 PM ET)" }
]);

export const AP_BIOLOGY_UNITS = Object.freeze([
  {
    unit: "Unit 1",
    weight: "8–11% of Exam",
    title: "Chemistry of Life",
    summary: "Hydrogen bonding, water properties, carbon skeletons, and functional structure of carbohydrates, lipids, proteins, and nucleic acids."
  },
  {
    unit: "Unit 2",
    weight: "10–13% of Exam",
    title: "Cell Structure & Function",
    summary: "Organelle compartmentalization, surface-area-to-volume math, fluid mosaic membranes, water potential, tonicity, and transport."
  },
  {
    unit: "Unit 3",
    weight: "12–16% of Exam",
    title: "Cellular Energetics",
    summary: "Enzyme catalysis and inhibition graphs, coupled ATP reactions, light and Calvin reactions in photosynthesis, and cellular respiration."
  },
  {
    unit: "Unit 4",
    weight: "10–15% of Exam",
    title: "Cell Communication & Cell Cycle",
    summary: "Ligand reception, phosphorylation cascades, positive and negative feedback loops, mitosis checkpoints, and cancer disruptions."
  },
  {
    unit: "Unit 5",
    weight: "8–11% of Exam",
    title: "Heredity",
    summary: "Meiosis and genetic diversity, Mendelian probability, linked genes, recombination mapping, pedigrees, and chi-square analysis."
  },
  {
    unit: "Unit 6",
    weight: "12–16% of Exam",
    title: "Gene Expression & Regulation",
    summary: "DNA replication, transcription, RNA processing, translation, prokaryotic operons, eukaryotic regulation, mutations, and biotechnology."
  },
  {
    unit: "Unit 7",
    weight: "13–20% of Exam",
    title: "Natural Selection",
    summary: "Evolutionary fitness, Hardy-Weinberg equilibrium calculations, genetic drift, speciation, cladograms, and phylogenetic trees."
  },
  {
    unit: "Unit 8",
    weight: "10–15% of Exam",
    title: "Ecology",
    summary: "Behavioral responses, trophic energy flow, logistic and exponential population growth, Simpson’s diversity index, and ecosystem disruptions."
  }
]);

export const FULL_34_SESSIONS = Object.freeze([
  { num: 1, tag: "Session 1", title: "Science Practices & Experimental Design", summary: "Graphing, error bars (95% CI), controls, and null hypotheses across all 4 Big Ideas.", covered: ["Graphing & Error Bars", "Experimental Controls", "Null Hypothesis Framing"] },
  { num: 2, tag: "Session 2", title: "Unit 1: Water Polarity & Bonding", summary: "Hydrogen bonding, cohesion, properties of water, and biological elements (CED 1.1, 1.2).", covered: ["Hydrogen Bonding", "Water Properties", "CED 1.1 & 1.2"] },
  { num: 3, tag: "Session 3", title: "Unit 1: Biological Macromolecules", summary: "Dehydration synthesis, hydrolysis, protein folding levels, and nucleic acid directionality (CED 1.3–1.7).", covered: ["Protein Structure Levels", "Lipids, Carbs & Nucleic Acids", "CED 1.3 to 1.7"] },
  { num: 4, tag: "Session 4", title: "Unit 2: Organelles & Surface Area-to-Volume", summary: "Subcellular components, metabolic efficiency, and SA:V ratio calculations (CED 2.1, 2.2).", covered: ["Subcellular Function", "SA:V Calculations", "CED 2.1 & 2.2"] },
  { num: 5, tag: "Session 5", title: "Unit 2: Compartmentalization & Endosymbiosis", summary: "Internal membranes, proton gradients, and evidence for endosymbiotic theory (CED 2.9, 2.10).", covered: ["Cell Compartmentalization", "Endosymbiotic Evidence", "CED 2.9 & 2.10"] },
  { num: 6, tag: "Session 6", title: "Unit 2: Membrane Transport & Water Potential", summary: "Selective permeability, active/passive transport, osmolarity lab graphs, and water potential math (CED 2.3–2.8).", covered: ["Active vs. Passive Transport", "Tonicity & Water Potential", "CED 2.3 to 2.8"] },
  { num: 7, tag: "Session 7", title: "Unit 3: Enzymes & Bioenergetics", summary: "Activation energy, competitive vs. allosteric inhibition, pH/temperature curves, and ATP coupling (CED 3.1–3.3).", covered: ["Enzyme Kinetics & Inhibition", "Coupled Reactions", "CED 3.1 to 3.3"] },
  { num: 8, tag: "Session 8", title: "Unit 3: Cellular Respiration", summary: "Glycolysis, pyruvate oxidation, Krebs cycle, electron transport chain, and chemiosmosis (CED 3.5).", covered: ["Redox Electron Carriers", "ETC & Oxidative Phosphorylation", "CED 3.5"] },
  { num: 9, tag: "Session 9", title: "Unit 3: Photosynthesis", summary: "Light-dependent thylakoid reactions, linear electron flow, and Calvin cycle carbon fixation (CED 3.4).", covered: ["Photosystems II & I", "Calvin Cycle Synthesis", "CED 3.4"] },
  { num: 10, tag: "Session 10", title: "Unit 4: Cell Cycle & Checkpoints", summary: "Interphase, cyclins and CDKs, mitosis phases, apoptosis, and disrupted checkpoint scenarios (CED 4.5, 4.6).", covered: ["Cyclin-CDK Regulation", "Cancer & Checkpoints", "CED 4.5 & 4.6"] },
  { num: 11, tag: "Session 11", title: "Units 4 & 5: Mitosis vs. Meiosis", summary: "Chromosome ploidy tracking, crossing over, independent assortment, and nondisjunction (CED 4.5, 5.1).", covered: ["Diploid vs. Haploid Tracking", "Crossing Over & Assortment", "CED 4.5 & 5.1"] },
  { num: 12, tag: "Session 12", title: "Unit 4: Cell Communication & Signal Transduction", summary: "GPCRs, RTKs, second messengers, phosphorylation cascades, and pathway mutation FRQs (CED 4.1–4.4).", covered: ["Signal Transduction Cascades", "Pathway Disruption FRQs", "CED 4.1 to 4.4"] },
  { num: 13, tag: "Session 13", title: "Unit 6: DNA Structure & Replication", summary: "Antiparallel strands, leading vs. lagging strand synthesis, and replication enzymes (CED 6.1, 6.2).", covered: ["5' to 3' Synthesis Logic", "Helicase, Primase, Ligase", "CED 6.1 & 6.2"] },
  { num: 14, tag: "Session 14", title: "Unit 6: Transcription & Translation", summary: "Promoters, mRNA splicing, genetic code redundancy, and ribosome translation steps (CED 6.3, 6.4).", covered: ["Introns, Exons & Alternative Splicing", "Codon Table Fluency", "CED 6.3 & 6.4"] },
  { num: 15, tag: "Session 15", title: "Mid-Course Synthesis & FRQ Lab (Part 1)", summary: "Cumulative application drills across Units 1–4 and 6 with timed experimental FRQ scoring.", covered: ["Units 1–4 Integration", "Timed Long FRQ Practice"] },
  { num: 16, tag: "Session 16", title: "Mid-Course Synthesis & FRQ Lab (Part 2)", summary: "Stimulus-heavy multiple-choice sets and line-by-line College Board rubric calibration.", covered: ["Multi-Unit Stimulus MCQs", "Rubric Point Breakdown"] },
  { num: 17, tag: "Session 17", title: "Unit 6: Operons & Gene Regulation", summary: "Inducible (lac) and repressible (trp) operons, transcription factors, and epigenetics (CED 6.5, 6.6).", covered: ["lac & trp Operon Logic", "Eukaryotic Gene Control", "CED 6.5 & 6.6"] },
  { num: 18, tag: "Session 18", title: "Unit 6: Mutations & Biotechnology", summary: "Point/frameshift mutations, PCR, gel electrophoresis, bacterial transformation, and DNA sequencing (CED 6.7, 6.8).", covered: ["Plasmid Transformation Gels", "PCR & Restriction Maps", "CED 6.7 & 6.8"] },
  { num: 19, tag: "Session 19", title: "Unit 5: Mendelian Genetics & Chi-Square", summary: "Laws of segregation and independent assortment, dihybrid probability, and chi-square hypothesis testing (CED 5.1–5.3).", covered: ["Product & Sum Rules", "Chi-Square Goodness of Fit", "CED 5.1 to 5.3"] },
  { num: 20, tag: "Session 20", title: "Unit 5: Non-Mendelian Inheritance & Pedigrees", summary: "Sex-linked traits, incomplete dominance, mitochondrial inheritance, and pedigree deduction (CED 5.4).", covered: ["Autosomal vs. X-Linked Pedigrees", "Cytoplasmic Inheritance", "CED 5.4"] },
  { num: 21, tag: "Session 21", title: "Unit 5: Gene Linkage & Environmental Phenotypes", summary: "Recombination frequency maps and phenotypic plasticity (CED 5.5).", covered: ["Map Unit Calculations", "Phenotypic Plasticity", "CED 5.5"] },
  { num: 22, tag: "Session 22", title: "Unit 7: Natural & Artificial Selection", summary: "Selective pressures, differential reproductive success, and antibiotic/pesticide resistance data (CED 7.1–7.3).", covered: ["Selection Graphs", "Evolutionary Fitness", "CED 7.1 to 7.3"] },
  { num: 23, tag: "Session 23", title: "Unit 7: Population Genetics & Hardy-Weinberg", summary: "Allele vs. genotype frequencies, p + q = 1 calculations, bottleneck, and founder effects (CED 7.4, 7.5).", covered: ["Hardy-Weinberg Trap Avoidance", "Genetic Drift & Gene Flow", "CED 7.4 & 7.5"] },
  { num: 24, tag: "Session 24", title: "Unit 7: Phylogeny, Cladograms & Speciation", summary: "Outgroups, shared derived characters, parsimony, and allopatric/sympatric reproductive isolation (CED 7.9–7.12).", covered: ["Building & Reading Cladograms", "Pre/Post-Zygotic Barriers", "CED 7.9 to 7.12"] },
  { num: 25, tag: "Session 25", title: "Unit 7: Molecular & Fossil Evidence of Evolution", summary: "Amino acid sequence comparisons, homologous structures, and origin-of-life hypotheses (CED 7.6–7.8).", covered: ["Sequence Divergence Tables", "Homology vs. Convergent Evolution", "CED 7.6 to 7.8"] },
  { num: 26, tag: "Session 26", title: "Unit 8: Organismal Responses & Energy Flow", summary: "Endotherms vs. ectotherms, metabolic rate scaling, trophic pyramids, and primary productivity (CED 8.1, 8.2).", covered: ["Metabolic Rate vs. Mass", "Net Primary Productivity", "CED 8.1 & 8.2"] },
  { num: 27, tag: "Session 27", title: "Unit 8: Population Ecology & Growth Models", summary: "Exponential vs. logistic differential equations, carrying capacity K, and survivorship curves (CED 8.3, 8.4).", covered: ["dN/dt & Carrying Capacity Math", "Survivorship Curves I–III", "CED 8.3 & 8.4"] },
  { num: 28, tag: "Session 28", title: "Unit 8: Community Ecology & Disruptions", summary: "Keystone species, trophic cascades, Simpson’s Diversity Index, and invasive species (CED 8.5–8.7).", covered: ["Simpson’s Index Calculations", "Keystone Cascade FRQs", "CED 8.5 to 8.7"] },
  { num: 29, tag: "Session 29", title: "AP Exam Master Review (Part 1): Biochem & Cells", summary: "High-speed cross-unit synthesis and timed MCQ/FRQ drills on Units 1 and 2.", covered: ["Units 1–2 Synthesis", "Graphing FRQ #1 Simulation"] },
  { num: 30, tag: "Session 30", title: "AP Exam Master Review (Part 2): Energetics & Signaling", summary: "Pathway perturbation FRQs and experimental data sets across Units 3 and 4.", covered: ["Units 3–4 Synthesis", "Pathway Disruption FRQ Drills"] },
  { num: 31, tag: "Session 31", title: "AP Exam Master Review (Part 3): Genetics & Molecular Bio", summary: "Pedigree, chi-square, operon, and biotechnology multi-part problems across Units 5 and 6.", covered: ["Units 5–6 Synthesis", "Biotech Gel & Operon Sets"] },
  { num: 32, tag: "Session 32", title: "AP Exam Master Review (Part 4): Evolution & Ecology", summary: "Phylogenetic trees, Hardy-Weinberg, and ecological math across Units 7 and 8.", covered: ["Units 7–8 Synthesis", "Formula Sheet Speed Drills"] },
  { num: 33, tag: "Session 33", title: "AP Exam Master Review (Part 5): Full Mock Debrief", summary: "Full-length mock exam error analysis, pacing checkpoints, and FRQ verb precision.", covered: ["Full Mock Debrief", "Identify / Describe / Explain / Justify Verbs"] },
  { num: 34, tag: "Session 34", title: "Final Exam Readiness & Test-Day Game Plan", summary: "Last-mile Q&A, timing discipline for 60 MCQs + 6 FRQs, and calm test-day execution.", covered: ["90-Min Section Pacing", "Test-Day Checklist"] }
]);

export const SUMMER_10_SESSIONS = Object.freeze([
  { num: 1, tag: "Session 1", title: "AP Science Practices, Graphing & Experimental Design", summary: "Learn independent/dependent variables, controls, 95% confidence error bars, and null hypotheses before Day 1 of school." },
  { num: 2, tag: "Session 2", title: "Water Chemistry, Polarity & pH Foundations", summary: "Master hydrogen bonding, emergent water properties, and biological buffer logic (Unit 1)." },
  { num: 3, tag: "Session 3", title: "Macromolecules & Protein Folding", summary: "Connect monomer structure to polymer function across proteins, nucleic acids, lipids, and carbohydrates (Unit 1)." },
  { num: 4, tag: "Session 4", title: "Cell Organelles, Compartmentalization & SA:V Math", summary: "Understand how eukaryotic membranes organize metabolism and solve surface-area-to-volume problems (Unit 2)." },
  { num: 5, tag: "Session 5", title: "Membrane Permeability, Tonicity & Water Potential", summary: "Conquer the fall lab topic that trips up most AP Bio students: osmolarity graphs and solute potential calculations (Unit 2)." },
  { num: 6, tag: "Session 6", title: "Enzyme Catalysis, Inhibition & Experimental Curves", summary: "Interpret reaction-rate graphs under temperature, pH, competitive, and allosteric changes (Unit 3)." },
  { num: 7, tag: "Session 7", title: "Cellular Respiration Visualized Step by Step", summary: "Follow carbon and electrons through glycolysis, Krebs, and oxidative phosphorylation without rote memorization (Unit 3)." },
  { num: 8, tag: "Session 8", title: "Photosynthesis: Light Reactions & Calvin Cycle", summary: "Connect thylakoid proton gradients and ATP/NADPH production to carbon fixation (Unit 3)." },
  { num: 9, tag: "Session 9", title: "Cell Signaling Cascades & Cell Cycle Checkpoints", summary: "Preview ligand-receptor transduction pathways, feedback loops, and mitosis regulation (Unit 4)." },
  { num: 10, tag: "Session 10", title: "Fall Semester Mock Test & FRQ Writing Clinic", summary: "Complete a timed Units 1–4 benchmark exam with line-by-line FRQ feedback so September starts with an A." }
]);

export const CRASH_10_SESSIONS = Object.freeze([
  { num: 1, tag: "Session 1", title: "Units 1 & 2 High-Yield Synthesis + Water Potential Math", summary: "Rapid review of macromolecule structure-function, membrane transport, and osmolarity lab questions." },
  { num: 2, tag: "Session 2", title: "Unit 3 Energetics: Enzymes, Respiration & Photosynthesis", summary: "Experimental oxygen/CO2 respirometer data sets, inhibitor graphs, and electron transport disruptions." },
  { num: 3, tag: "Session 3", title: "Units 4 & 5: Signal Transduction, Meiosis & Chi-Square", summary: "Pathway mutation predictions, linked-gene recombination math, pedigrees, and chi-square tables." },
  { num: 4, tag: "Session 4", title: "Unit 6 Molecular Biology: Gene Expression, Operons & Biotech", summary: "Transcription/translation traps, lac and trp operons, plasmids, PCR, and gel electrophoresis analysis." },
  { num: 5, tag: "Session 5", title: "Unit 7 Evolution: Selection, Hardy-Weinberg & Cladograms", summary: "Fast allele-frequency calculations, evolutionary evidence tables, and building/interpreting phylogenetic trees." },
  { num: 6, tag: "Session 6", title: "Unit 8 Ecology: Energy Flow, Population Math & Cascades", summary: "Exponential/logistic growth equations, Simpson’s Diversity Index, and trophic cascade predictions." },
  { num: 7, tag: "Session 7", title: "Long FRQ Clinic (Questions 1 & 2): Experimental Design & Graphing", summary: "Point-by-point training on constructing axes, plotting error bars, identifying controls, and statistical justification." },
  { num: 8, tag: "Session 8", title: "Short FRQ Clinic (Questions 3 to 6): Pathway & Conceptual Rubrics", summary: "How to write concise, full-credit responses for Describe, Explain, Predict, and Justify prompts." },
  { num: 9, tag: "Session 9", title: "Timed Mock Exam #1 Walkthrough & Error Pattern Diagnosis", summary: "Deep review of high-miss stimulus MCQs and graded FRQ rubrics from Full-Length Mock Exam #1." },
  { num: 10, tag: "Session 10", title: "Timed Mock Exam #2 Walkthrough & Exam-Day Pacing Plan", summary: "Final weak-spot tune-up, 90-minute section timing benchmarks, and calm test-day execution." }
]);

/**
 * AP Biology video stories. Quotes come from VIDEO_STORIES on the Results page (single source of truth);
 * each excerpt here must be a verbatim run of sentences from that quote (enforced by a test).
 */
const AP_BIO_STORY_EXCERPTS = Object.freeze({
  "sawar-sanj": "The mix of short content lessons, weekly Q&As, and constant MCQ/FRQ drills pushed our grades from the B- range to consistent A+ 100s, and we walked into the exam confident.",
  esther: "The mock exams and live classes were especially beneficial because I could ask questions. These resources definitely prepared me well, and getting a 5 was definitely a big accomplishment for me.",
  edrik: "The practice questions were the best, especially the ones for every unit and the practice exams leading up to the actual exam. I think I would have been surprised if I did not get a five.",
  "nisha-maya": "Maya was overwhelmed by the sheer volume of AP Biology content, but the weekly sessions broke it down into manageable, structured lessons. Her grades improved instantly, and the supportive guidance was a lifesaver."
});

export const AP_BIO_VIDEO_STORIES = Object.freeze(
  Object.entries(AP_BIO_STORY_EXCERPTS).map(([id, excerpt]) => {
    const story = VIDEO_STORIES.find(v => v.id === id);
    if (!story) throw new Error(`AP Biology video story "${id}" is missing from VIDEO_STORIES`);
    if (!story.quote.includes(excerpt)) throw new Error(`AP Biology excerpt for "${id}" is not verbatim`);
    return Object.freeze({
      id,
      name: story.student,
      role: story.school,
      before: story.subject,
      after: story.outcomeBadge,
      youtubeId: story.youtubeId,
      thumbQuality: story.thumbQuality || "maxresdefault",
      quote: excerpt
    });
  })
);

const ICON_CHECK =
  '<svg aria-hidden="true" class="w-4 h-4 shrink-0 mt-0.5 text-success" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>';
const ICON_ARROW =
  '<svg aria-hidden="true" class="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>';

function fmtUsd(amount) {
  return `$${Number(amount).toLocaleString("en-US")}`;
}

function renderBreadcrumb(items) {
  return `
    <nav aria-label="Breadcrumb" class="text-xs sm:text-sm font-medium text-slate-500 dark:text-zinc-400 mb-6 flex flex-wrap items-center gap-2">
      <a href="../index.html" class="hover:text-brand transition-colors">Home</a>
      ${items
        .map(([label, href], idx) => {
          const isLast = idx === items.length - 1;
          return `<span aria-hidden="true" class="text-slate-400">/</span> ${
            isLast || !href
              ? `<span class="text-slate-950 dark:text-white font-bold"${isLast ? ' aria-current="page"' : ""}>${escapeHtml(label)}</span>`
              : `<a href="${escapeHtml(href)}" class="hover:text-brand transition-colors">${escapeHtml(label)}</a>`
          }`;
        })
        .join(" ")}
    </nav>`;
}

/**
 * Shared sibling delivery-path switcher required across all AP delivery pages
 * (`id="ap-sibling-paths"` + `href="../programs/ap-biology.html"`).
 */
function renderApBioSiblingSwitcher(activeMode) {
  const modes = [
    { key: "1-on-1", eyebrow: "Private Coaching", label: "1-on-1 Mentorship", href: "../programs/ap-biology-1-on-1.html" },
    { key: "cohort", eyebrow: "Seasonal Group Classes", label: "Live Group Cohort", href: "../programs/ap-biology-cohort.html" },
    { key: "practice-course", eyebrow: "On-Demand · Free Trial", label: "On-Demand Practice Course", href: "../programs/ap-biology-practice-course.html" }
  ];
  return `
    <div id="ap-sibling-paths" class="mt-7 rounded-2xl border border-slate-200/90 dark:border-white/10 bg-slate-50/90 dark:bg-navy-900 p-4 sm:p-5">
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 mb-3.5 border-b border-slate-200/80 dark:border-white/10">
        <p class="text-xs font-extrabold uppercase tracking-widest text-brand font-display">AP Biology Learning Formats</p>
        <a href="../programs/ap-biology.html" class="text-xs font-bold text-brand hover:underline shrink-0">&larr; Compare All AP Biology Options</a>
      </div>
      <div class="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
        ${modes
          .map(m =>
            m.key === activeMode
              ? `<div aria-current="page" class="rounded-xl border border-brand/50 bg-brand/10 px-3.5 py-2.5">
                  <span class="block text-[10px] font-extrabold uppercase tracking-widest text-brand font-display">Viewing Now</span>
                  <span class="block text-sm font-black font-display text-slate-950 dark:text-white mt-0.5">${escapeHtml(m.label)}</span>
                </div>`
              : `<a href="${m.href}" class="group rounded-xl border border-slate-200/90 dark:border-white/10 bg-white dark:bg-navy-950 px-3.5 py-2.5 hover:border-brand/50 transition-colors flex flex-col justify-between focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand">
                  <span class="block text-[10px] font-extrabold uppercase tracking-widest text-slate-500 dark:text-zinc-400 font-display">${escapeHtml(m.eyebrow)}</span>
                  <span class="mt-0.5 flex items-center justify-between gap-2 text-sm font-bold font-display text-slate-900 dark:text-white group-hover:text-brand transition-colors">
                    <span>${escapeHtml(m.label)}</span>
                    <span aria-hidden="true">&rarr;</span>
                  </span>
                </a>`
          )
          .join("")}
      </div>
    </div>`;
}

function renderSharedApBioStyles() {
  return `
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

    /* Hide internal release-phase dock on finished public program pages */
    #phase-switcher-dock {
      display: none !important;
    }

    /* Accessible <details> accordions */
    .ap-faq-item {
      border: 1px solid rgb(226 232 240 / 0.95);
      border-radius: 1.25rem;
      background: #ffffff;
      transition: border-color 180ms ease, background-color 180ms ease;
    }
    .dark .ap-faq-item {
      border-color: rgb(255 255 255 / 0.1);
      background: #0b1222;
    }
    .ap-faq-item:hover {
      border-color: rgb(var(--color-brand) / 0.4);
    }
    .ap-faq-item[open] {
      border-color: rgb(var(--color-brand) / 0.5);
    }
    .dark .ap-faq-item[open] {
      background: #121b30;
    }
    .ap-faq-item > summary {
      list-style: none;
      display: flex;
      align-items: flex-start;
      gap: 0.875rem;
      padding: 1.15rem 1.35rem;
      cursor: pointer;
      font-family: "Outfit", sans-serif;
      font-size: 1.05rem;
      font-weight: 700;
      line-height: 1.38;
      color: rgb(15 23 42);
      border-radius: 1.25rem;
    }
    .dark .ap-faq-item > summary {
      color: #ffffff;
    }
    .ap-faq-item > summary::-webkit-details-marker {
      display: none;
    }
    .ap-faq-item > summary:focus-visible {
      outline: 2px solid rgb(var(--color-brand));
      outline-offset: -2px;
    }
    .ap-faq-item > summary::before {
      content: "";
      inline-size: 1.125rem;
      block-size: 1.125rem;
      margin-block-start: 0.18rem;
      flex-shrink: 0;
      background-color: rgb(var(--color-brand));
      -webkit-mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2.6' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E") no-repeat center / contain;
      mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2.6' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E") no-repeat center / contain;
      rotate: -90deg;
    }
    .ap-faq-item > summary:dir(rtl)::before {
      rotate: 90deg;
    }
    .ap-faq-item[open] > summary::before {
      rotate: 0deg;
    }
    .ap-faq-item::details-content {
      interpolate-size: allow-keywords;
      overflow: clip;
      contain: layout;
    }
    .ap-faq-item:not([open])::details-content {
      block-size: 0;
    }
    .ap-faq-body {
      padding: 0 1.35rem 1.25rem 3.35rem;
    }
    @media (max-width: 639px) {
      .ap-faq-item > summary {
        padding: 1rem 1.1rem;
        font-size: 0.98rem;
      }
      .ap-faq-body {
        padding: 0 1.1rem 1.1rem 1.1rem;
      }
    }
    @media (prefers-reduced-motion: no-preference) {
      .ap-faq-item > summary::before {
        transition: rotate 0.2s ease;
      }
      .ap-faq-item::details-content {
        transition: block-size, content-visibility, display;
        transition-duration: 0.26s;
        transition-timing-function: cubic-bezier(0.22, 1, 0.36, 1);
        transition-behavior: allow-discrete;
      }
    }

    /* Format icon tile: the same single indigo style as the homepage methodology icons */
    .ap-path-icon {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
      inline-size: 2.75rem;
      block-size: 2.75rem;
      border-radius: 0.875rem;
      background: rgb(224 231 255 / 0.82);
      color: #4f46e5;
    }
    .dark .ap-path-icon {
      background: rgb(49 46 129 / 0.38);
      color: #a5b4fc;
    }
    .ap-path-icon-sm {
      inline-size: 2.25rem;
      block-size: 2.25rem;
      border-radius: 0.75rem;
    }
    .ap-path-icon-sm svg {
      inline-size: 1.05rem;
      block-size: 1.05rem;
    }

    /* Cohort page: selector tabs and plan switch on the dark enrollment card */
    .ap-cohort-tab {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 0.35rem;
      min-block-size: 2.5rem;
      padding: 0.5rem 0.25rem;
      border-radius: 0.75rem;
      font-family: "Outfit", sans-serif;
      font-size: 0.85rem;
      font-weight: 700;
      color: rgb(212 212 216);
      transition: background-color 150ms ease, color 150ms ease;
    }
    .ap-cohort-tab:hover {
      color: #ffffff;
      background: rgb(255 255 255 / 0.06);
    }
    .ap-cohort-tab[aria-selected="true"] {
      background: #ffffff;
      color: #060b17;
    }
    .ap-cohort-tab:focus-visible,
    .ap-plan-btn:focus-visible {
      outline: 2px solid #a5b4fc;
      outline-offset: 2px;
    }
    .ap-next-dot {
      inline-size: 0.4rem;
      block-size: 0.4rem;
      border-radius: 999px;
      background: #818cf8;
    }
    .ap-cohort-tab[aria-selected="true"] .ap-next-dot {
      background: #4f46e5;
    }
    .ap-plan-btn {
      min-block-size: 2.25rem;
      border-radius: 0.6rem;
      font-size: 0.8rem;
      font-weight: 700;
      color: rgb(212 212 216);
      transition: background-color 150ms ease, color 150ms ease;
    }
    .ap-plan-btn:hover {
      color: #ffffff;
    }
    .ap-plan-btn[aria-pressed="true"] {
      background: rgb(99 102 241);
      color: #ffffff;
    }

    /* Cohort page: sticky in-page nav under the fixed site header */
    .ap-subnav {
      position: sticky;
      top: var(--ap-header-h, 80px);
      z-index: 40;
      border-block-end: 1px solid rgb(226 232 240 / 0.9);
      background: rgb(255 255 255 / 0.92);
      backdrop-filter: blur(12px);
    }
    .dark .ap-subnav {
      background: rgb(6 11 23 / 0.9);
      border-block-end-color: rgb(255 255 255 / 0.1);
    }
    .ap-subnav > div {
      min-block-size: 3.5rem;
    }
    .ap-subnav-links {
      scroll-target-group: auto;
      display: flex;
      gap: 0.125rem;
      min-inline-size: 0;
      overflow-x: auto;
      scrollbar-width: none;
      margin-inline-start: -0.75rem;
    }
    .ap-subnav-links::-webkit-scrollbar {
      display: none;
    }
    .ap-subnav-links a {
      position: relative;
      display: inline-flex;
      align-items: center;
      min-block-size: 2.75rem;
      padding: 0 0.75rem;
      white-space: nowrap;
      font-size: 0.875rem;
      font-weight: 600;
      color: rgb(71 85 105);
      border-radius: 0.5rem;
    }
    .dark .ap-subnav-links a {
      color: rgb(161 161 170);
    }
    .ap-subnav-links a:hover {
      color: rgb(var(--color-brand));
    }
    .ap-subnav-links a:is(:target-current, .target-current) {
      color: rgb(var(--color-brand));
      font-weight: 700;
    }
    .ap-subnav-links a:is(:target-current, .target-current)::after {
      content: "";
      position: absolute;
      inset: auto 0.5rem 0;
      border-block-end: 2.5px solid rgb(var(--color-brand));
      border-radius: 999px;
    }
    .ap-subnav-links a:focus-visible {
      outline: 2px solid rgb(var(--color-brand));
      outline-offset: -2px;
    }
    .ap-anchor {
      scroll-margin-top: calc(var(--ap-header-h, 80px) + 3.5rem);
    }

    /* Cohort page: syllabus week chip and tuition tiers */
    .ap-week-chip {
      display: inline-flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 0.2rem;
      flex-shrink: 0;
      inline-size: 3.5rem;
      block-size: 3.5rem;
      border-radius: 0.9rem;
      background: rgb(224 231 255 / 0.82);
      color: #4f46e5;
    }
    .dark .ap-week-chip {
      background: rgb(49 46 129 / 0.38);
      color: #a5b4fc;
    }
    .ap-tier {
      border-color: rgb(226 232 240 / 0.95);
    }
    .dark .ap-tier {
      border-color: rgb(255 255 255 / 0.1);
    }
    .ap-tier-best,
    .dark .ap-tier-best {
      border-color: rgb(var(--color-brand));
      box-shadow: 0 0 0 1px rgb(var(--color-brand)), 0 24px 48px -28px rgb(79 70 229 / 0.45);
    }

    /* Always-dark navy bands keep dark-mode role tokens so brand/success stay AA-legible in light theme too */
    .ap-dark-band {
      --color-brand: 129 140 248;
      --color-accent: 167 139 250;
      --color-success: 52 211 153;
      --color-rating: 251 191 36;
      --color-danger: 251 113 133;
    }

    /* Hub format cards: 5 aligned subgrid rows on desktop so titles, tuition wells, bullets, and CTAs lock horizontally */
    .ap-paths-grid {
      display: grid;
      grid-template-columns: minmax(0, 1fr);
      gap: 1.5rem;
    }
    .ap-path-card {
      display: grid;
      grid-template-rows: auto auto auto 1fr auto;
      row-gap: 1.25rem;
      border-radius: 1.75rem;
      border: 1px solid rgb(226 232 240 / 0.95);
      background: #ffffff;
      padding: 1.625rem;
      box-shadow: 0 1px 2px rgb(15 23 42 / 0.04), 0 18px 40px -28px rgb(15 23 42 / 0.24);
      transition: border-color 160ms ease, transform 180ms ease, box-shadow 180ms ease;
    }
    .dark .ap-path-card {
      border-color: rgb(255 255 255 / 0.1);
      background: #0b1222;
      box-shadow: 0 22px 44px -30px rgb(0 0 0 / 0.72);
    }
    .ap-path-card-featured {
      border-color: rgb(var(--color-brand));
      box-shadow: 0 0 0 1px rgb(var(--color-brand)), 0 22px 48px -28px rgb(15 23 42 / 0.28);
    }
    .dark .ap-path-card-featured {
      border-color: rgb(var(--color-brand));
      box-shadow: 0 0 0 1px rgb(var(--color-brand)), 0 24px 52px -28px rgb(0 0 0 / 0.82);
    }
    @media (min-width: 640px) {
      .ap-path-card {
        padding: 1.875rem;
      }
    }
    @media (min-width: 1024px) {
      .ap-paths-grid {
        grid-template-columns: repeat(3, minmax(0, 1fr));
        gap: 1.5rem;
      }
      .ap-path-card {
        grid-row: span 5;
        grid-template-rows: auto auto auto 1fr auto;
        grid-template-rows: subgrid;
        row-gap: 0;
      }
      .ap-path-card > :nth-child(2) { padding-block-start: 1.25rem; }
      .ap-path-card > :nth-child(3) { padding-block-start: 1.25rem; }
      .ap-path-card > :nth-child(4) { padding-block-start: 1.35rem; padding-block-end: 1.6rem; }
      .ap-path-card > footer { align-self: end; }
    }
    @media (hover: hover) and (pointer: fine) {
      .ap-path-card:hover {
        transform: translateY(-2px);
        border-color: rgb(var(--color-brand) / 0.6);
      }
      .ap-path-card-featured:hover {
        border-color: rgb(var(--color-brand));
      }
    }
    @media (prefers-reduced-motion: reduce) {
      .ap-path-card {
        transition: none;
        transform: none !important;
      }
    }

    /* Side-by-side comparison: real columns at every width.
       Phones scroll sideways while both column and row headers stay pinned. */
    .ap-table-region {
      overflow-x: auto;
      max-inline-size: 100%;
      overscroll-behavior-x: contain;
    }
    .ap-table-region:focus-visible {
      outline: 2px solid rgb(var(--color-brand));
      outline-offset: 3px;
    }
    .ap-compare-table {
      inline-size: 100%;
      min-inline-size: 56rem;
      table-layout: fixed;
      border-collapse: separate;
      border-spacing: 0;
    }
    .ap-compare-table thead {
      position: sticky;
      inset-block-start: 0;
      z-index: 2;
    }
    .ap-compare-table th,
    .ap-compare-table td {
      padding: 1rem 1.25rem;
      vertical-align: top;
      line-height: 1.55;
      color: rgb(71 85 105);
      border-block-end: 1px solid rgb(226 232 240 / 0.9);
    }
    .dark .ap-compare-table th,
    .dark .ap-compare-table td {
      color: rgb(212 212 216);
      border-block-end-color: rgb(255 255 255 / 0.08);
    }
    .ap-compare-table thead th,
    .ap-compare-table thead td {
      vertical-align: middle;
      background: rgb(248 250 252);
      padding-block: 1.15rem;
      border-block-end: 1px solid rgb(203 213 225 / 0.95);
    }
    .dark .ap-compare-table thead th,
    .dark .ap-compare-table thead td {
      background: #060b17;
      border-block-end-color: rgb(255 255 255 / 0.12);
    }
    /* Subtle highlight down the middle (featured Cohort) column */
    .ap-compare-table thead tr > :nth-child(3) {
      background: rgb(238 242 255);
    }
    .dark .ap-compare-table thead tr > :nth-child(3) {
      background: #101935;
    }
    .ap-compare-table tbody tr > :nth-child(3),
    .ap-compare-table tfoot tr > :nth-child(3) {
      background: rgb(var(--color-brand) / 0.035);
    }
    .dark .ap-compare-table tbody tr > :nth-child(3),
    .dark .ap-compare-table tfoot tr > :nth-child(3) {
      background: rgb(var(--color-brand) / 0.06);
    }
    .ap-compare-table .ap-compare-corner,
    .ap-compare-table tbody th {
      inline-size: 13.5rem;
      font-weight: 700;
      color: rgb(15 23 42);
    }
    .dark .ap-compare-table tbody th {
      color: #ffffff;
    }
    .ap-compare-table tbody tr:first-child td {
      font-weight: 600;
      color: rgb(30 41 59);
    }
    .dark .ap-compare-table tbody tr:first-child td {
      color: rgb(244 244 245);
    }
    .ap-compare-table tfoot td {
      border-block-end: 0;
      padding-block: 1.15rem;
      background: rgb(248 250 252 / 0.75);
    }
    .dark .ap-compare-table tfoot td {
      background: #060b17;
    }
    /* Pinned label column */
    .ap-compare-table tbody th,
    .ap-compare-table .ap-compare-corner {
      position: sticky;
      inset-inline-start: 0;
      z-index: 1;
      background: #ffffff;
      box-shadow: inset -1px 0 0 rgb(226 232 240 / 0.95);
    }
    .dark .ap-compare-table tbody th,
    .dark .ap-compare-table .ap-compare-corner {
      background: #0b1222;
      box-shadow: inset -1px 0 0 rgb(255 255 255 / 0.09);
    }
    .ap-compare-table thead .ap-compare-corner,
    .ap-compare-table tfoot .ap-compare-corner {
      z-index: 3;
      background: rgb(248 250 252);
    }
    .dark .ap-compare-table thead .ap-compare-corner,
    .dark .ap-compare-table tfoot .ap-compare-corner {
      background: #060b17;
    }
    @media (max-width: 639px) {
      .ap-compare-table {
        min-inline-size: 46rem;
      }
      .ap-compare-table th,
      .ap-compare-table td {
        padding: 0.85rem 0.95rem;
      }
      .ap-compare-table .ap-compare-corner,
      .ap-compare-table tbody th {
        inline-size: 8.25rem;
      }
    }

    /* Accessible Tablist for Seasonal Syllabi (non-color 3px underline, zero layout shift) */
    .ap-tablist {
      display: flex;
      gap: 0.375rem;
      overflow-x: auto;
      scroll-snap-type: inline proximity;
      scrollbar-width: none;
      border-block-end: 1px solid rgb(203 213 225 / 0.9);
    }
    .dark .ap-tablist {
      border-block-end-color: rgb(255 255 255 / 0.12);
    }
    .ap-tablist::-webkit-scrollbar {
      display: none;
    }
    .ap-tab-btn {
      position: relative;
      flex: none;
      scroll-snap-align: start;
      min-block-size: 3rem;
      padding: 0.75rem 1.15rem;
      font-family: "Outfit", sans-serif;
      font-size: 0.925rem;
      font-weight: 700;
      color: rgb(71 85 105);
      white-space: nowrap;
      transition: color 150ms ease;
    }
    .dark .ap-tab-btn {
      color: rgb(161 161 170);
    }
    .ap-tab-btn:hover {
      color: rgb(15 23 42);
    }
    .dark .ap-tab-btn:hover {
      color: #ffffff;
    }
    .ap-tab-btn[aria-selected="true"] {
      color: rgb(var(--color-brand));
    }
    .ap-tab-btn[aria-selected="true"]::after {
      content: "";
      position: absolute;
      inset: auto 0 0;
      border-block-end: 3px solid rgb(var(--color-brand));
    }
    .ap-tab-btn:focus-visible {
      outline: 2px solid rgb(var(--color-brand));
      outline-offset: -2px;
      border-radius: 0.5rem;
    }

    /* Native modal enrollment dialog */
    dialog.ap-enroll-dialog:modal {
      overscroll-behavior: contain;
    }
    dialog.ap-enroll-dialog::backdrop {
      overflow: hidden;
      overscroll-behavior: contain;
      background: rgb(6 11 23 / 0.72);
      backdrop-filter: blur(8px);
    }
    dialog.ap-enroll-dialog {
      padding: 0;
      border: 1px solid rgb(203 213 225 / 0.9);
      border-radius: 1.75rem;
      background: #ffffff;
      color: rgb(15 23 42);
      width: min(94vw, 44rem);
      max-height: min(90dvh, 50rem);
      box-shadow: 0 32px 90px rgb(15 23 42 / 0.35);
    }
    .dark dialog.ap-enroll-dialog {
      border-color: rgb(255 255 255 / 0.14);
      background: #0b1222;
      color: #f8fafc;
      box-shadow: 0 32px 90px rgb(0 0 0 / 0.75);
    }
    dialog.ap-enroll-dialog[open] {
      display: flex;
      flex-direction: column;
    }
    .ap-enroll-control {
      font: inherit;
      font-size: max(1rem, 1em);
      min-block-size: 3rem;
      box-sizing: border-box;
    }
    @media (pointer: coarse) {
      .ap-enroll-control {
        min-block-size: 3.25rem;
      }
    }
    .ap-session-extra[hidden]:not([hidden="until-found"]),
    #ap-enroll-step-1[hidden],
    #ap-enroll-step-2[hidden],
    #ap-enroll-summer-row[hidden],
    #ap-enroll-plan-row[hidden],
    #ap-enroll-error[hidden] {
      display: none !important;
    }

    /* Choice cards for payment options inside modal (:has(:checked) without changing border-width) */
    .ap-plan-choice {
      border: 2px solid rgb(203 213 225 / 0.9);
      background: rgb(248 250 252);
      transition: border-color 150ms ease, background-color 150ms ease;
    }
    .dark .ap-plan-choice {
      border-color: rgb(255 255 255 / 0.12);
      background: #060b17;
    }
    .ap-plan-choice:has(> input:checked) {
      border-color: rgb(var(--color-brand));
      background: rgb(var(--color-brand) / 0.08);
    }
    .ap-plan-choice:has(> input:focus-visible) {
      outline: 2px solid rgb(var(--color-brand));
      outline-offset: 2px;
    }
  `;
}

function renderZoeySpotlightSection({ contextLine, showStories = true }) {
  return `
    <section aria-labelledby="zoey-instructor-heading" class="bg-navy-950 text-white section-space-major border-y border-white/10">
      <div class="max-w-7xl mx-auto px-6">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div class="lg:col-span-5">
            <div class="rounded-3xl overflow-hidden border border-white/15 bg-navy-900 shadow-2xl max-w-md mx-auto lg:max-w-none">
              <img
                src="../mentors/zoey-card.webp"
                srcset="../mentors/zoey-card-400.webp 400w, ../mentors/zoey-card.webp 800w"
                sizes="(min-width: 1024px) 38vw, 90vw"
                width="800"
                height="1000"
                loading="lazy"
                alt="Portrait of Zoey, certified AP Biology and science specialist"
                class="w-full aspect-[4/5] object-cover object-center"
              />
            </div>
          </div>

          <div class="lg:col-span-7">
            <span class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-indigo-200 text-xs font-extrabold uppercase tracking-widest font-display">
              Lead AP Biology Specialist
            </span>
            <h2 id="zoey-instructor-heading" class="mt-4 text-3xl sm:text-4xl lg:text-[2.65rem] font-black font-display leading-[1.12] text-white">
              Meet Zoey, 2025–26 National Virtual Teacher of the Year
            </h2>
            <p class="mt-4 text-base sm:text-lg text-zinc-300 leading-relaxed">
              ${escapeHtml(contextLine)}
            </p>

            <ul role="list" class="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
              ${[
                "2025–26 National Virtual Teacher of the Year",
                "Master’s Degree, Johns Hopkins University (4.0 GPA)",
                "AP Biology Classroom Teacher Since 2017",
                "Teacher of the Year (2020–21), U.S. Grant High School",
                "Scored a 5 on the Official AP Biology Exam",
                "Coached 39+ Educators in Mastery-Based Instruction"
              ]
                .map(
                  cred => `
              <li class="rounded-2xl border border-white/10 bg-navy-900 px-4 py-3 flex items-start gap-2.5 text-sm font-semibold text-zinc-100">
                <svg aria-hidden="true" class="w-4 h-4 shrink-0 mt-0.5 text-emerald-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>
                <span>${escapeHtml(cred)}</span>
              </li>`
                )
                .join("")}
            </ul>

            ${showStories ? `<div class="mt-8 pt-7 border-t border-white/10 grid grid-cols-1 sm:grid-cols-2 gap-4">
              ${AP_BIO_VIDEO_STORIES.slice(0, 2)
                .map(
                  story => `
              <article class="rounded-2xl border border-white/10 bg-navy-900 p-5 flex flex-col justify-between">
                <div>
                  <div class="flex items-center justify-between gap-2 text-xs font-bold">
                    <span class="text-zinc-400">${escapeHtml(story.before)}</span>
                    <span class="px-2.5 py-0.5 rounded-full bg-emerald-400/15 text-emerald-300 font-display">${escapeHtml(story.after)}</span>
                  </div>
                  <p class="mt-3 text-sm text-zinc-200 leading-relaxed">&ldquo;${escapeHtml(story.quote)}&rdquo;</p>
                </div>
                <div class="mt-4 pt-3 border-t border-white/10 flex items-center justify-between gap-2 text-xs">
                  <span class="font-bold text-white">${escapeHtml(story.name)} <span class="text-zinc-400 font-normal">• ${escapeHtml(story.role)}</span></span>
                  <a href="../results.html#video-story-${escapeHtml(story.id)}" class="font-bold text-indigo-300 hover:text-white shrink-0">Watch &rarr;</a>
                </div>
              </article>`
                )
                .join("")}
            </div>` : ""}
          </div>
        </div>
      </div>
    </section>`;
}

/* ============================================================================
 * 1. AP BIOLOGY COMPARISON HUB (/programs/ap-biology.html)
 * ============================================================================ */

// Which cohort program is featured as "Enrolling now" at each time of year (month, day; windows wrap the new year).
// Off-season cohort pages stay live and indexed for SEO, while conversion surfaces focus strictly on the active cohort.
const AP_BIO_ENROLLMENT_WINDOWS = Object.freeze({
  september: { from: [7, 1], to: [10, 31] },
  january: { from: [11, 1], to: [2, 29] },
  spring: { from: [3, 1], to: [4, 18] },
  summer: { from: [4, 19], to: [6, 30] }
});

function apBioFeaturedKey(date) {
  const md = (date.getMonth() + 1) * 100 + date.getDate();
  for (const [key, w] of Object.entries(AP_BIO_ENROLLMENT_WINDOWS)) {
    const a = w.from[0] * 100 + w.from[1];
    const b = w.to[0] * 100 + w.to[1];
    if (a <= b ? md >= a && md <= b : md >= a || md <= b) return key;
  }
  return "september";
}

const AP_BIO_MONTH_NAMES = Object.freeze(["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"]);
const apBioDateLong = iso => new Date(iso + "T12:00:00Z").toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });
const apBioDateShort = iso => new Date(iso + "T12:00:00Z").toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });
const apBioOpensIn = key => AP_BIO_MONTH_NAMES[AP_BIO_ENROLLMENT_WINDOWS[key].from[0] - 1];

// Client-side copy of the same rule, so both the Comparison Hub and Cohort pages stay current between builds
function renderApBioFeaturedScript() {
  return `
      const AP_BIO_ENROLLMENT_WINDOWS = ${JSON.stringify(AP_BIO_ENROLLMENT_WINDOWS)};
      ${apBioFeaturedKey.toString()}
      const featuredKey = apBioFeaturedKey(new Date());`;
}

export const AP_BIO_HUB_FAQS = Object.freeze([
  {
    question: "Should we choose 1-on-1 Mentorship or a Live Group Cohort for AP Biology?",
    answer:
      "Choose 1-on-1 Mentorship if your student needs to raise a school grade right away, has a teacher who covers units out of the standard order, or needs flexible scheduling around sports and activities. Choose our Live Group Cohort if your student thrives on a steady weekly class schedule with live Q&A, graded FRQs, and bookable office hours. Students who work well on their own can start a 3-day free trial of our On-Demand Practice Course. If you are torn between 1-on-1 and the current cohort, book a consultation and we will give you a straightforward recommendation."
  },
  {
    question: "My student studies hard and memorizes every term. Why are they still losing points?",
    answer:
      "Modern AP Biology tests scientific reasoning far more than vocabulary recall. Unit tests and the May exam hand students unfamiliar experiments, graphs with 95% confidence error bars, pathway disruptions, and calculations like chi-square and water potential. Students lose points when they recognize the topic but miss what the data prove, or when their written FRQ answers miss the specific criteria graders score for Identify, Describe, Explain, and Justify prompts. We train both the underlying mechanism and how to write concise, full-credit answers."
  },
  {
    question: "Why is it better to start AP Biology support now instead of waiting until closer to the exam?",
    answer:
      "Two reasons: first, school unit exams count immediately toward your student’s high school transcript GPA, and a spring review cannot change fall or winter grades. Second, AP Biology builds cumulatively (for example, Unit 3 energetics and Unit 6 molecular genetics reappear inside Unit 7 evolution FRQs). Starting now keeps weekly study calm and manageable instead of forcing a high-stress April cramming sprint when other AP exams pile up."
  },
  {
    question: "Can we switch formats later or add 1-on-1 sessions before a big midterm?",
    answer:
      "Yes. You are never locked into a format that stops fitting. Many families enroll in a weekly Live Group Cohort and add a 10-hour 1-on-1 Focused Plan before major school exams, or move between formats as their student’s needs change."
  },
  {
    question: "Can we see how your biology mentors teach before enrolling?",
    answer:
      "Yes. Throughout the school year we host free live AP Biology webinars for parents and students. A biology mentor teaches a high-yield exam topic live, answers questions from families, and walks through how our 1-on-1 and cohort programs work."
  },
  {
    question: "Do students in live AP Biology programs also get practice questions and mock exams?",
    answer:
      "Yes. Both 1-on-1 Mentorship and Live Group Cohort students receive access to the AP Biology Vault: short unit review videos, summary sheets, stimulus-based multiple-choice sets, graded FRQs, and full-length timed mock exams."
  }
]);

/* ----------------------------------------------------------------------------
 * Hub: active-season Cohort metadata so the Comparison Hub never advertises
 * future safety-net cohorts or off-season crash-course prices.
 * -------------------------------------------------------------------------- */
const AP_BIO_HUB_COHORT_META = Object.freeze({
  september: {
    pill: "Enrolling Now • Sept Cohort",
    quickMeta: `From ${fmtUsd(AP_BIOLOGY_PRICING.cohort34.monthly)}/mo`,
    colSub: `Sept Cohort • From ${fmtUsd(AP_BIOLOGY_PRICING.cohort34.monthly)}/mo`,
    summary: "Weekly live classes with Zoey and our AP Biology faculty from September through the May exam, keeping your student ahead of every school unit test.",
    price: `From ${fmtUsd(AP_BIOLOGY_PRICING.cohort34.monthly)}`,
    priceUnit: "/mo",
    priceNote: `Or ${fmtUsd(AP_BIOLOGY_PRICING.cohort34.fullPrePay)} full 34-class course (3 × ${fmtUsd(AP_BIOLOGY_PRICING.cohort34.threePayInstallment)} or ${fmtUsd(AP_BIOLOGY_PRICING.cohort34.threeMonth)} 3-mo block)`,
    bullets: [
      "<strong>Open now:</strong> September Yearlong (34 weekly live classes)",
      "Weekly practice sets with clear feedback &amp; rubric FRQ grading",
      "Bookable mid-week Office Hours &amp; pre-test unit reviews",
      "HD class replays, full AP Bio Vault &amp; Sunday parent reports"
    ],
    tableSchedule: "September Cohort starts Sept 7; Tuesdays at 8:00 PM ET",
    tableLength: "34 weekly 1-hour live classes through the May AP exam",
    tableTuition: `From <strong>${fmtUsd(AP_BIOLOGY_PRICING.cohort34.monthly)}/mo</strong>, <strong>${fmtUsd(AP_BIOLOGY_PRICING.cohort34.threeMonth)}</strong> (3-mo), or <strong>${fmtUsd(AP_BIOLOGY_PRICING.cohort34.fullPrePay)}</strong> full course (3 &times; ${fmtUsd(AP_BIOLOGY_PRICING.cohort34.threePayInstallment)})`
  },
  january: {
    pill: "Enrolling Now • Jan Cohort",
    quickMeta: `${fmtUsd(AP_BIOLOGY_PRICING.cohort34.fullPrePay)} or 3 × ${fmtUsd(AP_BIOLOGY_PRICING.cohort34.threePayInstallment)}`,
    colSub: "Jan Cohort • 34 Live Classes",
    summary: "Twice-weekly live classes from January through the May exam: Tuesdays stay ahead of Semester 2 while Thursdays rebuild Semester 1 from the start.",
    price: fmtUsd(AP_BIOLOGY_PRICING.cohort34.fullPrePay),
    priceUnit: "full 34-class course",
    priceNote: `Or 3 monthly payments of ${fmtUsd(AP_BIOLOGY_PRICING.cohort34.threePayInstallment)} • Covers Semesters 1 & 2`,
    bullets: [
      "<strong>Open now:</strong> January Cohort (34 live classes, Tue &amp; Thu)",
      "Tuesdays stay ahead in Sem 2; Thursdays rebuild Sem 1 gaps",
      "Bookable Office Hours, 8 unit tests &amp; 3 graded mock exams",
      "Line-by-line FRQ grading, HD replays &amp; Sunday parent reports"
    ],
    tableSchedule: "January Cohort starts Jan 5; Tue &amp; Thu at 8:00 PM ET",
    tableLength: "34 live 1-hour classes (Semesters 1 &amp; 2 + May review)",
    tableTuition: `<strong>${fmtUsd(AP_BIOLOGY_PRICING.cohort34.fullPrePay)}</strong> full course, or 3 monthly payments of <strong>${fmtUsd(AP_BIOLOGY_PRICING.cohort34.threePayInstallment)}</strong>`
  },
  spring: {
    pill: "Enrolling Now • Spring Sprint",
    quickMeta: `${fmtUsd(AP_BIOLOGY_PRICING.crash10Session)} one-time`,
    colSub: `Spring Sprint • ${fmtUsd(AP_BIOLOGY_PRICING.crash10Session)}`,
    summary: "An intensive two-week April review covering all 8 AP Biology units, paired with three timed full-length mock exams and rubric FRQ feedback.",
    price: fmtUsd(AP_BIOLOGY_PRICING.crash10Session),
    priceUnit: "one-time payment",
    priceNote: "Covers all 8 live review classes, 3 full mock exams & review sheets",
    bullets: [
      "<strong>Open now:</strong> Spring Crash Course (8 live review classes)",
      "3 timed full-length AP Biology mock exams on our platform",
      "Line-by-line FRQ grading against official College Board rubrics",
      "HD class replays, unit cheat sheets &amp; Q&amp;A until exam morning"
    ],
    tableSchedule: "Spring Crash Course starts April 19; Mon, Tue, Thu &amp; Fri at 8:00 PM ET",
    tableLength: "8 live 1-hour review classes + 3 timed full-length mock exams",
    tableTuition: `<strong>${fmtUsd(AP_BIOLOGY_PRICING.crash10Session)}</strong> one-time payment`
  },
  summer: {
    pill: "Enrolling Now • Summer Prep",
    quickMeta: `${fmtUsd(AP_BIOLOGY_PRICING.summer10Session)} one-time`,
    colSub: `Summer Prep • ${fmtUsd(AP_BIOLOGY_PRICING.summer10Session)}`,
    summary: "Ten live summer classes previewing all 8 AP Biology units, lab data graphs, and FRQ writing before fall school grades count.",
    price: fmtUsd(AP_BIOLOGY_PRICING.summer10Session),
    priceUnit: "one-time payment",
    priceNote: "Covers all 10 live summer classes, graded FRQs & unit summary sheets",
    bullets: [
      "<strong>Open now:</strong> Summer Head-Start (10 live classes)",
      "Previews core concepts &amp; lab graphs across all 8 units",
      "Early FRQ writing practice with line-by-line rubric feedback",
      "HD class replays, unit summary sheets &amp; Sunday parent reports"
    ],
    tableSchedule: "Summer Head-Start starts June 22; Tue &amp; Thu at 8:00 PM ET",
    tableLength: "10 live 1-hour preview classes before fall school starts",
    tableTuition: `<strong>${fmtUsd(AP_BIOLOGY_PRICING.summer10Session)}</strong> one-time payment`
  }
});

const AP_BIO_PATH_ICONS = Object.freeze({
  "1-on-1": '<svg aria-hidden="true" class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>',
  cohort: '<svg aria-hidden="true" class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
  "practice-course": '<svg aria-hidden="true" class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="14" x="2" y="3" rx="2"/><path d="M8 21h8"/><path d="M12 17v4"/><path d="m10 7.5 4.5 2.5-4.5 2.5z"/></svg>'
});

const ICON_DASH =
  '<svg aria-hidden="true" class="w-4 h-4 shrink-0 mt-0.5 text-slate-400 dark:text-zinc-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M6 12h12"/></svg>';

function getApBioHubPaths(featuredKey) {
  const cm = AP_BIO_HUB_COHORT_META[featuredKey] || AP_BIO_HUB_COHORT_META.september;
  return [
    {
      key: "1-on-1",
      featured: false,
      live: true,
      name: "1-on-1 Mentorship",
      href: "../programs/ap-biology-1-on-1.html",
      pill: "Private 1-on-1",
      pillStyle: "brand-tint",
      quickNeed: "Needs to raise a class grade fast or match one teacher’s unit order",
      quickMeta: `From ${fmtUsd(AP_BIOLOGY_PRICING.oneOnOne.focused.price)}`,
      colSub: `Private • From ${fmtUsd(AP_BIOLOGY_PRICING.oneOnOne.focused.price)}`,
      bestFor: "Lifting a B or C quickly, or matching your school teacher’s exact test schedule",
      summary: "One dedicated AP Biology specialist works privately with your student around their upcoming unit exams, lab reports, and target May score.",
      price: fmtUsd(AP_BIOLOGY_PRICING.oneOnOne.focused.price),
      priceUnit: `for ${AP_BIOLOGY_PRICING.oneOnOne.focused.hours} hours`,
      priceNote: `Or ${AP_BIOLOGY_PRICING.oneOnOne.semester.hours} hours for ${fmtUsd(AP_BIOLOGY_PRICING.oneOnOne.semester.price)}. Plans set on a 30-minute call.`,
      bullets: [
        "Dedicated AP Biology specialist (&lt;3% mentor acceptance rate)",
        "Matched 100% to your school teacher’s unit order &amp; test dates",
        "Flexible afternoon, evening &amp; weekend scheduling",
        "Between-class portal chat, parent updates &amp; full AP Bio Vault"
      ],
      cta: "Explore 1-on-1 Mentorship",
      ctaStyle: "solid"
    },
    {
      key: "cohort",
      featured: true,
      live: true,
      name: "Live Group Cohort",
      href: "../programs/ap-biology-cohort.html",
      pill: cm.pill,
      pillStyle: "brand-solid",
      quickNeed: "Does best with a set weekly class, live Q&A, and graded FRQs",
      quickMeta: cm.quickMeta,
      colSub: cm.colSub,
      bestFor: "Staying ahead every week in a structured live class alongside motivated peers",
      summary: cm.summary,
      price: cm.price,
      priceUnit: cm.priceUnit,
      priceNote: cm.priceNote,
      bullets: cm.bullets,
      cta: "See Open Cohort &amp; Tuition",
      ctaStyle: "brand"
    },
    {
      key: "practice-course",
      featured: false,
      live: true,
      name: "On-Demand Practice Course",
      href: "../programs/ap-biology-practice-course.html",
      pill: "3-Day Free Trial",
      pillStyle: "brand-tint",
      quickNeed: "Works well on their own and wants lessons, practice and mock exams anytime",
      quickMeta: `${fmtUsd(AP_BIO_COURSE_PRICING.yearly)}/year`,
      colSub: `On-Demand • ${fmtUsd(AP_BIO_COURSE_PRICING.yearly)}/year`,
      bestFor: "Motivated students who want the full course and practice on their own schedule",
      summary: "Video lessons for all 8 units, exam-style practice, FRQs graded by our instructors, mock exams and a private community, built by Johns Hopkins experts.",
      price: fmtUsd(AP_BIO_COURSE_PRICING.yearly),
      priceUnit: "per year",
      priceNote: `Or ${fmtUsd(AP_BIO_COURSE_PRICING.monthly)}/month. Both start with a 3-day free trial.`,
      bullets: [
        "Short video lessons &amp; summary sheets for all 8 units",
        "Exam-style multiple choice built on lab data",
        "FRQs graded by our instructors against the official rubric",
        "Unit tests, mock exams &amp; an instructor-answered community"
      ],
      cta: "Start 3-Day Free Trial",
      ctaStyle: "outline"
    }
  ];
}

function getApBioCompareRows(paths, featuredKey) {
  const cm = AP_BIO_HUB_COHORT_META[featuredKey] || AP_BIO_HUB_COHORT_META.september;
  return [
    ["Ideal student", paths.map(p => p.bestFor)],
    ["Live teacher instruction", [
      { yes: true, text: "Private 1-on-1 live whiteboard coaching" },
      { yes: true, text: "Weekly live interactive classes + Office Hours" },
      { yes: false, text: "Video lessons; instructors answer questions in the community" }
    ]],
    ["Matches school unit order?", [
      { yes: true, text: "100% tailored to your teacher’s unit sequence &amp; test dates" },
      "Follows our structured AP Biology cohort syllabus (with Vault access to all 8 units)",
      "Study any unit in any order, 24/7"
    ]],
    ["Schedule &amp; start timing", [
      "Start within 48–72 hours; pick afternoons, evenings, or weekends",
      `<span data-hub-cohort-schedule>${cm.tableSchedule}</span>`,
      "Start today with a 3-day free trial, then study anytime"
    ]],
    ["Program length", [
      `${AP_BIOLOGY_PRICING.oneOnOne.focused.hours}-hour minimum, ${AP_BIOLOGY_PRICING.oneOnOne.semester.hours}-hour semester, or custom full-year plans`,
      `<span data-hub-cohort-length>${cm.tableLength}</span>`,
      "All 8 units of videos, drills &amp; full-length mock exams"
    ]],
    ["FRQ &amp; homework feedback", [
      "Live line-by-line FRQ coaching + mid-week portal chat",
      "Instructor-graded FRQs, weekly practice feedback &amp; Office Hours",
      "Instructor-graded FRQs against the official rubric"
    ]],
    ["Parent visibility", [
      "Regular written progress updates &amp; syllabus check-ins",
      "Weekly parent progress report (attendance, quiz scores &amp; focus areas)",
      "Progress tracking: lessons done &amp; scores by topic"
    ]],
    ["AP Biology Vault", [
      { yes: true, text: "Included (videos, notes, drills &amp; mocks)" },
      { yes: true, text: "Included (videos, notes, drills &amp; mocks)" },
      { yes: true, text: "Included (the full course library)" }
    ]],
    ["Public website tuition", [
      `<strong>${fmtUsd(AP_BIOLOGY_PRICING.oneOnOne.focused.price)}</strong> (${AP_BIOLOGY_PRICING.oneOnOne.focused.hours} hours) or a custom plan`,
      `<span data-hub-cohort-tuition>${cm.tableTuition}</span>`,
      `<strong>${fmtUsd(AP_BIO_COURSE_PRICING.yearly)}</strong>/year or ${fmtUsd(AP_BIO_COURSE_PRICING.monthly)}/month, with a 3-day free trial`
    ]]
  ];
}

const AP_BIO_EXAM_TRAPS = Object.freeze([
  {
    stat: "60 MCQs • 90 Min",
    title: "Unfamiliar Lab & Graph Stimuli",
    copy: "Questions rarely ask for textbook definitions. Students must read new inhibitor curves, 95% confidence error bars, and experimental controls under time pressure."
  },
  {
    stat: "6 FRQs • 50% of Score",
    title: "Strict College Board Rubric Verbs",
    copy: "Knowing the biology is only half the battle. Students lose points when they summarize instead of hitting the exact scoring criteria for Identify, Describe, Explain, and Justify."
  },
  {
    stat: "Units 1–8 Connected",
    title: "Multi-Unit Mechanism Chains",
    copy: "A single free-response problem can trace a Unit 6 DNA mutation to Unit 1 protein folding, Unit 4 membrane signaling, and Unit 7 evolutionary fitness."
  }
]);

function renderApBioStudentResults() {
  return `
    <section aria-labelledby="ap-bio-results-heading" class="ap-dark-band bg-navy-950 text-white section-space-major border-y border-white/10">
      <div class="max-w-7xl mx-auto px-6">
        <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div class="max-w-2xl">
            <span class="inline-block text-xs font-extrabold uppercase tracking-widest text-brand font-display">Verified Student &amp; Parent Stories</span>
            <h2 id="ap-bio-results-heading" class="mt-2 text-2xl sm:text-4xl font-black font-display tracking-tight text-white">Hear It Directly From AP Biology Families</h2>
            <p class="mt-3 text-base sm:text-lg text-zinc-300 leading-relaxed">Watch how students moved from feeling buried by AP Biology chapters to earning As in school and 5s in May.</p>
          </div>
          <a href="../results.html" class="shrink-0 text-sm font-bold text-brand hover:text-white inline-flex items-center gap-1.5 transition-colors">
            <span>See all student results</span><span aria-hidden="true">&rarr;</span>
          </a>
        </div>

        <ul role="list" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          ${AP_BIO_VIDEO_STORIES.map(
            story => {
              const isHq = story.thumbQuality === "hqdefault";
              const w = isHq ? 480 : 1280;
              const h = isHq ? 360 : 720;
              return `
          <li class="rounded-2xl border border-white/10 bg-navy-900 overflow-hidden flex flex-col">
            <a href="../results.html#video-story-${escapeHtml(story.id)}" class="group relative block aspect-video bg-navy-950 overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand">
              <img src="https://i.ytimg.com/vi/${escapeHtml(story.youtubeId)}/${escapeHtml(story.thumbQuality)}.jpg" data-yt-fallback="https://i.ytimg.com/vi/${escapeHtml(story.youtubeId)}/hqdefault.jpg" alt="" width="${w}" height="${h}" loading="lazy" decoding="async" class="block w-full h-full object-cover ${isHq ? "scale-[1.04] " : ""}opacity-95 group-hover:scale-[1.02] transition-transform duration-300" />
              <span class="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-navy-950/85 via-navy-950/35 to-transparent pointer-events-none" aria-hidden="true"></span>
              <span class="absolute left-3 bottom-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-navy-950/85 border border-white/15 backdrop-blur-sm text-[11px] font-bold font-display text-white group-hover:border-brand/60 transition-colors" aria-hidden="true">
                <span class="w-4 h-4 rounded-full bg-brand text-navy-950 flex items-center justify-center shrink-0">
                  <svg class="w-2.5 h-2.5 ml-px fill-current" viewBox="0 0 24 24"><polygon points="6 4 19 12 6 20 6 4"/></svg>
                </span>
                <span>Watch story</span>
              </span>
              <span class="visually-hidden">Watch the video story from ${escapeHtml(story.name)}</span>
            </a>
            <div class="p-5 flex flex-col flex-1">
              <span class="self-start px-2.5 py-0.5 rounded-full bg-success/15 text-success text-xs font-bold font-display">${escapeHtml(story.after)}</span>
              <blockquote class="mt-3 text-sm text-zinc-200 leading-relaxed">&ldquo;${escapeHtml(story.quote)}&rdquo;</blockquote>
              <p class="mt-auto pt-4 border-t border-white/10 text-xs text-zinc-400"><span class="font-bold text-white">${escapeHtml(story.name)}</span> &middot; ${escapeHtml(story.role)}</p>
            </div>
          </li>`;
            }
          ).join("")}
        </ul>
      </div>
    </section>`;
}

function renderApBioPathCard(path) {
  const pillClass =
    path.pillStyle === "brand-solid"
      ? "bg-brand text-white dark:text-navy-950"
      : path.pillStyle === "brand-tint"
        ? "bg-brand/10 text-brand border border-brand/20"
        : "bg-slate-100 dark:bg-white/10 text-slate-600 dark:text-zinc-300";

  const ctaClass =
    path.ctaStyle === "brand"
      ? "bg-brand hover:opacity-95 text-white dark:text-navy-950 font-black font-display"
      : path.ctaStyle === "solid"
        ? "bg-slate-950 text-white dark:bg-white dark:text-navy-950 hover:opacity-90 font-black font-display"
        : "border border-slate-300 dark:border-white/15 bg-slate-50 hover:bg-slate-100 dark:bg-navy-950 dark:hover:bg-navy-800 text-slate-900 dark:text-white font-bold";

  const isCohort = path.key === "cohort";
  return `
            <article id="path-${path.key}" class="ap-path-card ${path.featured ? "ap-path-card-featured " : ""}scroll-mt-24">
              <header class="flex items-center justify-between gap-3">
                <span class="ap-path-icon">${AP_BIO_PATH_ICONS[path.key]}</span>
                <span${isCohort ? " data-hub-cohort-pill" : ""} class="px-3 py-1 rounded-full ${pillClass} text-xs font-extrabold font-display tracking-wide">${path.pill}</span>
              </header>

              <div>
                <h3 class="text-xl sm:text-2xl font-black font-display text-slate-950 dark:text-white">${path.name}</h3>
                <p class="mt-2 text-sm font-semibold text-slate-800 dark:text-zinc-100 leading-snug"><span class="text-brand font-bold">Best for:</span> ${path.bestFor}</p>
                <p${isCohort ? " data-hub-cohort-summary" : ""} class="mt-2.5 text-sm text-slate-600 dark:text-zinc-300 leading-relaxed">${path.summary}</p>
              </div>

              <div class="rounded-2xl border ${path.featured ? "border-brand/30 bg-brand/[0.04] dark:bg-brand/10" : "border-slate-200/90 dark:border-white/10 bg-slate-50 dark:bg-navy-950"} px-4 py-3.5">
                <p class="text-[11px] font-extrabold uppercase tracking-widest ${path.featured ? "text-brand" : "text-slate-500 dark:text-zinc-400"} font-display">Public Tuition</p>
                <p class="mt-1 flex flex-wrap items-baseline gap-x-1.5 text-slate-950 dark:text-white">
                  <span${isCohort ? " data-hub-cohort-price" : ""} class="text-2xl sm:text-[1.65rem] font-black font-display tabular-nums">${path.price}</span>${path.priceUnit ? `<span${isCohort ? " data-hub-cohort-unit" : ""} class="text-sm font-semibold text-slate-600 dark:text-zinc-300">${path.priceUnit}</span>` : ""}
                </p>
                <p${isCohort ? " data-hub-cohort-note" : ""} class="mt-1 text-xs text-slate-500 dark:text-zinc-400 leading-snug">${path.priceNote}</p>
              </div>

              <ul${isCohort ? " data-hub-cohort-bullets" : ""} role="list" class="space-y-2.5 text-sm text-slate-700 dark:text-zinc-200">
                ${path.bullets.map(b => `<li class="flex items-start gap-2.5">${ICON_CHECK}<span>${b}</span></li>`).join("\n                ")}
              </ul>

              <footer>
                <a href="${path.href}" class="w-full min-h-[48px] px-5 py-3 rounded-full ${ctaClass} text-sm inline-flex items-center justify-center gap-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2">
                  <span>${path.cta}</span>${ICON_ARROW}
                </a>
              </footer>
            </article>`;
}

function renderApBioCompareCell(cell) {
  if (typeof cell === "string") return cell;
  return `<span class="flex items-start gap-2">${cell.yes ? ICON_CHECK : ICON_DASH}<span>${cell.text}</span></span>`;
}

function renderApBioCompareTable(paths, compareRows) {
  return `
        <div class="mt-12 sm:mt-16">
          <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6">
            <div class="max-w-2xl">
              <span class="inline-block text-xs font-extrabold uppercase tracking-widest text-brand font-display">Side-by-Side Matrix</span>
              <h3 id="ap-bio-compare-heading" class="mt-1.5 text-xl sm:text-3xl font-black font-display tracking-tight text-slate-950 dark:text-white">Compare Every Detail at a Glance</h3>
              <p class="mt-2 text-sm sm:text-base text-slate-600 dark:text-zinc-300 leading-relaxed">Live teacher time, school syllabus alignment, parent reporting, and tuition side by side.</p>
            </div>
            <p class="lg:hidden shrink-0 whitespace-nowrap text-xs font-semibold text-slate-500 dark:text-zinc-400" aria-hidden="true">Swipe sideways to compare &rarr;</p>
          </div>

          <div tabindex="0" role="region" aria-labelledby="ap-bio-compare-heading" class="ap-table-region rounded-3xl border border-slate-200/90 dark:border-white/10 bg-white dark:bg-navy-900 shadow-sm">
            <table class="ap-compare-table text-left text-sm">
              <caption class="visually-hidden">Comparison of AP Biology 1-on-1 Mentorship, Live Group Cohort, and On-Demand Practice Course</caption>
              <thead>
                <tr>
                  <td class="ap-compare-corner">
                    <span class="text-[11px] font-extrabold uppercase tracking-widest text-slate-500 dark:text-zinc-400 font-display">What Matters Most</span>
                  </td>
                  ${paths.map(p => `<th scope="col">
                    <span class="flex items-center gap-2.5">
                      <span class="ap-path-icon ap-path-icon-sm">${AP_BIO_PATH_ICONS[p.key]}</span>
                      <span class="min-w-0">
                        <span class="block font-black font-display text-[15px] leading-tight text-slate-950 dark:text-white">${p.name}</span>
                        <span${p.key === "cohort" ? " data-hub-cohort-colsub" : ""} class="block mt-0.5 text-xs font-semibold ${p.featured ? "text-brand" : "text-slate-500 dark:text-zinc-400"}">${p.colSub}</span>
                      </span>
                    </span>
                  </th>`).join("\n                  ")}
                </tr>
              </thead>
              <tbody>
                ${compareRows.map(([label, cells]) => `<tr>
                  <th scope="row">${label}</th>
                  ${cells.map(c => `<td>${renderApBioCompareCell(c)}</td>`).join("")}
                </tr>`).join("\n                ")}
              </tbody>
              <tfoot>
                <tr>
                  <td class="ap-compare-corner">
                    <span class="text-xs font-bold text-slate-500 dark:text-zinc-400">Next step</span>
                  </td>
                  ${paths.map(p => `<td>
                    <a href="${p.href}" class="inline-flex items-center gap-1.5 font-bold ${p.live ? "text-brand" : "text-slate-700 dark:text-zinc-200"} hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand rounded">
                      <span>${p.cta}</span><span aria-hidden="true">&rarr;</span>
                    </a>
                  </td>`).join("")}
                </tr>
              </tfoot>
            </table>
          </div>
        </div>`;
}

export function renderApBiologyHubPage() {
  const featuredKey = apBioFeaturedKey(new Date());
  const hubPaths = getApBioHubPaths(featuredKey);
  const compareRows = getApBioCompareRows(hubPaths, featuredKey);
  const title = "AP Biology Tutoring, Cohorts & Exam Prep";
  const description =
    "98% of our AP students score a 4 or 5 (77% score a 5). Compare 1-on-1 AP Biology tutoring, live weekly cohorts, and our on-demand course side by side.";

  const jsonLd = buildCoursePageGraph({
    routePath: "programs/ap-biology.html",
    breadcrumb: ["Programs", "AP Prep", "AP Biology"],
    title: "AP Biology Tutoring, Live Cohorts & Exam Prep",
    description,
    courseCode: "AP-BIO",
    teaches: AP_BIOLOGY_UNITS.map(u => `${u.unit}: ${u.title}`),
    formats: ["1-on-1 Mentorship", "Live Group Cohort", "On-Demand Practice Course"],
    instructorIds: ["https://masteryourcourses.com/#mentor-zoey", "https://masteryourcourses.com/#mentor-sherri-sadr"],
    faqs: AP_BIO_HUB_FAQS
  });

  const bodyHtml = `
    <!-- 1. AP Biology Hub Hero (outcome headline + 30-second Fit Finder) -->
    <section class="surface-hero surface-full-bleed relative overflow-hidden pt-10 pb-14 sm:pt-14 sm:pb-20 lg:pt-16 lg:pb-24 border-b border-slate-200/90 dark:border-white/10">
      <div class="max-w-7xl mx-auto px-6">
        ${renderBreadcrumb([
          ["Programs", "../programs/index.html"],
          ["AP Prep", "../programs/ap-prep.html"],
          ["AP Biology", ""]
        ])}

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 xl:gap-14 items-start lg:items-center">
          <div class="lg:col-span-7">
            <span class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand/10 border border-brand/20 text-brand text-xs font-extrabold uppercase tracking-widest font-display mb-4">
              AP Biology • Units 1–8, Lab Graphs &amp; All 6 FRQs
            </span>

            <h1 id="main-heading" tabindex="-1" class="text-3xl sm:text-5xl lg:text-[3.35rem] font-black font-display tracking-tight leading-[1.08] text-slate-950 dark:text-white">
              Earn an A in Class and a <span class="text-brand">5 on AP Biology</span>
            </h1>

            <p class="mt-5 text-base sm:text-xl text-slate-600 dark:text-zinc-300 leading-relaxed max-w-2xl">
              AP Biology rewards scientific reasoning, not flashcards. Whether your student needs to lift a class grade before the next unit test or wants structured weekly classes through May, compare our three ways to learn below.
            </p>

            <div class="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
              <a href="#ap-delivery-paths" class="min-h-[48px] px-7 py-3.5 rounded-full bg-brand hover:opacity-95 text-white dark:text-navy-950 font-black font-display text-sm sm:text-base inline-flex items-center justify-center gap-2 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2">
                <span>Compare the 3 Options</span>${ICON_ARROW}
              </a>
              <button type="button" data-open-consultation class="min-h-[48px] px-6 py-3.5 rounded-full border border-slate-300 dark:border-white/15 bg-white dark:bg-navy-900 hover:bg-slate-100 dark:hover:bg-navy-800 text-slate-900 dark:text-white font-bold text-sm sm:text-base inline-flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand">
                Not Sure? Book a Consultation
              </button>
            </div>

            <dl class="mt-10 pt-8 border-t border-slate-200/90 dark:border-white/10 grid grid-cols-3 max-w-2xl divide-x divide-slate-200 dark:divide-white/10">
              <div class="pr-4 flex flex-col-reverse justify-end gap-1">
                <dt class="text-xs sm:text-sm text-slate-600 dark:text-zinc-300 leading-snug">Of our AP students scored a 4 or 5</dt>
                <dd class="text-2xl sm:text-3xl font-black font-display text-success tabular-nums">98%</dd>
              </div>
              <div class="px-4 sm:px-6 flex flex-col-reverse justify-end gap-1">
                <dt class="text-xs sm:text-sm text-slate-600 dark:text-zinc-300 leading-snug">Scored a 5 (vs. ~16% nationally)</dt>
                <dd class="text-2xl sm:text-3xl font-black font-display text-slate-950 dark:text-white tabular-nums">77%</dd>
              </div>
              <div class="pl-4 sm:pl-6 flex flex-col-reverse justify-end gap-1">
                <dt class="text-xs sm:text-sm text-slate-600 dark:text-zinc-300 leading-snug">Students taught across our programs</dt>
                <dd class="text-2xl sm:text-3xl font-black font-display text-slate-950 dark:text-white tabular-nums">1,200+</dd>
              </div>
            </dl>
          </div>

          <aside aria-labelledby="ap-fit-heading" class="lg:col-span-5">
            <div class="rounded-3xl border border-slate-200/90 dark:border-white/10 bg-slate-50/90 dark:bg-navy-900 p-6 sm:p-7 shadow-[0_1px_2px_rgb(15_23_42/0.04),0_20px_44px_-28px_rgb(15_23_42/0.22)]">
              <div class="flex items-center justify-between gap-2">
                <p class="text-xs font-extrabold uppercase tracking-widest text-brand font-display">30-Second Fit Finder</p>
                <span class="px-2.5 py-0.5 rounded-full bg-success/10 text-success text-[11px] font-bold font-display">3 Formats</span>
              </div>
              <h2 id="ap-fit-heading" class="mt-2 text-lg sm:text-xl font-black font-display text-slate-950 dark:text-white">Start with where your student is today</h2>

              <ul role="list" class="mt-4 space-y-2.5">
                ${hubPaths.map(
                  path => `<li>
                  <a href="#path-${path.key}" class="group flex items-start gap-3.5 rounded-2xl border ${path.featured ? "border-brand/40 bg-white dark:bg-navy-950" : "border-slate-200/90 dark:border-white/10 bg-white dark:bg-navy-950"} hover:border-brand p-3.5 sm:p-4 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand">
                    <span class="ap-path-icon ap-path-icon-sm mt-0.5">${AP_BIO_PATH_ICONS[path.key]}</span>
                    <span class="flex-1 min-w-0">
                      <span class="block text-xs sm:text-[13px] font-medium text-slate-600 dark:text-zinc-300 leading-snug">${path.quickNeed}</span>
                      <span class="mt-1 flex flex-wrap items-baseline justify-between gap-x-2 gap-y-0.5">
                        <span class="text-sm sm:text-base font-black font-display text-slate-950 dark:text-white group-hover:text-brand transition-colors">${path.name}</span>
                        <span class="text-xs font-bold ${path.live ? "text-brand" : "text-slate-500 dark:text-zinc-400"} tabular-nums"><span${path.key === "cohort" ? " data-hub-cohort-quick" : ""}>${path.quickMeta}</span> &darr;</span>
                      </span>
                    </span>
                  </a>
                </li>`
                ).join("\n                ")}
              </ul>

              <p class="mt-4 pt-4 border-t border-slate-200/80 dark:border-white/10 text-xs text-slate-600 dark:text-zinc-300 leading-relaxed flex flex-wrap items-center justify-between gap-2">
                <span>Torn between 1-on-1 and a weekly cohort?</span>
                <button type="button" data-open-consultation class="font-bold text-brand hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand rounded">Ask an advisor &rarr;</button>
              </p>
            </div>
          </aside>
        </div>
      </div>
    </section>

    <!-- 2. Three Ways to Master AP Biology (#ap-delivery-paths) + Side-by-Side Comparison -->
    <section aria-labelledby="paths-heading" class="surface-mist surface-full-bleed section-space-major border-b border-slate-200/90 dark:border-white/10">
      <div class="max-w-7xl mx-auto px-6">
        <div id="ap-delivery-paths" class="scroll-mt-24">
          <div class="max-w-3xl mb-10">
            <span class="inline-block text-xs font-extrabold uppercase tracking-widest text-brand font-display">Compare Formats &amp; Tuition</span>
            <h2 id="paths-heading" class="mt-2 text-2xl sm:text-4xl font-black font-display tracking-tight text-slate-950 dark:text-white">
              Three Ways to Master AP Biology
            </h2>
            <p class="mt-3 text-base sm:text-lg text-slate-600 dark:text-zinc-300 leading-relaxed">
              Every path uses the same College Board-aligned curriculum, exam-style lab questions, and FRQ scoring rubrics. Choose how much live instruction and schedule flexibility your student needs.
            </p>
          </div>

          <div class="ap-paths-grid max-w-2xl lg:max-w-none mx-auto">
            ${hubPaths.map(renderApBioPathCard).join("")}
          </div>
        </div>

        ${renderApBioCompareTable(hubPaths, compareRows)}

        <!-- Free Live Webinar Callout (webinars are a Phase 3 free resource) -->
        <div data-phase="3" class="mt-8 rounded-2xl border border-slate-200/90 dark:border-white/10 bg-white dark:bg-navy-900 p-5 sm:px-6 sm:py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-sm">
          <div class="flex items-start gap-3.5">
            <span class="ap-path-icon ap-path-icon-sm mt-0.5">
              <svg aria-hidden="true" class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="23 7 16 12 23 17 23 7"/><rect width="15" height="14" x="1" y="5" rx="2"/></svg>
            </span>
            <p class="text-sm text-slate-600 dark:text-zinc-300 leading-relaxed">
              <strong class="font-bold text-slate-950 dark:text-white">Want to see our biology mentors teach before enrolling?</strong> Join a free live AP Biology webinar for parents and students, where we teach an exam topic live, answer questions, and walk through each program.
            </p>
          </div>
          <a href="../workshops/index.html" class="shrink-0 min-h-[42px] px-4 py-2 rounded-full border border-brand/30 bg-brand/[0.06] hover:bg-brand/10 text-sm font-bold text-brand inline-flex items-center justify-center gap-1.5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand">
            <span>Register for Free Webinar</span>
            <span aria-hidden="true">&rarr;</span>
          </a>
        </div>
      </div>
    </section>

    <!-- 3. Why Smart Memorizers Lose Points + All 8 AP Biology Units -->
    <section aria-labelledby="units-heading" class="surface-indigo surface-full-bleed section-space-major border-b border-slate-200/90 dark:border-white/10">
      <div class="max-w-7xl mx-auto px-6">
        <div class="max-w-3xl mb-10">
          <span class="inline-block text-xs font-extrabold uppercase tracking-widest text-brand font-display">What the Exam Actually Tests</span>
          <h2 id="units-heading" class="mt-2 text-2xl sm:text-4xl font-black font-display tracking-tight text-slate-950 dark:text-white">
            Built for How AP Biology Is Graded Today
          </h2>
          <p class="mt-3 text-base sm:text-lg text-slate-600 dark:text-zinc-300 leading-relaxed">
            Hardworking students often study hours of flashcards and still get stuck in the B range because AP Biology tests experimental reasoning across all 8 units. Here is what we train every week.
          </p>
        </div>

        <!-- 3 High-Impact AP Biology Exam Skill Pillars -->
        <ul role="list" class="grid grid-cols-1 md:grid-cols-3 gap-5 mb-10">
          ${AP_BIO_EXAM_TRAPS.map(
            trap => `
          <li class="rounded-3xl border border-slate-200/90 dark:border-white/10 bg-white dark:bg-navy-900 p-6 shadow-sm">
            <span class="inline-block px-2.5 py-1 rounded-full bg-brand/10 text-brand text-xs font-extrabold font-display tracking-wide">${escapeHtml(trap.stat)}</span>
            <h3 class="mt-3.5 text-lg font-black font-display text-slate-950 dark:text-white">${escapeHtml(trap.title)}</h3>
            <p class="mt-2 text-sm text-slate-600 dark:text-zinc-300 leading-relaxed">${escapeHtml(trap.copy)}</p>
          </li>`
          ).join("")}
        </ul>

        <!-- All 8 Official College Board Units -->
        <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-5">
          <h3 class="text-lg sm:text-xl font-black font-display text-slate-950 dark:text-white">All 8 College Board Units &amp; Exam Weightings</h3>
          <p class="text-xs sm:text-sm font-semibold text-slate-500 dark:text-zinc-400">Covered in 1-on-1, Live Group Cohorts, and the Vault</p>
        </div>

        <ul role="list" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          ${AP_BIOLOGY_UNITS.map(
            u => `
          <li class="rounded-2xl border border-slate-200/90 dark:border-white/10 bg-white dark:bg-navy-900 p-5 flex flex-col justify-between">
            <div>
              <div class="flex items-center justify-between gap-2 text-xs font-bold">
                <span class="text-brand font-display font-extrabold uppercase tracking-wider">${escapeHtml(u.unit)}</span>
                <span class="px-2.5 py-0.5 rounded-full bg-slate-100 dark:bg-navy-800 text-slate-600 dark:text-zinc-300 tabular-nums">${escapeHtml(u.weight)}</span>
              </div>
              <h4 class="mt-2.5 text-base font-black font-display text-slate-950 dark:text-white">${escapeHtml(u.title)}</h4>
              <p class="mt-1.5 text-xs sm:text-sm text-slate-600 dark:text-zinc-300 leading-relaxed">${escapeHtml(u.summary)}</p>
            </div>
          </li>`
          ).join("")}
        </ul>
      </div>
    </section>

    <!-- 4. Student Results (verbatim video stories, shared with the Results page) -->
    ${renderApBioStudentResults()}

    <!-- 5. AP Biology FAQs & Closing CTA -->
    <section aria-labelledby="ap-bio-hub-faq-heading" class="surface-hero surface-full-bleed section-space-major">
      <div class="max-w-7xl mx-auto px-6">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div class="lg:col-span-4 lg:sticky lg:top-28">
            <span class="inline-block text-xs font-extrabold uppercase tracking-widest text-brand font-display">Parent &amp; Student FAQ</span>
            <h2 id="ap-bio-hub-faq-heading" class="mt-2 text-2xl sm:text-3xl font-black font-display text-slate-950 dark:text-white">
              Questions Families Ask Before Choosing
            </h2>
            <p class="mt-3 text-sm sm:text-base text-slate-600 dark:text-zinc-300 leading-relaxed">
              Have a question about your school’s specific AP Biology syllabus or test dates? <a href="../contact.html" class="font-semibold text-brand hover:underline">Message our academic team</a> and an advisor will reply within one business day.
            </p>
          </div>
          <div class="lg:col-span-8 space-y-3">
            ${AP_BIO_HUB_FAQS.map(
              (f, i) => `
            <details class="ap-faq-item"${i === 0 ? " open" : ""}>
              <summary>${escapeHtml(f.question)}</summary>
              <div class="ap-faq-body text-sm sm:text-[15px] text-slate-600 dark:text-zinc-300 leading-relaxed">
                <p>${escapeHtml(f.answer)}</p>
              </div>
            </details>`
            ).join("")}
          </div>
        </div>

        <div class="ap-dark-band mt-16 sm:mt-20 rounded-[2rem] border border-white/10 bg-navy-950 text-white px-7 py-10 sm:px-12 sm:py-14 text-center shadow-xl">
          <span class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-brand text-xs font-extrabold uppercase tracking-widest font-display">
            15-Minute Academic Consultation
          </span>
          <h2 class="mt-4 text-2xl sm:text-4xl font-black font-display text-white">Want Honest Advice on Which Format Fits Best?</h2>
          <p class="mt-3 text-base sm:text-lg text-zinc-300 max-w-2xl mx-auto leading-relaxed">
            Tell us your student’s current AP Biology grade, how fast their school class is moving, and their goal for May. We will recommend the clearest path, whether that is 1-on-1 mentorship or an upcoming cohort.
          </p>
          <div class="mt-7 flex flex-col sm:flex-row items-center justify-center gap-3.5">
            <button type="button" data-open-consultation class="w-full sm:w-auto min-h-[48px] px-7 py-3.5 rounded-full bg-brand hover:opacity-95 text-navy-950 font-black font-display text-base inline-flex items-center justify-center gap-2 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-navy-950">
              <span>Book a Consultation</span>${ICON_ARROW}
            </button>
            <a href="../programs/ap-biology-cohort.html" class="w-full sm:w-auto min-h-[48px] px-6 py-3.5 rounded-full border border-white/15 bg-white/5 hover:bg-white/10 text-zinc-100 font-bold text-base inline-flex items-center justify-center gap-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand">
              <span>Explore Live Group Cohorts</span>
            </a>
            <a href="../programs/ap-biology-1-on-1.html" class="w-full sm:w-auto min-h-[48px] px-6 py-3.5 rounded-full border border-white/15 bg-white/5 hover:bg-white/10 text-zinc-100 font-bold text-base inline-flex items-center justify-center gap-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand">
              <span>Explore 1-on-1 Mentorship</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  `;

  const hubCohortClientMap = Object.fromEntries(
    Object.entries(AP_BIO_HUB_COHORT_META).map(([k, v]) => [
      k,
      {
        pill: v.pill,
        quickMeta: v.quickMeta,
        colSub: v.colSub,
        summary: v.summary,
        price: v.price,
        priceUnit: v.priceUnit,
        priceNote: v.priceNote,
        bulletsHtml: v.bullets.map(b => `<li class="flex items-start gap-2.5">${ICON_CHECK}<span>${b}</span></li>`).join(""),
        tableSchedule: v.tableSchedule,
        tableLength: v.tableLength,
        tableTuition: v.tableTuition
      }
    ])
  );

  const extraBodyScripts = `
  <script>
    (function () {
      document.querySelectorAll("[data-open-consultation]").forEach(btn => {
        btn.addEventListener("click", () => {
          if (typeof window.openConsultationModal === "function") window.openConsultationModal();
        });
      });
      document.querySelectorAll("img[data-yt-fallback]").forEach(img => {
        const swap = () => {
          if (img.dataset.ytFallback && img.src !== img.dataset.ytFallback) img.src = img.dataset.ytFallback;
        };
        img.addEventListener("load", () => { if (img.naturalWidth <= 120) swap(); }, { once: true });
        img.addEventListener("error", swap, { once: true });
        if (img.complete && img.naturalWidth > 0 && img.naturalWidth <= 120) swap();
      });

      // Keep the Live Group Cohort column focused strictly on the active enrollment window${renderApBioFeaturedScript()}
      const HUB_COHORT = ${JSON.stringify(hubCohortClientMap)};
      const cm = HUB_COHORT[featuredKey];
      if (cm) {
        const setText = (sel, val) => document.querySelectorAll(sel).forEach(el => { el.textContent = val; });
        const setHtml = (sel, val) => document.querySelectorAll(sel).forEach(el => { el.innerHTML = val; });
        setText("[data-hub-cohort-pill]", cm.pill);
        setText("[data-hub-cohort-quick]", cm.quickMeta);
        setText("[data-hub-cohort-colsub]", cm.colSub);
        setText("[data-hub-cohort-summary]", cm.summary);
        setText("[data-hub-cohort-price]", cm.price);
        setText("[data-hub-cohort-unit]", cm.priceUnit);
        setText("[data-hub-cohort-note]", cm.priceNote);
        setHtml("[data-hub-cohort-bullets]", cm.bulletsHtml);
        setHtml("[data-hub-cohort-schedule]", cm.tableSchedule);
        setHtml("[data-hub-cohort-length]", cm.tableLength);
        setHtml("[data-hub-cohort-tuition]", cm.tableTuition);
      }
    })();
  </script>`;

  return renderSharedShell({
    consult: { course: "ap-biology" },
    prefix: "../",
    title,
    description,
    canonicalPath: "programs/ap-biology.html",
    noindex: false,
    jsonLd,
    extraHeadCss: renderSharedApBioStyles(),
    bodyHtml,
    extraBodyScripts
  });
}

/* ============================================================================
 * 2. AP BIOLOGY LIVE GROUP COHORTS (/programs/ap-biology-cohort.html)
 * ============================================================================ */

/* ----------------------------------------------------------------------------
 * Cohort page: one Master Your Courses program explained once,
 * then four start dates. Start dates below are placeholders until the 2027 calendar is set.
 * -------------------------------------------------------------------------- */

const JANUARY_TRACK_SESSIONS = Object.freeze([
  {
    week: 1,
    tue: {
      title: "Unit 6: Gene Regulation",
      summary: "Regulation of gene expression in prokaryotes and eukaryotes, plus cell specialization.",
      covered: ["Operons & Eukaryotic Gene Regulation", "Cell Specialization & Transcription Factors", "CED Alignment: 6.5, 6.6"]
    },
    thu: {
      title: "Science Practices & Experimental Design",
      summary: "Core AP Biology data analysis, error-bar graphing, controls, and the 4 Big Ideas.",
      covered: ["Graphing & 95% CI Error Bars", "Experimental Design & Controls", "Null Hypothesis & Chi-Square Intro"]
    }
  },
  {
    week: 2,
    tue: {
      title: "Unit 6: Mutations & Biotech",
      summary: "Genetic mutations and modern biotechnology lab techniques tested on AP lab prompts.",
      covered: ["Point & Frameshift Mutations", "PCR, Gel Electrophoresis & Transformation", "CED Alignment: 6.7, 6.8"]
    },
    thu: {
      title: "Unit 1: Atomic Structure & Bonding",
      summary: "Properties of water, hydrogen bonding, and the chemical foundations of life.",
      covered: ["Polarity & Hydrogen Bonding", "Cohesion, Adhesion, Specific Heat & pH", "CED Alignment: 1.1, 1.2"]
    }
  },
  {
    week: 3,
    tue: {
      title: "Unit 5: Mendelian Genetics",
      summary: "Meiosis, chromosomal genetic diversity, and Mendelian inheritance probability.",
      covered: ["Meiosis & Crossing Over", "Segregation & Independent Assortment", "CED Alignment: 5.1 to 5.3"]
    },
    thu: {
      title: "Unit 1: Macromolecules",
      summary: "Structure and function of biological macromolecules and monomer-to-polymer reactions.",
      covered: ["Hydrolysis & Dehydration Synthesis", "Carbohydrates, Lipids, Proteins & Nucleic Acids", "CED Alignment: 1.3 to 1.7"]
    }
  },
  {
    week: 4,
    tue: {
      title: "Unit 5: Non-Mendelian Genetics",
      summary: "Complex inheritance patterns, sex-linked traits, and pedigree deduction.",
      covered: ["Incomplete Dominance, Codominance & Epistasis", "Sex-Linked Traits & Pedigree Analysis", "CED Alignment: 5.4"]
    },
    thu: {
      title: "Unit 2: Cell Structure & Function",
      summary: "Subcellular organelles and surface-area-to-volume ratio calculations.",
      covered: ["Prokaryotic vs. Eukaryotic Organelles", "Surface Area-to-Volume (SA:V) Ratios", "CED Alignment: 2.1, 2.2"]
    }
  },
  {
    week: 5,
    tue: {
      title: "Unit 5: Environmental Effects & Linkage",
      summary: "Phenotypic plasticity, chromosomal inheritance, and recombination gene mapping.",
      covered: ["Environmental Effects on Phenotype", "Linked Genes & Recombination Mapping", "CED Alignment: 5.5, 5.6"]
    },
    thu: {
      title: "Unit 2: Compartmentalization",
      summary: "Intracellular membranes, metabolic efficiency, and evidence for endosymbiotic theory.",
      covered: ["Cell Compartmentalization & Gradients", "Endosymbiotic Theory Evidence", "CED Alignment: 2.10, 2.11"]
    }
  },
  {
    week: 6,
    tue: {
      title: "Unit 7: Natural Selection",
      summary: "Evolutionary fitness, selective pressures, and natural vs. artificial selection graphs.",
      covered: ["Natural & Artificial Selection", "Selective Pressures & Evolutionary Fitness", "CED Alignment: 7.1 to 7.3"]
    },
    thu: {
      title: "Unit 2: Membrane Transport",
      summary: "Selective permeability, water potential math, tonicity lab graphs, and transport.",
      covered: ["Passive, Active & Bulk Transport", "Water Potential, Tonicity & Osmoregulation", "CED Alignment: 2.3 to 2.9"]
    }
  },
  {
    week: 7,
    tue: {
      title: "Unit 7: Population Genetics",
      summary: "Genetic drift, gene flow, bottlenecks, and Hardy-Weinberg equilibrium calculations.",
      covered: ["Genetic Drift, Bottlenecks & Gene Flow", "Hardy-Weinberg Equations & Conditions", "CED Alignment: 7.4, 7.5"]
    },
    thu: {
      title: "Unit 3: Enzymes & Cellular Energy",
      summary: "Enzyme catalysis, competitive vs. allosteric inhibition, and coupled ATP reactions.",
      covered: ["Enzyme Structure & Inhibition Curves", "ATP Coupling & Free Energy", "CED Alignment: 3.1 to 3.4"]
    }
  },
  {
    week: 8,
    tue: {
      title: "Unit 7: Speciation & Phylogeny",
      summary: "Reading and building cladograms, phylogenetic trees, speciation, and extinction.",
      covered: ["Reading & Building Phylogenetic Trees", "Reproductive Isolation, Speciation & Extinction", "CED Alignment: 7.9 to 7.12"]
    },
    thu: {
      title: "Unit 3: Cellular Respiration",
      summary: "Step-by-step mastery of aerobic respiration, electron transport, and fermentation.",
      covered: ["Glycolysis, Pyruvate Oxidation & Krebs Cycle", "ETC, Chemiosmosis & Fermentation", "CED Alignment: 3.6"]
    }
  },
  {
    week: 9,
    tue: {
      title: "Unit 7: Evidence of Evolution",
      summary: "Molecular, morphological, and geological evidence for common ancestry.",
      covered: ["Homology & Molecular Clocks", "Continuing Evolution & Origin of Life", "CED Alignment: 7.6 to 7.8, 7.13"]
    },
    thu: {
      title: "Unit 3: Photosynthesis",
      summary: "Light-dependent thylakoid reactions, photosystems, and Calvin cycle carbon fixation.",
      covered: ["Photosystems II & I & Proton Gradients", "Calvin Cycle Carbon Fixation", "CED Alignment: 3.5"]
    }
  },
  {
    week: 10,
    tue: {
      title: "Unit 8: Energy Flow & Responses",
      summary: "Organismal responses to environmental cues, metabolic rate, and trophic energy flow.",
      covered: ["Behavioral & Physiological Responses", "Trophic Pyramids & Metabolic Rate", "CED Alignment: 8.1, 8.2"]
    },
    thu: {
      title: "Unit 4: Cell Cycle & Regulation",
      summary: "Interphase, cyclins and CDKs, checkpoints, and disruptions leading to cancer.",
      covered: ["Cell Cycle Phases & Checkpoints", "Cyclins, CDKs & Apoptosis", "CED Alignment: 4.6, 4.7"]
    }
  },
  {
    week: 11,
    tue: {
      title: "Unit 8: Population Ecology",
      summary: "Exponential vs. logistic population growth equations and survivorship curves.",
      covered: ["Carrying Capacity & Growth Math", "Density-Dependent Factors & Survivorship", "CED Alignment: 8.3, 8.4"]
    },
    thu: {
      title: "Unit 4: Mitosis & Chromosome Dynamics",
      summary: "Chromosome movement in mitosis compared directly against meiosis.",
      covered: ["Mitotic Spindle & Sister Chromatids", "Mitosis vs. Meiosis Synthesis", "CED Alignment: 4.6, 5.1"]
    }
  },
  {
    week: 12,
    tue: {
      title: "Unit 8: Community Ecology & Biodiversity",
      summary: "Species interactions, keystone cascades, Simpson’s Index, and ecosystem disruptions.",
      covered: ["Symbiosis, Niche Partitioning & Simpson’s Index", "Keystone Species & Human Disruptions", "CED Alignment: 8.5 to 8.7"]
    },
    thu: {
      title: "Unit 4: Cell Communication & Feedback",
      summary: "Signal transduction cascades, pathway perturbation FRQs, and homeostasis.",
      covered: ["Reception, Transduction & Cellular Response", "Negative & Positive Feedback Loops", "CED Alignment: 4.1 to 4.5"]
    }
  },
  {
    week: 13,
    tue: {
      title: "AP Exam Review (Part 1)",
      summary: "Full-curriculum synthesis, stimulus-heavy multiple-choice logic, and pacing strategy.",
      covered: ["Cross-Unit Concept Synthesis", "Stimulus & Passage MCQ Logic", "Timed Mock Exam Practice"]
    },
    thu: {
      title: "Unit 6: DNA & RNA Structure & Replication",
      summary: "Antiparallel nucleic acid structure and semiconservative DNA replication.",
      covered: ["5’ to 3’ Directionality & Base Pairing", "Leading/Lagging Strands & Replication Enzymes", "CED Alignment: 6.1, 6.2"]
    }
  },
  {
    week: 14,
    tue: {
      title: "AP Exam Review (Part 2)",
      summary: "Experimental design Long FRQs, error-bar interpretation, and statistical reasoning.",
      covered: ["Long FRQ #1 & #2 Breakdown", "Error Bars & Statistical Significance", "Mock Exam Walkthrough"]
    },
    thu: {
      title: "Unit 6: Transcription & Translation",
      summary: "From DNA to functional protein: promoters, mRNA splicing, and ribosome translation.",
      covered: ["Promoters, Introns/Exons & mRNA Splicing", "Ribosomes, tRNA & Polypeptide Synthesis", "CED Alignment: 6.3, 6.4"]
    }
  },
  {
    week: 15,
    tue: {
      title: "AP Exam Review (Part 3)",
      summary: "High-yield cellular pathways, AP Biology formula sheet math, and timed drills.",
      covered: ["Formula Sheet, Chi-Square & Water Potential", "Common Exam Traps & Misconceptions", "Mock Exam Practice"]
    },
    thu: {
      title: "Units 1 to 4 Review & FRQ Practice",
      summary: "Connecting Chemistry of Life, Cells, Energetics, and Cell Signaling on multi-part FRQs.",
      covered: ["Units 1 to 4 Cumulative Synthesis", "Short FRQ (#3 to #6) Practice", "Step-by-Step Rubric Walkthrough"]
    }
  },
  {
    week: 16,
    tue: {
      title: "AP Exam Review (Part 4)",
      summary: "Full-length mock exam debrief across all 8 units and Science Practices 1 to 6.",
      covered: ["All 8 Units Cumulative Review", "Science Practices 1 to 6", "Mock Exam Question Breakdown"]
    },
    thu: {
      title: "FRQ Writing & Grading Workshop",
      summary: "Practicing real free-response prompts using official College Board scoring guidelines.",
      covered: ["How Readers Score Describe, Explain & Justify", "Graphing & Experimental Design FRQs", "Fixing Common Point-Losing Habits"]
    }
  },
  {
    week: 17,
    tue: {
      title: "AP Exam Review (Part 5)",
      summary: "Final synthesis across the highest-yield topics and a calm section-timing game plan.",
      covered: ["Highest-Yield Exam Topics", "90-Minute Section Timing & Pacing", "Final Practice Set"]
    },
    thu: {
      title: "Final Review & Open Q&A",
      summary: "Live student Q&A across every unit so everyone walks into exam week calm and prepared.",
      covered: ["Live Student Q&A Across All Units", "Test-Day Checklist", "AP Biology Exam Send-Off"]
    }
  }
]);

const SUMMER_PREVIEW_SESSIONS = Object.freeze([
  "Study Strategies &amp; Unit 1 Preview",
  "Unit 2 Preview: Cell Structure &amp; Function",
  "Unit 3 Preview: Cellular Energetics",
  "Unit 4 Preview: Cell Communication &amp; Cell Cycle",
  "Unit 5 Preview: Heredity",
  "Unit 6 Preview: Gene Expression (Part 1)",
  "Unit 6 Preview: Gene Expression (Part 2)",
  "Unit 7 Preview: Natural Selection (Part 1)",
  "Unit 7 Preview: Natural Selection (Part 2)",
  "Unit 8 Preview: Ecology"
]);

const SPRING_REVIEW_SESSIONS = Object.freeze([
  "Study Strategies &amp; Question Formats",
  "Units 1 &amp; 2 Key Concepts",
  "Unit 3 Key Concepts",
  "Unit 4 Key Concepts",
  "Unit 5 Key Concepts",
  "Unit 6 Key Concepts",
  "Unit 7 Key Concepts",
  "Unit 8 Key Concepts &amp; Open Q&amp;A"
]);

const AP_BIO_PLAN_DETAILS = Object.freeze({
  yearlong: {
    label: "Prepay",
    price: fmtUsd(AP_BIOLOGY_PRICING.cohort34.fullPrePay),
    note: "One payment for all 34 classes",
    caption: "Prepay",
    best: true
  },
  "3pay": {
    label: "3 monthly payments",
    price: `${fmtUsd(AP_BIOLOGY_PRICING.cohort34.threePayInstallment)}<span class="text-sm font-semibold text-slate-500 dark:text-zinc-400">/mo</span>`,
    plain: `${fmtUsd(AP_BIOLOGY_PRICING.cohort34.threePayInstallment)}/mo`,
    note: `3 payments of ${fmtUsd(AP_BIOLOGY_PRICING.cohort34.threePayInstallment)}, all 34 classes`,
    caption: "3 Monthly Payments"
  },
  "3month": {
    label: "3-month block",
    price: fmtUsd(AP_BIOLOGY_PRICING.cohort34.threeMonth),
    note: "12 classes over 3 months",
    caption: "3-Month Block (12 Classes)"
  },
  monthly: {
    label: "Month to month",
    price: `${fmtUsd(AP_BIOLOGY_PRICING.cohort34.monthly)}<span class="text-sm font-semibold text-slate-500 dark:text-zinc-400">/mo</span>`,
    plain: `${fmtUsd(AP_BIOLOGY_PRICING.cohort34.monthly)}/mo`,
    note: "4 classes a month, cancel anytime",
    caption: "Month to Month (4 Classes/Mo)"
  }
});

const AP_BIO_COHORT_ICONS = Object.freeze({
  video: '<path d="m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5"/><rect x="2" y="6" width="14" height="12" rx="2"/>',
  target: '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
  pen: '<path d="M12 20h9"/><path d="M16.376 3.622a1 1 0 0 1 3.002 3.002L7.368 18.635a2 2 0 0 1-.855.506l-2.872.838a.5.5 0 0 1-.62-.62l.838-2.872a2 2 0 0 1 .506-.854z"/>',
  calendar: '<path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/>',
  mail: '<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>',
  fileCheck: '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="m9 15 2 2 4-4"/>',
  clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
  award: '<path d="m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526"/><circle cx="12" cy="8" r="6"/>',
  chevron: '<path d="m6 9 6 6 6-6"/>',
  book: '<path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>',
  messages: '<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/>',
  check: '<path d="M20 6 9 17l-5-5"/>',
  x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>'
});

function apBioIcon(name, cls = "w-5 h-5") {
  return `<svg aria-hidden="true" class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${AP_BIO_COHORT_ICONS[name]}</svg>`;
}

/* Cohort-only styles, appended after the shared AP Biology styles so the hub and 1-on-1 pages are unchanged. */
function renderApBioCohortStyles() {
  return `
    /* Utility classes like grid/flex would otherwise override the hidden attribute */
    [data-cohort-card] [hidden],
    .ap-session-extra[hidden]:not([hidden="until-found"]),
    .ap-timeline-today[hidden] {
      display: none !important;
    }

    /* Product "screens" (sample portal views) */
    .ap-shot {
      border-radius: 1.25rem;
      border: 1px solid rgb(226 232 240 / 0.95);
      background: #ffffff;
      box-shadow: 0 1px 2px rgb(15 23 42 / 0.04), 0 24px 48px -32px rgb(15 23 42 / 0.35);
      overflow: hidden;
    }
    .dark .ap-shot {
      border-color: rgb(255 255 255 / 0.1);
      background: rgb(11 17 32);
      box-shadow: 0 24px 48px -32px rgb(0 0 0 / 0.8);
    }
    .ap-date-chip-dark {
      background: rgb(15 23 42);
      color: #ffffff;
    }
    .dark .ap-date-chip-dark {
      background: rgb(255 255 255 / 0.12);
      color: #ffffff;
    }
    /* Screenshot with a small card tucked over its bottom-right corner */
    .ap-float-wrap {
      position: relative;
    }
    .ap-float-card {
      position: relative;
      z-index: 1;
      margin: -0.75rem 0.75rem 0;
      border-radius: 1rem;
      border: 1px solid rgb(226 232 240 / 0.95);
      background: #ffffff;
      box-shadow: 0 2px 4px rgb(15 23 42 / 0.05), 0 28px 50px -18px rgb(15 23 42 / 0.4);
    }
    .dark .ap-float-card {
      border-color: rgb(255 255 255 / 0.12);
      background: rgb(15 23 42);
      box-shadow: 0 28px 50px -18px rgb(0 0 0 / 0.85);
    }
    @media (min-width: 640px) {
      .ap-float-wrap {
        padding-block-end: 9.75rem;
      }
      .ap-float-wrap-deep {
        padding-block-end: 9.75rem;
      }
      .ap-float-main {
        margin-inline-end: 2.5rem;
      }
      .ap-float-card {
        position: absolute;
        inset-inline-end: 0;
        inset-block-end: 0;
        margin: 0;
        inline-size: 17.5rem;
      }
      .ap-float-card-sm {
        inline-size: 16rem;
      }
      .ap-float-wrap-hero {
        padding-block-end: 5rem;
      }
      .ap-float-card-hero {
        inline-size: 18.5rem;
      }
    }
    @media (min-width: 1024px) {
      .ap-sticky-col {
        position: sticky;
        top: calc(var(--ap-header-h, 80px) + 6rem);
      }
    }
    .ap-hero-dark .text-brand {
      color: #a5b4fc;
    }
    .ap-date-chip {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
      inline-size: 3.4rem;
      block-size: 3.6rem;
      border-radius: 0.9rem;
      background: rgb(224 231 255 / 0.82);
      color: #4f46e5;
      line-height: 1.05;
    }
    .ap-date-chip span {
      font-size: 0.65rem;
      font-weight: 800;
      text-transform: uppercase;
      letter-spacing: 0.06em;
    }
    .ap-date-chip strong {
      font-family: "Outfit", sans-serif;
      font-size: 1.25rem;
      font-weight: 900;
    }
    .dark .ap-date-chip {
      background: rgb(49 46 129 / 0.38);
      color: #a5b4fc;
    }
    .ap-gallery-arrow {
      inline-size: 2.75rem;
      block-size: 2.75rem;
      border-radius: 999px;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      background: #ffffff;
      border: 1px solid rgb(226 232 240);
      color: rgb(15 23 42);
      touch-action: manipulation;
      box-shadow: 0 8px 20px -12px rgb(15 23 42 / 0.35);
      transition: border-color 150ms ease, background-color 150ms ease;
    }
    .ap-gallery-arrow:hover {
      border-color: rgb(var(--color-brand) / 0.5);
    }
    .dark .ap-gallery-arrow {
      background: rgb(255 255 255 / 0.06);
      border-color: rgb(255 255 255 / 0.15);
      color: #ffffff;
    }
    /* 27.6px hit target via transparent border + padding-box clip (WCAG 2.5.8), pill width change on active (WCAG 1.4.1) */
    .ap-gallery-dot {
      box-sizing: content-box;
      inline-size: 0.6rem;
      block-size: 0.6rem;
      padding: 0;
      border: 9px solid transparent;
      background-clip: padding-box;
      border-radius: 999px;
      background-color: rgb(148 163 184 / 0.7);
      cursor: pointer;
      touch-action: manipulation;
      transition: inline-size 150ms ease, background-color 150ms ease;
    }
    .dark .ap-gallery-dot {
      background-color: rgb(255 255 255 / 0.28);
    }
    .ap-gallery-dot[aria-current="true"] {
      inline-size: 1.5rem;
      background-color: rgb(var(--color-brand));
    }
    .ap-gallery-arrow:focus-visible,
    .ap-gallery-dot:focus-visible {
      outline: 2px solid rgb(var(--color-brand));
      outline-offset: 2px;
    }

    /* Dual-track expandable week cards (<details> accordion with smooth intrinsic block-size animation) */
    .ap-week-date-chip {
      inline-size: 5.75rem;
      block-size: 4rem;
      padding: 0.35rem 0.5rem;
      gap: 0.15rem;
      border-radius: 1rem;
      text-align: center;
    }
    .ap-week-date-chip strong {
      font-size: 0.75rem;
      font-weight: 800;
      line-height: 1.2;
      color: rgb(30 41 59);
    }
    .dark .ap-week-date-chip strong {
      color: #f8fafc;
    }
    .ap-week-card {
      border-radius: 1.75rem;
      border: 1px solid rgb(226 232 240 / 0.95);
      background: #ffffff;
      box-shadow: 0 1px 2px rgb(15 23 42 / 0.04), 0 18px 40px -30px rgb(15 23 42 / 0.22);
      transition: border-color 180ms ease, box-shadow 180ms ease;
    }
    .dark .ap-week-card {
      border-color: rgb(255 255 255 / 0.1);
      background: #0b1222;
      box-shadow: none;
    }
    .ap-week-card:hover {
      border-color: rgb(var(--color-brand) / 0.45);
    }
    .ap-week-card[open] {
      border-color: rgb(var(--color-brand) / 0.55);
    }
    .dark .ap-week-card[open] {
      background: #101931;
    }
    .ap-week-summary {
      list-style: none;
      cursor: pointer;
      border-radius: 1.75rem;
    }
    .ap-week-summary::-webkit-details-marker {
      display: none;
    }
    .ap-week-summary:focus-visible {
      outline: 2px solid rgb(var(--color-brand));
      outline-offset: -2px;
    }
    .ap-week-chevron {
      display: inline-block;
      inline-size: 1rem;
      block-size: 1rem;
      flex-shrink: 0;
      background-color: currentColor;
      -webkit-mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2.6' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E") no-repeat center / contain;
      mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2.6' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E") no-repeat center / contain;
      rotate: 0deg;
    }
    .ap-week-card[open] > .ap-week-summary .ap-week-chevron {
      rotate: 180deg;
    }
    .ap-week-card::details-content {
      interpolate-size: allow-keywords;
      overflow: clip;
      contain: layout;
    }
    .ap-week-card:not([open])::details-content {
      block-size: 0;
    }
    @media (prefers-reduced-motion: no-preference) {
      .ap-week-chevron {
        transition: rotate 0.2s ease;
      }
      .ap-week-card::details-content {
        transition: block-size, content-visibility, display;
        transition-duration: 0.26s;
        transition-timing-function: cubic-bezier(0.22, 1, 0.36, 1);
        transition-behavior: allow-discrete;
      }
    }
    .ap-pay-field {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 0.75rem;
      min-block-size: 2.9rem;
      padding: 0 0.9rem;
      border-radius: 0.75rem;
      border: 1px solid rgb(203 213 225);
      background: #ffffff;
      font-size: 0.8rem;
      font-weight: 600;
      color: rgb(71 85 105);
    }
    .ap-pay-field span {
      color: rgb(148 163 184);
      font-weight: 500;
    }
    .dark .ap-pay-field {
      border-color: rgb(255 255 255 / 0.15);
      background: rgb(6 11 23);
      color: rgb(212 212 216);
    }
    #ap-enroll-step-3[hidden], #ap-enroll-step-2[hidden], #ap-enroll-step-1[hidden] {
      display: none !important;
    }
    .ap-mentor-track {
      scrollbar-width: none;
      scroll-padding-inline: 0;
      overscroll-behavior-x: contain;
      touch-action: manipulation;
    }
    .ap-mentor-track::-webkit-scrollbar {
      display: none;
    }
    [data-sooner-note][hidden],
    [data-later-card][hidden],
    [data-featured-card][hidden] {
      display: none !important;
    }
    [data-mentor-arrows][hidden] {
      display: none !important;
    }
    .ap-mentor-arrow {
      inline-size: 2.75rem;
      block-size: 2.75rem;
      border-radius: 999px;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      border: 1px solid rgb(255 255 255 / 0.18);
      color: #ffffff;
      background: rgb(255 255 255 / 0.06);
      touch-action: manipulation;
      transition: background-color 150ms ease, opacity 150ms ease;
    }
    .ap-mentor-arrow:hover:not(:disabled) {
      background: rgb(255 255 255 / 0.14);
    }
    /* 27.6px hit target via transparent border + padding-box clip (WCAG 2.5.8), pill width change on active (WCAG 1.4.1) */
    .ap-mentor-dot {
      box-sizing: content-box;
      inline-size: 0.6rem;
      block-size: 0.6rem;
      padding: 0;
      border: 9px solid transparent;
      background-clip: padding-box;
      border-radius: 999px;
      background-color: rgb(255 255 255 / 0.28);
      cursor: pointer;
      touch-action: manipulation;
      transition: background-color 150ms ease, inline-size 150ms ease;
    }
    .ap-mentor-dot[aria-current="true"] {
      inline-size: 1.5rem;
      background-color: rgb(var(--color-brand));
    }
    .ap-mentor-dot:focus-visible {
      outline: 2px solid rgb(var(--color-brand));
      outline-offset: 2px;
    }
    .ap-mentor-arrow:disabled {
      opacity: 0.35;
      cursor: default;
    }
    .ap-mentor-arrow:focus-visible {
      outline: 2px solid rgb(var(--color-brand));
      outline-offset: 2px;
    }
    .ap-shot-real {
      background: #ffffff;
    }
    /* Help-between-classes tablist: 3px bottom border shape (WCAG 1.4.1 + Forced Colors safe) + high dark-mode contrast */
    .ap-help-tablist {
      display: inline-flex;
      gap: 0.25rem;
      border-block-end: 1px solid rgb(203 213 225 / 0.95);
    }
    .dark .ap-help-tablist {
      border-block-end-color: rgb(255 255 255 / 0.14);
    }
    .ap-help-tab {
      position: relative;
      flex: none;
      min-block-size: 2.65rem;
      padding: 0.5rem 1rem;
      font-family: "Outfit", sans-serif;
      font-size: 0.875rem;
      font-weight: 700;
      color: rgb(71 85 105);
      white-space: nowrap;
      transition: color 150ms ease;
    }
    .dark .ap-help-tab {
      color: rgb(161 161 170);
    }
    .ap-help-tab:hover {
      color: rgb(15 23 42);
    }
    .dark .ap-help-tab:hover {
      color: #ffffff;
    }
    .ap-help-tab[aria-selected="true"] {
      color: rgb(var(--color-brand));
    }
    .ap-help-tab[aria-selected="true"]::after {
      content: "";
      position: absolute;
      inset: auto 0 -1px;
      border-block-end: 3px solid rgb(var(--color-brand));
    }
    .ap-help-tab:focus-visible {
      outline: 2px solid rgb(var(--color-brand));
      outline-offset: -2px;
      border-radius: 0.5rem;
    }
    .ap-help-panels {
      display: grid;
    }
    .ap-help-panels > [role="tabpanel"] {
      grid-area: 1 / 1;
      min-inline-size: 0;
    }
    .ap-help-panels > [role="tabpanel"]:focus-visible {
      outline: 2px solid rgb(var(--color-brand));
      outline-offset: 2px;
      border-radius: 1.25rem;
    }

    /* Quiet collapsed disclosure for off-season SEO links (excluded from Find-in-page while closed) */
    .ap-future-drawer {
      border: 1px solid rgb(203 213 225 / 0.85);
      border-radius: 1.25rem;
      background: rgb(255 255 255 / 0.72);
    }
    .dark .ap-future-drawer {
      border-color: rgb(255 255 255 / 0.1);
      background: rgb(11 18 34 / 0.75);
    }
    .ap-future-drawer > summary {
      list-style: none;
      display: flex;
      align-items: center;
      gap: 0.625rem;
      padding: 0.9rem 1.25rem;
      cursor: pointer;
      font-size: 0.875rem;
      font-weight: 600;
      color: rgb(71 85 105);
      border-radius: 1.25rem;
    }
    .dark .ap-future-drawer > summary {
      color: rgb(161 161 170);
    }
    .ap-future-drawer > summary:hover {
      color: rgb(15 23 42);
    }
    .dark .ap-future-drawer > summary:hover {
      color: #ffffff;
    }
    .ap-future-drawer > summary::-webkit-details-marker {
      display: none;
    }
    .ap-future-drawer > summary:focus-visible {
      outline: 2px solid rgb(var(--color-brand));
      outline-offset: -2px;
    }
    .ap-future-drawer > summary::before {
      content: "";
      inline-size: 1rem;
      block-size: 1rem;
      flex-shrink: 0;
      background-color: currentColor;
      -webkit-mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2.5' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E") no-repeat center / contain;
      mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2.5' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E") no-repeat center / contain;
      rotate: -90deg;
    }
    .ap-future-drawer > summary:dir(rtl)::before {
      rotate: 90deg;
    }
    .ap-future-drawer[open] > summary::before {
      rotate: 0deg;
    }
    .ap-future-drawer::details-content {
      interpolate-size: allow-keywords;
      overflow: clip;
      contain: layout;
    }
    .ap-future-drawer:not([open])::details-content {
      display: none;
    }
    @starting-style {
      .ap-future-drawer[open]::details-content {
        block-size: 0;
      }
    }
    @media (prefers-reduced-motion: no-preference) {
      .ap-future-drawer > summary::before {
        transition: rotate 0.2s ease;
      }
      .ap-future-drawer::details-content {
        transition: block-size 0.24s ease, display 0.24s ease allow-discrete;
      }
    }
    .ap-pill {
      display: inline-flex;
      align-items: center;
      padding: 0.3rem 0.8rem;
      border-radius: 999px;
      background: rgb(var(--color-brand) / 0.1);
      color: rgb(var(--color-brand));
      font-family: "Outfit", sans-serif;
      font-size: 0.7rem;
      font-weight: 800;
      letter-spacing: 0.1em;
      text-transform: uppercase;
    }
    .ap-shot-bar {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 0.75rem;
      padding: 0.65rem 1rem;
      background: #0f1d3d;
      font-size: 0.75rem;
      font-weight: 700;
      color: rgb(255 255 255 / 0.88);
    }
    .dark .ap-shot-bar {
      background: #16244a;
    }
    .ap-sample-chip {
      flex-shrink: 0;
      padding: 0.15rem 0.5rem;
      border-radius: 999px;
      border: 1px solid rgb(203 213 225);
      font-size: 0.65rem;
      font-weight: 800;
      letter-spacing: 0.06em;
      text-transform: uppercase;
      color: rgb(100 116 139);
    }
    .dark .ap-sample-chip {
      border-color: rgb(255 255 255 / 0.15);
      color: rgb(161 161 170);
    }
    .ap-mark-good {
      background: rgb(220 252 231 / 0.9);
      box-shadow: inset 0 -2px 0 rgb(22 163 74 / 0.55);
      border-radius: 0.2rem;
    }
    .ap-mark-miss {
      background: rgb(254 243 199 / 0.9);
      box-shadow: inset 0 -2px 0 rgb(217 119 6 / 0.6);
      border-radius: 0.2rem;
    }
    .dark .ap-mark-good {
      background: rgb(22 163 74 / 0.18);
    }
    .dark .ap-mark-miss {
      background: rgb(217 119 6 / 0.18);
    }

    /* School-year timeline */
    .ap-timeline {
      position: relative;
      display: grid;
      grid-template-columns: repeat(12, minmax(0, 1fr));
      row-gap: 0.5rem;
    }
    .ap-timeline-bar {
      display: flex;
      align-items: center;
      min-block-size: 2.25rem;
      padding: 0 0.6rem;
      border-radius: 0.6rem;
      background: rgb(224 231 255 / 0.9);
      color: #3730a3;
      font-size: 0.75rem;
      font-weight: 800;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: clip;
      transition: background-color 150ms ease, color 150ms ease;
    }
    @media (max-width: 639px) {
      .ap-timeline-bar {
        padding: 0 0.35rem;
        font-size: 0.625rem;
      }
    }
    .ap-timeline-bar:hover {
      background: rgb(199 210 254);
    }
    .ap-timeline-bar.is-next {
      background: rgb(var(--color-brand));
      color: #ffffff;
    }
    .dark .ap-timeline-bar {
      background: rgb(49 46 129 / 0.45);
      color: #c7d2fe;
    }
    .dark .ap-timeline-bar:hover {
      background: rgb(49 46 129 / 0.7);
    }
    .dark .ap-timeline-bar.is-next {
      background: rgb(var(--color-brand));
      color: #060b17;
    }
    .ap-timeline-today {
      position: absolute;
      inset-block: -0.35rem 1.6rem;
      inline-size: 2px;
      margin-inline-start: -1px;
      background: rgb(15 23 42);
      border-radius: 2px;
      pointer-events: none;
    }
    .dark .ap-timeline-today {
      background: #ffffff;
    }
    .ap-timeline-today span {
      position: absolute;
      inset-block-start: -1.5rem;
      inset-inline-start: 50%;
      transform: translateX(-50%);
      padding: 0.1rem 0.45rem;
      border-radius: 999px;
      background: rgb(15 23 42);
      color: #ffffff;
      font-size: 0.65rem;
      font-weight: 800;
      white-space: nowrap;
    }
    .dark .ap-timeline-today span {
      background: #ffffff;
      color: #060b17;
    }

    /* Program pages: raised cards on tinted bands, matching the homepage */
    html:not(.dark) .ap-surface-warm {
      background: hsl(var(--surface-warm));
    }
    .ap-card {
      background: #ffffff;
      border: 1px solid rgb(226 232 240 / 0.8);
      box-shadow: 0 1px 2px rgb(15 23 42 / 0.04), 0 18px 40px -28px rgb(15 23 42 / 0.3);
    }
    .dark .ap-card {
      background: rgb(255 255 255 / 0.035);
      border-color: rgb(255 255 255 / 0.1);
      box-shadow: none;
    }
    .ap-card-accent,
    .dark .ap-card-accent {
      border-color: rgb(var(--color-brand) / 0.7);
      box-shadow: 0 0 0 1px rgb(var(--color-brand) / 0.7), 0 18px 40px -28px rgb(79 70 229 / 0.45);
    }
    .ap-plan-best {
      box-shadow: 0 0 0 2px rgb(var(--color-brand)), 0 24px 48px -24px rgb(0 0 0 / 0.5);
    }
    .ap-program-row {
      box-shadow: 0 1px 2px rgb(15 23 42 / 0.04), 0 18px 40px -28px rgb(15 23 42 / 0.3);
    }
    .dark .ap-program-row {
      box-shadow: none;
    }

    /* Program list rows on the overview */
    .ap-program-row {
      transition: border-color 150ms ease, box-shadow 150ms ease;
    }
    .ap-program-row:hover {
      border-color: rgb(var(--color-brand) / 0.6);
    }
    .ap-program-row.is-next {
      border-color: rgb(var(--color-brand));
      box-shadow: 0 0 0 1px rgb(var(--color-brand)), 0 24px 48px -32px rgb(79 70 229 / 0.45);
    }

    /* Start-date cards */
    .ap-start.is-next {
      border-color: rgb(var(--color-brand));
      box-shadow: 0 0 0 1px rgb(var(--color-brand)), 0 24px 48px -32px rgb(79 70 229 / 0.45);
    }
    .ap-start-toggle[aria-expanded="true"] svg {
      transform: rotate(180deg);
    }
    .ap-start-toggle svg {
      transition: transform 150ms ease;
    }
    .ap-plan-row {
      border-color: rgb(226 232 240 / 0.95);
      transition: border-color 150ms ease, background-color 150ms ease;
    }
    .ap-plan-row:hover {
      border-color: rgb(var(--color-brand) / 0.6);
    }
    .dark .ap-plan-row {
      border-color: rgb(255 255 255 / 0.1);
    }
    .ap-plan-row:focus-visible {
      outline: 2px solid rgb(var(--color-brand));
      outline-offset: 2px;
    }
    .ap-syllabus {
      max-block-size: 26rem;
      overflow-y: auto;
      overscroll-behavior: contain;
    }

    /* Sample-video poster */
    .ap-video-poster:focus-visible {
      outline: 2px solid #a5b4fc;
      outline-offset: 3px;
    }
    @media (prefers-reduced-motion: reduce) {
      .ap-timeline-bar,
      .ap-plan-row,
      .ap-start-toggle svg {
        transition: none;
      }
    }`;
}

/* ---------- Student quotes paired with features (exact excerpts, checked at build time) ---------- */
const AP_BIO_FEATURE_QUOTES = Object.freeze(
  Object.fromEntries(
    Object.entries({
      frq: ["sawar-sanj", "The mix of short content lessons, weekly Q&As, and constant MCQ/FRQ drills pushed our grades from the B- range to consistent A+ 100s, and we walked into the exam confident."],
      mcq: ["edrik", "The practice questions were the best, especially the ones for every unit and the practice exams leading up to the actual exam."],
      help: ["esther", "The mock exams and live classes were especially beneficial because I could ask questions."],
      report: ["nisha-maya", "Her grades improved instantly, and the supportive guidance was a lifesaver."]
    }).map(([feature, [id, excerpt]]) => {
      const story = VIDEO_STORIES.find(v => v.id === id);
      if (!story) throw new Error(`Feature quote: unknown story ${id}`);
      if (!story.quote.includes(excerpt)) throw new Error(`Feature quote for ${feature} is not an exact excerpt of ${id}`);
      return [feature, { id, name: story.student, role: story.school, quote: excerpt }];
    })
  )
);

function renderApBioFeatureQuote(key) {
  const q = AP_BIO_FEATURE_QUOTES[key];
  if (!q) return "";
  return `
              <figure class="mt-7 rounded-2xl bg-white/80 dark:bg-white/5 border border-slate-200/90 dark:border-white/10 p-5">
                <svg aria-hidden="true" class="w-6 h-6 text-brand/40" viewBox="0 0 24 24" fill="currentColor"><path d="M10 7H6a3 3 0 0 0-3 3v4a3 3 0 0 0 3 3h1v1.5A1.5 1.5 0 0 1 5.5 20H5v1h.5A3.5 3.5 0 0 0 9 17.5V17h1a3 3 0 0 0 3-3v-4a3 3 0 0 0-3-3Zm11 0h-4a3 3 0 0 0-3 3v4a3 3 0 0 0 3 3h1v1.5a1.5 1.5 0 0 1-1.5 1.5H16v1h.5a3.5 3.5 0 0 0 3.5-3.5V17h1a3 3 0 0 0 3-3v-4a3 3 0 0 0-3-3Z"/></svg>
                <blockquote class="mt-2 text-sm sm:text-[15px] leading-relaxed text-slate-800 dark:text-zinc-100">&ldquo;${escapeHtml(q.quote)}&rdquo;</blockquote>
                <figcaption class="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span><span class="font-bold text-slate-950 dark:text-white">${escapeHtml(q.name)}</span> <span class="text-slate-500 dark:text-zinc-400">· ${escapeHtml(q.role)}</span></span>
                  <a href="../results.html#video-story-${q.id}" class="font-bold text-brand hover:underline">Watch the story</a>
                </figcaption>
              </figure>`;
}

/* ---------- Office hours + community, one frame with two accessible tabs ---------- */
function renderHelpShot() {
  return `
          <div class="ap-help" data-help-tabs>
            <div role="tablist" aria-label="Help between classes" class="ap-help-tablist">
              <button type="button" role="tab" id="help-tab-office" aria-selected="true" data-help-tab="office" class="ap-help-tab">Bookable Office Hours</button>
              <button type="button" role="tab" id="help-tab-community" aria-selected="false" tabindex="-1" data-help-tab="community" class="ap-help-tab">Student Q&amp;A Community</button>
            </div>
            <div class="ap-help-panels" data-help-panels>
              <div role="tabpanel" id="help-panel-office" aria-labelledby="help-tab-office" data-help-panel="office"><div class="pt-4">${renderCalendarShot()}</div></div>
              <div role="tabpanel" id="help-panel-community" aria-labelledby="help-tab-community" data-help-panel="community" hidden="until-found"><div class="pt-4">${renderCommunityShot()}</div></div>
            </div>
          </div>`;
}

/* ---------- Platform views ---------- */
function renderShotBar(label) {
  return `<div class="ap-shot-bar"><span class="inline-flex items-center gap-2.5 min-w-0"><img src="../logo/logo.svg" alt="" width="16" height="16" class="w-4 h-4 shrink-0 brightness-0 invert" /><span class="truncate">${label}</span></span><span class="flex gap-1.5 shrink-0" aria-hidden="true"><span class="w-2 h-2 rounded-full bg-white/25"></span><span class="w-2 h-2 rounded-full bg-white/25"></span><span class="w-2 h-2 rounded-full bg-white/25"></span></span></div>`;
}

/* ---------- Real platform screenshots (assets/ap-biology), names removed ---------- */
const AP_BIO_ASSET = "../assets/ap-biology/";
const AP_BIO_SHOTS = Object.freeze({
  classWater: { file: "class-water-hero", w: 1600, h: 900, small: 960, alt: "Zoey teaching a live AP Biology class on water’s specific heat, with students answering in the class chat" },
  classMcqTips: { file: "class-mcq-tips-hero", w: 1600, h: 900, small: 960, alt: "Zoey teaching a live AP Biology class on multiple-choice strategy, with students sharing takeaways in the class chat" },
  community: { file: "community-thread", w: 1135, h: 800, small: 900, alt: "Student question on designing a catalase enzyme lab and Zoey’s step-by-step mentor answer in the AP Biology community" },
  vault: { file: "vault-lesson-full", w: 1600, h: 642, small: 960, alt: "Unit 2 Plant vs. Animal Cells video lesson in the AP Biology Vault, with unit lessons and check quizzes listed beside it" },
  oneOnOne: { file: "one-on-one-session", w: 1600, h: 742, small: 960, alt: "Cora, an AP Biology mentor, teaching a 1-on-1 session on how dehydration synthesis forms a glycosidic bond" },
  mcq: { file: "mcq-question", w: 1200, h: 877, small: 800, alt: "Exam-style AP Biology multiple-choice question on membrane transport rates with the correct answer and explanation highlighted" }
});

function renderApBioImg(key, sizes, { eager = false, lowPriority = false, cls = "" } = {}) {
  const s = AP_BIO_SHOTS[key];
  const loadAttrs = eager ? 'fetchpriority="high"' : lowPriority ? 'loading="lazy" fetchpriority="low"' : 'loading="lazy"';
  return `<img src="${AP_BIO_ASSET}${s.file}.webp" srcset="${AP_BIO_ASSET}${s.file}-${s.small}.webp ${s.small}w, ${AP_BIO_ASSET}${s.file}.webp ${s.w}w" sizes="${sizes}" width="${s.w}" height="${s.h}" alt="${s.alt}" ${loadAttrs} decoding="async" class="block w-full h-auto ${cls}" />`;
}

function renderRealShot(key, sizes = "(min-width: 1024px) 680px, 92vw", label = "", opts = {}) {
  return `<figure class="ap-shot ap-shot-real">${label ? renderShotBar(label) : ""}${renderApBioImg(key, sizes, opts)}</figure>`;
}

/* ---------- Generated views in the platform's own style ---------- */
// Graded FRQ: the real question and figures from the platform, with a student answer graded against the rubric
function renderFrqShot(variant = false) {
  const parts = [
    {
      label: "A",
      prompt: "<strong>Describe</strong> the role of ribosomes associated with the rough endoplasmic reticulum in the production of the secreted hormone.",
      answer: "Ribosomes on the rough ER translate the hormone’s mRNA into a polypeptide. The chain enters the ER as it is made, so it can be packaged and sent to the Golgi.",
      ok: true,
      short: "Ribosomes translate the hormone’s mRNA into a polypeptide on the rough ER",
      note: "Earned. You named the ribosomes’ job (translating mRNA into the hormone) and added a strong detail: the chain enters the ER as it is made."
    },
    {
      label: "B",
      prompt: "Using Figure 2, <strong>identify</strong> the location with the highest percentage of labeled hormone 10 minutes after labeling.",
      answer: "The Golgi apparatus, at about 50%.",
      ok: true,
      short: "Golgi apparatus, peaking at 50% of labeled hormone at 10 minutes",
      note: "Earned. Correct location, backed by the value from Figure 2. Keep quoting numbers like this whenever a question says “using the data”."
    },
    {
      label: "C",
      prompt: "<strong>Explain</strong> why the percentage of labeled hormone in secretory vesicles decreases between 25 and 45 minutes.",
      answer: "Because the vesicles are moving the hormone.",
      ok: false,
      note: "This describes what happens, not why. Name the mechanism and cite the data: secretory vesicles fuse with the plasma membrane via exocytosis, dropping from 47% to 18% while “Outside cell” rises from 30% to 75%."
    }
  ];
  const nextSteps = [
    ["target", "Rubric habit", "Name the mechanism and cite graph values."],
    ["video", "Review lesson", "2.6 Endomembrane, Part 2 (15 min)."],
    variant === "1on1" ? ["calendar", "Next session", "Bring Part (C) to Thursday’s session."] : variant ? ["messages", "Ask the community", "Post Part (C) for an instructor answer."] : ["calendar", "Office hours", "Bring Part (C) Thu at 9:00 PM ET."]
  ];
  return `
          <figure class="ap-shot ap-platform" aria-label="Graded FRQ with instructor feedback">
            ${renderShotBar("Practice · Unit 2 FRQ · Graded")}
            <div class="p-4">
              <div class="grid grid-cols-1 sm:grid-cols-[0.95fr_1.25fr] gap-3.5 items-center">
                <div>
                  <div class="flex items-baseline justify-between gap-3">
                    <p class="text-[11px] font-extrabold uppercase tracking-widest text-slate-500 dark:text-zinc-400 font-display">Question 1</p>
                    <p class="shrink-0"><span class="text-2xl font-black font-display tabular-nums text-slate-950 dark:text-white">2<span class="text-base text-slate-400">/3</span></span> <span class="text-[11px] font-bold text-slate-500 dark:text-zinc-400">points</span></p>
                  </div>
                  <p class="mt-1 text-xs sm:text-[13px] leading-relaxed text-slate-700 dark:text-zinc-200">Pancreatic cells synthesize and secrete a protein hormone. Researchers label newly made hormone and track its percentage across cell locations over time.</p>
                </div>
                <div class="rounded-xl border border-slate-200 dark:border-white/10 bg-white p-1.5">
                  <img src="${AP_BIO_ASSET}frq-figure-2.webp" width="1200" height="560" alt="Figure 2: percentage of labeled hormone in the rough ER, Golgi, secretory vesicles, and outside the cell at 2, 10, 25, and 45 minutes" loading="lazy" decoding="async" class="w-full h-auto" />
                </div>
              </div>
              <ol role="list" class="mt-3 space-y-1.5">
                ${parts
                  .map(
                    pt => pt.ok
                      ? `<li class="rounded-xl border border-slate-200 dark:border-white/10 px-3 py-1.5 flex items-center justify-between gap-3">
                  <p class="min-w-0 text-xs sm:text-[13px] leading-snug text-slate-700 dark:text-zinc-200"><span class="font-bold text-slate-950 dark:text-white">(${pt.label})</span> ${pt.short}</p>
                  <span class="shrink-0 inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-bold bg-emerald-100 text-emerald-800 dark:bg-emerald-400/15 dark:text-emerald-300">${apBioIcon("check", "w-3 h-3")}1/1 pt</span>
                </li>`
                      : `<li class="rounded-xl border border-amber-300 dark:border-amber-400/30 px-3 py-2.5">
                  <div class="flex items-start justify-between gap-3">
                    <p class="text-xs sm:text-[13px] leading-snug text-slate-800 dark:text-zinc-100"><span class="font-bold">(${pt.label})</span> ${pt.prompt}</p>
                    <span class="shrink-0 px-2 py-0.5 rounded-full text-[11px] font-bold bg-amber-100 text-amber-800 dark:bg-amber-400/15 dark:text-amber-300">0/1 pt</span>
                  </div>
                  <p class="mt-1.5 text-xs sm:text-[13px] leading-snug rounded-lg bg-slate-50 dark:bg-white/5 px-2.5 py-1.5 text-slate-600 dark:text-zinc-300"><span class="font-bold text-slate-700 dark:text-zinc-200">Student answer:</span> &ldquo;${pt.answer}&rdquo;</p>
                  <p class="mt-1.5 text-xs sm:text-[13px] leading-snug text-amber-800 dark:text-amber-300"><span class="font-bold">Instructor rubric note:</span> ${pt.note}</p>
                </li>`
                  )
                  .join("")}
              </ol>
              <div class="mt-3 rounded-xl bg-brand/[0.06] dark:bg-brand/10 border border-brand/20 p-3">
                <p class="text-[11px] font-extrabold uppercase tracking-wider font-display text-brand">Recommended next steps</p>
                <ul role="list" class="mt-2 grid grid-cols-1 sm:grid-cols-3 gap-2">
                  ${nextSteps
                    .map(
                      ([icon, head, text]) => `<li class="rounded-lg bg-white/85 dark:bg-navy-950/60 border border-slate-200/70 dark:border-white/10 p-2 flex items-start gap-2 text-xs leading-snug text-slate-700 dark:text-zinc-200"><span class="mt-0.5 w-5 h-5 shrink-0 rounded bg-brand/10 text-brand flex items-center justify-center">${apBioIcon(icon, "w-3 h-3")}</span><span class="min-w-0"><strong class="block font-bold text-slate-950 dark:text-white">${head}</strong>${text}</span></li>`
                    )
                    .join("")}
                </ul>
              </div>
            </div>
          </figure>`;
}

// MCQ: crisp stimulus question paired cleanly (zero overlap) with the set's gap-tracking summary
function renderMcqShot() {
  const rows = [
    ["Q1", true, "Bilayer permeability"],
    ["Q2", true, "Active vs. passive transport"],
    ["Q3", false, "H⁺ cotransport gradients"],
    ["Q9", true, "Membrane flux graphs"]
  ];
  return `
          <div class="ap-float-wrap ap-float-wrap-deep">
            <div class="ap-float-main">${renderRealShot("mcq", "(min-width: 1024px) 660px, 92vw", "Practice · Unit 2 · Question 9")}</div>
            <div class="ap-float-card" aria-label="Multiple-choice practice results">
              <div class="p-3.5">
                <div class="flex items-baseline justify-between gap-3">
                  <p class="text-[11px] font-extrabold uppercase tracking-widest text-slate-950 dark:text-white font-display">Unit 2 set</p>
                  <p class="flex items-baseline gap-1.5"><span class="text-xl font-black font-display tabular-nums text-slate-950 dark:text-white">85%</span><span class="text-[11px] font-semibold text-emerald-700 dark:text-emerald-300">17 of 20</span></p>
                </div>
                <ul role="list" class="mt-2.5 space-y-1.5">
                  ${rows
                    .map(
                      ([q, ok, text]) => `<li class="flex items-center gap-2 rounded-md px-2 py-1.5 text-xs ${ok ? "bg-slate-50 dark:bg-white/5" : "bg-rose-50 dark:bg-rose-400/10"}"><span class="shrink-0 w-5 h-5 rounded-full flex items-center justify-center ${ok ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-400/15 dark:text-emerald-300" : "bg-rose-100 text-rose-700 dark:bg-rose-400/15 dark:text-rose-300"}">${apBioIcon(ok ? "check" : "x", "w-3 h-3")}<span class="visually-hidden">${ok ? "Correct" : "Missed"}</span></span><span class="shrink-0 font-bold tabular-nums text-slate-500 dark:text-zinc-400">${q}</span><span class="min-w-0 truncate text-slate-700 dark:text-zinc-200">${text}</span></li>`
                    )
                    .join("")}
                </ul>
                <p class="mt-2.5 rounded-md border border-brand/25 bg-brand/[0.05] dark:bg-brand/10 px-2.5 py-1.5 text-[11px] leading-snug text-slate-700 dark:text-zinc-200"><span class="font-extrabold text-brand">Review next:</span> H⁺ cotransport &amp; gradients</p>
              </div>
            </div>
          </div>`;
}

// Week calendar in the platform's style: distinct colors for Live Class (brand), Available OH (amber), Booked OH (emerald), and Review/Test (accent)
const AP_BIO_CHIP = {
  class: "bg-brand/10 border-l-[3px] border-brand text-slate-900 dark:text-white",
  review: "bg-accent/10 border-l-[3px] border-accent text-slate-800 dark:text-zinc-100",
  office: "bg-amber-100 dark:bg-amber-400/15 border-l-[3px] border-amber-500 text-amber-900 dark:text-amber-200",
  booked: "bg-emerald-200/80 dark:bg-emerald-400/25 border-l-[3px] border-emerald-600 text-emerald-950 dark:text-emerald-100",
  task: "bg-accent/10 border-l-[3px] border-accent text-slate-800 dark:text-zinc-100",
  report: "bg-slate-100 dark:bg-white/5 border-l-[3px] border-slate-400 text-slate-700 dark:text-zinc-300"
};

function renderCalendarShot() {
  const weeks = [
    [
      ["Sun", 22, [["office", "1:00 PM"], ["review", "Unit review"]]],
      ["Mon", 23, [["office", "8:00 PM"]]],
      ["Tue", 24, [["class", "Live class"], ["booked", "9:30 PM"]]],
      ["Wed", 25, [["office", "8:00 PM"]]],
      ["Thu", 26, [["office", "9:00 PM"]]],
      ["Fri", 27, [["office", "9:30 PM"]]],
      ["Sat", 28, [["office", "12:00 PM"]]]
    ],
    [
      ["Sun", 29, [["office", "1:00 PM"]]],
      ["Mon", 30, [["office", "8:00 PM"]]],
      ["Tue", 1, [["class", "Live class"], ["office", "9:30 PM"]]],
      ["Wed", 2, [["booked", "8:00 PM"]]],
      ["Thu", 3, [["office", "9:00 PM"]]],
      ["Fri", 4, [["office", "9:30 PM"]]],
      ["Sat", 5, [["review", "Unit test"]]]
    ]
  ];
  return `
          <figure class="ap-shot ap-platform" aria-label="Student calendar with office hours">
            ${renderShotBar("Calendar · Next two weeks (ET)")}
            <div class="p-4 sm:p-5">
              <div class="flex flex-wrap items-center gap-x-4 gap-y-2 text-[11px] font-semibold text-slate-600 dark:text-zinc-300">
                <span class="inline-flex items-center gap-1.5"><span class="w-3.5 h-2.5 rounded-sm bg-amber-300 border-l-[3px] border-amber-500"></span>Available Office Hours</span>
                <span class="inline-flex items-center gap-1.5"><span class="w-3.5 h-2.5 rounded-sm bg-emerald-300 border-l-[3px] border-emerald-600"></span>Booked Office Hours &#10003;</span>
                <span class="inline-flex items-center gap-1.5"><span class="w-3.5 h-2.5 rounded-sm bg-brand/30 border-l-[3px] border-brand"></span>Weekly Live Class</span>
                <span class="inline-flex items-center gap-1.5"><span class="w-3.5 h-2.5 rounded-sm bg-accent/30 border-l-[3px] border-accent"></span>Unit Review / Test</span>
              </div>
              <div tabindex="0" role="region" aria-label="Two-week student calendar" class="mt-3 overflow-x-auto rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand">
                <div class="min-w-[33rem] space-y-1.5">
                  <div class="grid grid-cols-7 gap-1.5 text-center text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-zinc-400">${weeks[0].map(([d]) => `<span>${d}</span>`).join("")}</div>
                  ${weeks
                    .map(
                      week => `<div class="grid grid-cols-7 gap-1.5">${week
                        .map(
                          ([, n, ev]) => `<div class="rounded-lg border ${n === 24 ? "border-brand/40 bg-brand/[0.05] dark:bg-brand/10" : "border-slate-200 dark:border-white/10"} p-1.5 min-h-[8.25rem]">
                      <p class="text-right text-xs font-bold text-slate-800 dark:text-zinc-100">${n}</p>
                      <div class="mt-1 space-y-1">${ev.map(([k, t]) => `<p class="rounded px-1.5 py-1 text-[10px] font-semibold leading-tight whitespace-nowrap ${AP_BIO_CHIP[k]}">${t}${k === "booked" ? " ✓" : ""}</p>`).join("")}</div>
                    </div>`
                        )
                        .join("")}</div>`
                    )
                    .join("")}
                </div>
              </div>
              <div class="mt-3.5 rounded-xl border border-emerald-200 dark:border-emerald-400/25 bg-emerald-50/75 dark:bg-emerald-400/10 px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs">
                <div class="flex items-center gap-2 text-slate-800 dark:text-zinc-100">
                  <span class="w-5 h-5 rounded-full bg-emerald-600 text-white flex items-center justify-center shrink-0">${apBioIcon("check", "w-3 h-3")}</span>
                  <span><strong class="font-bold text-slate-950 dark:text-white">Booked: Tue, 9:30 PM ET Office Hours</strong> &middot; Bring any lab graph or worksheet question</span>
                </div>
              </div>
            </div>
          </figure>`;
}

function renderCommunityShot() {
  return renderRealShot("community", "(min-width: 1024px) 680px, 92vw", "Community · AP Biology", { lowPriority: true });
}

function renderVaultShot() {
  const qs = [
    [true, "Which organelle is found in plant cells but not animal cells?"],
    [true, "What gives a plant cell its rigid shape?"],
    [true, "Where is most of a plant cell’s water stored?"],
    [false, "Which structure connects the cytoplasm of neighboring plant cells?"]
  ];
  return `
          <figure class="ap-shot ap-shot-real" aria-label="Video lesson with the quiz that follows it">
            ${renderShotBar("Learn · Unit 2 · 2.3 Plant vs. Animal Cells")}
            ${renderApBioImg("vault", "(min-width: 1024px) 680px, 92vw")}
            <div class="border-t border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-white/5 p-4 sm:p-5 grid grid-cols-1 sm:grid-cols-[10rem_1fr] gap-4 sm:gap-5 items-start">
              <div>
                <p class="text-[11px] font-extrabold uppercase tracking-widest text-slate-500 dark:text-zinc-400 font-display">After the lesson</p>
                <p class="mt-1 text-sm font-black font-display text-slate-950 dark:text-white">2.3 Quiz</p>
                <p class="mt-2 text-2xl font-black font-display tabular-nums text-slate-950 dark:text-white">3<span class="text-base text-slate-400">/4</span></p>
                <p class="mt-1 text-[11px] leading-snug text-slate-600 dark:text-zinc-300">Missed one? Rewatch from <strong class="text-slate-950 dark:text-white">2:59</strong> (plasmodesmata).</p>
              </div>
              <ul role="list" class="space-y-1.5">
                ${qs
                  .map(
                    ([ok, q]) => `<li class="flex items-center gap-2 rounded-lg border border-slate-200 dark:border-white/10 bg-white dark:bg-navy-950 px-2.5 py-1.5 text-[11px] sm:text-xs"><span class="shrink-0 w-4 h-4 rounded-full flex items-center justify-center ${ok ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-400/15 dark:text-emerald-300" : "bg-rose-100 text-rose-700 dark:bg-rose-400/15 dark:text-rose-300"}">${apBioIcon(ok ? "check" : "x", "w-2.5 h-2.5")}</span><span class="min-w-0 truncate text-slate-700 dark:text-zinc-200">${q}</span></li>`
                  )
                  .join("")}
              </ul>
            </div>
          </figure>`;
}

// Weekly parent report: email metadata strip, the four numbers parents ask about, then progress, focus area, and next week's plan
function renderReportShot() {
  const stats = [
    ["Live classes", "1 of 1", "Attended", "ok"],
    ["Homework", "4 of 5", "1 set missing", "warn"],
    ["Unit 3 test", "84%", "Up from 71%", "ok"],
    ["FRQ score", "3/4", "Up from 2/4", "ok"]
  ];
  const tone = { ok: "text-emerald-700 dark:text-emerald-300", warn: "text-amber-700 dark:text-amber-300" };
  const notes = [
    ["Progress this week", "emerald", "Cellular respiration has clicked. The Unit 3 test climbed from 71% to 84%, and FRQ answers now quote values directly from the figure, which is what College Board graders reward."],
    ["Needs attention", "amber", "Photosynthesis light-dependent reactions (2 of 6 practice questions correct) and one unsubmitted homework set (Unit 3, Set 4)."],
    ["Plan for next week", "brand", "Rewatch Lesson 3.5 before Tuesday’s live class, submit Set 4, and attend Thursday office hours to review light-dependent reactions."]
  ];
  const bar = { emerald: "border-emerald-500", amber: "border-amber-500", brand: "border-brand" };
  return `
          <figure class="ap-shot" aria-label="Weekly progress report for parents">
            ${renderShotBar("Inbox · Weekly parent progress report")}
            <div class="p-4 sm:p-5">
              <div class="rounded-xl bg-slate-50 dark:bg-white/5 border border-slate-200/80 dark:border-white/10 px-3.5 py-2.5 mb-3.5 flex flex-wrap items-center justify-between gap-2 text-xs">
                <div>
                  <p class="font-bold text-slate-900 dark:text-white">Subject: AP Biology Weekly Progress &middot; Week 9 (Unit 3)</p>
                  <p class="text-[11px] text-slate-500 dark:text-zinc-400">From: Zoey &middot; Master Your Courses Academic Team</p>
                </div>
                <span class="px-2.5 py-0.5 rounded-full bg-brand/10 text-brand text-[11px] font-bold font-display">Sent Sunday, 6:00 PM ET</span>
              </div>
              <dl class="grid grid-cols-2 sm:grid-cols-4 gap-2">
                ${stats
                  .map(
                    ([label, value, sub, t]) => `<div class="rounded-xl border border-slate-200 dark:border-white/10 p-2.5 flex flex-col-reverse justify-end">
                  <dd class="mt-0.5"><span class="block text-lg font-black font-display tabular-nums text-slate-950 dark:text-white">${value}</span><span class="block text-[10px] font-semibold ${tone[t]}">${sub}</span></dd>
                  <dt class="text-[10px] font-extrabold uppercase tracking-wider text-slate-500 dark:text-zinc-400">${label}</dt>
                </div>`
                  )
                  .join("")}
              </dl>
              <div class="mt-4 space-y-3">
                ${notes
                  .map(
                    ([head, color, text]) => `<div class="border-l-[3px] ${bar[color]} pl-3">
                  <p class="text-xs sm:text-[13px] font-bold text-slate-950 dark:text-white">${head}</p>
                  <p class="mt-0.5 text-xs sm:text-[13px] leading-relaxed text-slate-600 dark:text-zinc-300">${text}</p>
                </div>`
                  )
                  .join("")}
              </div>
              <p class="mt-4 pt-3 border-t border-slate-100 dark:border-white/10 text-[11px] text-slate-500 dark:text-zinc-400">Questions about this week’s plan? Reply directly to this email to reach our academic team.</p>
            </div>
          </figure>`;
}

/* ----------------------------------------------------------------------------
 * Teachers. Each cohort names one of these. Add new instructors here as they join.
 * -------------------------------------------------------------------------- */
const AP_BIO_TEACHERS = Object.freeze({
  zoey: {
    name: "Zoey",
    title: "AP Biology Mentor",
    role: "AP Biology teacher since 2017",
    headline: "2025–26 National Virtual Teacher of the Year",
    portrait: "../mentors/zoey-card-400.webp",
    card: "../mentors/zoey-card.webp",
    cardSrcset: "../mentors/zoey-card-400.webp 400w, ../mentors/zoey-card.webp 800w",
    short: "2025–26 National Virtual Teacher of the Year · Master’s, Johns Hopkins",
    credentials: [
      "2025–26 National Virtual Teacher of the Year",
      "Master’s, Johns Hopkins University (4.0 GPA)",
      "AP Biology classroom teacher since 2017",
      "Teacher of the Year 2020–21, U.S. Grant High School",
      "Scored a 5 on the AP Biology exam"
    ],
    bio: "Zoey has taught AP Biology in the classroom since 2017. She teaches with step-by-step diagrams, checks understanding with live questions in every class, and gives line-by-line feedback on written answers."
  },
  elena: {
    name: "Elena Z.",
    title: "AP Biology Mentor",
    role: "Honours Biology, University of Waterloo",
    headline: "Top-Ranked Biology Graduate, University of Waterloo",
    portrait: "../assets/ap-biology/mentor-elena-400.webp",
    card: "../assets/ap-biology/mentor-elena.webp",
    cardSrcset: "../assets/ap-biology/mentor-elena-400.webp 400w, ../assets/ap-biology/mentor-elena.webp 800w",
    short: "Honours Biology, University of Waterloo (4.0 GPA)",
    credentials: [
      "Honours Biology, University of Waterloo (4.0 GPA)",
      "Bruce Weyler Kelley Memorial Prize, top 2 science students in her year",
      "Research assistant, Sunnybrook Hospital"
    ],
    bio: "Elena specializes in turning abstract, university-level biology into clear, exam-ready steps for high school students."
  },
  cora: {
    name: "Cora",
    title: "AP Biology Instructor",
    role: "MSc, Microbiology & Immunology",
    headline: "Clinical Researcher",
    rating: false,
    portrait: "../mentors/cora-card-400.webp",
    card: "../mentors/cora-card.webp",
    cardSrcset: "../mentors/cora-card-400.webp 400w, ../mentors/cora-card.webp 800w",
    short: "MSc, Microbiology &amp; Immunology · Clinical researcher",
    credentials: [
      "MSc in Microbiology &amp; Immunology",
      "Honours BMSc in Microbiology &amp; Immunology, minor in Genetics",
      "Clinical researcher, London Health Sciences Centre",
      "Biology instructor since 2023"
    ],
    bio: "Cora holds an MSc in microbiology and immunology, after an honours degree in the same field with a minor in genetics. She is a clinical researcher and has taught biology since 2023."
  },
  emily: {
    name: "Emily DeSousa",
    title: "AP Biology Instructor",
    role: "MSc, Biotechnology, Johns Hopkins University",
    headline: "Johns Hopkins Researcher",
    rating: false,
    portrait: "../mentors/emily-card-400.webp",
    card: "../mentors/emily-card.webp",
    cardSrcset: "../mentors/emily-card-400.webp 400w, ../mentors/emily-card.webp 800w",
    short: "MSc, Biotechnology, Johns Hopkins University",
    credentials: [
      "MSc in Biotechnology, Johns Hopkins University",
      "Cancer biology researcher, Biochemistry &amp; Molecular Biology, Johns Hopkins",
      "Undergraduate research in plant immunity, Queen’s University",
      "Research intern, The Hospital for Sick Children, Toronto",
      "Research Associate in drug discovery, General Proximity"
    ],
    bio: "Emily earned her MSc in Biotechnology at Johns Hopkins, where she studied how cancer-driving proteins switch on the genes behind tumour growth. She now works in drug discovery, and she brings a researcher’s eye for experiments and data to the course, the same skills the AP Biology exam tests."
  }
});

// The mentors shown in the carousel, in order. Add new mentors to AP_BIO_TEACHERS and list them here.
const AP_BIO_MENTOR_ORDER = Object.freeze(["zoey", "elena"]);

/* ---------- Meet the Mentors: a horizontal, snap-scrolling row of mentor cards ---------- */
function renderApBioMentorsSection({ id, heading, text, teaching = {} }) {
  const order = [...Object.keys(teaching), ...AP_BIO_MENTOR_ORDER.filter(k => !teaching[k])];
  return `
    <section id="${id}" tabindex="-1" aria-labelledby="${id}-heading" aria-roledescription="carousel" data-mentor-carousel class="ap-dark-band bg-navy-950 text-white section-space-major border-y border-white/10 ap-anchor overflow-hidden">
      <div class="max-w-7xl mx-auto px-6">
        <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-5 mb-10">
          <div class="max-w-2xl">
            <span class="inline-block text-xs font-extrabold uppercase tracking-widest text-brand font-display">Our Instructors</span>
            <h2 id="${id}-heading" class="mt-2 text-2xl sm:text-4xl font-black font-display tracking-tight text-white">${heading}</h2>
            <p class="mt-3 text-base sm:text-lg text-zinc-300 leading-relaxed">${text}</p>
          </div>
          <div data-mentor-arrows class="flex items-center gap-2.5 shrink-0">
            <div class="flex items-center gap-0.5 mr-1" role="group" aria-label="Choose a mentor">
              ${order.map((k, i) => `<button type="button" data-mentor-dot="${i}" aria-label="Show ${AP_BIO_TEACHERS[k].name}" aria-current="${i === 0}" class="ap-mentor-dot"></button>`).join("")}
            </div>
            <button type="button" data-mentor-prev aria-label="Previous mentor" class="ap-mentor-arrow">${apBioIcon("chevron", "w-5 h-5 rotate-90")}</button>
            <button type="button" data-mentor-next aria-label="Next mentor" class="ap-mentor-arrow">${apBioIcon("chevron", "w-5 h-5 -rotate-90")}</button>
          </div>
        </div>
        <p class="visually-hidden" data-mentor-status role="status" aria-live="polite"></p>
        <ul role="list" data-mentor-track class="ap-mentor-track flex gap-8 overflow-x-auto snap-x snap-mandatory">
          ${order
            .map((k, i) => {
              const t = AP_BIO_TEACHERS[k];
              return `
          <li data-mentor-slide="${i}" role="group" aria-roledescription="slide" aria-label="${i + 1} of ${order.length}: ${t.name}" class="snap-start shrink-0 w-full">
            <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <div class="lg:col-span-4">
                <div class="rounded-3xl overflow-hidden border border-white/15 bg-navy-900 shadow-2xl max-w-sm mx-auto lg:max-w-none">
                  <img src="${t.card}" srcset="${t.cardSrcset}" sizes="(min-width: 1024px) 30vw, 90vw" width="800" height="1000" loading="lazy"${i > 0 ? ' fetchpriority="low"' : ""} decoding="async" alt="Portrait of ${t.name}, ${t.title}" class="block w-full aspect-[4/5] object-cover object-center" />
                </div>
              </div>
              <div class="lg:col-span-8">
                ${teaching[k] ? `<span class="inline-block mb-4 px-3 py-1 rounded-full bg-success/15 text-success text-xs font-extrabold uppercase tracking-wider font-display">${teaching[k]}</span>` : `<span class="inline-block mb-4 px-3 py-1 rounded-full bg-white/10 text-zinc-200 text-xs font-extrabold uppercase tracking-wider font-display">${escapeHtml(t.role)}</span>`}
                <h3 class="text-2xl sm:text-3xl lg:text-[2.15rem] font-black font-display tracking-tight text-white leading-tight">Meet ${t.name}, ${t.headline}</h3>
                <p class="mt-4 text-base sm:text-lg text-zinc-300 leading-relaxed">${t.bio}</p>
                <ul role="list" class="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
                  ${t.credentials
                    .map(c => `<li class="rounded-2xl border border-white/10 bg-navy-900 px-4 py-3 flex items-start gap-2.5 text-sm font-semibold text-zinc-100"><span class="mt-0.5 text-success">${apBioIcon("check", "w-4 h-4")}</span><span>${c}</span></li>`)
                    .join("")}
                </ul>
              </div>
            </div>
          </li>`;
            })
            .join("")}
        </ul>
      </div>
    </section>`;
}

function renderApBioMentorScript() {
  return `
      // Meet the Mentors: snap carousel with live marker sync, focus rescue when boundary arrow disables, and settled status announcement
      document.querySelectorAll("[data-mentor-carousel]").forEach(root => {
        const track = root.querySelector("[data-mentor-track]");
        const arrows = root.querySelector("[data-mentor-arrows]");
        const prev = root.querySelector("[data-mentor-prev]");
        const next = root.querySelector("[data-mentor-next]");
        const status = root.querySelector("[data-mentor-status]");
        const dots = [...root.querySelectorAll("[data-mentor-dot]")];
        const slides = [...root.querySelectorAll("[data-mentor-slide]")];
        if (!track || !arrows || !prev || !next || slides.length < 2) { if (arrows) arrows.hidden = true; return; }
        const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
        const current = () => Math.max(0, Math.min(slides.length - 1, Math.round(track.scrollLeft / Math.max(1, slides[0].getBoundingClientRect().width + 32))));
        let settledIndex = 0;
        let rafId = 0;
        let settleTimer = 0;
        const syncDots = idx => {
          dots.forEach((d, k) => {
            const val = String(k === idx);
            if (d.getAttribute("aria-current") !== val) d.setAttribute("aria-current", val);
          });
        };
        const syncControls = (idx, announce) => {
          const prevDisabled = idx <= 0;
          const nextDisabled = idx >= slides.length - 1;
          const hadPrevFocus = document.activeElement === prev;
          const hadNextFocus = document.activeElement === next;
          prev.disabled = prevDisabled;
          next.disabled = nextDisabled;
          if (prevDisabled && hadPrevFocus && !nextDisabled) next.focus();
          else if (nextDisabled && hadNextFocus && !prevDisabled) prev.focus();
          syncDots(idx);
          if (announce && status && idx !== settledIndex) {
            settledIndex = idx;
            status.textContent = slides[idx]?.getAttribute("aria-label") || ("Mentor " + (idx + 1) + " of " + slides.length);
          }
        };
        const go = i => {
          const n = Math.max(0, Math.min(slides.length - 1, i));
          syncDots(n);
          track.scrollTo({ left: slides[n].offsetLeft - track.offsetLeft, behavior });
        };
        prev.addEventListener("click", () => go(current() - 1));
        next.addEventListener("click", () => go(current() + 1));
        dots.forEach((d, k) => d.addEventListener("click", () => go(k)));
        track.addEventListener("scroll", () => {
          if (!rafId) {
            rafId = requestAnimationFrame(() => {
              rafId = 0;
              syncDots(current());
            });
          }
          if (!("onscrollend" in window)) {
            clearTimeout(settleTimer);
            settleTimer = setTimeout(() => syncControls(current(), true), 140);
          }
        }, { passive: true });
        if ("onscrollend" in window) {
          track.addEventListener("scrollend", () => syncControls(current(), true));
        }
        window.addEventListener("resize", () => syncControls(current(), false));
        syncControls(0, false);
      });`;
}

/* ----------------------------------------------------------------------------
 * The four programs. Each gets its own page; the overview lists them.
 * Cohort dates are placeholders until the 2027 calendar is confirmed.
 * -------------------------------------------------------------------------- */
const AP_BIO_PROGRAMS = Object.freeze([
  {
    key: "summer",
    days: [2, 4],
    photo: "classMcqTips",
    path: "programs/ap-biology-summer-head-start.html",
    name: "Summer Head-Start",
    season: "Before the school year",
    span: [0, 1],
    listLine: "For students taking AP Biology next year who want to start the first unit already ahead.",
    length: "5 weeks in summer",
    classes: "10 live classes",
    schedule: "Tue &amp; Thu, 8:00 PM ET",
    covers: "All 8 units, previewed",
    title: "AP Biology Summer Head-Start (Live Online)",
    metaDescription: "A 10-class live AP Biology summer course that previews all 8 units, builds core vocabulary, and starts FRQ practice before the school year.",
    h1: `Start AP Biology in September <span class="text-brand">Already Ahead</span>`,
    sub: "Ten live classes over the summer that preview all 8 units, build the core vocabulary, and introduce FRQ writing, so your student walks into the first unit confident instead of catching up.",
    week: [
      ["Tue", "8:00 PM", "Live class", "class"],
      ["Wed", "9:00 PM", "Homework due", "task"],
      ["Thu", "8:00 PM", "Live class", "class"],
      ["Sun", "6:00 PM", "Parent report", "report"]
    ],
    why: {
      alone: [
        ["Overwhelmed in the fall", "Meeting dense topics like cellular respiration for the first time while juggling other AP classes."],
        ["Cramming vocabulary", "Memorizing terms the night before a unit test without understanding how they connect."],
        ["FRQs left until spring", "Reaching second semester without ever learning what the rubric rewards."]
      ],
      instead: [
        ["The hardest ideas, previewed", "Every unit introduced over the summer, so nothing in the fall is brand new."],
        ["Vocabulary before grades count", "The core terms for each unit, learned in a low-pressure setting."],
        ["FRQ practice from week one", "Written answers graded against the College Board rubric from the start."]
      ]
    },
    included: [
      ["video", "10 live classes", "One hour each, recorded for replay."],
      ["target", "Weekly practice sets", "Exam-style questions with clear feedback."],
      ["pen", "Graded FRQs", "Line-by-line feedback against the rubric."],
      ["book", "Summary sheets", "One per unit, to keep for the school year."],
      ["messages", "Instructor Q&amp;A", "Questions answered between classes."],
      ["mail", "Weekly parent report", "Progress in your inbox every week."]
    ],
    scheduleIntro: "Ten one-hour classes, one unit at a time. Every class is recorded.",
    sessions: SUMMER_PREVIEW_SESSIONS.map((title, i) => ({ label: `Class ${i + 1}`, title })),
    cohorts: [
      { id: "summer-2027", label: "Summer 2027", dates: "June 22 to July 22, 2027", start: "2027-06-22", schedule: "Tuesdays &amp; Thursdays, 8:00 to 9:00 PM ET", teacher: "zoey" }
    ],
    priceKind: "single",
    price: AP_BIOLOGY_PRICING.summer10Session,
    plans: [],
    fromPrice: fmtUsd(AP_BIOLOGY_PRICING.summer10Session),
    faqs: [
      { question: "Does my student need any biology background?", answer: "No. The Summer Head-Start is designed for students taking AP Biology next school year. It assumes only what a typical high school biology course covers and builds up from there." },
      { question: "Will this repeat what they learn in class?", answer: "It previews it. Each class introduces a unit’s core ideas and vocabulary, so when the school covers it in depth, your student is reviewing rather than meeting it for the first time." },
      { question: "What if my student misses a class?", answer: "Every class is recorded and posted to the student portal within hours. Your student can rewatch it and bring questions to the instructor between classes." },
      { question: "What happens after the summer?", answer: "Many families continue with the September Yearlong, which follows the school year to the May exam. There is no obligation to continue." },
      { question: "What happens after I enroll?", answer: "Our team confirms your spot and emails you a secure payment link. Once payment is complete, you receive a setup link to send your student with portal access and calendar invites for every class." }
    ],
    cta: "Reserve a Summer Spot"
  },
  {
    key: "september",
    days: [2],
    photo: "classWater",
    path: "programs/ap-biology-september-yearlong.html",
    name: "September Yearlong",
    season: "Alongside the school year",
    span: [3, 11],
    listLine: "For students starting AP Biology in the fall who want steady weekly support from the first unit to the May exam.",
    length: "September to May",
    classes: "34 live classes",
    schedule: "Tuesdays, 8:00 PM ET",
    covers: "All 8 units + exam review",
    title: "AP Biology September Yearlong (Live Online)",
    metaDescription: "A 34-class live AP Biology course from September to the May exam: weekly classes, graded FRQs, office hours, mock exams, and weekly parent reports.",
    h1: `Keep an A in AP Biology All Year and Walk Into May <span class="text-brand">Ready for a 5</span>`,
    sub: "One live class a week from September to the May exam, in step with the school year. Weekly practice sets with clear feedback, graded FRQs, office hours, and a progress report for you every week.",
    week: [
      ["Mon", "6:00 PM", "Office hours", "office"],
      ["Tue", "8:00 PM", "Live class", "class"],
      ["Thu", "5:00 PM", "Office hours", "booked"],
      ["Sun", "6:00 PM", "Parent report", "report"]
    ],
    why: {
      alone: [
        ["Overwhelmed and behind", "Learning dense topics like cellular respiration alone while balancing other AP classes."],
        ["Cramming vocabulary", "Memorizing terms the night before a unit test without understanding how they connect."],
        ["Struggling with FRQs", "Reaching spring without ever learning what the College Board rubric rewards."]
      ],
      instead: [
        ["A steady weekly pace", "One topic at a time, taught live, usually before the school covers it."],
        ["Concepts that connect", "How the processes fit together, which is what AP questions actually test."],
        ["FRQ practice from the first month", "Written answers graded against the rubric all year, so by May the format feels familiar."]
      ]
    },
    included: [
      ["video", "34 live classes", "Weekly, one hour each, recorded for replay."],
      ["target", "Weekly practice sets", "Exam-style questions with clear feedback."],
      ["pen", "Graded FRQs", "Line-by-line feedback against the rubric."],
      ["calendar", "Office hours &amp; unit reviews", "Bookable sessions between classes."],
      ["fileCheck", "Unit tests &amp; mock exams", "In the Vault, with every FRQ graded."],
      ["mail", "Weekly parent report", "Progress in your inbox every week."]
    ],
    scheduleIntro: "One class a week in step with the school year, two midterm review classes, and five weeks of exam review in April.",
    sessions: FULL_34_SESSIONS.map(s => ({ label: `Week ${s.num}`, title: escapeHtml(s.title) })),
    cohorts: [
      { id: "september-2027", label: "September 2027", dates: "September 7, 2027 to the May exam", start: "2027-09-07", schedule: "Tuesdays, 8:00 to 9:00 PM ET", teacher: "zoey" }
    ],
    priceKind: "34",
    plans: ["yearlong", "3pay", "3month", "monthly"],
    fromPrice: `${fmtUsd(AP_BIOLOGY_PRICING.cohort34.monthly)}/mo`,
    faqs: [
      { question: "Is this a good fit if my student is aiming for a 4 or 5?", answer: "Yes. The course is built to keep an A in class and to teach the exact rubric skills that separate a 3 from a 5, with FRQ practice graded every week." },
      { question: "How do the homework and FRQ feedback work?", answer: "Students complete exam-style practice sets on our platform with clear explanations for every answer choice. Instructors grade FRQs line by line against official College Board rubrics and note exactly where points were earned or missed." },
      { question: "What support does my student get outside class?", answer: "Bookable office hours, unit review sessions before school tests, and a private student community where instructors answer questions between classes." },
      { question: "What if my student misses a class?", answer: "Every class is recorded and posted to the student portal within hours. Replays stay available until the May exam." },
      { question: "What are the payment options?", answer: `Prepay (${fmtUsd(AP_BIOLOGY_PRICING.cohort34.fullPrePay)}), 3 monthly payments of ${fmtUsd(AP_BIOLOGY_PRICING.cohort34.threePayInstallment)}, a 3-month block of 12 classes (${fmtUsd(AP_BIOLOGY_PRICING.cohort34.threeMonth)}), or month to month (${fmtUsd(AP_BIOLOGY_PRICING.cohort34.monthly)}/mo, cancel anytime).` },
      { question: "What happens after I enroll?", answer: "Our team confirms your spot and emails you a secure payment link. Once payment is complete, you receive a setup link to send your student with portal access, the Vault, and calendar invites for every class." }
    ],
    cta: "Reserve a September Spot"
  },
  {
    key: "january",
    days: [2, 4],
    trackTeachers: { tue: "zoey", thu: "cora" },
    photo: "classMcqTips",
    path: "programs/ap-biology-january-cohort.html",
    name: "January Cohort",
    season: "Second semester",
    span: [7, 11],
    listLine: "Everything your teen gets from January through May to earn an A in class and score a 5 on the AP exam.",
    length: "January to May",
    classes: "34 live classes",
    schedule: "Tue &amp; Thu, 8:00 PM ET",
    covers: "Semester 1 + Semester 2",
    title: "AP Biology January Cohort (Live Online)",
    metaDescription: "A 34-class live AP Biology dual-track course from January to the May exam. Tuesdays keep students ahead in Semester 2; Thursdays rebuild every Semester 1 unit.",
    h1: `Help Your Teen Get <span class="text-brand">an A in AP Biology</span> and Walk Into Exam Day <span class="text-brand">Ready for a 5</span>`,
    sub: "A complete January-to-May live AP Biology program. Tuesdays keep your teen ahead in their Semester 2 school classes, and Thursdays cover every Semester 1 topic so nothing is missed before the AP exam.",
    week: [
      ["Tue", "8:00 PM", "Semester 2 class", "class"],
      ["Wed", "7:00 PM", "Office hours", "booked"],
      ["Thu", "8:00 PM", "Semester 1 class", "class"],
      ["Sun", "6:00 PM", "Parent report", "report"]
    ],
    whyIntro: "Doing well on the AP Biology exam takes more than getting through spring tests. Students also have to remember everything from first semester, and we help them do both without last-minute cramming.",
    why: {
      alone: [
        ["Forgetting First-Semester Material", "Moving on to Genetics and Evolution in school while feeling shaky on earlier units like enzymes, cellular respiration, and cell signaling, which make up nearly half the AP exam."],
        ["Cramming in April", "Trying to relearn four months of fall chapters on their own right as spring classes and other AP exams pile up."],
        ["Losing Points on FRQs", "Memorizing vocabulary the night before a test without practicing how the College Board actually scores free-response questions."]
      ],
      instead: [
        ["Staying Ahead in School (Tuesdays)", "Covering Semester 2 topics week by week so your teen walks into school quizzes and unit tests already confident in the material."],
        ["Mastering Semester 1 (Thursdays)", "Working through every first-semester unit step by step from the beginning, so earlier gaps are cleared up months before May."],
        ["Consistent FRQ &amp; Exam Practice", "Practicing real AP multiple-choice and free-response questions every week, followed by 5 full weeks of exam review in April."]
      ]
    },
    included: [
      ["video", "34 Live Classes", "Two 1-hour live sessions each week from January 5 to May covering every unit, multiple-choice strategy, and FRQ writing."],
      ["target", "Weekly Practice Sets", "Exam-style stimulus questions with clear step-by-step feedback after every answer so weak spots are fixed early."],
      ["book", "AP Bio Vault &amp; Study Guides", "Full access to the Courses Vault, including short review videos, 8 unit tests, 3 full-length mock exams, and unit summary guides."],
      ["messages", "Direct Teacher Support", "Between classes, students get a supportive Q&amp;A community, bookable office hours, and unit review sessions before school tests."],
      ["clock", "HD Replay Access", "Full HD recording access is provided within hours of every session, allowing flexible review on your teen’s own schedule."],
      ["mail", "After Enrollment &amp; Reports", "You receive a secure setup link for instant student portal access and calendar invites, plus weekly Sunday parent progress emails."]
    ],
    scheduleIntro: "Classes begin January 5 and run every Tuesday and Thursday from 8:00 to 9:00 PM ET. Tuesdays cover Semester 2 topics to keep students ahead in school, and Thursdays cover Semester 1 topics so they master the entire course before May.",
    tracks: JANUARY_TRACK_SESSIONS,
    cohorts: [
      { id: "january-2027", label: "January 2027", dates: "January 5, 2027 to the May exam", start: "2027-01-05", schedule: "Tuesdays &amp; Thursdays, 8:00 to 9:00 PM ET", teacher: "zoey" }
    ],
    priceKind: "34",
    plans: ["yearlong", "3pay"],
    fromPrice: `${fmtUsd(AP_BIOLOGY_PRICING.cohort34.threePayInstallment)}/mo`,
    faqs: [
      {
        question: "What is included in the January Cohort?",
        answer: "Your teen gets 34 live 1-hour classes (Tuesdays and Thursdays at 8:00 PM ET) covering all 8 AP Biology units, weekly exam-style practice sets with clear step-by-step feedback, rubric-graded FRQs, 8 unit tests, 3 full-length mock exams, and full access to the AP Biology Vault. Enrollment also includes bookable office hours, unit review sessions, our instructor-moderated student community, HD class replays, and Sunday parent progress reports."
      },
      {
        question: "How do the two weekly classes work, and will two hours a week be too much?",
        answer: "The schedule is designed to make your teen’s week easier, not heavier. On Tuesdays, we cover Semester 2 units (Gene Regulation, Genetics, Evolution, and Ecology) so students stay ahead of spring school tests and spend less time stuck on homework. On Thursdays, we work through Semester 1 units (Science Practices, Units 1 to 4, and DNA/RNA) step by step from the beginning. Because each class is one focused hour and the two days do not depend on each other, students follow both comfortably without April cramming."
      },
      {
        question: "Why does each night have its own teacher?",
        answer: "Zoey teaches the Tuesday classes (Semester 2 units) and Cora teaches the Thursday classes (Semester 1 units), so each teacher stays focused on one half of the course. Your teen joins both classes in the same portal, and you get one Sunday progress report covering the whole week."
      },
      {
        question: "My student is already in AP Biology. Will Thursdays repeat what they learned in the fall?",
        answer: "Thursdays revisit Semester 1 with an AP exam focus: experimental data analysis, cross-unit connections, and rubric FRQ writing that most school classes move past quickly. Even strong fall students uncover subtle scoring habits in Units 1 to 4 that directly raise their May score."
      },
      {
        question: "How do the weekly practice sets and FRQ feedback work?",
        answer: "Students complete exam-style stimulus multiple-choice sets on our digital platform and get clear, step-by-step explanations after every choice showing why the correct answer works and why each distractor fails. For free-response questions, our instructors grade written answers point by point against official College Board rubrics and highlight the exact phrasing that earns full credit."
      },
      {
        question: "What happens if my teen misses a live class?",
        answer: "Every Tuesday and Thursday class is recorded in HD and posted to the student portal within hours alongside the class notes and practice set. Your teen keeps 24/7 access to every recording right up until the AP Biology exam in May and can bring any follow-up questions to office hours."
      },
      {
        question: "Is this a good fit if my teen is aiming for a 4 or 5?",
        answer: "Yes. Most hardworking students miss out on a 5 not from lack of effort, but because fall units fade by spring or they lose points on how FRQs are worded. Our dual-track structure solves both, helping students earn an A in second semester while practicing the exact rubric skills required for a 5."
      },
      {
        question: "What are the payment options, and what happens right after I enroll?",
        answer: `You can prepay (${fmtUsd(AP_BIOLOGY_PRICING.cohort34.fullPrePay)}) or split tuition into 3 monthly payments of ${fmtUsd(AP_BIOLOGY_PRICING.cohort34.threePayInstallment)}, processed securely through Stripe. Right after enrollment, you receive a setup link to share with your teen for immediate access to the AP Biology Vault, unit summary guides, and calendar invites for all 34 live classes.`
      }
    ],
    cta: "Reserve a January Spot"
  },
  {
    key: "spring",
    days: [1, 2, 4, 5],
    photo: "classMcqTips",
    path: "programs/ap-biology-spring-crash-course.html",
    name: "Spring Crash Course",
    season: "Final weeks before the exam",
    span: [10, 11],
    listLine: "For students who need a focused plan for the last weeks: every unit reviewed, FRQs practiced, and realistic mock exams.",
    length: "2 weeks in April",
    classes: "8 live classes",
    schedule: "Mon, Tue, Thu &amp; Fri, 8:00 PM ET",
    covers: "All 8 units + 3 mock exams",
    title: "AP Biology Spring Crash Course (Live Online)",
    metaDescription: "An 8-class live AP Biology crash course before the May exam: every unit reviewed, 3 full-length mock exams, FRQs graded against the rubric.",
    h1: `Walk Into the AP Biology Exam Prepared, Calm, and <span class="text-brand">Ready for a 5</span>`,
    sub: "Eight focused live classes in the final weeks before the exam, three full-length mock exams with graded FRQs, and answers to your student’s questions right up to exam morning.",
    week: [
      ["Mon", "8:00 PM", "Unit 5 review", "class"],
      ["Tue", "8:00 PM", "Unit 6 review", "class"],
      ["Sat", "10:00 AM", "Mock exam", "task"],
      ["Sun", "6:00 PM", "Mock results", "report"]
    ],
    why: {
      alone: [
        ["Unfocused review", "Spending hours on low-yield material that is unlikely to appear on the exam."],
        ["Weak FRQ strategy", "Answering free-response questions without knowing what graders look for."],
        ["No realistic practice", "Walking into the exam without ever sitting a full-length, timed test."]
      ],
      instead: [
        ["Focused review", "The key ideas from all 8 units, in an order where each class builds on the last."],
        ["Rubric-based FRQ prep", "Answers graded against official College Board rubrics, with clear fixes."],
        ["Three full mock exams", "Timed on our platform, so test day feels familiar."]
      ]
    },
    included: [
      ["video", "8 live classes", "One hour each, recorded for replay."],
      ["clock", "3 full-length mock exams", "Timed, on our platform."],
      ["pen", "Graded FRQs", "Line-by-line feedback against the rubric."],
      ["book", "Review sheets", "One per unit, for the final week."],
      ["messages", "Help until exam morning", "Questions answered in the community."],
      ["mail", "Parent updates", "Mock exam results sent to you."]
    ],
    scheduleIntro: "Eight one-hour review classes across two weeks, with three timed mock exams in between.",
    sessions: SPRING_REVIEW_SESSIONS.map((title, i) => ({ label: `Class ${i + 1}`, title })),
    cohorts: [
      { id: "spring-2027", label: "Spring 2027", dates: "April 19 to April 30, 2027", start: "2027-04-19", schedule: "Mon, Tue, Thu &amp; Fri, 8:00 to 9:00 PM ET", teacher: "zoey" }
    ],
    priceKind: "single",
    price: AP_BIOLOGY_PRICING.crash10Session,
    plans: [],
    fromPrice: fmtUsd(AP_BIOLOGY_PRICING.crash10Session),
    faqs: [
      { question: "Is two weeks enough?", answer: "For a student who has taken the course this year, yes. The crash course doesn’t reteach everything. It reviews what the exam tests most, fixes FRQ habits, and builds stamina with three full mock exams." },
      { question: "How do the mock exams work?", answer: "Students take three timed, full-length mock exams on our platform. Multiple choice is scored instantly, and instructors grade the FRQs line by line against official rubrics." },
      { question: "What if my student misses a class?", answer: "Every class is recorded and posted to the student portal within hours, and replays stay available until the exam." },
      { question: "What support is there before the exam?", answer: "Your student can ask questions in the private student community, and instructors answer them right up to the morning of the exam." },
      { question: "What happens after I enroll?", answer: "Our team confirms your spot and emails you a secure payment link. Once payment is complete, you receive a setup link to send your student with portal access, review sheets, and the mock exam schedule." }
    ],
    cta: "Reserve a Spring Spot"
  }
]);

const AP_BIO_PROGRAM_BY_PATH = Object.freeze(Object.fromEntries(AP_BIO_PROGRAMS.map(p => [p.path, p])));

// Routes for the build: one live page per program
export const AP_BIO_PROGRAM_ROUTES = Object.freeze(
  AP_BIO_PROGRAMS.map(p => ({
    path: p.path,
    status: "live",
    group: "AP Biology — Cohort Programs",
    breadcrumb: ["Programs", "AP Prep", "AP Biology", "Live Group Cohort", p.name],
    title: p.title,
    subtitle: p.metaDescription,
    // Reached from the cohort overview; left out of the format directory so that page is unchanged
    formats: []
  }))
);

export function isApBiologyProgramPage(path) {
  return Boolean(AP_BIO_PROGRAM_BY_PATH[path]);
}

export const AP_BIO_COHORT_FAQS = Object.freeze([
  {
    question: "Why should my student join the current cohort instead of waiting until closer to the AP exam?",
    answer:
      "School unit exams count immediately toward your student’s high school GPA, and waiting until spring cannot raise fall or winter grades on a transcript. AP Biology also builds cumulatively: concepts from Biochemistry, Cells, and Energetics reappear inside spring Genetics, Evolution, and Ecology FRQs. Joining the open cohort now keeps weekly work steady and manageable instead of forcing a stressful April cramming rush alongside other AP exams."
  },
  {
    question: "How do payment options work for the cohort?",
    answer:
      "Every cohort page lists its exact schedule and public tuition up front before you reserve a seat. Full-curriculum 34-class cohorts offer prepay or monthly payment options, while shorter seasonal preview and review cohorts use a single one-time tuition payment covering all live classes, replays, graded FRQs, and study materials."
  },
  {
    question: "Who teaches the live AP Biology classes?",
    answer:
      "Classes are taught live by our top AP Biology instructors, including Zoey (2025–26 National Virtual Teacher of the Year, Johns Hopkins M.S.) and Elena Z. (Honours Biology, University of Waterloo, 4.0 GPA), selected for both their subject mastery and their ability to explain complex concepts clearly."
  },
  {
    question: "What happens between the weekly live classes?",
    answer:
      "Each week follows a clear loop: after the live 1-hour class, your student completes exam-style practice sets with clear step-by-step feedback and writes an FRQ that an instructor grades line by line against the official College Board rubric. Between classes, students can book live office hours, attend pre-test unit reviews, or ask questions in our private student community, and every Sunday parents receive a plain-English progress report."
  },
  {
    question: "What if my student misses a live class due to sports, travel, or a school event?",
    answer:
      "Every live class is recorded in high definition and posted to the student portal within hours alongside the lesson notes and practice set. Replays stay open through the May AP exam, and students can bring any follow-up questions to office hours or the student community."
  },
  {
    question: "Can we see a live AP Biology lesson before enrolling in a cohort?",
    answer:
      "Yes. Ahead of each cohort window we host free live AP Biology webinars for parents and students, where one of our mentors teaches a real exam topic live, answers questions, and walks through upcoming cohort dates."
  },
  {
    question: "What happens right after I reserve a spot?",
    answer:
      "Our academic team confirms your reservation and emails your secure payment link. As soon as tuition is completed, you receive parent and student portal setup links with immediate access to the AP Biology Vault, diagnostic practice, and calendar invites for every live class."
  }
]);

/* ---------- Hero: live class window paired with a full-width aligned weekly schedule strip ---------- */
function renderClassScene(photo = "classWater", opts = { eager: true }) {
  return `<figure class="ap-shot ap-shot-real">${renderShotBar("Live class · AP Biology")}${renderApBioImg(photo, "(min-width: 1024px) 620px, 92vw", opts)}</figure>`;
}

function renderMiniWeek(rows) {
  return `<div class="ap-float-card ap-float-card-sm" aria-label="This week on the student calendar">
              <p class="px-3.5 pt-3 flex items-center justify-between gap-2 text-[11px] font-extrabold uppercase tracking-widest font-display"><span class="inline-flex items-center gap-1.5 text-slate-950 dark:text-white">${apBioIcon("calendar", "w-3.5 h-3.5 text-brand")}This week</span><span class="text-slate-400 dark:text-zinc-500">ET</span></p>
              <ol role="list" class="p-3 pt-2.5 grid grid-cols-1 gap-1.5">
                ${rows
                  .map(
                    ([day, time, text, kind]) => `<li class="grid grid-cols-[2rem_1fr] gap-1.5 items-center">
                  <span class="text-[10px] font-extrabold uppercase tracking-wider text-slate-500 dark:text-zinc-400 font-display">${day}</span>
                  <span class="min-w-0 flex items-center justify-between gap-2 rounded-md px-2 py-1 text-[11px] ${AP_BIO_CHIP[kind] || AP_BIO_CHIP.report}"><span class="min-w-0 truncate"><span class="font-bold tabular-nums">${time}</span>&nbsp; ${text}</span>${kind === "booked" ? `<span class="shrink-0" title="Booked">${apBioIcon("check", "w-3.5 h-3.5")}<span class="visually-hidden">Booked</span></span>` : kind === "office" ? `<span class="shrink-0 px-1.5 py-0.5 rounded bg-white/75 dark:bg-white/10 text-[10px] font-bold">Book</span>` : ""}</span>
                </li>`
                  )
                  .join("")}
              </ol>
            </div>`;
}

function renderHeroCollage(weekRows, photo = "classWater", opts = { eager: true }) {
  return `<div class="ap-float-wrap ap-float-wrap-hero">
            <div class="ap-float-main">${renderClassScene(photo, opts)}</div>
            ${renderMiniWeek(weekRows)}
          </div>`;
}

/* ---------- Shared pieces ---------- */
function renderApBioFaqList(faqs) {
  return faqs
    .map(
      (f, i) => `
            <details class="ap-faq-item"${i === 0 ? " open" : ""}>
              <summary>${escapeHtml(f.question)}</summary>
              <div class="ap-faq-body text-sm sm:text-[15px] text-slate-600 dark:text-zinc-300 leading-relaxed">
                <p>${escapeHtml(f.answer)}</p>
              </div>
            </details>`
    )
    .join("");
}

function renderApBioStickyTopScript() {
  return `
      const siteHeader = document.querySelector("body > header");
      function syncStickyTop() {
        const h = siteHeader ? Math.round(siteHeader.getBoundingClientRect().height) : 0;
        document.documentElement.style.setProperty("--ap-header-h", h + "px");
      }
      syncStickyTop();
      window.addEventListener("resize", syncStickyTop);
      document.querySelectorAll("[data-open-consultation]").forEach(btn => {
        btn.addEventListener("click", () => {
          if (typeof window.openConsultationModal === "function") window.openConsultationModal();
        });
      });
      document.querySelectorAll("img[data-yt-fallback]").forEach(img => {
        const swap = () => {
          if (img.dataset.ytFallback && img.src !== img.dataset.ytFallback) img.src = img.dataset.ytFallback;
        };
        img.addEventListener("load", () => { if (img.naturalWidth <= 120) swap(); }, { once: true });
        img.addEventListener("error", swap, { once: true });
        if (img.complete && img.naturalWidth > 0 && img.naturalWidth <= 120) swap();
      });
      const navLinks = [...document.querySelectorAll(".ap-subnav-links a")];
      if (CSS.supports("scroll-target-group: auto")) {
        const syncAriaCurrent = () => {
          const currentLink = document.querySelector(".ap-subnav-links a:target-current");
          navLinks.forEach(a => {
            if (a === currentLink) a.setAttribute("aria-current", "true");
            else a.removeAttribute("aria-current");
          });
        };
        syncAriaCurrent();
        document.addEventListener("scrollend", syncAriaCurrent, { passive: true });
      } else if ("IntersectionObserver" in window) {
        const spy = new IntersectionObserver(entries => {
          entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            navLinks.forEach(a => {
              const active = a.getAttribute("href") === "#" + entry.target.id;
              a.classList.toggle("target-current", active);
              if (active) a.setAttribute("aria-current", "true");
              else a.removeAttribute("aria-current");
            });
          });
        }, { rootMargin: "-35% 0px -60% 0px" });
        navLinks.forEach(a => { const t = document.querySelector(a.getAttribute("href")); if (t) spy.observe(t); });
      }`;
}

function renderApBioSubnav(links, cta) {
  return `
    <nav aria-label="On this page" class="ap-subnav">
      <div class="max-w-7xl mx-auto px-6 flex items-center justify-between gap-4">
        <ul role="list" class="ap-subnav-links">
          ${links.map(([href, label]) => `<li><a href="#${href}">${label}</a></li>`).join("\n          ")}
        </ul>
        <a href="#${cta[0]}" class="shrink-0 min-h-[40px] px-4 sm:px-5 py-2 rounded-full bg-brand hover:opacity-95 text-white dark:text-navy-950 font-bold text-sm inline-flex items-center gap-2 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand">
          <span>${cta[1]}</span>
        </a>
      </div>
    </nav>`;
}

function renderApBioSectionHead(eyebrow, id, heading, text, center = false) {
  return `<div class="max-w-3xl${center ? " mx-auto text-center" : ""} mb-10 sm:mb-12">
          <span class="inline-block text-xs font-extrabold uppercase tracking-widest text-brand font-display">${eyebrow}</span>
          <h2 id="${id}" class="mt-2 text-2xl sm:text-4xl font-black font-display tracking-tight text-slate-950 dark:text-white">${heading}</h2>
          ${text ? `<p class="mt-3 text-base sm:text-lg text-slate-600 dark:text-zinc-300 leading-relaxed">${text}</p>` : ""}
        </div>`;
}

function renderApBioProof() {
  const proof = [
    ["98%", "Of our AP students scored a 4 or 5", true],
    ["77%", "Scored a 5 (vs. ~16% nationally)", false],
    ["1,200+", "Students taught across our programs", false],
    ["Every Sun", "Written parent progress report", false]
  ];
  return `<dl class="mt-12 pt-8 border-t border-slate-200/90 dark:border-white/10 grid grid-cols-2 sm:grid-cols-4 gap-6">
          ${proof
            .map(
              ([value, label, isSuccess]) => `<div class="flex flex-col-reverse justify-end gap-1">
            <dt class="text-xs sm:text-sm text-slate-600 dark:text-zinc-300 leading-snug">${label}</dt>
            <dd class="text-2xl sm:text-3xl font-black font-display ${isSuccess ? "text-success" : "text-slate-950 dark:text-white"} tabular-nums">${value}</dd>
          </div>`
            )
            .join("")}
        </dl>`;
}

function renderApBioCta(eyebrow, heading, text, primary) {
  return `
        <div class="ap-dark-band mt-16 sm:mt-20 rounded-[2rem] border border-white/10 bg-navy-950 text-white px-7 py-10 sm:px-12 sm:py-14 text-center shadow-xl">
          <span class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-brand text-xs font-extrabold uppercase tracking-widest font-display">
            ${eyebrow}
          </span>
          <h2 class="mt-4 text-2xl sm:text-4xl font-black font-display text-white">${heading}</h2>
          <p class="mt-3 text-base sm:text-lg text-zinc-300 max-w-2xl mx-auto leading-relaxed">${text}</p>
          <div class="mt-7 flex flex-col sm:flex-row items-center justify-center gap-3.5">
            ${primary}
            <button type="button" data-open-consultation class="w-full sm:w-auto min-h-[48px] px-6 py-3.5 rounded-full border border-white/15 bg-white/5 hover:bg-white/10 text-zinc-100 font-bold text-base inline-flex items-center justify-center gap-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand">
              Book a Consultation
            </button>
          </div>
        </div>`;
}

/* ---------- Feature rows shared by the overview and the program pages ---------- */
function apBioFeatureRows() {
  const accent = t => `<span class="text-brand">${t}</span>`;
  return {
    frq: {
      eyebrow: "Rubric FRQ Grading",
      heading: `Every Written Answer, Marked Against the ${accent("Official Rubric")}`,
      text: "Free-response questions make up 50% of the AP Biology score, yet most school classes barely have time to grade them. Our instructors mark every FRQ point by point and show the exact phrasing that earns full credit.",
      points: [
        ["Scored to official College Board rubrics,", "so students see why each point was earned or missed"],
        ["Sentence-level feedback", "showing how to fix Describe, Explain, Predict, and Justify answers"],
        ["Actionable next step:", "the exact video timestamp to rewatch or office-hour slot to book"]
      ],
      quote: "frq",
      shot: renderFrqShot()
    },
    mcq: {
      eyebrow: "Exam-Style Practice",
      heading: `Lab-Data Multiple Choice With ${accent("Clear Step-by-Step Feedback")}`,
      text: "Instead of generic textbook recall quizzes, every unit includes exam-style stimulus sets built around experimental setups, error-bar graphs, and pathway tables, with instant, clear feedback after every question.",
      points: [
        ["Stimulus-based question sets", "mirroring real AP Biology lab figures and data tables"],
        ["Clear explanation on every choice,", "showing why the right answer works and the trap behind each distractor"],
        ["Topic-by-topic score breakdown", "so your student sees right away which concepts to review before a unit test"]
      ],
      quote: "mcq",
      shot: renderMcqShot()
    },
    help: {
      eyebrow: "Mid-Week Support",
      heading: `Real Help Between Classes, ${accent("Before the School Test")}`,
      text: "When a lab report or unit worksheet gets confusing on Wednesday night, your student never waits a full week to get unstuck. They can book live office hours, attend pre-test unit reviews, or ask in our instructor-moderated community.",
      points: [
        ["Bookable live office hours", "multiple evenings and weekend slots each week"],
        ["Dedicated unit review sessions", "timed ahead of major school unit exams"],
        ["Private AP Biology community", "where our mentors answer questions directly"]
      ],
      quote: "help",
      shot: renderHelpShot()
    },
    video: {
      eyebrow: "On-Demand AP Bio Vault",
      heading: `Concise Concept Videos &amp; Notes for ${accent("All 8 Units")}`,
      text: "Every cohort student unlocks the full AP Biology Vault: short visual lessons to preview a topic before class or review at 9 PM before a school test, paired with quick check quizzes.",
      points: [
        ["Bite-sized visual lessons", "organized cleanly across Units 1 through 8"],
        ["Post-lesson check quizzes", "that jump back to the exact minute a student missed"],
        ["Same-day HD class replays", "stored alongside printable summary sheets"]
      ],
      shot: renderVaultShot()
    },
    report: {
      eyebrow: "Built-In Parent Visibility",
      heading: `A Plain-English Progress Report in ${accent("Your Inbox")} Every Sunday`,
      text: "You never have to nag your teen or guess how AP Biology is going. Every Sunday evening we send a clear summary of class attendance, homework completion, quiz trends, and next week’s focus.",
      points: [
        ["Attendance, homework &amp; quiz scores", "summarized clearly in 30 seconds"],
        ["Honest instructor notes", "on what clicked this week and what still needs work"],
        ["Concrete game plan", "for the upcoming week, with one-reply access to our team"]
      ],
      quote: "report",
      shot: renderReportShot()
    }
  };
}

function renderApBioFeatureRows(rows) {
  return rows
    .map(
      (row, i) => `
          <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
            <div class="lg:col-span-5${i % 2 ? " lg:order-2" : ""}">
              <span class="ap-pill">${row.eyebrow}</span>
              <h3 class="mt-3 text-2xl sm:text-[2rem] font-black font-display tracking-tight leading-tight text-slate-950 dark:text-white">${row.heading}</h3>
              <p class="mt-3 text-base text-slate-600 dark:text-zinc-300 leading-relaxed">${row.text}</p>
              <ul role="list" class="mt-5 space-y-3 text-[15px] text-slate-700 dark:text-zinc-200">
                ${row.points.map(([b, rest]) => `<li class="flex items-start gap-2.5">${ICON_CHECK}<span><strong class="font-bold text-slate-950 dark:text-white">${b}</strong> ${rest}</span></li>`).join("")}
              </ul>${row.quote ? renderApBioFeatureQuote(row.quote) : ""}
            </div>
            <div class="lg:col-span-7${i % 2 ? " lg:order-1" : ""}">
              <div class="max-w-xl mx-auto lg:max-w-none">${row.shot}
              </div>
            </div>
          </div>`
    )
    .join("");
}

function renderApBioHelpTabsScript() {
  return `
      // Help between classes: accessible roving tablist with hidden="until-found", beforematch sync, and zero-shift panel height lock
      document.querySelectorAll("[data-help-tabs]").forEach(root => {
        const tabs = [...root.querySelectorAll("[data-help-tab]")];
        const panels = [...root.querySelectorAll("[data-help-panel]")];
        const stage = root.querySelector("[data-help-panels]");
        const syncFocusAttr = () => {
          panels.forEach(p => {
            const visible = !p.hidden;
            const hasInnerStop = Boolean(p.querySelector("a[href], button:not(:disabled), [tabindex='0']"));
            if (visible && !hasInnerStop) p.setAttribute("tabindex", "0");
            else p.removeAttribute("tabindex");
          });
        };
        const syncStageHeight = () => {
          if (!stage) return;
          if (window.innerWidth < 640) { stage.style.minBlockSize = ""; return; }
          stage.style.minBlockSize = "";
          let maxH = 0;
          panels.forEach(p => {
            const prevHidden = p.hidden;
            if (prevHidden) p.hidden = false;
            maxH = Math.max(maxH, Math.ceil(p.getBoundingClientRect().height));
            if (prevHidden) p.hidden = prevHidden;
          });
          if (maxH > 0) stage.style.minBlockSize = maxH + "px";
        };
        const show = (key, moveFocus = false) => {
          tabs.forEach(t => {
            const on = t.dataset.helpTab === key;
            t.setAttribute("aria-selected", String(on));
            t.tabIndex = on ? 0 : -1;
            if (on && moveFocus) t.focus();
          });
          panels.forEach(p => {
            if (p.dataset.helpPanel === key) p.hidden = false;
            else p.hidden = "until-found";
          });
          syncFocusAttr();
        };
        tabs.forEach((t, i) => {
          t.addEventListener("click", () => show(t.dataset.helpTab));
          t.addEventListener("keydown", e => {
            let nextIdx = -1;
            if (e.key === "ArrowRight") nextIdx = (i + 1) % tabs.length;
            else if (e.key === "ArrowLeft") nextIdx = (i - 1 + tabs.length) % tabs.length;
            else if (e.key === "Home") nextIdx = 0;
            else if (e.key === "End") nextIdx = tabs.length - 1;
            if (nextIdx >= 0) {
              e.preventDefault();
              show(tabs[nextIdx].dataset.helpTab, true);
            }
          });
        });
        panels.forEach(p => {
          p.addEventListener("beforematch", () => show(p.dataset.helpPanel));
        });
        syncFocusAttr();
        syncStageHeight();
        window.addEventListener("resize", syncStageHeight);
      });`;
}

/* ============================================================================
 * 2a. COHORT OVERVIEW (/programs/ap-biology-cohort.html)
 * ============================================================================ */
const AP_BIO_WHY_START_NOW = Object.freeze({
  september:
    "School unit exams on Biochemistry, Cells, and Energetics count toward transcript GPA right away. Building FRQ habits at one class a week in the fall prevents a stressful twice-a-week catch-up later.",
  january:
    "Waiting until April leaves four months of first-semester gaps untouched while school classes speed through Genetics, Evolution, and Ecology. Starting in January protects Semester 2 grades and rebuilds Semester 1 calmly before exam season.",
  spring:
    "In the final weeks before the exam, unfocused textbook rereading wastes study hours. Eight targeted review classes plus three graded mock exams lock in the exact rubric habits that separate a 3 or 4 from a 5.",
  summer:
    "Most AP Biology students hit their lowest test scores in September and October while adjusting to AP lab graphs and FRQ rubrics. Previewing all 8 units over the summer lets your student start fall semester already confident."
});

const AP_BIO_FUTURE_AUDIENCE = Object.freeze({
  summer: "Taking AP Biology next school year? Summer Head-Start (pre-fall preview)",
  september: "Beginning full-year AP Biology next fall? September Yearlong Cohort",
  january: "Enrolling for second-semester or spring-block AP Biology? January Cohort",
  spring: "Looking for our April exam-week review & mock-exam sprint? Spring Crash Course"
});

function apBioCohortTuitionSummary(p) {
  const c34 = AP_BIOLOGY_PRICING.cohort34;
  if (p.priceKind === "single") {
    return {
      headline: fmtUsd(p.price),
      unit: "one-time payment",
      sub: `Covers all ${p.classes}, graded FRQs & Vault access`
    };
  }
  if (p.plans.includes("monthly")) {
    return {
      headline: `From ${fmtUsd(c34.monthly)}`,
      unit: "/mo",
      sub: `Or ${fmtUsd(c34.fullPrePay)} in full • 3 × ${fmtUsd(c34.threePayInstallment)} • ${fmtUsd(c34.threeMonth)} (3-mo)`
    };
  }
  return {
    headline: fmtUsd(c34.fullPrePay),
    unit: "full course",
    sub: `Or 3 monthly payments of ${fmtUsd(c34.threePayInstallment)} (all 34 classes)`
  };
}

function renderApBioFeaturedCard(p, featuredKey) {
  const c = p.cohorts[0];
  const t = AP_BIO_TEACHERS[c.teacher];
  const tuition = apBioCohortTuitionSummary(p);
  return `
        <article data-featured-card="${p.key}"${p.key === featuredKey ? "" : " hidden"} class="ap-card ap-card-accent rounded-3xl p-6 sm:p-9 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          <div class="lg:col-span-7">
            <div class="flex flex-wrap items-center gap-2.5">
              <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-success/15 text-success text-xs font-extrabold uppercase tracking-wider font-display">
                <span class="w-1.5 h-1.5 rounded-full bg-current" aria-hidden="true"></span>
                Open for Enrollment
              </span>
              <span class="px-3 py-1 rounded-full bg-slate-100 dark:bg-white/10 text-slate-700 dark:text-zinc-200 text-xs font-bold font-display">${p.season}</span>
            </div>

            <h3 class="mt-4 text-2xl sm:text-4xl font-black font-display tracking-tight text-slate-950 dark:text-white">${p.name}</h3>
            <p class="mt-2 text-sm sm:text-base font-bold text-brand"><span data-start-label="${c.start}" data-start-text="${apBioDateLong(c.start)}">Starts ${apBioDateLong(c.start)}</span> &middot; ${p.schedule} &middot; ${p.classes}</p>
            <p class="mt-3 text-base text-slate-600 dark:text-zinc-300 leading-relaxed">${p.listLine}</p>

            <ul role="list" class="mt-5 space-y-2.5 text-sm text-slate-700 dark:text-zinc-200">
              ${p.why.instead.map(([h, txt]) => `<li class="flex items-start gap-2.5">${ICON_CHECK}<span><strong class="text-slate-950 dark:text-white">${h}:</strong> ${txt}</span></li>`).join("")}
            </ul>

            <div class="mt-6 rounded-2xl border border-brand/20 bg-brand/[0.04] dark:bg-brand/10 px-4 py-3.5 text-xs sm:text-sm text-slate-700 dark:text-zinc-200 leading-relaxed">
              <strong class="font-bold text-slate-950 dark:text-white">Why starting now matters:</strong> ${AP_BIO_WHY_START_NOW[p.key]}
            </div>
          </div>

          <div class="lg:col-span-5 rounded-2xl border border-slate-200/90 dark:border-white/10 bg-slate-50/90 dark:bg-navy-950 p-5 sm:p-6 flex flex-col gap-5">
            <div>
              <p class="text-[11px] font-extrabold uppercase tracking-widest text-brand font-display">Public Tuition</p>
              <p class="mt-1 flex flex-wrap items-baseline gap-x-1.5 text-slate-950 dark:text-white">
                <span class="text-3xl font-black font-display tabular-nums">${tuition.headline}</span>
                <span class="text-sm font-semibold text-slate-600 dark:text-zinc-300">${tuition.unit}</span>
              </p>
              <p class="mt-1 text-xs text-slate-500 dark:text-zinc-400 leading-snug">${tuition.sub}</p>
            </div>

            <dl class="border-y border-slate-200/90 dark:border-white/10 py-3.5 space-y-2.5 text-sm">
              <div class="flex items-center justify-between gap-3">
                <dt class="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-zinc-400 font-display">Scope</dt>
                <dd class="font-bold text-slate-900 dark:text-white text-right">${p.covers}</dd>
              </div>
              <div class="flex items-center justify-between gap-3">
                <dt class="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-zinc-400 font-display">Lead Mentor</dt>
                <dd class="flex items-center gap-2 font-bold text-slate-950 dark:text-white">
                  <img src="${t.portrait}" alt="" width="400" height="500" loading="lazy"${p.key === featuredKey ? "" : ' fetchpriority="low"'} decoding="async" class="w-7 h-7 rounded-full object-cover object-top" />
                  <span>${t.name}</span>
                </dd>
              </div>
            </dl>

            <div class="space-y-2.5">
              <a href="../${p.path}" class="w-full min-h-[50px] px-7 py-3 rounded-full bg-brand hover:opacity-95 text-white dark:text-navy-950 font-black font-display text-base inline-flex items-center justify-center gap-2 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2">
                <span>View ${p.name} &amp; Reserve</span>${ICON_ARROW}
              </a>
              <button type="button" data-open-consultation class="w-full min-h-[44px] px-5 py-2.5 rounded-full border border-slate-300 dark:border-white/15 bg-white hover:bg-slate-100 dark:bg-navy-900 dark:hover:bg-navy-800 text-slate-900 dark:text-white text-sm font-bold inline-flex items-center justify-center gap-1.5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand">
                <span>Questions? Book a Consultation</span>
              </button>
            </div>
          </div>
        </article>`;
}

function renderApBioLaterRow(p, featuredKey) {
  return `
              <li data-later-card="${p.key}"${p.key === featuredKey ? " hidden" : ""}>
                <a href="../${p.path}" data-program-row="${p.key}" class="group py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand rounded-lg">
                  <span class="text-slate-700 dark:text-zinc-200 font-medium">${AP_BIO_FUTURE_AUDIENCE[p.key]}</span>
                  <span class="shrink-0 inline-flex items-center gap-1.5 text-xs font-bold text-brand group-hover:underline">
                    <span>Opens ${apBioOpensIn(p.key)} &middot; Preview schedule</span><span aria-hidden="true">&rarr;</span>
                  </span>
                </a>
              </li>`;
}

export function renderApBiologyCohortPage() {
  const featuredKey = apBioFeaturedKey(new Date());
  const featured = AP_BIO_PROGRAMS.find(p => p.key === featuredKey);
  const title = "AP Biology Live Group Classes & Cohorts";
  const description =
    "98% of our AP students score a 4 or 5. Live weekly AP Biology cohorts with graded FRQs, practice feedback, bookable office hours, and Sunday parent reports.";

  const jsonLd = buildCoursePageGraph({
    routePath: "programs/ap-biology-cohort.html",
    breadcrumb: ["Programs", "AP Prep", "AP Biology", "Live Group Cohort"],
    title: "AP Biology Live Group Cohorts (Summer, September, January & Spring)",
    description,
    courseCode: "AP-BIO-COHORT",
    teaches: AP_BIOLOGY_UNITS.map(u => `${u.unit}: ${u.title}`),
    formats: ["Live Group Cohort"],
    instructorIds: ["https://masteryourcourses.com/#mentor-zoey"],
    faqs: AP_BIO_COHORT_FAQS
  });

  const insideRows = ["frq", "mcq", "help", "video", "report"].map(k => apBioFeatureRows()[k]);
  const weeklyLoopSteps = [
    ["01", "Live Weekly Class", "1-hour interactive lesson on zoom-in diagrams, lab data, and exam traps (recorded in HD)."],
    ["02", "Practice Sets & FRQ", "Exam-style unit practice with clear feedback, plus a written FRQ marked line by line against the rubric."],
    ["03", "Mid-Week Office Hours", "Bookable live Q&A slots, pre-test unit reviews, and mentor answers in the community."],
    ["04", "Sunday Parent Report", "Attendance, quiz scores, and next week’s exact focus delivered straight to your inbox."]
  ];

  const bodyHtml = `
    <!-- 1. Hero (no dollar figures in the hero per editorial rule; real class photo + weekly calendar) -->
    <section class="surface-hero surface-full-bleed relative overflow-hidden pt-10 pb-14 sm:pt-14 sm:pb-16 lg:pt-16 lg:pb-20 border-b border-slate-200/90 dark:border-white/10">
      <div class="max-w-7xl mx-auto px-6">
        ${renderBreadcrumb([
          ["Programs", "../programs/index.html"],
          ["AP Prep", "../programs/ap-prep.html"],
          ["AP Biology", "../programs/ap-biology.html"],
          ["Live Group Cohort", ""]
        ])}
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 xl:gap-14 items-center">
          <div class="lg:col-span-6">
            <span class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand/10 border border-brand/20 text-brand text-xs font-extrabold uppercase tracking-widest font-display mb-4">
              AP Biology • Live Online Group Cohorts
            </span>
            <h1 id="main-heading" tabindex="-1" class="text-3xl sm:text-5xl lg:text-[3.15rem] font-black font-display tracking-tight leading-[1.08] text-slate-950 dark:text-white">
              Stay Ahead Every Week and Walk Into May <span class="text-brand">Ready for a 5</span>
            </h1>
            <p class="mt-5 text-base sm:text-lg text-slate-600 dark:text-zinc-300 leading-relaxed max-w-2xl">
              A live weekly AP Biology class is only the beginning. Between classes, your student gets exam-style practice with clear explanations, line-by-line FRQ rubric grading, and bookable office hours, while you receive a clear progress report every Sunday.
            </p>
            <div class="mt-8 flex flex-col sm:flex-row sm:items-center gap-3.5">
              <a href="#cohort-programs" class="min-h-[50px] px-7 py-3 rounded-full bg-brand hover:opacity-95 text-white dark:text-navy-950 font-black font-display text-base inline-flex items-center justify-center gap-2 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2">
                <span>See Open Cohort &amp; Tuition</span>${ICON_ARROW}
              </a>
              <button type="button" data-open-consultation class="min-h-[50px] px-6 py-3 rounded-full border border-slate-300 dark:border-white/15 bg-white dark:bg-navy-900 hover:bg-slate-100 dark:hover:bg-navy-800 text-slate-900 dark:text-white font-bold text-base inline-flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand">
                Book a Consultation
              </button>
            </div>
            <p class="mt-4 text-xs sm:text-sm font-medium text-slate-600 dark:text-zinc-300">
              <span class="inline-flex items-center gap-1.5 font-bold text-success"><span class="w-2 h-2 rounded-full bg-current" aria-hidden="true"></span>Enrolling now:</span>
              <a href="../${featured.path}" data-featured-link class="font-bold text-slate-950 dark:text-white hover:text-brand underline underline-offset-4"><span data-featured-name>${featured.name}</span></a>
              <span class="text-slate-500 dark:text-zinc-400">&middot; <span data-featured-hero-start>Starts ${apBioDateLong(featured.cohorts[0].start)}</span></span>
            </p>
          </div>
          <div class="lg:col-span-6">
            ${renderHeroCollage([
              ["Mon", "6:00 PM", "Office hours", "office"],
              ["Tue", "8:00 PM", "Live class", "class"],
              ["Thu", "5:00 PM", "Office hours", "booked"],
              ["Sat", "11:00 AM", "Unit review", "task"]
            ])}
          </div>
        </div>
        ${renderApBioProof()}
      </div>
    </section>

    <!-- 2. What every program includes (4-step weekly loop + 5 visual platform walkthroughs) -->
    <section id="cohort-inside" tabindex="-1" aria-labelledby="inside-heading" class="surface-mist surface-full-bleed section-space-major border-b border-slate-200/90 dark:border-white/10 ap-anchor">
      <div class="max-w-7xl mx-auto px-6">
        ${renderApBioSectionHead(
          "How Every Cohort Works",
          "inside-heading",
          "A Complete Weekly System Around Every Live Class",
          "One focused hour of live teaching anchors the week. Here is the four-part loop that turns each lesson into higher unit test scores, stronger FRQs, and zero guesswork at home.",
          true
        )}

        <!-- 4-Step Weekly Cohort Rhythm Strip -->
        <ol role="list" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-16 sm:mb-20">
          ${weeklyLoopSteps
            .map(
              ([num, stepTitle, stepCopy]) => `
          <li class="rounded-2xl border border-slate-200/90 dark:border-white/10 bg-white dark:bg-navy-900 p-5 shadow-sm">
            <span class="text-xs font-black font-display uppercase tracking-widest text-brand">Step ${num}</span>
            <h3 class="mt-1.5 text-base font-black font-display text-slate-950 dark:text-white">${stepTitle}</h3>
            <p class="mt-1.5 text-xs sm:text-sm text-slate-600 dark:text-zinc-300 leading-relaxed">${stepCopy}</p>
          </li>`
            )
            .join("")}
        </ol>

        <div class="space-y-16 sm:space-y-24">
          ${renderApBioFeatureRows(insideRows)}
        </div>

        <div class="mt-14 sm:mt-16 text-center">
          <a href="#cohort-programs" class="min-h-[48px] px-7 py-3 rounded-full bg-slate-950 text-white dark:bg-white dark:text-navy-950 font-black font-display text-sm sm:text-base inline-flex items-center justify-center gap-2 hover:opacity-90 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2">
            <span>See Open Cohort &amp; Tuition</span>${ICON_ARROW}
          </a>
        </div>
      </div>
    </section>

    <!-- 3. Meet the mentors -->
    ${renderApBioMentorsSection({
      id: "cohort-mentors",
      heading: "Meet Our Top AP Biology Instructors",
      text: "Learn directly from award-winning teachers and top biology graduates chosen not just for their credentials, but for their ability to make tough AP Biology concepts click."
    })}

    <!-- 4. Single-Focus Buying Zone: ONLY the cohort open for enrollment now (+ quiet collapsed SEO drawer for other terms) -->
    <section id="cohort-programs" tabindex="-1" aria-labelledby="programs-heading" class="surface-indigo surface-full-bleed section-space-major border-b border-slate-200/90 dark:border-white/10 ap-anchor">
      <div class="max-w-6xl mx-auto px-6">
        ${renderApBioSectionHead(
          "Now Open for Enrollment",
          "programs-heading",
          "Current AP Biology Cohort &amp; Public Tuition",
          "Spots are open now for the cohort built for this point in the AP Biology school year. Reserve your student’s seat below or inspect the full class-by-class syllabus."
        )}

        ${AP_BIO_PROGRAMS.map(p => renderApBioFeaturedCard(p, featuredKey)).join("")}

        <!-- Free Live Webinar + Academic Consultation Strip (webinars are a Phase 3 free resource) -->
        <div data-phase="3" class="mt-8 rounded-2xl border border-slate-200/90 dark:border-white/10 bg-white dark:bg-navy-900 p-5 sm:px-6 sm:py-5 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-sm">
          <div class="flex items-start gap-3.5">
            <span class="ap-path-icon ap-path-icon-sm mt-0.5">
              <svg aria-hidden="true" class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="23 7 16 12 23 17 23 7"/><rect width="15" height="14" x="1" y="5" rx="2"/></svg>
            </span>
            <p class="text-sm text-slate-600 dark:text-zinc-300 leading-relaxed">
              <strong class="font-bold text-slate-950 dark:text-white">Want to experience our teaching before enrolling?</strong> Join an upcoming free live AP Biology webinar for parents and students, or <button type="button" data-open-consultation class="font-bold text-brand hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand rounded">book a consultation</button> for advice on your student’s timeline.
            </p>
          </div>
          <a href="../workshops/index.html" class="shrink-0 min-h-[42px] px-4 py-2 rounded-full border border-brand/30 bg-brand/[0.06] hover:bg-brand/10 text-sm font-bold text-brand inline-flex items-center justify-center gap-1.5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand">
            <span>Register for Free Webinar</span>
            <span aria-hidden="true">&rarr;</span>
          </a>
        </div>

        <!-- Quiet collapsed disclosure for families planning for a different school-year term (preserves 100% SEO crawlability with zero price undercut) -->
        <details class="ap-future-drawer mt-5">
          <summary>Not taking AP Biology this semester? View cohorts for future school-year terms</summary>
          <div class="px-5 pb-4 pt-1 border-t border-slate-200/80 dark:border-white/10">
            <ul role="list" class="divide-y divide-slate-200/70 dark:divide-white/10">
              ${AP_BIO_PROGRAMS.map(p => renderApBioLaterRow(p, featuredKey)).join("")}
            </ul>
          </div>
        </details>
      </div>
    </section>

    <!-- 5. Student results -->
    ${renderApBioStudentResults()}

    <!-- 6. FAQ & closing CTA -->
    <section id="cohort-faq" tabindex="-1" aria-labelledby="cohort-faq-heading" class="surface-hero surface-full-bleed section-space-major ap-anchor">
      <div class="max-w-7xl mx-auto px-6">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div class="lg:col-span-4 lg:sticky lg:top-28">
            <span class="inline-block text-xs font-extrabold uppercase tracking-widest text-brand font-display">Cohort FAQ</span>
            <h2 id="cohort-faq-heading" class="mt-2 text-2xl sm:text-3xl font-black font-display text-slate-950 dark:text-white">Questions Parents Ask Before Enrolling</h2>
            <p class="mt-3 text-sm sm:text-base text-slate-600 dark:text-zinc-300 leading-relaxed">
              Have a specific question about schedules, missed classes, or payment options? <button type="button" data-open-consultation class="font-semibold text-brand hover:underline">Book a consultation</button> and talk directly with our academic team.
            </p>
          </div>
          <div class="lg:col-span-8 space-y-3">${renderApBioFaqList(AP_BIO_COHORT_FAQS)}
          </div>
        </div>
        ${renderApBioCta(
          "Open Cohort Enrollment",
          `Explore the <span data-featured-name>${featured.name}</span>`,
          `<span data-featured-start-line>Classes start ${apBioDateLong(featured.cohorts[0].start)}.</span> Have questions before enrolling? Book a consultation and our team will walk you through every detail.`,
          `<a href="../${featured.path}" data-featured-enroll class="w-full sm:w-auto min-h-[48px] px-7 py-3.5 rounded-full bg-brand hover:opacity-95 text-navy-950 font-black font-display text-base inline-flex items-center justify-center gap-2 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-navy-950"><span>View Program &amp; Reserve</span>${ICON_ARROW}</a>`
        )}
      </div>
    </section>
  `;

  const extraBodyScripts = `
  <script>
    (function () {${renderApBioStickyTopScript()}${renderApBioMentorScript()}

${renderApBioHelpTabsScript()}

      // Feature ONLY the cohort open for enrollment now; keep off-season SEO links inside the collapsed drawer${renderApBioFeaturedScript()}
      const PROGRAMS = ${JSON.stringify(Object.fromEntries(AP_BIO_PROGRAMS.map(p => [p.key, { name: p.name, path: "../" + p.path, start: apBioDateLong(p.cohorts[0].start), iso: p.cohorts[0].start }])))};
      const started = iso => new Date(iso + "T00:00:00") <= new Date();
      const f = PROGRAMS[featuredKey];
      if (f) {
        document.querySelectorAll("[data-featured-card]").forEach(el => { el.hidden = el.dataset.featuredCard !== featuredKey; });
        document.querySelectorAll("[data-later-card]").forEach(el => { el.hidden = el.dataset.laterCard === featuredKey; });
        document.querySelectorAll("[data-featured-name]").forEach(el => { el.textContent = f.name; });
        document.querySelectorAll("[data-featured-hero-start]").forEach(el => { el.textContent = started(f.iso) ? "Started " + f.start + " · Still enrolling" : "Starts " + f.start; });
        document.querySelectorAll("[data-featured-start-line]").forEach(el => { el.textContent = started(f.iso) ? "Classes started " + f.start + ", and you can still join." : "Classes start " + f.start + "."; });
        document.querySelectorAll("[data-start-label]").forEach(el => { el.textContent = (started(el.dataset.startLabel) ? "Started " : "Starts ") + el.dataset.startText + (started(el.dataset.startLabel) ? " · Still enrolling" : ""); });
        document.querySelectorAll("[data-featured-link]").forEach(el => { el.href = f.path; });
        document.querySelectorAll("[data-featured-enroll]").forEach(el => { el.href = f.path; });
      }
    })();
  </script>`;

  return renderSharedShell({
    consult: { course: "ap-biology", format: "Live Group Cohort" },
    prefix: "../",
    title,
    description,
    canonicalPath: "programs/ap-biology-cohort.html",
    noindex: false,
    jsonLd,
    extraHeadCss: renderSharedApBioStyles() + renderApBioCohortStyles(),
    bodyHtml,
    extraBodyScripts
  });
}

/* ============================================================================
 * 2b. PROGRAM PAGES (/programs/ap-biology-{summer-head-start,september-yearlong,january-cohort,spring-crash-course}.html)
 * ============================================================================ */
function renderApBioProgramSchedule(p) {
  if (p.tracks) {
    return `
          <div class="rounded-3xl border border-slate-200/90 dark:border-white/10 bg-white dark:bg-navy-900 overflow-hidden">
            <div class="hidden sm:grid grid-cols-[5rem_1fr_1fr] gap-4 px-5 sm:px-6 py-3 border-b border-slate-200/90 dark:border-white/10 bg-slate-50 dark:bg-navy-950 text-[11px] font-extrabold uppercase tracking-widest text-slate-500 dark:text-zinc-400 font-display">
              <span>Week</span><span>Tuesday · Semester 2</span><span>Thursday · Semester 1</span>
            </div>
            <ol role="list" class="divide-y divide-slate-100 dark:divide-white/5">
              ${p.tracks
                .map(
                  (w, i) => `<li class="${i >= 6 ? "ap-session-extra " : ""}px-5 sm:px-6 py-3.5 grid grid-cols-[4rem_1fr] sm:grid-cols-[5rem_1fr_1fr] gap-x-4 gap-y-1.5 text-sm"${i >= 6 ? " hidden" : ""}>
                <span class="row-span-2 sm:row-span-1 text-[11px] font-extrabold uppercase tracking-wider text-slate-500 dark:text-zinc-400 font-display pt-0.5">Week ${w.week}</span>
                <span class="text-slate-800 dark:text-zinc-100"><span class="sm:hidden text-[11px] font-bold text-brand">Tue </span>${escapeHtml(w.tue.title)}</span>
                <span class="text-slate-800 dark:text-zinc-100"><span class="sm:hidden text-[11px] font-bold text-brand">Thu </span>${escapeHtml(w.thu.title)}</span>
              </li>`
                )
                .join("")}
            </ol>
          </div>`;
  }
  const visible = 8;
  return `
          <ol role="list" class="rounded-3xl border border-slate-200/90 dark:border-white/10 bg-white dark:bg-navy-900 divide-y divide-slate-100 dark:divide-white/5 overflow-hidden">
            ${p.sessions
              .map(
                (s, i) => `<li class="${i >= visible ? "ap-session-extra " : ""}px-5 sm:px-6 py-3.5 grid grid-cols-[4.5rem_1fr] gap-4 text-sm"${i >= visible ? " hidden" : ""}>
              <span class="text-[11px] font-extrabold uppercase tracking-wider text-slate-500 dark:text-zinc-400 font-display pt-0.5">${s.label}</span>
              <span class="text-slate-800 dark:text-zinc-100">${s.title}</span>
            </li>`
              )
              .join("")}
          </ol>`;
}

function renderApBioCohortCard(p, cohort) {
  const t = AP_BIO_TEACHERS[cohort.teacher];
  const open = p.key === apBioFeaturedKey(new Date());
  // Open row of facts, no card: the tuition cards below carry the buttons
  return `
          <article data-cohort-id="${cohort.id}" class="flex flex-col items-center gap-5 text-center">
            <div class="flex flex-wrap items-center justify-center gap-2">
              <p class="text-xs font-extrabold uppercase tracking-widest text-brand font-display">${cohort.label}</p>
              <span data-enroll-badge="open"${open ? "" : " hidden"} class="px-2.5 py-0.5 rounded-full bg-success/15 text-success text-[11px] font-extrabold uppercase tracking-wider">Enrolling now</span>
              <span data-enroll-badge="early"${open ? " hidden" : ""} class="px-2.5 py-0.5 rounded-full bg-white/10 text-zinc-200 text-[11px] font-extrabold uppercase tracking-wider">Reserve early</span>
            </div>
            <ul role="list" class="flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-sm text-zinc-200">
              <li class="inline-flex items-center gap-2"><span class="text-brand">${apBioIcon("calendar", "w-4 h-4")}</span>${cohort.dates}</li>
              <li class="inline-flex items-center gap-2"><span class="text-brand">${apBioIcon("clock", "w-4 h-4")}</span>${cohort.schedule}</li>
              <li class="inline-flex items-center gap-2"><span class="text-brand">${apBioIcon("video", "w-4 h-4")}</span>${p.classes}, recorded in HD</li>
              ${p.trackTeachers ? "" : `<li class="inline-flex items-center gap-2.5">
                <img src="${t.portrait}" alt="" width="400" height="500" loading="lazy" decoding="async" class="w-7 h-7 shrink-0 rounded-full object-cover object-top" />
                <div class="text-left leading-tight"><p class="text-xs text-zinc-400">Teacher</p><p class="font-bold text-white">${t.name}</p></div>
              </li>`}
            </ul>
          </article>`;
}

// Basket item for a cohort session; payment options match the enrollment pop-up.
function apBioCohortBasketItem(p, option) {
  const c = p.cohorts[0];
  const i = AP_BIOLOGY_PRICING.cohort34;
  const CHOICES = {
    yearlong: { key: "yearlong", label: "Prepay", today: i.fullPrePay },
    "3pay": { key: "3pay", label: "3 monthly payments", today: i.threePayInstallment, then: `${fmtUsd(i.threePayInstallment)} in each of the next 2 months` },
    "3month": { key: "3month", label: "3-month block (12 classes)", today: i.threeMonth },
    monthly: { key: "monthly", label: "Month to month", today: i.monthly, then: `${fmtUsd(i.monthly)} each month after, cancel anytime` }
  };
  const options = p.priceKind === "single" ? [{ key: "full", label: "One payment", today: p.price }] : p.plans.map(k => CHOICES[k]);
  return basketItemCohort({
    key: `ap-biology-${p.key}`,
    title: `AP Biology ${p.name}`,
    href: `./${p.path.split("/").pop()}`,
    session: c.id,
    sessionLabel: c.label,
    dates: c.dates.replace(/&amp;/g, "&"),
    options,
    option
  });
}

// Tuition sits inside the dark enroll section: rich cards on navy, matching the webinar sales page close
function renderApBioProgramTuition(p) {
  const cardBase = "ap-plan-card relative rounded-3xl p-6 sm:p-8 flex flex-col bg-white text-slate-950 dark:bg-navy-900 dark:text-white border border-white/10";
  if (p.priceKind === "single") {
    return `
          <div class="${cardBase} ap-plan-best max-w-3xl mx-auto grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8">
            <div class="flex flex-col">
              <h3 class="text-lg font-black font-display">${p.name}</h3>
              <p class="mt-3 flex items-baseline gap-1.5"><span class="text-4xl font-black font-display tabular-nums">${fmtUsd(p.price)}</span><span class="text-sm font-semibold text-slate-500 dark:text-zinc-400">one payment</span></p>
              <p class="mt-1.5 text-sm text-slate-600 dark:text-zinc-300">All ${p.classes} and everything listed</p>
              <button type="button" data-open-cohort-enroll="${p.key}" data-cohort="${p.cohorts[0].id}" class="mt-6 sm:mt-auto w-full min-h-[48px] px-6 py-3 rounded-full bg-brand hover:opacity-95 text-navy-950 font-black font-display text-sm inline-flex items-center justify-center gap-2 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2">
                <span>${p.cta}</span>${ICON_ARROW}
              </button>
              ${renderAddToBasketButton(apBioCohortBasketItem(p), BASKET_BTN_AUTO)}
            </div>
            <ul role="list" class="space-y-2.5 text-sm text-slate-700 dark:text-zinc-200 sm:border-l sm:border-slate-200/90 sm:dark:border-white/10 sm:pl-8">
              ${p.included.map(([, head]) => `<li class="flex items-start gap-2.5">${ICON_CHECK}<span>${head}</span></li>`).join("")}
            </ul>
          </div>`;
  }
  if (p.plans.length === 2) {
    const full = AP_BIO_PLAN_DETAILS[p.plans[0]];
    const split = AP_BIO_PLAN_DETAILS[p.plans[1]];
    const planBullets = p.tracks
      ? [
          "34 Live Classes (Tue &amp; Thu at 8:00 PM ET)",
          "Covers All Semester 1 &amp; Semester 2 Units",
          "8 Unit Tests &amp; 3 Full-Length Mock Exams",
          "Weekly Practice Sets &amp; Rubric FRQ Feedback",
          "Office Hours, HD Replays &amp; Courses Vault"
        ]
      : p.included.slice(0, 5).map(([, head]) => head);
    return `
          <div class="grid grid-cols-1 md:grid-cols-2 gap-7 max-w-4xl mx-auto items-stretch">
            <article class="ap-plan-card ap-plan-best relative rounded-3xl p-7 sm:p-8 flex flex-col bg-white text-slate-950 border-2 border-brand shadow-2xl">
              <span class="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-brand text-navy-950 text-[11px] font-extrabold uppercase tracking-wider font-display whitespace-nowrap">Best Value</span>
              <h3 class="text-xl sm:text-2xl font-black font-display text-center">Full Program: Prepay</h3>
              <p class="mt-1.5 text-xs sm:text-sm text-slate-600 text-center">One-time tuition for the complete ${p.length} AP Biology program.</p>
              <div class="my-6 text-center">
                <p class="text-5xl font-black font-display tabular-nums text-slate-950">${full.price}</p>
                <p class="mt-1 text-xs font-semibold text-slate-500">One-time payment</p>
                <span class="mt-2 inline-block px-3 py-1 rounded-lg bg-emerald-50 text-emerald-800 text-xs font-bold">Saves ${fmtUsd(AP_BIOLOGY_PRICING.cohort34.threePayInstallment * 3 - AP_BIOLOGY_PRICING.cohort34.fullPrePay)} vs. the 3-pay plan</span>
              </div>
              <ul role="list" class="space-y-3 mb-8 text-sm text-slate-700 flex-grow">
                ${planBullets.map(item => `<li class="flex items-start gap-2.5"><span class="mt-0.5 text-emerald-600">${apBioIcon("check", "w-4 h-4")}</span><span>${item}</span></li>`).join("")}
              </ul>
              <button type="button" data-open-cohort-enroll="${p.key}" data-cohort="${p.cohorts[0].id}" data-selected-plan="${p.plans[0]}" class="mt-auto w-full min-h-[52px] px-6 py-3.5 rounded-2xl bg-brand hover:opacity-95 text-navy-950 font-black font-display text-base inline-flex items-center justify-center gap-2 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand">
                <span>Enroll: Prepay</span>${ICON_ARROW}
              </button>
              ${renderAddToBasketButton(apBioCohortBasketItem(p, p.plans[0]), BASKET_BTN_LIGHT)}
            </article>

            <article class="ap-plan-card relative rounded-3xl p-7 sm:p-8 flex flex-col bg-navy-900 text-white border border-white/15">
              <h3 class="text-xl sm:text-2xl font-black font-display text-brand text-center">3-Pay Plan</h3>
              <p class="mt-1.5 text-xs sm:text-sm text-zinc-300 text-center">Full access to the ${p.length} program split into 3 monthly payments.</p>
              <div class="my-6 text-center">
                <p class="text-5xl font-black font-display tabular-nums text-white">${fmtUsd(AP_BIOLOGY_PRICING.cohort34.threePayInstallment)}<span class="text-xl font-normal text-zinc-400">/mo</span></p>
                <p class="mt-1 text-xs font-semibold text-zinc-300">3 monthly payments</p>
              </div>
              <ul role="list" class="space-y-3 mb-8 text-sm text-zinc-200 flex-grow">
                ${planBullets.map(item => `<li class="flex items-start gap-2.5"><span class="mt-0.5 text-brand">${apBioIcon("check", "w-4 h-4")}</span><span>${item}</span></li>`).join("")}
              </ul>
              <button type="button" data-open-cohort-enroll="${p.key}" data-cohort="${p.cohorts[0].id}" data-selected-plan="${p.plans[1]}" class="mt-auto w-full min-h-[52px] px-6 py-3.5 rounded-2xl bg-white hover:bg-zinc-100 text-navy-950 font-black font-display text-base inline-flex items-center justify-center gap-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand">
                <span>Enroll with 3-Pay Plan</span>${ICON_ARROW}
              </button>
              ${renderAddToBasketButton(apBioCohortBasketItem(p, p.plans[1]), BASKET_BTN_DARK)}
            </article>
          </div>`;
  }
  const cards = p.plans.map(key => {
    const d = AP_BIO_PLAN_DETAILS[key];
    const best = Boolean(d.best);
    return `
            <article class="${cardBase}${best ? " ap-plan-best" : ""}">
              ${best ? `<span class="absolute -top-3 left-6 px-3 py-1 rounded-full bg-brand text-navy-950 text-xs font-extrabold uppercase tracking-wider font-display">Best value</span>` : ""}
              <h3 class="text-lg font-black font-display">${d.label}</h3>
              <p class="mt-3 flex items-baseline gap-1"><span class="text-4xl font-black font-display tabular-nums">${d.price}</span></p>
              <p class="mt-1.5 mb-6 text-sm text-slate-600 dark:text-zinc-300">${d.note}</p>
              <button type="button" data-open-cohort-enroll="${p.key}" data-cohort="${p.cohorts[0].id}" data-selected-plan="${key}" class="mt-auto w-full min-h-[48px] px-6 py-3 rounded-full ${best ? "bg-brand hover:opacity-95 text-navy-950" : "bg-slate-950 text-white dark:bg-white dark:text-navy-950 hover:opacity-90"} font-black font-display text-sm inline-flex items-center justify-center gap-2 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2">
                <span>Select</span>${ICON_ARROW}
              </button>
              ${renderAddToBasketButton(apBioCohortBasketItem(p, key), BASKET_BTN_AUTO)}
            </article>`;
  });
  return `
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 items-stretch">${cards.join("")}
          </div>
          <ul role="list" class="mt-8 flex flex-wrap justify-center gap-x-6 gap-y-2.5 text-sm text-zinc-200">
            ${p.included.map(([, head]) => `<li class="flex items-start gap-2"><span class="mt-0.5 text-success">${apBioIcon("check", "w-4 h-4")}</span><span>${head}</span></li>`).join("")}
          </ul>`;
}

/* ---------- Program pages ---------- */

// Session descriptions for the shorter programs (from the program outlines)
const SUMMER_PREVIEW_SUMMARIES = Object.freeze([
  "Get a big picture of the exam, learn effective study strategies, and preview the key concepts of Unit 1.",
  "Strengthen the foundations of cell structures and cellular transport.",
  "Cover the foundation-building topics of thermodynamics, cellular respiration, and photosynthesis.",
  "Understand the basics of the cell cycle, mitosis and meiosis, and cell communication.",
  "Build the foundation for genetics, pedigrees, linkage, and probability calculations.",
  "DNA structure, replication, transcription, and translation.",
  "Gene regulation in prokaryotes and eukaryotes, and foundational biotechnology.",
  "How to approach evolution, natural selection, homology trees, and null hypotheses.",
  "Mechanisms of evolution, Hardy-Weinberg equilibrium, and the chi-square test.",
  "Ecology levels, survivorship curves, and FRQ writing strategies to finish the summer."
]);
const SPRING_REVIEW_SUMMARIES = Object.freeze([
  "How the AP Biology exam works, how to study efficiently, and how to avoid common mistakes.",
  "Foundational chemistry and cell biology, with targeted AP-style examples.",
  "Energy transformation and metabolic processes, with practice questions.",
  "Cell division, reproduction, and communication concepts that appear often on the exam.",
  "Inheritance, genetics, pedigrees, and chromosome-related topics.",
  "DNA, gene expression, mutations, and biotechnology.",
  "Evolution and natural selection, with AP-style examples and exam framing.",
  "Ecology, conservation, and a final Q&A to close any remaining gaps."
]);

// Class dates from the cohort start and its weekdays (0 = Sunday)
function apBioSessionDates(startIso, weekdays, count) {
  const out = [];
  const d = new Date(startIso + "T12:00:00Z");
  while (out.length < count) {
    if (weekdays.includes(d.getUTCDay())) out.push(d.toISOString().slice(0, 10));
    d.setUTCDate(d.getUTCDate() + 1);
  }
  return out;
}
const apBioMonthDay = iso => {
  const d = new Date(iso + "T12:00:00Z");
  return [d.toLocaleDateString("en-US", { month: "short", timeZone: "UTC" }), d.getUTCDate()];
};

function apBioProgramSessions(p) {
  const c = p.cohorts[0];
  if (p.tracks) {
    const flat = p.tracks.flatMap(w => [
      ["Tuesday · Semester 2", w.tue],
      ["Thursday · Semester 1", w.thu]
    ]);
    const dates = apBioSessionDates(c.start, p.days, flat.length);
    return flat.map(([tag, s], i) => ({
      date: dates[i],
      tag,
      title: escapeHtml(s.title),
      summary: s.summary ? escapeHtml(s.summary) : ""
    }));
  }
  const dates = apBioSessionDates(c.start, p.days, p.sessions.length);
  const summaries = p.key === "summer" ? SUMMER_PREVIEW_SUMMARIES : p.key === "spring" ? SPRING_REVIEW_SUMMARIES : FULL_34_SESSIONS.map(s => s.summary);
  return p.sessions.map((s, i) => ({ date: dates[i], tag: s.label, title: s.title, summary: summaries[i] ? escapeHtml(summaries[i]) : "" }));
}

function renderApBioDualTrackWeekCard(w, tueIso, thuIso, p) {
  const tueBy = p?.trackTeachers ? ` · ${AP_BIO_TEACHERS[p.trackTeachers.tue].name}` : "";
  const thuBy = p?.trackTeachers ? ` · ${AP_BIO_TEACHERS[p.trackTeachers.thu].name}` : "";
  const [tueMon, tueDay] = apBioMonthDay(tueIso);
  const [thuMon, thuDay] = apBioMonthDay(thuIso);
  return `
            <details class="ap-week-card group">
              <summary class="ap-week-summary p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center gap-4">
                <span class="flex items-center justify-between lg:justify-start gap-4 shrink-0">
                  <span class="ap-date-chip ap-week-date-chip">
                    <span>Week ${w.week}</span>
                    <strong>${tueMon} ${tueDay} &amp; ${thuMon === tueMon ? thuDay : `${thuMon} ${thuDay}`}</strong>
                  </span>
                  <span class="lg:hidden inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-brand/10 text-brand text-[10px] font-extrabold uppercase tracking-wider font-display">
                    <span>Details</span>
                    <span class="ap-week-chevron" aria-hidden="true"></span>
                  </span>
                </span>
                <span class="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-0 flex-1 min-w-0">
                  <span class="block min-w-0 md:pr-5">
                    <span class="flex items-center gap-2 mb-1 text-[10px] font-extrabold uppercase tracking-wider font-display text-brand"><span class="w-1.5 h-1.5 rounded-full bg-brand"></span>Tue · Semester 2${tueBy}</span>
                    <strong class="block text-sm sm:text-base font-black font-display text-slate-950 dark:text-white leading-snug">${escapeHtml(w.tue.title)}</strong>
                  </span>
                  <span class="block min-w-0 md:pl-5 md:border-l border-slate-200/90 dark:border-white/10">
                    <span class="flex items-center gap-2 mb-1 text-[10px] font-extrabold uppercase tracking-wider font-display text-slate-500 dark:text-zinc-400"><span class="w-1.5 h-1.5 rounded-full bg-slate-500 dark:bg-zinc-400"></span>Thu · Semester 1${thuBy}</span>
                    <strong class="block text-sm sm:text-base font-black font-display text-slate-950 dark:text-white leading-snug">${escapeHtml(w.thu.title)}</strong>
                  </span>
                </span>
                <span class="hidden lg:inline-flex items-center gap-2.5 shrink-0">
                  <span class="visually-hidden">Details</span>
                  <span class="w-9 h-9 rounded-full bg-slate-100 dark:bg-white/10 text-slate-500 dark:text-zinc-300 group-hover:bg-brand group-hover:text-white dark:group-hover:text-navy-950 inline-flex items-center justify-center transition-colors">
                    <span class="ap-week-chevron" aria-hidden="true"></span>
                  </span>
                </span>
              </summary>
              <div class="px-5 pb-6 sm:px-7 sm:pb-7 pt-3 border-t border-slate-100 dark:border-white/10">
                <div class="grid grid-cols-1 md:grid-cols-2 gap-5 pt-2">
                  <div class="rounded-2xl bg-slate-50/90 dark:bg-white/[0.03] border border-slate-200/70 dark:border-white/10 p-5">
                    <p class="text-[10px] font-extrabold uppercase tracking-widest text-brand font-display">Tue, ${tueMon} ${tueDay} &middot; 8:00 PM ET &middot; Semester 2</p>
                    <p class="mt-1 text-base font-black font-display text-slate-950 dark:text-white">${escapeHtml(w.tue.title)}</p>
                    <p class="mt-1 text-sm text-slate-600 dark:text-zinc-300 leading-relaxed">${escapeHtml(w.tue.summary)}</p>
                    <ul role="list" class="mt-3.5 space-y-1.5 text-sm text-slate-700 dark:text-zinc-200">
                      ${w.tue.covered.map(item => `<li class="flex items-start gap-2.5"><span class="w-1.5 h-1.5 rounded-full bg-brand mt-2 shrink-0"></span><span>${escapeHtml(item)}</span></li>`).join("")}
                    </ul>
                  </div>
                  <div class="rounded-2xl bg-slate-50/90 dark:bg-white/[0.03] border border-slate-200/70 dark:border-white/10 p-5">
                    <p class="text-[10px] font-extrabold uppercase tracking-widest text-slate-500 dark:text-zinc-400 font-display">Thu, ${thuMon} ${thuDay} &middot; 8:00 PM ET &middot; Semester 1</p>
                    <p class="mt-1 text-base font-black font-display text-slate-950 dark:text-white">${escapeHtml(w.thu.title)}</p>
                    <p class="mt-1 text-sm text-slate-600 dark:text-zinc-300 leading-relaxed">${escapeHtml(w.thu.summary)}</p>
                    <ul role="list" class="mt-3.5 space-y-1.5 text-sm text-slate-700 dark:text-zinc-200">
                      ${w.thu.covered.map(item => `<li class="flex items-start gap-2.5"><span class="w-1.5 h-1.5 rounded-full bg-slate-500 dark:bg-zinc-400 mt-2 shrink-0"></span><span>${escapeHtml(item)}</span></li>`).join("")}
                    </ul>
                  </div>
                </div>
              </div>
            </details>`;
}

function renderApBioDatedSchedule(p) {
  if (p.tracks) {
    const c = p.cohorts[0];
    const dates = apBioSessionDates(c.start, p.days, p.tracks.length * 2);
    const visibleWeeks = 4;
    const firstBatch = p.tracks.slice(0, visibleWeeks);
    const extraBatch = p.tracks.slice(visibleWeeks);
    return `
          <!-- Dual-Track Legend -->
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
            <div class="ap-card rounded-2xl p-5 flex items-start gap-4">
              <span class="px-3 py-1 rounded-lg bg-brand text-white dark:text-navy-950 text-xs font-black uppercase tracking-wider font-display shrink-0 mt-0.5">Tuesdays</span>
              <div>
                <p class="text-sm font-black font-display text-slate-950 dark:text-white">8:00 PM ET &middot; Semester 2 Units</p>
                <p class="mt-1 text-xs sm:text-sm text-slate-600 dark:text-zinc-300 leading-relaxed">Covers Genetics, Evolution, and Ecology in pace with spring school classes, followed by 5 weeks of full AP Exam review.</p>
              </div>
            </div>
            <div class="ap-card rounded-2xl p-5 flex items-start gap-4">
              <span class="px-3 py-1 rounded-lg bg-slate-900 text-white dark:bg-white dark:text-navy-950 text-xs font-black uppercase tracking-wider font-display shrink-0 mt-0.5">Thursdays</span>
              <div>
                <p class="text-sm font-black font-display text-slate-950 dark:text-white">8:00 PM ET &middot; Semester 1 Units</p>
                <p class="mt-1 text-xs sm:text-sm text-slate-600 dark:text-zinc-300 leading-relaxed">Covers Science Practices, Units 1 to 4, and DNA &amp; Gene Expression from start to finish, plus dedicated FRQ workshops in April.</p>
              </div>
            </div>
          </div>

          <div data-week-accordion class="space-y-4">
            ${firstBatch.map((w, i) => renderApBioDualTrackWeekCard(w, dates[i * 2], dates[i * 2 + 1], p)).join("")}
            <div class="ap-session-extra" data-extra-sessions hidden="until-found">
              <div class="space-y-4 pt-0.5">
                ${extraBatch.map((w, k) => {
                  const idx = visibleWeeks + k;
                  return renderApBioDualTrackWeekCard(w, dates[idx * 2], dates[idx * 2 + 1], p);
                }).join("")}
                <div class="ap-dark-band rounded-[1.75rem] border border-brand/30 bg-navy-950 p-6 sm:p-7 text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-xl">
                  <div class="flex items-center gap-4">
                    <span class="w-14 h-14 rounded-2xl bg-brand/20 border border-brand/30 flex items-center justify-center text-brand shrink-0 font-display font-black text-sm uppercase">May</span>
                    <div>
                      <p class="text-[10px] uppercase font-bold text-brand tracking-widest font-display">All 34 Classes Complete</p>
                      <p class="text-xl font-black font-display text-white mt-0.5">AP Biology Exam Day</p>
                      <p class="text-zinc-300 text-sm mt-0.5">Your teen walks in prepared across all 8 units and ready to score a 5.</p>
                    </div>
                  </div>
                  <span class="px-4 py-2 rounded-full bg-brand text-navy-950 text-xs font-black uppercase tracking-wider font-display shrink-0">Ready for a 5</span>
                </div>
              </div>
            </div>
          </div>

          <div class="mt-8 text-center">
            <button type="button" data-toggle-sessions aria-expanded="false" data-total="Full 17-Week Schedule (34 Classes)" class="min-h-[48px] px-8 py-3 rounded-full border-2 border-brand/25 bg-white dark:bg-navy-900 hover:border-brand/60 text-sm font-bold text-brand inline-flex items-center justify-center gap-2 shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand">Show Full 17-Week Schedule (34 Classes)</button>
          </div>

          <!-- Included Progress Checkpoints -->
          <div class="mt-12">
            <h3 class="text-center text-xs font-extrabold uppercase tracking-widest text-slate-500 dark:text-zinc-400 font-display">Included Progress Checkpoints</h3>
            <div class="mt-5 grid grid-cols-1 md:grid-cols-2 gap-5">
              <div class="ap-card rounded-2xl p-5 sm:p-6 flex items-start gap-4">
                <span class="ap-path-icon font-display font-black text-lg tabular-nums">8</span>
                <div>
                  <h4 class="text-base font-black font-display text-slate-950 dark:text-white">8 Unit Tests (One per Unit)</h4>
                  <p class="mt-1 text-sm text-slate-600 dark:text-zinc-300 leading-relaxed">Unlocked in the portal so your teen can check mastery after finishing each unit or use them to prep right before a school unit exam.</p>
                </div>
              </div>
              <div class="ap-card rounded-2xl p-5 sm:p-6 flex items-start gap-4">
                <span class="ap-path-icon font-display font-black text-lg tabular-nums">3</span>
                <div>
                  <h4 class="text-base font-black font-display text-slate-950 dark:text-white">3 Full-Length AP Mock Exams</h4>
                  <p class="mt-1 text-sm text-slate-600 dark:text-zinc-300 leading-relaxed">Complete timed practice exams in spring with detailed scoring and FRQ feedback, so test day feels familiar and predictable.</p>
                </div>
              </div>
            </div>
          </div>`;
  }

  const sessions = apBioProgramSessions(p);
  const visible = 6;
  const firstSessions = sessions.slice(0, visible);
  const extraSessions = sessions.slice(visible);
  const renderRow = s => {
    const [mon, day] = apBioMonthDay(s.date);
    return `<li class="ap-card rounded-2xl p-4 sm:p-5 flex items-start gap-4">
              <span class="ap-date-chip"><span>${mon}</span><strong>${day}</strong></span>
              <span class="min-w-0">
                <span class="block text-[11px] font-extrabold uppercase tracking-wider text-slate-500 dark:text-zinc-400 font-display">${s.tag} · 8:00–9:00 PM ET</span>
                <span class="mt-0.5 block text-base font-black font-display text-slate-950 dark:text-white">${s.title}</span>
                ${s.summary ? `<span class="mt-1 block text-sm text-slate-600 dark:text-zinc-300 leading-relaxed">${s.summary}</span>` : ""}
              </span>
            </li>`;
  };
  return `
          <ol role="list" class="space-y-3">
            ${firstSessions.map(renderRow).join("")}
          </ol>
          ${
            extraSessions.length
              ? `<div class="ap-session-extra" data-extra-sessions hidden="until-found">
            <ol role="list" start="${visible + 1}" class="space-y-3 mt-3">
              ${extraSessions.map(renderRow).join("")}
            </ol>
          </div>
          <div class="mt-6 text-center">
            <button type="button" data-toggle-sessions aria-expanded="false" data-total="${sessions.length} Classes" class="min-h-[46px] px-6 py-2.5 rounded-full border border-slate-300 dark:border-white/15 bg-white dark:bg-navy-900 hover:border-brand/50 text-sm font-bold text-slate-900 dark:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand">Show ${sessions.length} Classes</button>
          </div>`
              : ""
          }`;
}

// Elevated light-surface Instructor Resume Card (matching januarycohort.html instead of repeating the dark mentor band from the overview page)
function renderApBioProgramInstructorSection(p) {
  const pair = p.trackTeachers;
  const team = p.team;
  const teaching = team
    ? {}
    : pair
      ? { [pair.tue]: "Teaches Tuesdays · Semester 2", [pair.thu]: "Teaches Thursdays · Semester 1" }
      : Object.fromEntries(p.cohorts.map(c => [c.teacher, `Teaching ${c.label}`]));
  const order = team ? team : pair ? [pair.tue, pair.thu] : [...Object.keys(teaching), ...AP_BIO_MENTOR_ORDER.filter(k => !teaching[k])];
  return `
    <section id="program-mentors" tabindex="-1" aria-labelledby="program-mentors-heading" aria-roledescription="carousel" data-mentor-carousel class="surface-hero surface-full-bleed section-space-major border-b border-slate-200/90 dark:border-white/10 ap-anchor overflow-hidden">
      <div class="max-w-6xl mx-auto px-6">
        <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-5 mb-12">
          <div class="max-w-3xl">
            <span class="ap-pill">${pair || team ? "Meet Our Team" : "Meet Your Teen’s Instructor"}</span>
            <h2 id="program-mentors-heading" class="mt-3 text-3xl sm:text-4xl font-black font-display tracking-tight text-slate-950 dark:text-white leading-tight">${team ? p.teamHeading || "Built by Johns Hopkins Experts" : pair ? "Learn From Top AP Biology Instructors" : "Meet Our Top AP Biology Instructors"}</h2>
            
          </div>
          <div data-mentor-arrows class="flex items-center gap-2.5 shrink-0">
            <div class="flex items-center gap-0.5 mr-1" role="group" aria-label="Choose a mentor">
              ${order.map((k, i) => `<button type="button" data-mentor-dot="${i}" aria-label="Show ${AP_BIO_TEACHERS[k].name}" aria-current="${i === 0}" class="ap-gallery-dot"></button>`).join("")}
            </div>
            <button type="button" data-mentor-prev aria-label="Previous mentor" class="ap-gallery-arrow">${apBioIcon("chevron", "w-5 h-5 rotate-90")}</button>
            <button type="button" data-mentor-next aria-label="Next mentor" class="ap-gallery-arrow">${apBioIcon("chevron", "w-5 h-5 -rotate-90")}</button>
          </div>
        </div>
        <p class="visually-hidden" data-mentor-status role="status" aria-live="polite"></p>
        <ul role="list" data-mentor-track class="ap-mentor-track flex gap-8 overflow-x-auto snap-x snap-mandatory">
          ${order
            .map((k, i) => {
              const t = AP_BIO_TEACHERS[k];
              return `
          <li data-mentor-slide="${i}" role="group" aria-roledescription="slide" aria-label="${i + 1} of ${order.length}: ${t.name}" class="snap-start shrink-0 w-full">
            <div class="ap-card rounded-[2.5rem] p-6 sm:p-10 md:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <div class="lg:col-span-5 relative max-w-sm mx-auto lg:max-w-none w-full">
                <div class="rounded-[2rem] overflow-hidden border-4 border-white dark:border-white/10 shadow-xl bg-navy-900">
                  <img src="${t.card}" srcset="${t.cardSrcset}" sizes="(min-width: 1024px) 34vw, 90vw" width="800" height="1000" loading="lazy"${i > 0 ? ' fetchpriority="low"' : ""} decoding="async" alt="Portrait of ${t.name}, ${t.title}" class="block w-full aspect-[4/5] object-cover object-center" />
                </div>
                ${t.rating === false ? "" : `<div class="absolute -bottom-3 right-3 sm:-right-3 rounded-2xl bg-white dark:bg-navy-900 border border-slate-200/90 dark:border-white/15 px-3.5 py-2.5 shadow-lg flex items-center gap-2.5">
                  <span class="w-9 h-9 rounded-full bg-amber-100 dark:bg-amber-400/15 text-rating flex items-center justify-center">
                    <svg aria-hidden="true" class="w-4 h-4 fill-current" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>
                  </span>
                  <div>
                    <p class="text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-zinc-400 leading-none">Student Rating</p>
                    <p class="mt-0.5 text-sm font-black font-display text-slate-950 dark:text-white">5.0 / 5.0</p>
                  </div>
                </div>`}
              </div>
              <div class="lg:col-span-7 mt-2 lg:mt-0">
                <div class="flex flex-wrap gap-2 mb-5">
                  ${teaching[k] ? `<span class="px-3.5 py-1 rounded-full bg-emerald-100 text-emerald-800 dark:bg-emerald-400/15 dark:text-emerald-300 text-xs font-extrabold uppercase tracking-wider font-display">${teaching[k]}</span>` : ""}
                  <span class="px-3.5 py-1 rounded-full bg-brand/10 text-brand text-xs font-extrabold uppercase tracking-wider font-display">${t.headline}</span>
                </div>
                <h3 class="text-3xl sm:text-5xl font-black font-display text-slate-950 dark:text-white tracking-tight">Meet ${t.name}.</h3>
                <p class="mt-1.5 text-sm sm:text-base font-extrabold uppercase tracking-wider text-brand font-display">${escapeHtml(t.role)}</p>
                <p class="mt-4 text-base sm:text-lg text-slate-600 dark:text-zinc-300 leading-relaxed">${t.bio}</p>
                <div class="ap-dark-band mt-6 rounded-3xl bg-navy-950 border border-white/10 p-6 sm:p-7 text-white">
                  <p class="text-[11px] font-extrabold uppercase tracking-widest text-brand font-display mb-4">Selected Credentials</p>
                  <ul role="list" class="space-y-3">
                    ${t.credentials
                      .map(
                        c => `<li class="flex items-start gap-3 text-sm text-zinc-200"><span class="mt-0.5 w-5 h-5 rounded-full bg-white/10 text-success flex items-center justify-center shrink-0">${apBioIcon("check", "w-3.5 h-3.5")}</span><strong class="font-semibold text-white">${c}</strong></li>`
                      )
                      .join("")}
                  </ul>
                </div>
              </div>
            </div>
          </li>`;
            })
            .join("")}
        </ul>
      </div>
    </section>`;
}

// Success gallery: one video story at a time, with crisp 1280x720 thumbnails, unobstructed faces, 27.6px markers, and polite status announcements
function renderApBioSuccessGallery() {
  const stories = AP_BIO_VIDEO_STORIES;
  return `
    <section id="program-results" tabindex="-1" aria-labelledby="gallery-heading" aria-roledescription="carousel" data-gallery class="surface-mist surface-full-bleed section-space-major border-b border-slate-200/90 dark:border-white/10 ap-anchor">
      <div class="max-w-6xl mx-auto px-6">
        <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
          <div class="max-w-2xl">
            <span class="ap-pill">Student Results</span>
            <h2 id="gallery-heading" class="mt-3 text-3xl sm:text-5xl font-black font-display tracking-tight text-slate-950 dark:text-white">The Success Gallery</h2>
            <p class="mt-3 text-base sm:text-lg text-slate-600 dark:text-zinc-300 leading-relaxed">Join the 98% of our AP students who earn a 4 or 5 on their official AP Biology exam.</p>
          </div>
          <div class="ap-card rounded-2xl px-5 py-4 flex items-center gap-3 shrink-0">
            <span class="text-3xl font-black font-display text-success tabular-nums">98%</span>
            <span class="text-[11px] font-extrabold uppercase tracking-widest text-slate-500 dark:text-zinc-400 font-display leading-tight">Scored<br />a 4 or 5</span>
          </div>
        </div>
        <div class="relative">
          <p data-gallery-status role="status" aria-live="polite" class="visually-hidden"></p>
          <ul role="list" data-gallery-track class="ap-mentor-track flex gap-12 overflow-x-auto snap-x snap-mandatory">
            ${stories
              .map(
                (st, i) => `<li data-gallery-slide="${i}" role="group" aria-roledescription="slide" aria-label="${i + 1} of ${stories.length}: ${escapeHtml(st.name)}" class="snap-start shrink-0 w-full">
              <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                <a href="../results.html#video-story-${escapeHtml(st.id)}" class="lg:col-span-7 group relative block aspect-video rounded-3xl overflow-hidden bg-navy-950 border-4 border-white dark:border-white/10 shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand">
                  <img src="https://i.ytimg.com/vi/${escapeHtml(st.youtubeId)}/${escapeHtml(st.thumbQuality)}.jpg" data-yt-fallback="https://i.ytimg.com/vi/${escapeHtml(st.youtubeId)}/hqdefault.jpg" alt="" width="1280" height="720" loading="lazy"${i > 0 ? ' fetchpriority="low"' : ""} decoding="async" class="absolute inset-0 w-full h-full object-cover opacity-95 group-hover:opacity-100 transition-opacity" />
                  <span class="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-navy-950/85 via-navy-950/35 to-transparent pointer-events-none" aria-hidden="true"></span>
                  <span class="absolute bottom-4 left-4 inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-navy-950/90 border border-white/20 text-white text-xs font-extrabold uppercase tracking-wider font-display shadow-lg group-hover:bg-brand group-hover:text-navy-950 group-hover:border-brand transition-colors" aria-hidden="true">
                    <svg class="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24"><polygon points="6 4 19 12 6 20 6 4"/></svg>
                    <span>Watch story</span>
                  </span>
                  <span class="visually-hidden">Watch the video story from ${escapeHtml(st.name)}</span>
                </a>
                <div class="lg:col-span-5">
                  <p class="text-2xl font-black font-display text-slate-950 dark:text-white">${escapeHtml(st.name)}</p>
                  <p class="mt-0.5 text-xs font-extrabold uppercase tracking-widest text-slate-500 dark:text-zinc-400 font-display">${escapeHtml(st.role)}</p>
                  <p class="mt-4 flex flex-wrap items-center gap-2 text-[11px] font-extrabold uppercase tracking-wider">
                    <span class="px-2.5 py-1 rounded-md bg-slate-200/80 text-slate-700 dark:bg-white/10 dark:text-zinc-200">${escapeHtml(st.before)}</span>
                    <span class="px-2.5 py-1 rounded-md bg-emerald-100 text-emerald-800 dark:bg-emerald-400/15 dark:text-emerald-300">${escapeHtml(st.after)}</span>
                  </p>
                  <blockquote class="mt-5 text-base sm:text-lg italic leading-relaxed text-slate-700 dark:text-zinc-200">&ldquo;${escapeHtml(st.quote)}&rdquo;</blockquote>
                </div>
              </div>
            </li>`
              )
              .join("")}
          </ul>
          <div class="mt-8 flex items-center justify-center gap-3">
            <button type="button" data-gallery-prev aria-label="Previous story" class="ap-gallery-arrow">${apBioIcon("chevron", "w-5 h-5 rotate-90")}</button>
            <div class="flex items-center gap-0.5" role="group" aria-label="Choose a story">
              ${stories.map((st, i) => `<button type="button" data-gallery-dot="${i}" aria-label="Show ${escapeHtml(st.name)}" aria-current="${i === 0}" class="ap-gallery-dot"></button>`).join("")}
            </div>
            <button type="button" data-gallery-next aria-label="Next story" class="ap-gallery-arrow">${apBioIcon("chevron", "w-5 h-5 -rotate-90")}</button>
          </div>
        </div>
      </div>
    </section>`;
}

function renderApBioGalleryScript() {
  return `
      // Success gallery: snap carousel with rAF marker sync and settled status announcement
      document.querySelectorAll("[data-gallery]").forEach(root => {
        const track = root.querySelector("[data-gallery-track]");
        const slides = [...root.querySelectorAll("[data-gallery-slide]")];
        const dots = [...root.querySelectorAll("[data-gallery-dot]")];
        const prev = root.querySelector("[data-gallery-prev]");
        const next = root.querySelector("[data-gallery-next]");
        const status = root.querySelector("[data-gallery-status]");
        if (!track || slides.length < 2) return;
        const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
        const current = () => Math.max(0, Math.min(slides.length - 1, Math.round(track.scrollLeft / Math.max(1, slides[0].getBoundingClientRect().width + 48))));
        let settledIndex = 0;
        let rafId = 0;
        let settleTimer = 0;
        const syncDots = idx => {
          dots.forEach((d, k) => {
            const val = String(k === idx);
            if (d.getAttribute("aria-current") !== val) d.setAttribute("aria-current", val);
          });
        };
        const onSettle = () => {
          const idx = current();
          syncDots(idx);
          if (status && idx !== settledIndex) {
            settledIndex = idx;
            status.textContent = slides[idx]?.getAttribute("aria-label") || ("Story " + (idx + 1) + " of " + slides.length);
          }
        };
        const go = i => {
          const n = (i + slides.length) % slides.length;
          syncDots(n);
          track.scrollTo({ left: slides[n].offsetLeft - track.offsetLeft, behavior });
        };
        prev?.addEventListener("click", () => go(current() - 1));
        next?.addEventListener("click", () => go(current() + 1));
        dots.forEach((d, k) => d.addEventListener("click", () => go(k)));
        track.addEventListener("scroll", () => {
          if (!rafId) {
            rafId = requestAnimationFrame(() => {
              rafId = 0;
              syncDots(current());
            });
          }
          if (!("onscrollend" in window)) {
            clearTimeout(settleTimer);
            settleTimer = setTimeout(onSettle, 140);
          }
        }, { passive: true });
        if ("onscrollend" in window) {
          track.addEventListener("scrollend", onSettle);
        }
        syncDots(0);
      });`;
}

function renderApBioEnrollLink(label, cls) {
  return `<a href="#program-enroll" class="${cls}"><span>${label}</span>${ICON_ARROW}</a>`;
}
const AP_BIO_BTN_PRIMARY = "min-h-[52px] px-8 py-3.5 rounded-2xl bg-brand hover:opacity-95 text-white dark:text-navy-950 font-black font-display text-base inline-flex items-center justify-center gap-2 transition-opacity shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2";
const AP_BIO_BTN_DARK = "min-h-[52px] px-8 py-3.5 rounded-2xl bg-slate-950 hover:bg-slate-800 text-white dark:bg-white dark:text-navy-950 font-black font-display text-base inline-flex items-center justify-center gap-2 transition-colors shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2";

// Hero visual: a real class photo with a small "next cohort" card over its bottom-right corner (no price)
function renderApBioHeroStructureCard(p, c0, t0, badge) {
  return `<div class="ap-float-wrap ap-float-wrap-hero">
              <div class="ap-float-main">${renderClassScene(p.photo || "classWater")}</div>
              <div class="ap-float-card ap-float-card-hero p-4 sm:p-5">
                <div class="flex items-center justify-between gap-2">
                  <p class="text-[11px] font-extrabold uppercase tracking-widest text-slate-500 dark:text-zinc-400 font-display">Next cohort</p>
                  <span class="flex">${badge(true)}</span>
                </div>
                <p class="mt-1.5 text-xl font-black font-display text-slate-950 dark:text-white">Starts ${apBioDateLong(c0.start)}</p>
                <p class="mt-0.5 text-sm text-slate-600 dark:text-zinc-300">${p.schedule}</p>
                ${p.trackTeachers ? "" : `<p class="mt-3.5 pt-3.5 border-t border-slate-200/90 dark:border-white/10 flex items-center gap-2.5 text-sm text-slate-600 dark:text-zinc-300">
                  <img src="${t0.portrait}" alt="" width="400" height="500" class="w-8 h-8 shrink-0 rounded-full object-cover object-top" />
                  <span>Instructor: <strong class="text-slate-950 dark:text-white">${t0.name}</strong></span>
                </p>`}
              </div>
            </div>`;
}


export function renderApBiologyProgramPage(path) {
  const p = AP_BIO_PROGRAM_BY_PATH[path];
  if (!p) throw new Error(`Unknown AP Biology program page: ${path}`);
  const teacherKeys = [...new Set(p.cohorts.map(c => c.teacher))];

  const jsonLd = buildCoursePageGraph({
    routePath: p.path,
    breadcrumb: ["Programs", "AP Prep", "AP Biology", "Live Group Cohort", p.name],
    title: `AP Biology ${p.name}`,
    description: p.metaDescription,
    courseCode: `AP-BIO-${p.key.toUpperCase()}`,
    teaches: AP_BIOLOGY_UNITS.map(u => `${u.unit}: ${u.title}`),
    formats: ["Live Group Cohort"],
    instructorIds: teacherKeys.map(k => `https://masteryourcourses.com/#mentor-${k}`),
    faqs: p.faqs
  });
  // The "Live Group Cohort" crumb points to the AP Biology cohort overview
  const crumbs = jsonLd["@graph"].find(n => n["@type"] === "BreadcrumbList");
  if (crumbs) crumbs.itemListElement[4].item = "https://masteryourcourses.com/programs/ap-biology-cohort.html";

  const c0 = p.cohorts[0];
  const open0 = p.key === apBioFeaturedKey(new Date());
  const t0 = AP_BIO_TEACHERS[c0.teacher];
  const sessionCount = p.tracks ? p.tracks.length * 2 : p.sessions.length;
  const badge = (light = false) => `<span data-enroll-badge="open"${open0 ? "" : " hidden"} class="px-2.5 py-0.5 rounded-full ${light ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-400/15 dark:text-emerald-300" : "bg-success/15 text-success"} text-[11px] font-extrabold uppercase tracking-wider">Enrolling now</span><span data-enroll-badge="early"${open0 ? " hidden" : ""} class="px-2.5 py-0.5 rounded-full ${light ? "bg-slate-100 text-slate-700 dark:bg-white/10 dark:text-zinc-200" : "bg-white/10 text-zinc-200"} text-[11px] font-extrabold uppercase tracking-wider">Reserve early</span>`;

  const bodyHtml = `
    <!-- 1. Hero: clean website headline + concise promise on the left, compact cohort schedule card (no price) on the right -->
    <section class="ap-hero-dark ap-dark-band relative overflow-hidden bg-navy-950 text-white pt-12 pb-16 sm:pt-16 sm:pb-24 border-b border-white/10">
      <div class="max-w-7xl mx-auto px-6">
        <nav aria-label="Breadcrumb" class="text-xs sm:text-sm font-medium text-zinc-400 mb-8 flex flex-wrap items-center gap-2">
          <a href="../index.html" class="hover:text-white">Home</a><span aria-hidden="true">/</span>
          <a href="../programs/ap-biology.html" class="hover:text-white">AP Biology</a><span aria-hidden="true">/</span>
          <a href="../programs/ap-biology-cohort.html" class="hover:text-white">Live Group Cohorts</a><span aria-hidden="true">/</span>
          <span class="text-white font-bold" aria-current="page">${p.name}</span>
        </nav>
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 xl:gap-16 items-center">
          <div class="lg:col-span-6">
            <span class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-white/15 bg-white/10 text-brand text-xs font-extrabold uppercase tracking-widest font-display">AP Biology · ${p.name}</span>
            <h1 id="main-heading" tabindex="-1" class="mt-5 text-4xl sm:text-5xl lg:text-[3.1rem] font-black font-display tracking-tight leading-[1.08] text-white">${p.h1}</h1>
            <p class="mt-5 text-lg sm:text-xl text-zinc-300 leading-relaxed max-w-2xl">${p.sub}</p>
            <div class="mt-8 flex flex-col sm:flex-row sm:items-center gap-3.5">
              <a href="#program-enroll" class="min-h-[52px] px-7 py-3.5 rounded-full bg-brand hover:opacity-95 text-navy-950 font-black font-display text-base inline-flex items-center justify-center gap-2 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-navy-950">
                <span>Reserve My Teen’s Spot</span>${ICON_ARROW}
              </a>
              <a href="#program-schedule" class="min-h-[52px] px-6 py-3.5 rounded-full border border-white/15 bg-white/5 hover:bg-white/10 text-white font-bold text-sm sm:text-base inline-flex items-center justify-center gap-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand">
                <span>View Full ${sessionCount}-Class Schedule</span>
              </a>
            </div>
            <dl class="mt-10 grid grid-cols-3 max-w-xl divide-x divide-white/10">
              <div class="pr-4">
                <dt class="visually-hidden">Students scoring a 4 or 5</dt>
                <dd class="text-2xl sm:text-3xl font-black font-display text-success tabular-nums">98%</dd>
                <dd class="mt-1 text-xs sm:text-sm text-zinc-400 leading-snug">scored a 4 or 5</dd>
              </div>
              <div class="px-4 sm:px-6">
                <dt class="visually-hidden">Live classes</dt>
                <dd class="text-2xl sm:text-3xl font-black font-display text-white tabular-nums">${sessionCount}</dd>
                <dd class="mt-1 text-xs sm:text-sm text-zinc-400 leading-snug">live classes</dd>
              </div>
              <div class="pl-4 sm:pl-6">
                <dt class="visually-hidden">First class</dt>
                <dd class="text-2xl sm:text-3xl font-black font-display text-white">${apBioMonthDay(c0.start).join(" ")}</dd>
                <dd class="mt-1 text-xs sm:text-sm text-zinc-400 leading-snug">first class</dd>
              </div>
            </dl>
          </div>
          <div class="lg:col-span-6">
            ${renderApBioHeroStructureCard(p, c0, t0, badge)}
          </div>
        </div>
      </div>
    </section>

    ${renderApBioSubnav(
      [["program-included", "What’s Included"], ["program-mentors", "Instructor"], ["program-why", "Why This Program"], ["program-results", "Results"], ["program-schedule", "Schedule"], ["program-faq", "FAQ"]],
      ["program-enroll", "Reserve a Spot"]
    )}

    <!-- 2. Compact Schedule Preview (matching the webinar sales page) -->
    <section aria-labelledby="schedule-band-heading" class="surface-hero surface-full-bleed py-12 sm:py-14 border-b border-slate-200/90 dark:border-white/10">
      <div class="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
        <div>
          <h2 id="schedule-band-heading" class="text-2xl sm:text-3xl font-black font-display tracking-tight text-slate-950 dark:text-white">Live Class Schedule</h2>
          <p class="mt-3 text-base sm:text-lg text-slate-600 dark:text-zinc-300 leading-relaxed">${p.tracks ? "Two one-hour classes a week from January 5 to the May exam. Tuesdays keep your teen ahead in school. Thursdays go back over first semester so nothing is shaky by May." : "See exactly when each live class happens and what your student will cover from start to finish."}</p>
          ${p.tracks ? "" : `<ul role="list" class="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 text-sm text-slate-700 dark:text-zinc-200 font-medium">
            ${
              `<li class="flex items-center gap-2.5">${ICON_CHECK}<span>One hour per live class</span></li>
            <li class="flex items-center gap-2.5">${ICON_CHECK}<span>Every class recorded for replay</span></li>
            <li class="flex items-center gap-2.5">${ICON_CHECK}<span>AP-style practice in every class</span></li>
            <li class="flex items-center gap-2.5">${ICON_CHECK}<span>Office hours between classes</span></li>`
            }
          </ul>`}
        </div>
        ${p.tracks ? `<div class="ap-card rounded-[2rem] p-6 sm:p-8">
          <ul role="list" class="divide-y divide-slate-200/90 dark:divide-white/10">
            <li class="pb-5 flex items-start gap-4">
              <span class="ap-band-chip ap-date-chip"><span>Tue</span><strong>8<small class="text-[0.6em]">PM</small></strong></span>
              <span><span class="block text-lg font-black font-display text-slate-950 dark:text-white">Semester 2 units</span><span class="mt-0.5 block text-sm text-slate-600 dark:text-zinc-300 leading-relaxed">Genetics, evolution and ecology, in step with school, then five weeks of exam review.</span></span>
            </li>
            <li class="pt-5 flex items-start gap-4">
              <span class="ap-band-chip ap-date-chip ap-date-chip-dark"><span>Thu</span><strong>8<small class="text-[0.6em]">PM</small></strong></span>
              <span><span class="block text-lg font-black font-display text-slate-950 dark:text-white">Semester 1 units</span><span class="mt-0.5 block text-sm text-slate-600 dark:text-zinc-300 leading-relaxed">Units 1 to 4 and gene expression, rebuilt from the start, plus FRQ workshops in April.</span></span>
            </li>
          </ul>
          <a href="#program-schedule" class="mt-6 inline-flex items-center gap-2 text-sm font-bold text-brand hover:underline">See every class date ${ICON_ARROW}</a>
        </div>` : `<div class="rounded-[2rem] border border-slate-200/90 dark:border-white/10 bg-slate-50 dark:bg-navy-900 p-7 sm:p-8 shadow-sm">
          <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
            <span class="px-3 py-1 rounded-full bg-slate-950 text-white dark:bg-white dark:text-navy-950 text-[10px] font-extrabold uppercase tracking-widest font-display">Starts ${apBioDateLong(c0.start).replace(/, \d{4}$/, "")}</span>
            <span class="text-xs font-extrabold uppercase tracking-widest text-slate-400 dark:text-zinc-400 font-display">8:00 PM ET</span>
          </div>
          <h3 class="text-2xl font-black font-display text-slate-950 dark:text-white">${p.tracks ? "Twice-Weekly Live Classes" : `${sessionCount} Live Classes`}</h3>
          <p class="mt-1 text-[11px] font-extrabold uppercase tracking-widest text-slate-500 dark:text-zinc-400 font-display">${p.schedule.replace(", 8:00 PM ET", "")} &middot; ${c0.dates}</p>
          <a href="#program-schedule" class="mt-5 inline-flex items-center gap-2 text-sm font-bold text-brand hover:underline">View Full Schedule ${ICON_ARROW}</a>
        </div>`}
      </div>
    </section>

    <!-- 3. At a Glance (6 clean cards, matching the webinar sales page) -->
    <section id="program-included" tabindex="-1" aria-labelledby="included-heading" class="surface-mist surface-full-bleed section-space-major border-b border-slate-200/90 dark:border-white/10 ap-anchor">
      <div class="max-w-7xl mx-auto px-6">
        <div class="max-w-3xl mx-auto text-center mb-12 sm:mb-14">
          <span class="ap-pill">Inside the Program</span>
          <h2 id="included-heading" class="mt-3 text-3xl sm:text-4xl font-black font-display tracking-tight text-slate-950 dark:text-white">${p.name}: At a Glance</h2>
          <p class="mt-3 text-base sm:text-lg text-slate-600 dark:text-zinc-300 leading-relaxed">${p.listLine}</p>
        </div>
        <ul role="list" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          ${p.included
            .map(
              ([icon, head, text]) => `
          <li class="ap-card rounded-3xl p-7 sm:p-8">
            <span class="ap-path-icon">${apBioIcon(icon)}</span>
            <h3 class="mt-5 text-xl font-black font-display text-slate-950 dark:text-white">${head}</h3>
            <p class="mt-2 text-sm text-slate-600 dark:text-zinc-300 leading-relaxed">${text}</p>
          </li>`
            )
            .join("")}
        </ul>
        <div class="mt-12 text-center">
          ${renderApBioEnrollLink("Reserve My Teen’s Spot", AP_BIO_BTN_PRIMARY)}
          <p class="mt-3 text-xs font-medium text-slate-500 dark:text-zinc-400">Save your teen’s spot for ${apBioDateLong(c0.start).replace(/, \d{4}$/, "")}</p>
        </div>
      </div>
    </section>

    <!-- 4. Instructor Authority Section (elevated white card matching the webinar sales page) -->
    ${renderApBioProgramInstructorSection(p)}

    <!-- 5. Why parents choose this program -->
    <section id="program-why" tabindex="-1" aria-labelledby="why-heading" class="surface-hero surface-full-bleed section-space-major border-b border-slate-200/90 dark:border-white/10 ap-anchor">
      <div class="max-w-6xl mx-auto px-6">
        <div class="max-w-3xl mx-auto text-center mb-12">
          <h2 id="why-heading" class="text-3xl sm:text-4xl font-black font-display tracking-tight text-slate-950 dark:text-white">${p.tracks ? "Why Parents Choose a Structured January-to-May Program" : `Why Parents Choose the ${p.name}`}</h2>
          ${p.whyIntro ? `<p class="mt-4 text-base sm:text-lg text-slate-600 dark:text-zinc-300 leading-relaxed">${p.whyIntro}</p>` : ""}
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div class="rounded-[2.25rem] border border-slate-200/90 dark:border-white/10 bg-slate-50 dark:bg-white/5 p-7 sm:p-10">
            <h3 class="text-xl font-black font-display text-slate-950 dark:text-white">What most students run into on their own</h3>
            <ul role="list" class="mt-8 space-y-6 text-sm sm:text-[15px] text-slate-600 dark:text-zinc-300 leading-relaxed">
              ${p.why.alone.map(([h, t]) => `<li class="flex items-start gap-4"><span class="mt-[0.7rem] w-3.5 h-[3px] rounded-full bg-slate-300 dark:bg-zinc-600 shrink-0" aria-hidden="true"></span><span><strong class="block text-base font-black font-display text-slate-950 dark:text-white">${h}</strong><span class="mt-1 block">${t}</span></span></li>`).join("")}
            </ul>
          </div>
          <div class="ap-card ap-card-accent rounded-[2.25rem] p-7 sm:p-10">
            <h3 class="text-xl font-black font-display text-slate-950 dark:text-white">What your teen gets here instead</h3>
            <ul role="list" class="mt-8 space-y-6 text-sm sm:text-[15px] text-slate-600 dark:text-zinc-300 leading-relaxed">
              ${p.why.instead.map(([h, t]) => `<li class="flex items-start gap-4"><span class="mt-0.5 w-6 h-6 rounded-full bg-brand/10 text-brand flex items-center justify-center shrink-0">${apBioIcon("check", "w-3.5 h-3.5")}</span><span><strong class="block text-base font-black font-display text-slate-950 dark:text-white">${h}</strong><span class="mt-1 block">${t}</span></span></li>`).join("")}
            </ul>
          </div>
        </div>
        <div class="mt-12 text-center">${renderApBioEnrollLink("Reserve My Teen’s Spot", AP_BIO_BTN_DARK)}</div>
      </div>
    </section>

    <!-- 6. Success gallery -->
    ${renderApBioSuccessGallery()}

    <!-- 7. Full Week-by-Week Schedule -->
    <section id="program-schedule" tabindex="-1" aria-labelledby="schedule-heading" class="surface-mist surface-full-bleed section-space-major border-b border-slate-200/90 dark:border-white/10 ap-anchor">
      <div class="${p.tracks ? "max-w-5xl" : "max-w-4xl"} mx-auto px-6">
        <div class="max-w-3xl mx-auto text-center mb-10 sm:mb-12">
          <span class="ap-pill">The Curriculum</span>
          <h2 id="schedule-heading" class="mt-3 text-3xl sm:text-5xl font-black font-display tracking-tight text-slate-950 dark:text-white">${p.tracks ? "Full Week-by-Week Schedule" : `Full ${sessionCount}-Class Schedule`}</h2>
          <p class="mt-4 text-base sm:text-lg text-slate-600 dark:text-zinc-300 leading-relaxed">${p.scheduleIntro}</p>
        </div>
        ${renderApBioDatedSchedule(p)}
        <div class="ap-dark-band mt-12 rounded-[2.5rem] border border-white/10 bg-navy-950 text-white px-7 py-10 sm:px-12 sm:py-12 text-center shadow-2xl">
          <h3 class="text-2xl sm:text-4xl font-black font-display text-white">Ready to Reserve Your Teen’s Spot?</h3>
          <p class="mt-3 text-sm sm:text-base text-zinc-300 max-w-lg mx-auto">Now that you’ve seen the full plan, you can complete enrollment with confidence.</p>
          <div class="mt-8">
            <a href="#program-enroll" class="min-h-[54px] px-9 py-3.5 rounded-2xl bg-brand hover:opacity-95 text-navy-950 font-black font-display text-base sm:text-lg inline-flex items-center justify-center gap-2 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-navy-950">
              <span>Reserve My Teen’s Spot</span>${ICON_ARROW}
            </a>
          </div>
        </div>
      </div>
    </section>

    <!-- 8. FAQ -->
    <section id="program-faq" tabindex="-1" aria-labelledby="program-faq-heading" class="surface-hero surface-full-bleed section-space-major ap-anchor">
      <div class="max-w-3xl mx-auto px-6">
        <div class="text-center mb-12">
          <span class="ap-pill">Decision Support</span>
          <h2 id="program-faq-heading" class="mt-3 text-3xl sm:text-5xl font-black font-display tracking-tight text-slate-950 dark:text-white">Frequently Asked Questions</h2>
          <p class="mt-3 text-base text-slate-600 dark:text-zinc-300">Common questions from parents about the ${p.name}. Looking for a different term? <a href="../programs/ap-biology-cohort.html#cohort-programs" class="font-semibold text-brand hover:underline">See all AP Biology cohort programs</a>.</p>
        </div>
        <div class="space-y-3.5">${renderApBioFaqList(p.faqs)}
        </div>
      </div>
    </section>

    <!-- 9. Enroll: cohorts + tuition (dark close, matching the webinar sales page) -->
    <section id="program-enroll" tabindex="-1" aria-labelledby="enroll-heading" class="bg-navy-950 ap-dark-band text-white section-space-major border-t border-white/10 ap-anchor">
      <div class="max-w-5xl mx-auto px-6">
        <div class="max-w-3xl mx-auto text-center mb-10 sm:mb-12">
          <span class="inline-block text-xs font-extrabold uppercase tracking-widest text-brand font-display">Enrollment Options</span>
          <h2 id="enroll-heading" class="mt-2 text-3xl sm:text-5xl font-black font-display tracking-tight text-white">Ready to Help Your Teen Score a 5?</h2>
          <p class="mt-3 text-base sm:text-lg text-zinc-300 leading-relaxed">Reserve your teen’s spot for the ${apBioDateLong(c0.start)} start date.</p>
        </div>
        ${(() => {
          const fk = apBioFeaturedKey(new Date());
          const f = AP_BIO_PROGRAMS.find(x => x.key === fk);
          return `<div data-sooner-note${fk === p.key ? " hidden" : ""} class="ap-sooner mb-6 rounded-2xl border border-brand/30 bg-brand/10 px-5 py-4 text-sm text-zinc-100 text-center">
          Enrollment for the ${p.name} opens in ${apBioOpensIn(p.key)}. Open now: the <a data-sooner-link href="../${f.path}" class="font-bold text-brand hover:text-white underline underline-offset-2"><span data-sooner-name>${f.name}</span> <span data-sooner-start>begins ${apBioDateShort(f.cohorts[0].start)}</span></a>.
        </div>`;
        })()}
        <div id="program-cohorts" class="space-y-4">
          ${p.cohorts.map(c => renderApBioCohortCard(p, c)).join("")}
        </div>
        <div id="program-tuition" class="mt-10">
          ${p.plans.length === 2 ? "" : `<h3 class="text-center text-sm font-extrabold uppercase tracking-widest text-zinc-400 font-display mb-8">${p.priceKind === "single" ? `One payment covers all ${p.classes} and everything listed` : "Prepay, pay in 3 installments, or start with a shorter commitment"}</h3>`}
          ${renderApBioProgramTuition(p)}
        </div>
        <p class="mt-8 text-center text-xs sm:text-sm text-zinc-400 flex flex-wrap items-center justify-center gap-2">
          <svg aria-hidden="true" class="w-4 h-4 text-brand shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect width="18" height="11" x="3" y="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
          <span>Secure 256-bit SSL checkout via Stripe. Questions first? <button type="button" data-open-consultation class="font-bold text-brand hover:text-white underline underline-offset-2">Book a consultation</button></span>
        </p>
      </div>
    </section>

    ${renderApBioEnrollDialog(p)}
  `;

  const dialogData = {
    name: p.name,
    classes: p.classes,
    fixedPrice: p.priceKind === "single" ? fmtUsd(p.price) : "",
    plans: p.plans,
    cohorts: Object.fromEntries(p.cohorts.map(c => [c.id, { label: c.label, sub: `${c.dates} • ${c.schedule.replace(/&amp;/g, "&")}`, teacher: AP_BIO_TEACHERS[c.teacher].name }]))
  };
  const planMeta = Object.fromEntries(Object.entries(AP_BIO_PLAN_DETAILS).map(([k, d]) => [k, { price: d.plain || d.price, caption: d.caption }]));

  const extraBodyScripts = `
  <script>
    (function () {${renderApBioStickyTopScript()}${renderApBioMentorScript()}${renderApBioGalleryScript()}

      // Off-season: "Reserve early", plus a pointer to the program enrolling now${renderApBioFeaturedScript()}
      const SOONER = ${JSON.stringify(Object.fromEntries(AP_BIO_PROGRAMS.map(x => [x.key, { name: x.name, path: "../" + x.path, start: apBioDateShort(x.cohorts[0].start), iso: x.cohorts[0].start }])))};
      const isOpen = featuredKey === ${JSON.stringify(p.key)};
      document.querySelectorAll('[data-enroll-badge="open"]').forEach(el => { el.hidden = !isOpen; });
      document.querySelectorAll('[data-enroll-badge="early"]').forEach(el => { el.hidden = isOpen; });
      const note = document.querySelector("[data-sooner-note]");
      if (note) {
        note.hidden = isOpen;
        const f = SOONER[featuredKey];
        if (!isOpen && f) {
          note.querySelector("[data-sooner-link]").href = f.path;
          note.querySelector("[data-sooner-name]").textContent = f.name;
          note.querySelector("[data-sooner-start]").textContent = new Date(f.iso + "T00:00:00") <= new Date() ? "started " + f.start + " and is still enrolling" : "begins " + f.start;
        }
      }

      // Show the rest of the schedule (supports hidden="until-found" Find-in-page auto-reveal + fallback)
      const extraBoxes = [...document.querySelectorAll("[data-extra-sessions]")];
      const toggleBtns = [...document.querySelectorAll("[data-toggle-sessions]")];
      const setExtraVisible = show => {
        extraBoxes.forEach(el => {
          if (show) el.removeAttribute("hidden");
          else el.setAttribute("hidden", "until-found");
        });
        toggleBtns.forEach(btn => {
          btn.setAttribute("aria-expanded", String(show));
          btn.textContent = show ? "Show Less" : "Show " + btn.dataset.total;
        });
      };
      if (!("onbeforematch" in HTMLElement.prototype)) {
        setExtraVisible(true);
      } else {
        extraBoxes.forEach(el => {
          el.addEventListener("beforematch", () => setExtraVisible(true));
        });
      }
      toggleBtns.forEach(btn => {
        btn.addEventListener("click", () => setExtraVisible(btn.getAttribute("aria-expanded") !== "true"));
      });

      // Enrollment dialog: only this program's real payment options
      const PROGRAM = ${JSON.stringify(dialogData)};
      const PLAN_META = ${JSON.stringify(planMeta)};
      const dialog = document.getElementById("ap-cohort-enroll-dialog");
      const step1 = document.getElementById("ap-enroll-step-1");
      const step2 = document.getElementById("ap-enroll-step-2");
      const subEl = document.getElementById("ap-enroll-track-sub");
      const totalEl = document.getElementById("ap-enroll-total-badge");
      const form = document.getElementById("ap-cohort-enroll-form");
      const errEl = document.getElementById("ap-enroll-error");
      const cohortIds = Object.keys(PROGRAM.cohorts);
      let cohortId = cohortIds[0];
      const checkedPlan = () => document.querySelector('input[name="dialog_cohort_plan"]:checked')?.value || PROGRAM.plans[0];
      function syncPrice() {
        if (totalEl) totalEl.textContent = PROGRAM.fixedPrice || (PLAN_META[checkedPlan()] || {}).price || "";
      }
      document.querySelectorAll('input[name="dialog_cohort_plan"]').forEach(r => r.addEventListener("change", syncPrice));

      document.querySelectorAll("[data-open-cohort-enroll]").forEach(btn => {
        btn.addEventListener("click", () => {
          cohortId = PROGRAM.cohorts[btn.dataset.cohort] ? btn.dataset.cohort : cohortIds[0];
          if (subEl) subEl.textContent = PROGRAM.cohorts[cohortId].sub + " • Teacher: " + PROGRAM.cohorts[cohortId].teacher;
          if (PROGRAM.plans.length) {
            const wanted = PROGRAM.plans.includes(btn.dataset.selectedPlan) ? btn.dataset.selectedPlan : PROGRAM.plans[0];
            const radio = document.querySelector('input[name="dialog_cohort_plan"][value="' + wanted + '"]');
            if (radio) radio.checked = true;
          }
          syncPrice();
          if (step1) step1.hidden = false;
          if (step2) step2.hidden = true;
          const step3 = document.getElementById("ap-enroll-step-3");
          if (step3) step3.hidden = true;
          if (errEl) errEl.hidden = true;
          dialog?.showModal();
        });
      });
      document.getElementById("ap-cohort-dialog-close")?.addEventListener("click", () => dialog?.close());
      if (dialog && !("closedBy" in HTMLDialogElement.prototype)) {
        const outside = e => {
          const r = dialog.getBoundingClientRect();
          return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
        };
        let pressedOut = false;
        dialog.addEventListener("pointerdown", e => { pressedOut = outside(e); });
        dialog.addEventListener("pointerup", e => { if (pressedOut && outside(e)) dialog.close(); });
      }
      form?.addEventListener("submit", event => {
        event.preventDefault();
        const name = document.getElementById("enroll-parent-name")?.value.trim() || "";
        const email = document.getElementById("enroll-parent-email")?.value.trim() || "";
        const phone = document.getElementById("enroll-parent-phone")?.value.trim() || "";
        if (name.length < 2 || !/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(email) || phone.replace(/\\D/g, "").length < 7) {
          if (errEl) errEl.hidden = false;
          return;
        }
        if (errEl) errEl.hidden = true;
        const cohort = PROGRAM.cohorts[cohortId];
        const plan = PROGRAM.plans.length ? PLAN_META[checkedPlan()] || {} : null;
        const due = PROGRAM.fixedPrice || (plan ? plan.price.replace("/mo", "") : "");
        document.getElementById("ap-pay-cohort").textContent = cohort.label;
        document.getElementById("ap-pay-plan").textContent = plan ? plan.caption : "One payment";
        document.getElementById("ap-pay-due").textContent = due;
        document.getElementById("ap-pay-button-amount").textContent = due;
        document.getElementById("ap-enroll-done-line").textContent = "Your student’s spot in the " + PROGRAM.name + " (" + cohort.label + ") is confirmed. We’ve sent the details to " + email + ".";
        if (step1) step1.hidden = true;
        if (step2) step2.hidden = false;
      });
      document.getElementById("ap-enroll-pay")?.addEventListener("click", () => {
        if (step2) step2.hidden = true;
        const step3 = document.getElementById("ap-enroll-step-3");
        if (step3) step3.hidden = false;
      });
      document.getElementById("ap-enroll-done")?.addEventListener("click", () => dialog?.close());
      document.getElementById("ap-enroll-back")?.addEventListener("click", () => {
        if (step2) step2.hidden = true;
        if (step1) step1.hidden = false;
      });
    })();
  </script>`;

  return renderSharedShell({
    consult: { course: "ap-biology", format: "Live Group Cohort" },
    prefix: "../",
    title: p.title,
    description: p.metaDescription,
    canonicalPath: p.path,
    noindex: false,
    jsonLd,
    extraHeadCss: renderSharedApBioStyles() + renderApBioCohortStyles(),
    bodyHtml,
    extraBodyScripts
  });
}

function renderApBioEnrollDialog(p) {
  return `<dialog id="ap-cohort-enroll-dialog" closedby="any" aria-labelledby="ap-cohort-dialog-title" class="ap-enroll-dialog">
      <div class="flex items-start justify-between gap-4 px-6 pt-6 pb-4 border-b border-slate-200/80 dark:border-white/10">
        <div>
          <span class="inline-block text-[11px] font-extrabold uppercase tracking-widest text-brand font-display mb-1">AP Biology Live Cohort</span>
          <h1 id="ap-cohort-dialog-title" class="text-xl sm:text-2xl font-black font-display tracking-tight text-slate-950 dark:text-white">Reserve a Spot in the ${p.name}</h1>
        </div>
        <button type="button" id="ap-cohort-dialog-close" aria-label="Close enrollment dialog" class="shrink-0 w-10 h-10 rounded-full border border-slate-200 dark:border-white/15 flex items-center justify-center text-slate-500 hover:bg-slate-100 dark:hover:bg-navy-800 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand">
          <svg aria-hidden="true" class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
        </button>
      </div>
      <div class="p-6 overflow-y-auto space-y-5">
        <div id="ap-enroll-step-1" class="space-y-5">
          <p class="text-xs font-extrabold uppercase tracking-widest text-brand font-display">Step 1 of 2 · Your details</p>
          <div class="rounded-2xl border border-slate-200/90 dark:border-white/10 bg-slate-50 dark:bg-navy-950 p-4 flex flex-wrap items-center justify-between gap-3">
            <div>
              <p class="font-black font-display text-base text-slate-950 dark:text-white">${p.name} (${p.classes})</p>
              <p id="ap-enroll-track-sub" class="text-xs text-slate-600 dark:text-zinc-400 mt-0.5">${p.cohorts[0].dates}</p>
            </div>
            <p id="ap-enroll-total-badge" class="text-2xl font-black font-display text-brand tabular-nums">${p.priceKind === "single" ? fmtUsd(p.price) : fmtUsd(AP_BIOLOGY_PRICING.cohort34.fullPrePay)}</p>
          </div>
          ${
            p.plans.length
              ? `<fieldset class="space-y-2.5">
            <legend class="text-xs font-extrabold uppercase tracking-wider text-slate-700 dark:text-zinc-300 font-display mb-1">Select Payment Option</legend>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              ${p.plans
                .map(key => {
                  const d = AP_BIO_PLAN_DETAILS[key];
                  return `<label class="ap-plan-choice rounded-xl p-3.5 cursor-pointer flex items-start gap-2.5">
                <input type="radio" name="dialog_cohort_plan" value="${key}"${key === p.plans[0] ? " checked" : ""} class="mt-1 accent-[#4f46e5]" />
                <span class="text-xs sm:text-sm">
                  <strong class="block font-bold text-slate-950 dark:text-white">${d.label} &bull; ${d.plain || d.price}</strong>
                  <span class="text-slate-500 dark:text-zinc-400">${d.note}</span>
                </span>
              </label>`;
                })
                .join("\n              ")}
            </div>
          </fieldset>`
              : ""
          }
          <form id="ap-cohort-enroll-form" class="space-y-4" novalidate>
            <div>
              <label for="enroll-parent-name" class="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-zinc-300 mb-1">Parent or Guardian Full Name</label>
              <input type="text" id="enroll-parent-name" name="parent_name" autocomplete="name" autofocus required placeholder="Alex Morgan" class="ap-enroll-control w-full rounded-xl border border-slate-300 dark:border-white/15 bg-white dark:bg-navy-950 px-4" />
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label for="enroll-parent-email" class="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-zinc-300 mb-1">Parent Email</label>
                <input type="email" id="enroll-parent-email" name="parent_email" inputmode="email" autocomplete="email" required placeholder="alex@example.com" class="ap-enroll-control w-full rounded-xl border border-slate-300 dark:border-white/15 bg-white dark:bg-navy-950 px-4" />
              </div>
              <div>
                <label for="enroll-parent-phone" class="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-zinc-300 mb-1">Phone Number</label>
                <input type="tel" id="enroll-parent-phone" name="parent_phone" inputmode="tel" autocomplete="tel" required placeholder="+1 (555) 234-5678" class="ap-enroll-control w-full rounded-xl border border-slate-300 dark:border-white/15 bg-white dark:bg-navy-950 px-4" />
              </div>
            </div>
            <p id="ap-enroll-error" hidden role="alert" class="text-xs font-bold text-danger">Please enter your name, a valid email address, and phone number to continue.</p>
            <button type="submit" class="w-full min-h-[50px] rounded-full bg-brand hover:opacity-95 text-navy-950 font-black font-display text-base transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand">
              Continue to Payment &rarr;
            </button>
          </form>
          <p class="text-center text-xs text-slate-500 dark:text-zinc-400">Questions first? Call <a href="${escapeHtml(CONTACT_DETAILS.phoneHref)}" class="font-bold text-brand hover:underline">${escapeHtml(CONTACT_DETAILS.phoneDisplay)}</a></p>
        </div>
        <div id="ap-enroll-step-2" hidden class="space-y-5">
          <p class="text-xs font-extrabold uppercase tracking-widest text-brand font-display">Step 2 of 2 · Payment</p>
          <div class="rounded-2xl border border-slate-200/90 dark:border-white/10 divide-y divide-slate-200/90 dark:divide-white/10 text-sm">
            <div class="px-4 py-3 flex items-center justify-between gap-3"><span class="text-slate-600 dark:text-zinc-300">Program</span><strong id="ap-pay-program" class="text-right text-slate-950 dark:text-white">${p.name}</strong></div>
            <div class="px-4 py-3 flex items-center justify-between gap-3"><span class="text-slate-600 dark:text-zinc-300">Cohort</span><strong id="ap-pay-cohort" class="text-right text-slate-950 dark:text-white">${p.cohorts[0].label}</strong></div>
            <div class="px-4 py-3 flex items-center justify-between gap-3"><span class="text-slate-600 dark:text-zinc-300">Payment option</span><strong id="ap-pay-plan" class="text-right text-slate-950 dark:text-white"></strong></div>
            <div class="px-4 py-3 flex items-center justify-between gap-3 bg-slate-50 dark:bg-white/5 rounded-b-2xl"><span class="font-bold text-slate-950 dark:text-white">Due today</span><strong id="ap-pay-due" class="text-xl font-black font-display tabular-nums text-slate-950 dark:text-white"></strong></div>
          </div>
          <div data-stripe-mount class="rounded-2xl border border-slate-200/90 dark:border-white/10 p-4 space-y-3" aria-label="Card details">
            <p class="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-zinc-300">Card details</p>
            <div class="ap-pay-field">Card number<span>1234 1234 1234 1234</span></div>
            <div class="grid grid-cols-2 gap-3"><div class="ap-pay-field">Expiry<span>MM / YY</span></div><div class="ap-pay-field">CVC<span>123</span></div></div>
            <p class="flex items-center gap-1.5 text-[11px] text-slate-500 dark:text-zinc-400"><svg aria-hidden="true" class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect width="18" height="11" x="3" y="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>Payments are processed securely by Stripe.</p>
          </div>
          <div class="flex flex-col-reverse sm:flex-row gap-3">
            <button type="button" id="ap-enroll-back" class="min-h-[50px] px-5 rounded-full border border-slate-300 dark:border-white/15 text-sm font-bold">&larr; Back</button>
            <button type="button" id="ap-enroll-pay" class="flex-1 min-h-[50px] rounded-full bg-brand hover:opacity-95 text-navy-950 font-black font-display text-base transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand">Pay <span id="ap-pay-button-amount"></span> and Enroll</button>
          </div>
        </div>
        <div id="ap-enroll-step-3" hidden class="space-y-5 text-center py-2">
          <span class="mx-auto w-14 h-14 rounded-full bg-emerald-100 text-emerald-700 dark:bg-emerald-400/15 dark:text-emerald-300 flex items-center justify-center">${apBioIcon("check", "w-7 h-7")}</span>
          <div>
            <h2 class="text-2xl font-black font-display text-slate-950 dark:text-white">You’re Enrolled</h2>
            <p id="ap-enroll-done-line" class="mt-2 text-sm text-slate-600 dark:text-zinc-300 leading-relaxed"></p>
          </div>
          <ol role="list" class="text-left rounded-2xl border border-slate-200/90 dark:border-white/10 divide-y divide-slate-200/90 dark:divide-white/10 text-sm">
            <li class="px-4 py-3 flex gap-3"><span class="font-black font-display text-brand">1</span><span class="text-slate-700 dark:text-zinc-200">Check your email for a receipt and a setup link to send your student.</span></li>
            <li class="px-4 py-3 flex gap-3"><span class="font-black font-display text-brand">2</span><span class="text-slate-700 dark:text-zinc-200">Your student creates their account and gets portal access and calendar invites for every class.</span></li>
            <li class="px-4 py-3 flex gap-3"><span class="font-black font-display text-brand">3</span><span class="text-slate-700 dark:text-zinc-200">Your first weekly progress report arrives the Sunday after the first class.</span></li>
          </ol>
          <button type="button" id="ap-enroll-done" class="w-full min-h-[50px] rounded-full bg-slate-950 text-white dark:bg-white dark:text-navy-950 font-black font-display text-base">Done</button>
        </div>
      </div>
    </dialog>`;
}

/* ============================================================================
 * 2c. ON-DEMAND COURSE (/programs/ap-biology-practice-course.html)
 * Everything from the live cohorts except the live classes and office hours.
 * ============================================================================ */
const AP_BIO_COURSE_PRICING = Object.freeze({ yearly: 399, monthly: 79, trialHours: 72 });
const AP_BIO_COURSE_SAVINGS = AP_BIO_COURSE_PRICING.monthly * 12 - AP_BIO_COURSE_PRICING.yearly;
const AP_BIO_COURSE_PER_MONTH = (AP_BIO_COURSE_PRICING.yearly / 12).toFixed(2);

const AP_BIO_COURSE_PLANS = Object.freeze({
  yearly: {
    label: "Yearly Plan",
    price: fmtUsd(AP_BIO_COURSE_PRICING.yearly),
    per: "/year",
    after: `then ${fmtUsd(AP_BIO_COURSE_PRICING.yearly)} billed once a year`,
    caption: `Yearly · ${fmtUsd(AP_BIO_COURSE_PRICING.yearly)}/year`
  },
  monthly: {
    label: "Monthly Plan",
    price: fmtUsd(AP_BIO_COURSE_PRICING.monthly),
    per: "/month",
    after: `then ${fmtUsd(AP_BIO_COURSE_PRICING.monthly)} a month`,
    caption: `Monthly · ${fmtUsd(AP_BIO_COURSE_PRICING.monthly)}/month`
  }
});

const AP_BIO_COURSE_INCLUDED = Object.freeze([
  ["video", "Video Lessons for All 8 Units", "Short, visual lessons for every topic in the course, each followed by a quick check quiz and a printable summary sheet."],
  ["target", "Exam-Style Multiple Choice", "Question sets built on lab data, graphs and experiments, with a clear explanation for every answer choice."],
  ["pen", "FRQs Marked Against the Rubric", "Written answers marked point by point, with notes on the exact wording that earns credit."],
  ["fileCheck", "Unit Tests &amp; Full-Length Mock Exams", "Timed tests that show where your teen stands before each school test and before the May exam."],
  ["messages", "Private AP Biology Community", "Your teen posts a question and our instructors answer it, so nobody stays stuck on a topic."],
  ["award", "Progress Tracking", "See which lessons are done, scores by topic and exactly what to review next."]
]);

export const AP_BIO_COURSE_FAQS = Object.freeze([
  {
    question: "How does the 3-day free trial work?",
    answer:
      "Choose a plan and start your trial. Your teen gets full access for 72 hours: every lesson, practice set, FRQ, mock exam and the community. If it isn’t a fit, cancel in Billing & Subscription before the 72 hours are up and you won’t be charged. If you keep it, your plan starts automatically. Charges after the trial are non-refundable, and you can cancel future renewals anytime."
  },
  {
    question: "What’s included, and what isn’t?",
    answer:
      "Everything from our live cohorts except the live parts: video lessons for all 8 units, exam-style multiple choice with explanations, FRQs marked against the official rubric, unit tests and full-length mock exams, the private community and progress tracking. Live classes and office hours are only part of our Live Group Cohorts."
  },
  {
    question: "Who built the course?",
    answer:
      "Zoey and Emily DeSousa. Zoey is the 2025–26 National Virtual Teacher of the Year, holds a master’s from Johns Hopkins and has taught AP Biology since 2017. Emily earned her MSc in Biotechnology at Johns Hopkins, researched cancer biology in the university’s Biochemistry and Molecular Biology department, and now works in drug discovery."
  },
  {
    question: "Who marks the FRQs?",
    answer:
      "Our AP Biology instructors mark every FRQ against the official College Board rubric. Your teen sees which points were earned, which were missed and how to word the answer for full credit."
  },
  {
    question: "Can my teen use it alongside their school class?",
    answer:
      "Yes. Lessons and practice are organized by unit, so your teen can open whichever unit their class is on, review the night before a test, or work ahead."
  },
  {
    question: "Should we choose the yearly or monthly plan?",
    answer:
      "The yearly plan is $399, about the cost of five months on the monthly plan, and covers a full school year through the May exam. The monthly plan is $79 and you can cancel anytime, which suits a short review before a test or the exam."
  },
  {
    question: "I’m a student. Can I sign up myself?",
    answer:
      "Yes. Create your account, then either add a card or ask a parent to pay. If you ask a parent, we email them a secure link to add a card, and your free trial starts as soon as they do."
  },
  {
    question: "Can we move to a live cohort later?",
    answer:
      "Yes. If your teen decides they want live classes with a teacher, book a consultation and we’ll help you choose the right cohort."
  }
]);

// Hero card: one student's week inside the course
function renderCourseWeekCard() {
  const rows = [
    [true, "3.5 Photosynthesis", "Watched"],
    [true, "Practice set 3B", "17/20"],
    [true, "FRQ 3.2", "Marked"],
    [false, "Unit 3 test", "Sat"]
  ];
  return `<div class="ap-float-card ap-float-card-hero" aria-label="A week in the course">
              <p class="px-4 pt-3.5 flex items-center justify-between gap-2 text-[11px] font-extrabold uppercase tracking-widest font-display"><span class="inline-flex items-center gap-1.5 text-slate-950 dark:text-white">${apBioIcon("calendar", "w-3.5 h-3.5 text-indigo-600 dark:text-indigo-300")}This week</span><span class="text-slate-400 dark:text-zinc-500">Unit 3</span></p>
              <ul role="list" class="p-3.5 pt-2.5 space-y-1.5">
                ${rows
                  .map(
                    ([done, text, meta]) => `<li class="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-xs ${done ? "bg-slate-50 dark:bg-white/5" : "border border-dashed border-slate-300 dark:border-white/15"}">
                  <span class="shrink-0 w-5 h-5 rounded-full flex items-center justify-center ${done ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-400/15 dark:text-emerald-300" : "border-2 border-slate-300 dark:border-white/20"}">${done ? `${apBioIcon("check", "w-3 h-3")}<span class="visually-hidden">Done</span>` : ""}</span>
                  <span class="min-w-0 flex-1 truncate font-semibold text-slate-800 dark:text-zinc-100">${text}</span>
                  <span class="shrink-0 font-bold tabular-nums ${done ? "text-emerald-700 dark:text-emerald-300" : "text-slate-500 dark:text-zinc-400"}">${meta}</span>
                </li>`
                  )
                  .join("")}
              </ul>
            </div>`;
}

/* ----------------------------------------------------------------------------
 * FREE LESSON VIDEO (Bitmovin)
 * Developer: fill in `bitmovinKey` and one stream link (`hls` or `dash`), then run
 * `node build_sitemap_pages.mjs`. Nothing else needs to change.
 *  - The Bitmovin Player SDK is loaded only when a visitor presses play.
 *  - Until a key and a stream are set, the play button stays as a still frame.
 *  - `poster` is optional: a still from the lesson (16:9) shown before play.
 * -------------------------------------------------------------------------- */
const AP_BIO_FREE_LESSON = Object.freeze({
  title: "Oxidative Phosphorylation",
  unit: "Unit 3 · Cellular Energetics",
  length: "2:39",
  teacher: "emily",
  bitmovinKey: "",
  hls: "",
  dash: "",
  poster: "",
  sdk: "https://cdn.bitmovin.com/player/web/8/bitmovinplayer.js"
});

function renderFreeLessonShot() {
  const v = AP_BIO_FREE_LESSON;
  const t = AP_BIO_TEACHERS[v.teacher];
  return `
          <figure id="free-lesson" class="ap-shot ap-platform ap-anchor" aria-label="Free AP Biology lesson: ${v.title}">
            ${renderShotBar(`Learn · ${v.unit.split(" · ")[0]} · Free lesson`)}
            <div data-bitmovin-player data-key="${escapeHtml(v.bitmovinKey)}" data-hls="${escapeHtml(v.hls)}" data-dash="${escapeHtml(v.dash)}" data-poster="${escapeHtml(v.poster)}" data-sdk="${escapeHtml(v.sdk)}" data-title="${escapeHtml(v.title)}" class="relative aspect-video overflow-hidden bg-navy-950">
              ${v.poster ? `<img src="${escapeHtml(v.poster)}" alt="" width="1280" height="720" loading="lazy" decoding="async" class="absolute inset-0 w-full h-full object-cover" />` : `<div class="absolute inset-0 bg-[radial-gradient(120%_90%_at_20%_10%,rgb(79_70_229/0.55),transparent_60%),radial-gradient(90%_80%_at_90%_100%,rgb(16_185_129/0.25),transparent_60%)]" aria-hidden="true"></div>`}
              <button type="button" data-lesson-play class="absolute inset-0 w-full h-full flex flex-col items-center justify-center gap-4 text-white group focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-inset focus-visible:ring-brand">
                <span class="w-20 h-20 rounded-full bg-white text-navy-950 flex items-center justify-center shadow-2xl transition-transform group-hover:scale-105"><svg aria-hidden="true" class="w-8 h-8 ml-1 fill-current" viewBox="0 0 24 24"><polygon points="6 4 19 12 6 20 6 4"/></svg></span>
                ${v.poster ? "" : `<span class="text-center px-6"><span class="block text-[11px] font-extrabold uppercase tracking-widest text-indigo-200 font-display">Watch a free lesson</span><span class="mt-1 block text-xl sm:text-2xl font-black font-display">${v.title}</span></span>`}
                <span class="visually-hidden">Play the free lesson: ${v.title}, ${v.length}</span>
              </button>
            </div>
            <figcaption class="px-4 py-3 sm:px-5 flex items-center gap-3 border-t border-slate-200 dark:border-white/10">
              <img src="${t.portrait}" alt="" width="400" height="500" loading="lazy" decoding="async" class="w-9 h-9 rounded-full object-cover object-top shrink-0" />
              <span class="min-w-0 flex-1">
                <span class="block text-sm font-black font-display text-slate-950 dark:text-white truncate">${v.title}</span>
                <span class="block text-xs text-slate-500 dark:text-zinc-400">${t.name} · MSc, Johns Hopkins</span>
              </span>
              <span class="shrink-0 px-2.5 py-1 rounded-full bg-slate-100 dark:bg-white/10 text-xs font-bold tabular-nums text-slate-700 dark:text-zinc-200">${v.length}</span>
            </figcaption>
          </figure>`;
}

// Loads the Bitmovin SDK on the first press of play, then swaps the still frame for the player
function renderFreeLessonScript() {
  return `
      // Free lesson: Bitmovin player, loaded on demand (settings live in AP_BIO_FREE_LESSON)
      document.querySelectorAll("[data-bitmovin-player]").forEach(mount => {
        const btn = mount.querySelector("[data-lesson-play]");
        const cfg = mount.dataset;
        if (!btn) return;
        const loadSdk = () => window.bitmovin?.player ? Promise.resolve() : new Promise((resolve, reject) => {
          const s = document.createElement("script");
          s.src = cfg.sdk; s.async = true; s.onload = resolve; s.onerror = reject;
          document.head.appendChild(s);
        });
        btn.addEventListener("click", async () => {
          if (!cfg.key || !(cfg.hls || cfg.dash)) { console.info("Free lesson: add the Bitmovin key and stream link in AP_BIO_FREE_LESSON"); return; }
          btn.disabled = true;
          try {
            await loadSdk();
            const stage = document.createElement("div");
            stage.className = "absolute inset-0";
            mount.appendChild(stage);
            const player = new bitmovin.player.Player(stage, { key: cfg.key, playback: { autoplay: true } });
            const source = { title: cfg.title };
            if (cfg.hls) source.hls = cfg.hls;
            if (cfg.dash) source.dash = cfg.dash;
            if (cfg.poster) source.poster = cfg.poster;
            await player.load(source);
            [...mount.children].forEach(el => { if (el !== stage) el.remove(); });
          } catch (err) {
            console.error("Free lesson: Bitmovin player failed to load", err);
            btn.disabled = false;
          }
        });
      });`;
}

function apBioCourseFeatureRows() {
  const accent = t => `<span class="text-brand">${t}</span>`;
  const base = apBioFeatureRows();
  return [
    {
      eyebrow: "Video Lessons",
      heading: `Short Lessons That Make ${accent("Every Unit Click")}`,
      text: "Every topic in the course is taught in a short visual lesson. Your teen can preview a topic before school covers it, or review the night before a unit test, and always sees what to watch next.",
      points: [
        ["All 8 units,", "following the College Board course framework"],
        ["A check quiz after every lesson", "that points back to the exact minute to rewatch"],
        ["Printable summary sheets", "for a fast review before each test"]
      ],
      shot: renderFreeLessonShot()
    },
    base.mcq,
    {
      ...base.frq,
      text: "Free-response questions make up 50% of the AP Biology score, yet most school classes barely have time to grade them. Your teen writes the answer, and our instructors mark it point by point against the official rubric.",
      points: [
        ["Scored to official College Board rubrics,", "so your teen sees why each point was earned or missed"],
        ["Sentence-level feedback", "showing how to fix Describe, Explain, Predict and Justify answers"],
        ["A clear next step:", "the lesson to rewatch before trying a similar question"]
      ],
      quote: "",
      shot: renderFrqShot(true)
    },
    {
      eyebrow: "Private Community",
      heading: `Stuck on a Question? ${accent("Ask Our Instructors")}`,
      text: "When a lab report or worksheet gets confusing at 9 PM, your teen doesn’t have to wait for class. They post the question in our private AP Biology community and an instructor answers it step by step.",
      points: [
        ["Answered by our instructors,", "not just other students"],
        ["Step-by-step explanations", "your teen can come back to before the test"],
        ["Every past question searchable,", "so the answer is often already there"]
      ],
      shot: renderCommunityShot()
    }
  ];
}

/* ----------------------------------------------------------------------------
 * Free-trial window: works for students and parents, with the account created inside it.
 * Front-end prototype. Developer hooks are marked "DEV:" in renderApBioTrialScript.
 *  - Signed-in visitors skip step 1: set window.MYC_USER = { email } before this script runs.
 *  - No trial starts without a card on file. A student can send a parent a link to add it.
 * -------------------------------------------------------------------------- */
const AP_BIO_TRIAL_FIELD = "ap-enroll-control w-full rounded-xl border border-slate-300 dark:border-white/15 bg-white dark:bg-navy-950 px-4";
const AP_BIO_TRIAL_LABEL = "block text-sm font-semibold text-slate-800 dark:text-zinc-200 mb-1.5";
const AP_BIO_TRIAL_PRIMARY = "w-full min-h-[50px] rounded-full bg-brand hover:opacity-95 text-white dark:text-navy-950 font-black font-display text-base transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand";
const ICON_GOOGLE = `<svg aria-hidden="true" class="w-5 h-5" viewBox="0 0 24 24"><path fill="#4285F4" d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.4h6.5a5.6 5.6 0 0 1-2.4 3.6v3h3.9c2.2-2.1 3.5-5.1 3.5-8.7Z"/><path fill="#34A853" d="M12 24c3.2 0 6-1.1 8-2.9l-3.9-3c-1.1.7-2.5 1.2-4.1 1.2-3.1 0-5.8-2.1-6.7-5H1.3v3.1A12 12 0 0 0 12 24Z"/><path fill="#FBBC05" d="M5.3 14.3a7.2 7.2 0 0 1 0-4.6V6.6h-4a12 12 0 0 0 0 10.8l4-3.1Z"/><path fill="#EA4335" d="M12 4.8c1.8 0 3.3.6 4.6 1.8l3.4-3.4A12 12 0 0 0 1.3 6.6l4 3.1c.9-2.9 3.6-4.9 6.7-4.9Z"/></svg>`;

function renderApBioCourseDialog() {
  return `<dialog id="ap-cohort-enroll-dialog" closedby="any" aria-labelledby="ap-cohort-dialog-title" class="ap-enroll-dialog ap-trial-dialog">
      <div class="ap-trial-head flex items-start justify-between gap-4 px-6 pt-6 pb-4 border-b border-slate-200/80 dark:border-white/10">
        <div>
          <span class="inline-block text-[11px] font-extrabold uppercase tracking-widest text-brand font-display mb-1">AP Biology On-Demand Course</span>
          <h1 id="ap-cohort-dialog-title" tabindex="-1" class="text-xl sm:text-2xl font-black font-display tracking-tight text-slate-950 dark:text-white focus:outline-none">Start Your 3-Day Free Trial</h1>
        </div>
        <button type="button" id="ap-cohort-dialog-close" aria-label="Close" class="shrink-0 w-10 h-10 rounded-full border border-slate-200 dark:border-white/15 flex items-center justify-center text-slate-500 hover:bg-slate-100 dark:hover:bg-navy-800 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand">
          <svg aria-hidden="true" class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
        </button>
      </div>
      <div class="ap-trial-body p-6 overflow-y-auto">

        <!-- Plan: shown as a summary, changeable in place -->
        <div data-trial-plan-box class="ap-trial-plan rounded-2xl border border-slate-200/90 dark:border-white/10 bg-slate-50 dark:bg-navy-950 px-4 py-3">
          <div class="flex items-center justify-between gap-3">
            <p class="text-sm"><strong data-trial-plan-name class="font-bold text-slate-950 dark:text-white"></strong> <span data-trial-plan-after class="text-slate-500 dark:text-zinc-400"></span></p>
            <button type="button" data-trial-plan-toggle aria-expanded="false" class="shrink-0 text-xs font-bold text-brand hover:underline">Change</button>
          </div>
          <fieldset data-trial-plan-options hidden class="mt-3">
            <legend class="visually-hidden">Plan</legend>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              ${Object.entries(AP_BIO_COURSE_PLANS)
                .map(
                  ([key, d]) => `<label class="ap-plan-choice rounded-xl p-3 cursor-pointer flex items-start gap-2.5">
                <input type="radio" name="dialog_course_plan" value="${key}"${key === "yearly" ? " checked" : ""} class="mt-1 accent-brand" />
                <span class="text-xs sm:text-sm"><strong class="block font-bold text-slate-950 dark:text-white">${d.label} &bull; ${d.price}${d.per}</strong><span class="text-slate-500 dark:text-zinc-400">${key === "yearly" ? `Save ${fmtUsd(AP_BIO_COURSE_SAVINGS)} vs. monthly` : "Cancel anytime"}</span></span>
              </label>`
                )
                .join("\n              ")}
            </div>
          </fieldset>
        </div>

        <!-- Step 0: choose a plan (skipped when a plan was picked on a pricing card) -->
        <div id="ap-enroll-step-0" hidden class="space-y-4">
          <p data-step-label="Choose your plan" class="text-xs font-extrabold uppercase tracking-widest text-brand font-display">Choose your plan</p>
          <fieldset>
            <legend class="visually-hidden">Choose your plan</legend>
            <div class="space-y-3">
              <label class="ap-plan-choice rounded-2xl p-4 cursor-pointer flex items-start gap-3">
                <input type="radio" name="trial_pick_plan" value="yearly" checked class="mt-1.5 accent-brand" />
                <span class="flex-1 min-w-0">
                  <span class="flex items-center justify-between gap-2"><strong class="font-bold text-slate-950 dark:text-white">${AP_BIO_COURSE_PLANS.yearly.label}</strong><span class="px-2.5 py-0.5 rounded-full bg-brand text-white dark:text-navy-950 text-[10px] font-extrabold uppercase tracking-wider font-display">Best Value</span></span>
                  <span class="block mt-1 text-2xl font-black font-display tabular-nums text-slate-950 dark:text-white">${AP_BIO_COURSE_PLANS.yearly.price}<span class="text-sm font-normal text-slate-500 dark:text-zinc-400">/year</span></span>
                  <span class="block mt-0.5 text-xs sm:text-sm text-slate-600 dark:text-zinc-300">Works out to $${AP_BIO_COURSE_PER_MONTH} a month · <strong class="font-bold text-success">Save ${fmtUsd(AP_BIO_COURSE_SAVINGS)}</strong></span>
                </span>
              </label>
              <label class="ap-plan-choice rounded-2xl p-4 cursor-pointer flex items-start gap-3">
                <input type="radio" name="trial_pick_plan" value="monthly" class="mt-1.5 accent-brand" />
                <span class="flex-1 min-w-0">
                  <strong class="block font-bold text-slate-950 dark:text-white">${AP_BIO_COURSE_PLANS.monthly.label}</strong>
                  <span class="block mt-1 text-2xl font-black font-display tabular-nums text-slate-950 dark:text-white">${AP_BIO_COURSE_PLANS.monthly.price}<span class="text-sm font-normal text-slate-500 dark:text-zinc-400">/month</span></span>
                  <span class="block mt-0.5 text-xs sm:text-sm text-slate-600 dark:text-zinc-300">Pay as you go. Cancel anytime.</span>
                </span>
              </label>
            </div>
          </fieldset>
          <p class="text-center text-sm text-slate-600 dark:text-zinc-300">Both plans start with 3 days free. <strong class="text-slate-950 dark:text-white">$0.00 due today.</strong></p>
          <div class="ap-trial-cta"><button type="button" data-trial-plan-continue class="${AP_BIO_TRIAL_PRIMARY}">Continue</button></div>
        </div>

        <!-- Step 1: account (create one, or sign in) -->
        <div id="ap-enroll-step-1" class="space-y-4">
          <p data-step-label="Your account" class="text-xs font-extrabold uppercase tracking-widest text-brand font-display">Your account</p>
          <div class="ap-trial-tabs" role="group" aria-label="Account">
            <button type="button" data-trial-mode="signup" aria-pressed="true">Create account</button>
            <button type="button" data-trial-mode="signin" aria-pressed="false">Sign in</button>
          </div>
          <button type="button" data-trial-google class="w-full min-h-[50px] rounded-full border border-slate-300 dark:border-white/15 bg-white dark:bg-navy-950 hover:bg-slate-50 dark:hover:bg-navy-800 text-slate-900 dark:text-white font-bold text-base inline-flex items-center justify-center gap-3 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand">${ICON_GOOGLE}Continue with Google</button>
          <p class="flex items-center gap-3 text-xs font-semibold text-slate-400 dark:text-zinc-500" aria-hidden="true"><span class="h-px flex-1 bg-slate-200 dark:bg-white/10"></span>or use your email<span class="h-px flex-1 bg-slate-200 dark:bg-white/10"></span></p>
          <form id="ap-trial-account-form" class="space-y-4" novalidate>
            <div>
              <label for="trial-email" class="${AP_BIO_TRIAL_LABEL}">Email</label>
              <input type="email" id="trial-email" name="email" inputmode="email" autocomplete="email" required placeholder="you@example.com" class="${AP_BIO_TRIAL_FIELD}" />
            </div>
            <div>
              <div class="flex items-baseline justify-between gap-3">
                <label for="trial-password" class="${AP_BIO_TRIAL_LABEL}">Password</label>
                <button type="button" data-trial-forgot hidden class="text-xs font-bold text-brand hover:underline">Forgot password?</button>
              </div>
              <div class="relative">
                <input type="password" id="trial-password" name="password" autocomplete="new-password" required minlength="8" placeholder="At least 8 characters" class="${AP_BIO_TRIAL_FIELD} pr-20" />
                <button type="button" data-trial-show-pass aria-controls="trial-password" aria-pressed="false" class="absolute inset-y-0 right-1 my-auto h-10 px-3 rounded-lg text-xs font-bold text-brand hover:bg-slate-100 dark:hover:bg-navy-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand">Show</button>
              </div>
            </div>
            <p data-trial-forgot-note hidden role="status" class="text-xs font-semibold text-slate-600 dark:text-zinc-300"></p>
            <p id="ap-trial-account-error" hidden role="alert" class="text-xs font-bold text-danger"></p>
            <div class="ap-trial-cta"><button type="submit" data-trial-account-submit class="${AP_BIO_TRIAL_PRIMARY}">Create Account &amp; Continue</button></div>
          </form>
        </div>

        <!-- Step 2: card on file (or a student sends a parent the link) -->
        <div id="ap-enroll-step-2" hidden class="space-y-4">
          <p data-step-label="Start your trial" class="text-xs font-extrabold uppercase tracking-widest text-brand font-display">Start your trial</p>
          <div class="ap-trial-pay-grid">
            <div class="ap-trial-pay-info space-y-4">
              <div class="flex items-center gap-3 rounded-2xl border border-slate-200/90 dark:border-white/10 px-4 py-3">
                <span class="w-9 h-9 shrink-0 rounded-full bg-brand/10 text-brand flex items-center justify-center">${apBioIcon("check", "w-4 h-4")}</span>
                <span class="min-w-0 flex-1 text-sm leading-snug"><span class="block text-slate-500 dark:text-zinc-400">Signed in as</span><strong data-trial-user class="block truncate text-slate-950 dark:text-white"></strong></span>
                <button type="button" data-trial-not-you class="shrink-0 text-xs font-bold text-brand hover:underline">Switch account</button>
              </div>
              <div class="rounded-2xl border border-slate-200/90 dark:border-white/10 divide-y divide-slate-200/90 dark:divide-white/10 text-sm">
                <div class="px-4 py-3 flex items-center justify-between gap-3"><span class="text-slate-600 dark:text-zinc-300">Free trial ends</span><strong data-trial-end class="text-right text-slate-950 dark:text-white"></strong></div>
                <div class="px-4 py-3 flex items-center justify-between gap-3"><span class="text-slate-600 dark:text-zinc-300">Then</span><strong data-trial-then class="text-right text-slate-950 dark:text-white tabular-nums"></strong></div>
                <div class="px-4 py-3 flex items-center justify-between gap-3 bg-slate-50 dark:bg-white/5 rounded-b-2xl"><span class="font-bold text-slate-950 dark:text-white">Due today</span><strong class="text-xl font-black font-display tabular-nums text-success">$0.00</strong></div>
              </div>
              <p class="text-xs text-slate-600 dark:text-zinc-300 leading-relaxed">You won’t be charged today. Cancel in Billing &amp; Subscription before <strong data-trial-end class="text-slate-950 dark:text-white"></strong> and you won’t pay anything. Charges after the trial are non-refundable. <a href="../terms.html#refunds-and-cancellations" target="_blank" rel="noopener" class="font-semibold text-brand hover:underline">Terms</a></p>
            </div>
            <div class="ap-trial-pay-form">
              <div data-trial-card class="space-y-4">
                <!-- DEV: Stripe Express Checkout Element. Stripe only shows the wallets the device supports. -->
                <div data-stripe-express class="grid grid-cols-2 gap-2.5">
                  <button type="button" data-trial-express="apple" aria-label="Apple Pay" class="min-h-[48px] rounded-xl bg-black text-white inline-flex items-center justify-center gap-1 font-semibold text-lg dark:ring-1 dark:ring-white/20"><svg aria-hidden="true" class="w-[18px] h-[18px] -mt-0.5" viewBox="0 0 24 24" fill="currentColor"><path d="M16.4 12.6c0-2.5 2-3.6 2.1-3.7-1.2-1.7-3-1.9-3.6-2-1.5-.2-3 .9-3.8.9-.8 0-2-.9-3.3-.8a4.9 4.9 0 0 0-4.1 2.5c-1.8 3-.5 7.5 1.2 10 .8 1.2 1.8 2.6 3.1 2.5 1.2 0 1.7-.8 3.2-.8s1.9.8 3.2.8c1.3 0 2.2-1.2 3-2.4a10 10 0 0 0 1.4-2.8 4.3 4.3 0 0 1-2.4-4.2ZM14 5.2c.7-.8 1.1-1.9 1-3-1 0-2.1.7-2.8 1.5-.6.7-1.2 1.8-1 2.9 1 .1 2.1-.6 2.8-1.4Z"/></svg>Pay</button>
                  <button type="button" data-trial-express="google" aria-label="Google Pay" class="min-h-[48px] rounded-xl bg-black text-white inline-flex items-center justify-center gap-1.5 font-semibold text-lg dark:ring-1 dark:ring-white/20"><span class="w-5 h-5 rounded-full bg-white flex items-center justify-center">${ICON_GOOGLE.replace('class="w-5 h-5"', 'class="w-3.5 h-3.5"')}</span>Pay</button>
                </div>
                <p class="flex items-center gap-3 text-xs font-semibold text-slate-400 dark:text-zinc-500" aria-hidden="true"><span class="h-px flex-1 bg-slate-200 dark:bg-white/10"></span>or pay with card<span class="h-px flex-1 bg-slate-200 dark:bg-white/10"></span></p>
                <div data-stripe-mount class="rounded-2xl border border-slate-200/90 dark:border-white/10 p-4 space-y-3" aria-label="Card details">
                  <p class="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-zinc-300">Card details</p>
                  <div class="ap-pay-field">Card number<span>1234 1234 1234 1234</span></div>
                  <div class="grid grid-cols-2 gap-3"><div class="ap-pay-field">Expiry<span>MM / YY</span></div><div class="ap-pay-field">CVC<span>123</span></div></div>
                  <p class="flex items-center gap-1.5 text-[11px] text-slate-500 dark:text-zinc-400"><svg aria-hidden="true" class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect width="18" height="11" x="3" y="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>Payments are processed securely by Stripe.</p>
                </div>
                <div class="ap-trial-cta"><button type="button" id="ap-enroll-pay" class="${AP_BIO_TRIAL_PRIMARY}">Start My Free Trial</button></div>
                <p class="text-center text-sm text-slate-600 dark:text-zinc-300">Is a parent paying? <button type="button" data-trial-to-parent class="font-bold text-brand hover:underline">Send them a link instead</button></p>
              </div>
              <form data-trial-parent-form hidden class="space-y-4" novalidate>
                <div>
                  <label for="trial-parent-email" class="${AP_BIO_TRIAL_LABEL}">Parent’s email</label>
                  <input type="email" id="trial-parent-email" inputmode="email" autocomplete="off" required placeholder="parent@example.com" class="${AP_BIO_TRIAL_FIELD}" />
                </div>
                <p class="text-xs text-slate-600 dark:text-zinc-300 leading-relaxed">We’ll email your parent a secure link to add a card. Your free trial starts as soon as they do.</p>
                <p data-trial-parent-error hidden role="alert" class="text-xs font-bold text-danger">Please enter a valid email address.</p>
                <div class="ap-trial-cta"><button type="submit" class="${AP_BIO_TRIAL_PRIMARY}">Send Link to My Parent</button></div>
                <p class="text-center text-sm text-slate-600 dark:text-zinc-300"><button type="button" data-trial-to-card class="font-bold text-brand hover:underline">I’ll add a card myself</button></p>
              </form>
            </div>
          </div>
        </div>

        <!-- Step 3: done -->
        <div id="ap-enroll-step-3" hidden class="space-y-5 text-center py-2">
          <span class="mx-auto w-14 h-14 rounded-full bg-success/10 text-success flex items-center justify-center">${apBioIcon("check", "w-7 h-7")}</span>
          <div>
            <h2 data-done-title class="text-2xl font-black font-display text-slate-950 dark:text-white">Your Free Trial Has Started</h2>
            <p data-done-line class="mt-2 text-sm text-slate-600 dark:text-zinc-300 leading-relaxed"></p>
          </div>
          <div data-done-student hidden><a href="../login.html" class="${AP_BIO_TRIAL_PRIMARY} inline-flex items-center justify-center gap-2">Start Your First Lesson ${ICON_ARROW}</a></div>
          <form data-done-parent hidden class="text-left rounded-2xl border border-slate-200/90 dark:border-white/10 p-4 space-y-3" novalidate>
            <label for="trial-teen-email" class="block text-sm font-bold text-slate-900 dark:text-white">Setting this up for your teen? Send them their login.</label>
            <div class="flex flex-col sm:flex-row gap-2.5">
              <input type="email" id="trial-teen-email" inputmode="email" autocomplete="off" placeholder="Your teen’s email" class="${AP_BIO_TRIAL_FIELD} flex-1" />
              <button type="submit" class="min-h-[48px] px-5 rounded-full border border-brand/40 text-brand hover:bg-brand/5 font-bold text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand">Send Invite</button>
            </div>
            <p data-teen-sent hidden role="status" class="text-xs font-bold text-success"></p>
          </form>
          <button type="button" id="ap-enroll-done" class="w-full min-h-[50px] rounded-full border border-slate-300 dark:border-white/15 text-slate-900 dark:text-white font-bold text-base">Done</button>
        </div>
      </div>
    </dialog>`;
}

function renderApBioTrialStyles() {
  return `
    .ap-trial-dialog [hidden] { display: none !important; }
    .ap-trial-dialog { --trial-surface: 255 255 255; }
    .dark .ap-trial-dialog { --trial-surface: 11 18 34; }
    dialog.ap-enroll-dialog.ap-trial-dialog { width: min(94vw, 30rem); }
    .ap-trial-dialog .ap-trial-body { flex: 1 1 auto; min-height: 0; padding-bottom: 0; }
    .ap-trial-dialog .ap-trial-plan { margin-bottom: 1.25rem; }
    .ap-trial-dialog [id^="ap-enroll-step-"] { padding-bottom: 1.5rem; }
    .ap-trial-dialog [id^="ap-enroll-step-"]:has(> .ap-trial-cta:last-child, > form:last-child > .ap-trial-cta:last-child) { padding-bottom: 0.75rem; }
    .ap-trial-dialog .ap-trial-cta {
      position: sticky;
      bottom: 0;
      z-index: 1;
      margin-inline: -1.5rem;
      padding: 0.75rem 1.5rem;
      background: rgb(var(--trial-surface));
    }
    /* Soft fade above the button, only visible when the form scrolls under it */
    .ap-trial-dialog .ap-trial-cta::before {
      content: "";
      position: absolute;
      inset-inline: 0;
      bottom: 100%;
      height: 1.25rem;
      background: linear-gradient(to top, rgb(var(--trial-surface)), rgb(var(--trial-surface) / 0));
      pointer-events: none;
    }
    .ap-trial-pay-grid { display: grid; gap: 1rem; }
    @media (min-width: 768px) {
      /* Desktop payment: summary on the left, payment on the right, so nothing needs scrolling */
      dialog.ap-enroll-dialog.ap-trial-dialog:has(#ap-enroll-step-2:not([hidden])) { width: min(94vw, 56rem); }
      .ap-trial-pay-grid { grid-template-columns: minmax(0, 1fr) minmax(0, 1.1fr); gap: 0; align-items: start; }
      .ap-trial-pay-info { padding-right: 1.75rem; }
      .ap-trial-pay-form { padding-left: 1.75rem; border-left: 1px solid rgb(226 232 240); }
      .dark .ap-trial-pay-form { border-left-color: rgb(255 255 255 / 0.1); }
      .ap-trial-pay-grid .ap-trial-cta { position: static; margin-inline: 0; padding: 0; background: none; }
      .ap-trial-pay-grid .ap-trial-cta::before { display: none; }
    }
    .ap-trial-tabs {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 0.25rem;
      padding: 0.25rem;
      border-radius: 999px;
      background: rgb(241 245 249);
    }
    .dark .ap-trial-tabs { background: rgb(255 255 255 / 0.06); }
    .ap-trial-tabs button {
      min-height: 2.5rem;
      border-radius: 999px;
      font-size: 0.875rem;
      font-weight: 700;
      color: rgb(100 116 139);
      transition: background-color 150ms ease, color 150ms ease;
    }
    .dark .ap-trial-tabs button { color: rgb(161 161 170); }
    .ap-trial-tabs button[aria-pressed="true"] {
      background: rgb(255 255 255);
      color: rgb(15 23 42);
      box-shadow: 0 1px 3px rgb(15 23 42 / 0.14);
    }
    .dark .ap-trial-tabs button[aria-pressed="true"] { background: rgb(255 255 255 / 0.12); color: rgb(248 250 252); box-shadow: none; }
    .ap-trial-tabs button:focus-visible { outline: 2px solid rgb(var(--color-brand)); outline-offset: 2px; }
    @media (max-width: 639px) {
      /* Phones: a bottom sheet that grows with its content instead of a full-screen page */
      dialog.ap-enroll-dialog.ap-trial-dialog {
        width: 100vw;
        max-width: 100vw;
        height: auto;
        max-height: calc(100dvh - 0.75rem);
        inset: auto 0 0 0;
        margin: 0;
        border: 0;
        border-radius: 1.5rem 1.5rem 0 0;
      }
      .ap-trial-dialog .ap-trial-head { padding: 1.25rem 1rem 0.875rem; }
      .ap-trial-dialog .ap-trial-body { padding: 1rem 1rem 0; }
      .ap-trial-dialog [id^="ap-enroll-step-"] { padding-bottom: calc(1.25rem + env(safe-area-inset-bottom)); }
      .ap-trial-dialog [id^="ap-enroll-step-"]:has(> .ap-trial-cta:last-child, > form:last-child > .ap-trial-cta:last-child) { padding-bottom: 0; }
      .ap-trial-dialog .ap-trial-plan { padding: 0.6rem 0.9rem; margin-bottom: 1rem; }
      .ap-trial-dialog [id^="ap-enroll-step-"] > * + *,
      .ap-trial-dialog form > * + *,
      .ap-trial-dialog [data-trial-card] > * + *,
      .ap-trial-dialog .ap-trial-pay-info > * + * { margin-top: 0.8rem; }
      .ap-trial-dialog .ap-trial-cta {
        margin-inline: -1rem;
        padding: 0.75rem 1rem calc(0.75rem + env(safe-area-inset-bottom));
      }
      @media (prefers-reduced-motion: no-preference) {
        dialog.ap-enroll-dialog.ap-trial-dialog[open] { animation: ap-trial-sheet-up 0.28s cubic-bezier(0.22, 1, 0.36, 1); }
        @keyframes ap-trial-sheet-up { from { transform: translateY(100%); } }
      }
    }`;
}

function renderApBioTrialScript() {
  const plans = Object.fromEntries(Object.entries(AP_BIO_COURSE_PLANS).map(([k, d]) => [k, { label: d.label, after: `· ${d.price}${d.per} after the trial`, then: `${d.price}${d.per}` }]));
  return `
      // Free-trial window (front-end prototype; the developer connects accounts, Stripe and emails at the DEV: lines)
      const PLANS = ${JSON.stringify(plans)};
      const TRIAL_HOURS = ${AP_BIO_COURSE_PRICING.trialHours};
      const dialog = document.getElementById("ap-cohort-enroll-dialog");
      const $ = s => dialog.querySelector(s);
      const $$ = s => [...dialog.querySelectorAll(s)];
      const steps = [0, 1, 2, 3].map(n => document.getElementById("ap-enroll-step-" + n));
      let flow = [1, 2];
      const show = n => {
        steps.forEach((el, i) => { if (el) el.hidden = i !== n; });
        $("[data-trial-plan-box]").hidden = n === 0 || n === 3;
        const label = steps[n]?.querySelector("[data-step-label]");
        if (label) label.textContent = (flow.length > 1 ? "Step " + (flow.indexOf(n) + 1) + " of " + flow.length + " · " : "") + label.dataset.stepLabel;
      };
      const validEmail = v => /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(v);
      const trialEnd = () => new Date(Date.now() + TRIAL_HOURS * 3600 * 1000).toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" });
      const plan = () => $('input[name="dialog_course_plan"]:checked')?.value || "yearly";
      let user = window.MYC_USER?.email || "";
      let signIn = false;

      const syncPlan = () => {
        const p = PLANS[plan()];
        $("[data-trial-plan-name]").textContent = p.label;
        $("[data-trial-plan-after]").textContent = p.after;
        $("[data-trial-then]").textContent = p.then;
      };
      const setPayer = toParent => {
        $("[data-trial-card]").hidden = toParent;
        $("[data-trial-parent-form]").hidden = !toParent;
      };
      const focusTop = () => { $(".ap-trial-body").scrollTop = 0; $("#ap-cohort-dialog-title").focus({ preventScroll: true }); };
      const toPayment = email => {
        user = email;
        window.MYC_AUTH?.signIn({ email });
        $("[data-trial-user]").textContent = email;
        $$("[data-trial-end]").forEach(el => { el.textContent = trialEnd(); });
        syncPlan(); setPayer(false); show(2); focusTop();
      };
      const done = (title, line, mode) => {
        $("[data-done-title]").textContent = title;
        $("[data-done-line]").textContent = line;
        $("[data-done-student]").hidden = !mode;
        $("[data-done-parent]").hidden = !mode;
        $("[data-teen-sent]").hidden = true;
        show(3); focusTop();
      };

      document.querySelectorAll("[data-open-trial]").forEach(btn => {
        btn.addEventListener("click", () => {
          // Check the session when the window opens, not when the page loaded (they may have signed in or out since).
          user = window.MYC_AUTH?.user()?.email || "";
          const preset = PLANS[btn.dataset.plan] ? btn.dataset.plan : "";
          const radio = $('input[name="dialog_course_plan"][value="' + (preset || "yearly") + '"]');
          if (radio) radio.checked = true;
          const pick = $('input[name="trial_pick_plan"][value="' + (preset || "yearly") + '"]');
          if (pick) pick.checked = true;
          flow = [...(preset ? [] : [0]), ...(user ? [] : [1]), 2];
          $("[data-trial-plan-options]").hidden = true;
          $("[data-trial-plan-toggle]").setAttribute("aria-expanded", "false");
          $$("[role=alert]").forEach(el => { el.hidden = true; });
          setMode("signup");
          syncPlan();
          if (!preset) show(0); else if (user) toPayment(user); else show(1);
          dialog.showModal();
          focusTop();
        });
      });
      $("[data-trial-plan-continue]").addEventListener("click", () => {
        const picked = $('input[name="trial_pick_plan"]:checked')?.value || "yearly";
        const radio = $('input[name="dialog_course_plan"][value="' + picked + '"]');
        if (radio) radio.checked = true;
        syncPlan();
        if (user) toPayment(user); else { show(1); focusTop(); }
      });
      $("[data-trial-plan-toggle]").addEventListener("click", e => {
        const box = $("[data-trial-plan-options]");
        box.hidden = !box.hidden;
        e.currentTarget.setAttribute("aria-expanded", String(!box.hidden));
      });
      $$('input[name="dialog_course_plan"]').forEach(r => r.addEventListener("change", syncPlan));
      $("[data-trial-to-parent]").addEventListener("click", () => { setPayer(true); $("#trial-parent-email").focus(); });
      $("[data-trial-to-card]").addEventListener("click", () => setPayer(false));

      // Step 1
      const setMode = mode => {
        signIn = mode === "signin";
        $$("[data-trial-mode]").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.trialMode === mode)));
        $("[data-trial-account-submit]").textContent = signIn ? "Sign In & Continue" : "Create Account & Continue";
        const pass = $("#trial-password");
        pass.autocomplete = signIn ? "current-password" : "new-password";
        pass.placeholder = signIn ? "Your password" : "At least 8 characters";
        $("[data-trial-forgot]").hidden = !signIn;
        $("[data-trial-forgot-note]").hidden = true;
        $("#ap-trial-account-error").hidden = true;
      };
      $$("[data-trial-mode]").forEach(b => b.addEventListener("click", () => setMode(b.dataset.trialMode)));
      $("[data-trial-forgot]").addEventListener("click", () => {
        const email = $("#trial-email").value.trim();
        const note = $("[data-trial-forgot-note]");
        $("#ap-trial-account-error").hidden = true;
        if (validEmail(email)) {
          // DEV: send a password-reset email.
          note.textContent = "If there’s an account for " + email + ", we’ve emailed it a link to reset your password.";
        } else {
          note.textContent = "Enter your email above and we’ll send you a reset link.";
          $("#trial-email").focus();
        }
        note.hidden = false;
      });
      $("[data-trial-show-pass]").addEventListener("click", e => {
        const field = $("#trial-password");
        const reveal = field.type === "password";
        field.type = reveal ? "text" : "password";
        e.currentTarget.textContent = reveal ? "Hide" : "Show";
        e.currentTarget.setAttribute("aria-pressed", String(reveal));
      });
      $("[data-trial-google]").addEventListener("click", () => {
        // DEV: Google sign-in. On success, call toPayment(googleEmail).
        toPayment("you@gmail.com");
      });
      $("#ap-trial-account-form").addEventListener("submit", e => {
        e.preventDefault();
        const email = $("#trial-email").value.trim();
        const pass = $("#trial-password").value;
        const ok = validEmail(email) && (signIn ? pass.length > 0 : pass.length >= 8);
        const err = $("#ap-trial-account-error");
        err.textContent = signIn ? "Please enter your email and password." : "Please enter a valid email and a password of at least 8 characters.";
        err.hidden = ok;
        $("[data-trial-forgot-note]").hidden = true;
        if (!ok) return;
        // DEV: create the account (or sign in). Save the email
        // now so a visitor who leaves at the card step can get a reminder email.
        toPayment(email);
      });

      // Step 2
      $("[data-trial-not-you]").addEventListener("click", () => { user = ""; window.MYC_AUTH?.signOut(); if (!flow.includes(1)) flow.splice(flow.indexOf(2), 0, 1); show(1); focusTop(); });
      const started = () => done("Your Free Trial Has Started", "Full access until " + trialEnd() + ". Cancel before then and you won’t be charged. We’ve sent the details to " + user + ".", "card");
      $("#ap-enroll-pay").addEventListener("click", () => {
        // DEV: Stripe SetupIntent / subscription with a ${AP_BIO_COURSE_PRICING.trialHours}-hour trial. Continue only once the card is saved.
        started();
      });
      $$("[data-trial-express]").forEach(b => b.addEventListener("click", () => {
        // DEV: handled by the Stripe Express Checkout Element (Apple Pay / Google Pay), same trial setup as the card.
        started();
      }));
      $("[data-trial-parent-form]").addEventListener("submit", e => {
        e.preventDefault();
        const parent = $("#trial-parent-email").value.trim();
        const ok = validEmail(parent);
        $("[data-trial-parent-error]").hidden = ok;
        if (!ok) return;
        // DEV: email the parent a secure link to add a card. Start the trial only when the card is saved,
        // then email the student that they're in.
        done("We’ve Emailed Your Parent", "Your free trial starts as soon as " + parent + " adds a card. We’ll email you at " + user + " the moment it’s ready.", "");
      });

      // Step 3
      $("[data-done-parent]").addEventListener("submit", e => {
        e.preventDefault();
        const teen = $("#trial-teen-email").value.trim();
        if (!validEmail(teen)) return;
        // DEV: invite the teen to the course.
        const sent = $("[data-teen-sent]");
        sent.textContent = "Invite sent to " + teen + ".";
        sent.hidden = false;
      });
      $("#ap-enroll-done").addEventListener("click", () => dialog.close());
      document.getElementById("ap-cohort-dialog-close")?.addEventListener("click", () => dialog.close());
      if (!("closedBy" in HTMLDialogElement.prototype)) {
        const outside = e => {
          const r = dialog.getBoundingClientRect();
          return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
        };
        let pressedOut = false;
        dialog.addEventListener("pointerdown", e => { pressedOut = outside(e); });
        dialog.addEventListener("pointerup", e => { if (pressedOut && outside(e)) dialog.close(); });
      }`;
}

// Basket: the same course as one item, with the plan switchable in the basket.
function apBioCourseBasketItem(plan) {
  return basketItemCourse({
    key: "ap-biology",
    title: "AP Biology On-Demand Course",
    href: "./ap-biology-practice-course.html",
    trialDays: AP_BIO_COURSE_PRICING.trialHours / 24,
    plan,
    plans: {
      yearly: { label: AP_BIO_COURSE_PLANS.yearly.label, price: String(AP_BIO_COURSE_PRICING.yearly), per: "year" },
      monthly: { label: AP_BIO_COURSE_PLANS.monthly.label, price: String(AP_BIO_COURSE_PRICING.monthly), per: "month" }
    }
  });
}
const BASKET_BTN = "mt-3 w-full min-h-[46px] px-5 rounded-2xl border text-sm font-bold inline-flex items-center justify-center gap-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand";
const BASKET_BTN_LIGHT = `${BASKET_BTN} border-slate-300 text-slate-900 hover:bg-slate-50`;
const BASKET_BTN_DARK = `${BASKET_BTN} border-white/20 text-white hover:bg-white/10`;
const BASKET_BTN_AUTO = `${BASKET_BTN} border-slate-300 text-slate-900 hover:bg-slate-50 dark:border-white/20 dark:text-white dark:hover:bg-white/10`;

function renderApBioTrialButton(plan, label, cls) {
  return `<button type="button" data-open-trial${plan ? ` data-plan="${plan}"` : ""} class="${cls}"><span>${label}</span>${ICON_ARROW}</button>`;
}

export function renderApBiologyPracticeCoursePage() {
  const path = "programs/ap-biology-practice-course.html";
  const title = "AP Biology On-Demand Course · 3-Day Free Trial";
  const description =
    "Video lessons for all 8 units, exam-style practice, rubric-marked FRQs and an instructor-answered community. Built by Johns Hopkins experts. Try it free for 3 days.";
  const jsonLd = buildCoursePageGraph({
    routePath: path,
    breadcrumb: ["Programs", "AP Prep", "AP Biology", "On-Demand Course"],
    title: "AP Biology On-Demand Course",
    description,
    courseCode: "AP-BIO-ONDEMAND",
    teaches: AP_BIOLOGY_UNITS.map(u => `${u.unit}: ${u.title}`),
    formats: ["On-Demand Practice Course"],
    instructorIds: ["https://masteryourcourses.com/#mentor-zoey"],
    faqs: AP_BIO_COURSE_FAQS
  });

  const yearly = AP_BIO_COURSE_PLANS.yearly;
  const monthly = AP_BIO_COURSE_PLANS.monthly;
  const planBullets = AP_BIO_COURSE_INCLUDED.map(([, head]) => head);
  const team = ["zoey", "emily"].map(k => AP_BIO_TEACHERS[k]);
  const trialSteps = [
    ["Today", "Pick a plan and start your trial. Nothing is charged, and your teen gets full access right away."],
    ["Days 1 to 3", "Your teen watches lessons, tries practice sets, submits an FRQ and asks a question in the community."],
    ["After 72 hours", "Your plan starts automatically. Not a fit? Cancel before then and you won’t pay anything."]
  ];

  const bodyHtml = `
    <!-- 1. Hero -->
    <section class="ap-hero-dark ap-dark-band relative overflow-hidden bg-navy-950 text-white pt-12 pb-16 sm:pt-16 sm:pb-24 border-b border-white/10">
      <div class="max-w-7xl mx-auto px-6">
        <nav aria-label="Breadcrumb" class="text-xs sm:text-sm font-medium text-zinc-400 mb-8 flex flex-wrap items-center gap-2">
          <a href="../index.html" class="hover:text-white">Home</a><span aria-hidden="true">/</span>
          <a href="../programs/ap-biology.html" class="hover:text-white">AP Biology</a><span aria-hidden="true">/</span>
          <span class="text-white font-bold" aria-current="page">On-Demand Course</span>
        </nav>
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 xl:gap-16 items-center">
          <div class="lg:col-span-6">
            <span class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-white/15 bg-white/10 text-brand text-xs font-extrabold uppercase tracking-widest font-display">AP Biology · Built by Johns Hopkins Experts</span>
            <h1 id="main-heading" tabindex="-1" class="mt-5 text-4xl sm:text-5xl lg:text-[3.1rem] font-black font-display tracking-tight leading-[1.08] text-white">Everything Your Teen Needs to <span class="text-brand">Score a 5</span> in AP Biology</h1>
            <p class="mt-5 text-lg sm:text-xl text-zinc-300 leading-relaxed max-w-2xl">Short video lessons for all 8 units, exam-style practice with clear explanations, FRQs marked against the official rubric, and a private community where our instructors answer questions. Your teen studies whenever it fits, from the first unit to exam day.</p>
            <div class="mt-8 flex flex-col sm:flex-row sm:items-center gap-3.5">
              ${renderApBioTrialButton("", "Start My 3-Day Free Trial", "min-h-[52px] px-7 py-3.5 rounded-full bg-brand hover:opacity-95 text-navy-950 font-black font-display text-base inline-flex items-center justify-center gap-2 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-navy-950")}
              <a href="#course-included" class="min-h-[52px] px-6 py-3.5 rounded-full border border-white/15 bg-white/5 hover:bg-white/10 text-white font-bold text-sm sm:text-base inline-flex items-center justify-center gap-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand">See What’s Inside</a>
            </div>
            <p class="mt-4 flex items-center gap-2 text-sm text-zinc-300"><span class="text-success">${apBioIcon("check", "w-4 h-4")}</span>72 hours of full access. Cancel before it ends and you pay nothing.</p>
            <a href="#free-lesson" class="mt-3 inline-flex items-center gap-2 text-sm font-bold text-white hover:text-indigo-200 underline underline-offset-4 decoration-white/30"><span class="w-6 h-6 rounded-full bg-white/10 flex items-center justify-center"><svg aria-hidden="true" class="w-3 h-3 ml-0.5 fill-current" viewBox="0 0 24 24"><polygon points="6 4 19 12 6 20 6 4"/></svg></span>Watch a free lesson (${AP_BIO_FREE_LESSON.length})</a>
            <div class="mt-9 pt-7 border-t border-white/10 flex items-center gap-4">
              <div class="flex -space-x-3 shrink-0">
                ${team.map(t => `<img src="${t.portrait}" alt="" width="400" height="500" loading="eager" decoding="async" class="w-12 h-12 rounded-full object-cover object-top border-2 border-navy-950" />`).join("")}
              </div>
              <p class="text-sm text-zinc-300 leading-snug">Built by <strong class="text-white">Zoey</strong>, 2025–26 National Virtual Teacher of the Year, and <strong class="text-white">Emily DeSousa</strong>, MSc in Biotechnology. Both studied at Johns Hopkins.</p>
            </div>
          </div>
          <div class="lg:col-span-6">
            <div class="ap-float-wrap ap-float-wrap-hero">
              <div class="ap-float-main"><figure class="ap-shot ap-shot-real">${renderShotBar("Learn · Unit 2 · 2.3 Plant vs. Animal Cells")}${renderApBioImg("vault", "(min-width: 1024px) 620px, 92vw", { eager: true })}</figure></div>
              ${renderCourseWeekCard()}
            </div>
          </div>
        </div>
      </div>
    </section>

    ${renderApBioSubnav(
      [["course-included", "What’s Included"], ["program-mentors", "Instructors"], ["course-trial", "Free Trial"], ["program-results", "Results"], ["course-faq", "FAQ"]],
      ["course-pricing", "Start Free Trial"]
    )}

    <!-- 2. At a glance -->
    <section id="course-included" tabindex="-1" aria-labelledby="included-heading" class="surface-mist surface-full-bleed section-space-major border-b border-slate-200/90 dark:border-white/10 ap-anchor">
      <div class="max-w-7xl mx-auto px-6">
        <div class="max-w-3xl mx-auto text-center mb-12 sm:mb-14">
          <span class="ap-pill">Inside the Course</span>
          <h2 id="included-heading" class="mt-3 text-3xl sm:text-4xl font-black font-display tracking-tight text-slate-950 dark:text-white">The Same Course Our Live Students Use</h2>
          <p class="mt-3 text-base sm:text-lg text-slate-600 dark:text-zinc-300 leading-relaxed">The lessons, practice, FRQ marking and community from our live cohorts, ready the moment your teen signs in.</p>
        </div>
        <ul role="list" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          ${AP_BIO_COURSE_INCLUDED.map(
            ([icon, head, text]) => `
          <li class="ap-card rounded-3xl p-7 sm:p-8">
            <span class="ap-path-icon">${apBioIcon(icon)}</span>
            <h3 class="mt-5 text-xl font-black font-display text-slate-950 dark:text-white">${head}</h3>
            <p class="mt-2 text-sm text-slate-600 dark:text-zinc-300 leading-relaxed">${text}</p>
          </li>`
          ).join("")}
        </ul>
        <p class="mt-8 text-center text-sm text-slate-600 dark:text-zinc-300">Want a live teacher every week? Live classes and office hours are part of our <a href="../programs/ap-biology-cohort.html" class="font-bold text-brand hover:underline">Live Group Cohorts</a>.</p>

        <div class="mt-16 sm:mt-24 space-y-16 sm:space-y-24">
          ${renderApBioFeatureRows(apBioCourseFeatureRows())}
        </div>

        <div class="mt-14 sm:mt-16 text-center">
          ${renderApBioTrialButton("", "Start My 3-Day Free Trial", AP_BIO_BTN_PRIMARY)}
          <p class="mt-3 text-xs font-medium text-slate-500 dark:text-zinc-400">Full access for 72 hours. Cancel anytime before it ends.</p>
        </div>
      </div>
    </section>

    <!-- 3. Instructors -->
    ${renderApBioProgramInstructorSection({ team: ["zoey", "emily"] })}

    <!-- 4. How the free trial works -->
    <section id="course-trial" tabindex="-1" aria-labelledby="trial-heading" class="surface-mist surface-full-bleed section-space-major border-b border-slate-200/90 dark:border-white/10 ap-anchor">
      <div class="max-w-6xl mx-auto px-6">
        <div class="max-w-3xl mx-auto text-center mb-12">
          <span class="ap-pill">Try It First</span>
          <h2 id="trial-heading" class="mt-3 text-3xl sm:text-4xl font-black font-display tracking-tight text-slate-950 dark:text-white">See If It Works for Your Teen, Free for 3 Days</h2>
          <p class="mt-3 text-base sm:text-lg text-slate-600 dark:text-zinc-300 leading-relaxed">Three days is enough to watch a few lessons, try a practice set and send in an FRQ. Then decide.</p>
        </div>
        <ol role="list" class="grid grid-cols-1 md:grid-cols-3 gap-6">
          ${trialSteps
            .map(
              ([when, text], i) => `<li class="ap-card rounded-3xl p-7">
            <span class="w-10 h-10 rounded-full bg-brand text-white dark:text-navy-950 font-black font-display flex items-center justify-center">${i + 1}</span>
            <h3 class="mt-5 text-xl font-black font-display text-slate-950 dark:text-white">${when}</h3>
            <p class="mt-2 text-sm sm:text-[15px] text-slate-600 dark:text-zinc-300 leading-relaxed">${text}</p>
          </li>`
            )
            .join("")}
        </ol>
        <div class="mt-12 text-center">${renderApBioTrialButton("", "Start My 3-Day Free Trial", AP_BIO_BTN_DARK)}</div>
      </div>
    </section>

    <!-- 5. Results -->
    ${renderApBioSuccessGallery()}

    <!-- 6. Pricing -->
    <section id="course-pricing" tabindex="-1" aria-labelledby="pricing-heading" class="bg-navy-950 ap-dark-band text-white section-space-major border-b border-white/10 ap-anchor">
      <div class="max-w-5xl mx-auto px-6">
        <div class="max-w-3xl mx-auto text-center mb-12">
          <span class="inline-block text-xs font-extrabold uppercase tracking-widest text-brand font-display">3-Day Free Trial on Both Plans</span>
          <h2 id="pricing-heading" class="mt-2 text-3xl sm:text-5xl font-black font-display tracking-tight text-white">Ready to Help Your Teen Score a 5?</h2>
          <p class="mt-3 text-base sm:text-lg text-zinc-300 leading-relaxed">Start with 72 hours of full access. Pay only if you keep it.</p>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-7 max-w-4xl mx-auto items-stretch">
          <article class="ap-plan-card ap-plan-best relative rounded-3xl p-7 sm:p-8 flex flex-col bg-white text-slate-950 border-2 border-brand shadow-2xl">
            <span class="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-brand text-navy-950 text-[11px] font-extrabold uppercase tracking-wider font-display whitespace-nowrap">Best Value</span>
            <h3 class="text-xl sm:text-2xl font-black font-display text-center">${yearly.label}</h3>
            <p class="mt-1.5 text-xs sm:text-sm text-slate-600 text-center">A full school year, through the May exam.</p>
            <div class="my-6 text-center">
              <p class="text-5xl font-black font-display tabular-nums text-slate-950">${yearly.price}<span class="text-xl font-normal text-slate-500">${yearly.per}</span></p>
              <p class="mt-1 text-xs font-semibold text-slate-500">Works out to $${AP_BIO_COURSE_PER_MONTH} a month</p>
              <span class="mt-2 inline-block px-3 py-1 rounded-lg bg-emerald-50 text-emerald-800 text-xs font-bold">Save ${fmtUsd(AP_BIO_COURSE_SAVINGS)} vs. paying monthly</span>
            </div>
            <ul role="list" class="space-y-3 mb-8 text-sm text-slate-700 flex-grow">
              ${planBullets.map(item => `<li class="flex items-start gap-2.5"><span class="mt-0.5 text-emerald-600">${apBioIcon("check", "w-4 h-4")}</span><span>${item}</span></li>`).join("")}
            </ul>
            ${renderApBioTrialButton("yearly", "Start Free Trial", "mt-auto w-full min-h-[52px] px-6 py-3.5 rounded-2xl bg-brand hover:opacity-95 text-navy-950 font-black font-display text-base inline-flex items-center justify-center gap-2 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand")}
            ${renderAddToBasketButton(apBioCourseBasketItem("yearly"), BASKET_BTN_LIGHT)}
            <p class="mt-3 text-center text-xs text-slate-500">Free for 3 days, ${yearly.after}</p>
          </article>

          <article class="ap-plan-card relative rounded-3xl p-7 sm:p-8 flex flex-col bg-navy-900 text-white border border-white/15">
            <h3 class="text-xl sm:text-2xl font-black font-display text-brand text-center">${monthly.label}</h3>
            <p class="mt-1.5 text-xs sm:text-sm text-zinc-300 text-center">Pay as you go. Cancel anytime.</p>
            <div class="my-6 text-center">
              <p class="text-5xl font-black font-display tabular-nums text-white">${monthly.price}<span class="text-xl font-normal text-zinc-400">/mo</span></p>
              <p class="mt-1 text-xs font-semibold text-zinc-300">Billed every month</p>
            </div>
            <ul role="list" class="space-y-3 mb-8 text-sm text-zinc-200 flex-grow">
              ${planBullets.map(item => `<li class="flex items-start gap-2.5"><span class="mt-0.5 text-brand">${apBioIcon("check", "w-4 h-4")}</span><span>${item}</span></li>`).join("")}
            </ul>
            ${renderApBioTrialButton("monthly", "Start Free Trial", "mt-auto w-full min-h-[52px] px-6 py-3.5 rounded-2xl bg-white hover:bg-zinc-100 text-navy-950 font-black font-display text-base inline-flex items-center justify-center gap-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand")}
            ${renderAddToBasketButton(apBioCourseBasketItem("monthly"), BASKET_BTN_DARK)}
            <p class="mt-3 text-center text-xs text-zinc-400">Free for 3 days, ${monthly.after}</p>
          </article>
        </div>
        <p class="mt-8 text-center text-xs sm:text-sm text-zinc-400 flex flex-wrap items-center justify-center gap-2">
          <svg aria-hidden="true" class="w-4 h-4 text-brand shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect width="18" height="11" x="3" y="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
          <span>Secure checkout via Stripe. Cancel before the trial ends and you won’t be charged.</span>
        </p>
      </div>
    </section>

    <!-- 7. FAQ -->
    <section id="course-faq" tabindex="-1" aria-labelledby="course-faq-heading" class="surface-hero surface-full-bleed section-space-major ap-anchor">
      <div class="max-w-3xl mx-auto px-6">
        <div class="text-center mb-12">
          <span class="ap-pill">Questions</span>
          <h2 id="course-faq-heading" class="mt-3 text-3xl sm:text-5xl font-black font-display tracking-tight text-slate-950 dark:text-white">Frequently Asked Questions</h2>
          <p class="mt-3 text-base text-slate-600 dark:text-zinc-300">Something else on your mind? <button type="button" data-open-consultation class="font-semibold text-brand hover:underline">Book a consultation</button> and talk with our team.</p>
        </div>
        <div class="space-y-3.5">${renderApBioFaqList(AP_BIO_COURSE_FAQS)}
        </div>
        ${renderApBioSiblingSwitcher("practice-course")}
        <div class="ap-dark-band mt-14 rounded-[2.5rem] border border-white/10 bg-navy-950 text-white px-7 py-10 sm:px-12 sm:py-12 text-center shadow-2xl">
          <h2 class="text-2xl sm:text-4xl font-black font-display text-white">Try the Full Course Free for 3 Days</h2>
          <p class="mt-3 text-sm sm:text-base text-zinc-300 max-w-lg mx-auto">Every lesson, practice set, FRQ and the community. Cancel before the 72 hours are up and you pay nothing.</p>
          <div class="mt-8">${renderApBioTrialButton("", "Start My 3-Day Free Trial", "min-h-[54px] px-9 py-3.5 rounded-2xl bg-brand hover:opacity-95 text-navy-950 font-black font-display text-base sm:text-lg inline-flex items-center justify-center gap-2 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-navy-950")}</div>
        </div>
      </div>
    </section>

    ${renderApBioCourseDialog()}
  `;

  const extraBodyScripts = `
  <script>
    (function () {${renderApBioStickyTopScript()}${renderApBioMentorScript()}${renderApBioGalleryScript()}${renderFreeLessonScript()}
${renderApBioTrialScript()}
    })();
  </script>`;

  return renderSharedShell({
    consult: { course: "ap-biology" },
    prefix: "../",
    title,
    description,
    canonicalPath: path,
    noindex: false,
    jsonLd,
    extraHeadCss: renderSharedApBioStyles() + renderApBioCohortStyles() + renderApBioTrialStyles(),
    bodyHtml,
    extraBodyScripts
  });
}

/* ============================================================================
 * 3. AP BIOLOGY 1-ON-1 MENTORSHIP (/programs/ap-biology-1-on-1.html)
 * Consultation first. Plans start at 10 hours so private time is priced as the premium option.
 * ============================================================================ */
const AP_BIO_ONE_PLANS = Object.freeze([
  {
    key: "focused",
    name: "Focused Plan",
    hours: AP_BIOLOGY_PRICING.oneOnOne.focused.hours,
    price: AP_BIOLOGY_PRICING.oneOnOne.focused.price,
    fit: "One unit, one upcoming test, or a short push before the exam.",
    rhythm: "About 2 to 3 months of weekly sessions"
  },
  {
    key: "semester",
    name: "Semester Plan",
    hours: AP_BIOLOGY_PRICING.oneOnOne.semester.hours,
    price: AP_BIOLOGY_PRICING.oneOnOne.semester.price,
    fit: "Raise the class grade and stay ahead for a full semester.",
    rhythm: "About one session a week for a semester",
    featured: true
  },
  {
    key: "year",
    name: "Full-Year Plan",
    hours: 0,
    price: 0,
    fit: "From the first unit through the May exam, with extra sessions before big tests.",
    rhythm: "40+ hours, planned around your teen’s school year"
  }
]);
const apBioPerHour = plan => `$${Math.round(plan.price / plan.hours)}`;

export const AP_BIO_ONE_ON_ONE_FAQS = Object.freeze([
  {
    question: "Why do we start with a call?",
    answer:
      "Every student starts in a different place. A teen trying to raise a C in October needs a different plan from one polishing FRQs in March. On a 30-minute call we look at your teen’s current grade, their school’s unit order and test dates, and their goal for May, then recommend the number of hours and a weekly rhythm so you never buy more than you need."
  },
  {
    question: "How much does 1-on-1 cost?",
    answer: `Plans start at ${fmtUsd(AP_BIOLOGY_PRICING.oneOnOne.focused.price)} for ${AP_BIOLOGY_PRICING.oneOnOne.focused.hours} hours. Many families choose the ${AP_BIOLOGY_PRICING.oneOnOne.semester.hours}-hour Semester Plan (${fmtUsd(AP_BIOLOGY_PRICING.oneOnOne.semester.price)}). Full-year plans of 40 hours or more are quoted on the call. Every plan includes full access to our AP Biology course and practice.`
  },
  {
    question: "How are mentors selected and matched?",
    answer:
      "Fewer than 3% of applicants join our team, and every AP Biology mentor teaches only within the life sciences. We match on your teen’s starting point, their school’s pace, how they like to learn and their schedule. If the fit ever feels off, tell us and we’ll rematch promptly."
  },
  {
    question: "Can we request a specific mentor?",
    answer:
      "Yes. Mention it on the call and we’ll check that mentor’s availability. If their schedule is full, we’ll recommend the closest match for your teen’s needs."
  },
  {
    question: "What’s included besides the live sessions?",
    answer:
      "Full access to our AP Biology course: video lessons for all 8 units, exam-style multiple choice with explanations, FRQs marked against the official rubric, unit tests and full-length mock exams. Your teen can also message their mentor between sessions, and you get regular progress updates."
  },
  {
    question: "How flexible is scheduling?",
    answer:
      "Sessions are set around your family’s week, on weekday afternoons, evenings or weekends, in any time zone. With notice, sessions can be moved around tournaments and school events, and extra sessions can be added before midterms or the May exam."
  },
  {
    question: "Can we combine 1-on-1 with a live cohort?",
    answer:
      "Yes. Some families join a Live Group Cohort for the weekly structure and add a Focused Plan for private help before big school tests. We can plan both on the same call."
  }
]);

// Hero: a real 1-on-1 session, with a small card for the next session and plan hours
function renderOnePlanCard() {
  return `<div class="ap-float-wrap ap-float-wrap-hero">
            <div class="ap-float-main"><figure class="ap-shot ap-shot-real">${renderShotBar("1-on-1 session · AP Biology")}${renderApBioImg("oneOnOne", "(min-width: 1024px) 620px, 92vw", { eager: true })}</figure></div>
            <div class="ap-float-card ap-float-card-hero p-4" aria-label="Next session and plan hours">
              <div class="flex items-center gap-3">
                <span class="ap-date-chip"><span>Thu</span><strong>5<small class="text-[0.6em]">PM</small></strong></span>
                <span class="min-w-0">
                  <span class="block text-[10px] font-extrabold uppercase tracking-widest text-slate-500 dark:text-zinc-400 font-display">Next session · 1 hour</span>
                  <span class="mt-0.5 block text-sm font-bold leading-snug text-slate-950 dark:text-white">Unit 4 review before Friday’s school test</span>
                </span>
              </div>
              <div class="mt-3.5 pt-3 border-t border-slate-200 dark:border-white/10">
                <div class="flex items-baseline justify-between text-[11px] font-bold"><span class="uppercase tracking-widest text-slate-500 dark:text-zinc-400 font-display">Semester plan</span><span class="tabular-nums text-slate-900 dark:text-white">9 of 24 hours used</span></div>
                <div class="mt-1.5 h-1.5 rounded-full bg-slate-100 dark:bg-white/10 overflow-hidden"><div class="h-full w-[37.5%] rounded-full bg-indigo-500"></div></div>
              </div>
            </div>
          </div>`;
}

function apBioOneFeatureRows() {
  const accent = t => `<span class="text-brand">${t}</span>`;
  const base = apBioFeatureRows();
  return [
    {
      ...base.frq,
      text: "Free-response questions make up 50% of the AP Biology score, and they are where most students lose points. Your teen’s mentor marks every FRQ point by point against the official rubric, then works on the weak spots in the next session.",
      points: [
        ["Scored to official College Board rubrics,", "so your teen sees why each point was earned or missed"],
        ["Sentence-level feedback", "showing how to fix Describe, Explain, Predict and Justify answers"],
        ["A clear next step:", "what to bring to the next session"]
      ],
      quote: "",
      shot: renderFrqShot("1on1")
    },
    base.mcq,
    {
      ...base.video,
      eyebrow: "The Full AP Biology Course",
      heading: `Every Lesson and Practice Set, ${accent("Included With Every Plan")}`,
      text: "Between sessions your teen has the whole course: short visual lessons for all 8 units, check quizzes and summary sheets. Sessions go further because the basics are already in place.",
      points: [
        ["Bite-sized visual lessons", "organized across Units 1 through 8"],
        ["Check quizzes after every lesson", "that point back to the exact minute to rewatch"],
        ["Printable summary sheets", "for a fast review before each test"]
      ]
    }
  ];
}

function renderApBioOneButton(label, cls) {
  return `<button type="button" data-open-consultation class="${cls}"><span>${label}</span>${ICON_ARROW}</button>`;
}

export function renderApBiologyOneOnOnePage() {
  const title = "1-on-1 AP Biology Tutoring & Mentorship";
  const description =
    "Private AP Biology mentoring matched to your teen’s school syllabus, with full course access. Plans from 10 hours. Book a call to get a personal plan.";
  const jsonLd = buildCoursePageGraph({
    routePath: "programs/ap-biology-1-on-1.html",
    breadcrumb: ["Programs", "AP Prep", "AP Biology", "1-on-1 Mentorship"],
    title: "1-on-1 Private AP Biology Mentorship",
    description,
    courseCode: "AP-BIO-1ON1",
    teaches: AP_BIOLOGY_UNITS.map(u => `${u.unit}: ${u.title}`),
    formats: ["1-on-1 Mentorship"],
    instructorIds: ["https://masteryourcourses.com/#mentor-zoey"],
    faqs: AP_BIO_ONE_ON_ONE_FAQS
  });

  const fit = [
    ["target", "Needs a better grade, fast", "A low unit test or a slipping class grade, and the next test is weeks away."],
    ["calendar", "School teaches in its own order", "Sessions follow your teen’s class, unit by unit, with the school’s test dates in mind."],
    ["clock", "A busy week", "Sports, clubs or a part-time job. Sessions fit around them, not the other way around."],
    ["award", "Aiming for a 5", "Targeted FRQ and lab-data work on exactly the skills your teen is missing."]
  ];
  const steps = [
    ["Book a 30-minute call", "Tell us about your teen’s class, recent tests and goal for May."],
    ["Get a personal plan", "We recommend the hours and weekly rhythm that fit, so you never overbuy."],
    ["Meet your mentor", "Your teen is matched with an AP Biology mentor within 48 to 72 hours."],
    ["Start sessions", "Live 1-on-1 sessions plus the full course, with regular updates for you."]
  ];
  const included = [
    "Mentor matched within 48 to 72 hours",
    "Sessions planned around your teen’s school",
    "Full AP Biology course and practice",
    "FRQs marked against the official rubric",
    "Messaging with the mentor between sessions",
    "Regular progress updates for parents"
  ];
  const darkBtn = "w-full min-h-[52px] px-6 py-3.5 rounded-2xl font-black font-display text-base inline-flex items-center justify-center gap-2 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand";

  const bodyHtml = `
    <!-- 1. Hero -->
    <section class="ap-hero-dark ap-dark-band relative overflow-hidden bg-navy-950 text-white pt-12 pb-16 sm:pt-16 sm:pb-24 border-b border-white/10">
      <div class="max-w-7xl mx-auto px-6">
        <nav aria-label="Breadcrumb" class="text-xs sm:text-sm font-medium text-zinc-400 mb-8 flex flex-wrap items-center gap-2">
          <a href="../index.html" class="hover:text-white">Home</a><span aria-hidden="true">/</span>
          <a href="../programs/ap-biology.html" class="hover:text-white">AP Biology</a><span aria-hidden="true">/</span>
          <span class="text-white font-bold" aria-current="page">1-on-1 Mentorship</span>
        </nav>
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 xl:gap-16 items-center">
          <div class="lg:col-span-6">
            <span class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-white/15 bg-white/10 text-brand text-xs font-extrabold uppercase tracking-widest font-display">AP Biology · Private 1-on-1</span>
            <h1 id="main-heading" tabindex="-1" class="mt-5 text-4xl sm:text-5xl lg:text-[3.1rem] font-black font-display tracking-tight leading-[1.08] text-white">A Private AP Biology Mentor, <span class="text-brand">Built Around Your Teen’s Class</span></h1>
            <p class="mt-5 text-lg sm:text-xl text-zinc-300 leading-relaxed max-w-2xl">Your teen works one-on-one with an AP Biology specialist who follows their school’s unit order and test dates. Between sessions, they have our full course: video lessons, exam-style practice and FRQs marked against the official rubric.</p>
            <div class="mt-8 flex flex-col sm:flex-row sm:items-center gap-3.5">
              ${renderApBioOneButton("Book a Consultation", "min-h-[52px] px-7 py-3.5 rounded-full bg-brand hover:opacity-95 text-navy-950 font-black font-display text-base inline-flex items-center justify-center gap-2 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-navy-950")}
              <a href="#one-plans" class="min-h-[52px] px-6 py-3.5 rounded-full border border-white/15 bg-white/5 hover:bg-white/10 text-white font-bold text-sm sm:text-base inline-flex items-center justify-center gap-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand">See Plans</a>
            </div>
            <p class="mt-4 flex items-center gap-2 text-sm text-zinc-300"><span class="text-success">${apBioIcon("check", "w-4 h-4")}</span>A 30-minute call to plan the right hours for your teen.</p>
            <dl class="mt-10 grid grid-cols-3 max-w-xl divide-x divide-white/10">
              <div class="pr-4">
                <dt class="visually-hidden">Students scoring a 4 or 5</dt>
                <dd class="text-2xl sm:text-3xl font-black font-display text-success tabular-nums">98%</dd>
                <dd class="mt-1 text-xs sm:text-sm text-zinc-400 leading-snug">scored a 4 or 5</dd>
              </div>
              <div class="px-4 sm:px-6">
                <dt class="visually-hidden">Mentor acceptance rate</dt>
                <dd class="text-2xl sm:text-3xl font-black font-display text-white tabular-nums">&lt;3%</dd>
                <dd class="mt-1 text-xs sm:text-sm text-zinc-400 leading-snug">of mentor applicants accepted</dd>
              </div>
              <div class="pl-4 sm:pl-6">
                <dt class="visually-hidden">Time to be matched</dt>
                <dd class="text-2xl sm:text-3xl font-black font-display text-white tabular-nums">48&ndash;72h</dd>
                <dd class="mt-1 text-xs sm:text-sm text-zinc-400 leading-snug">to meet your mentor</dd>
              </div>
            </dl>
          </div>
          <div class="lg:col-span-6">${renderOnePlanCard()}
          </div>
        </div>
      </div>
    </section>

    ${renderApBioSubnav(
      [["one-fit", "Who It’s For"], ["one-included", "What’s Included"], ["program-mentors", "Mentors"], ["one-plans", "Plans"], ["program-results", "Results"], ["one-faq", "FAQ"]],
      ["one-plans", "Book a Consultation"]
    )}

    <!-- 2. Who it's for + how it works -->
    <section id="one-fit" tabindex="-1" aria-labelledby="fit-heading" class="surface-hero surface-full-bleed section-space-major border-b border-slate-200/90 dark:border-white/10 ap-anchor">
      <div class="max-w-7xl mx-auto px-6">
        <div class="max-w-3xl mx-auto text-center mb-12">
          <span class="ap-pill">Who It’s For</span>
          <h2 id="fit-heading" class="mt-3 text-3xl sm:text-4xl font-black font-display tracking-tight text-slate-950 dark:text-white">When Private Help Makes the Biggest Difference</h2>
          <p class="mt-3 text-base sm:text-lg text-slate-600 dark:text-zinc-300 leading-relaxed">Most families choose 1-on-1 for one of these reasons.</p>
        </div>
        <ul role="list" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          ${fit
            .map(
              ([icon, head, text]) => `<li class="ap-card rounded-3xl p-7">
            <span class="ap-path-icon">${apBioIcon(icon)}</span>
            <h3 class="mt-5 text-lg font-black font-display text-slate-950 dark:text-white">${head}</h3>
            <p class="mt-2 text-sm text-slate-600 dark:text-zinc-300 leading-relaxed">${text}</p>
          </li>`
            )
            .join("")}
        </ul>

        <div class="mt-16 sm:mt-20 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div class="lg:col-span-7">
            <span class="ap-pill">How It Works</span>
            <h2 class="mt-3 text-3xl sm:text-4xl font-black font-display tracking-tight text-slate-950 dark:text-white">From First Call to First Session in a Few Days</h2>
            <ol role="list" class="mt-8 space-y-5">
              ${steps
                .map(
                  ([head, text], i) => `<li class="flex items-start gap-4">
                <span class="shrink-0 w-10 h-10 rounded-full bg-brand text-white dark:text-navy-950 font-black font-display flex items-center justify-center">${i + 1}</span>
                <span><span class="block text-lg font-black font-display text-slate-950 dark:text-white">${head}</span><span class="mt-0.5 block text-sm sm:text-[15px] text-slate-600 dark:text-zinc-300 leading-relaxed">${text}</span></span>
              </li>`
                )
                .join("")}
            </ol>
            <div class="mt-9">${renderApBioOneButton("Book a Consultation", AP_BIO_BTN_PRIMARY)}</div>
          </div>
          <figure class="lg:col-span-5 ap-card rounded-[2rem] p-7 sm:p-8">
            <div class="flex items-center justify-between gap-2">
              <span class="px-2.5 py-1 rounded-full bg-success/10 text-success text-xs font-extrabold font-display">B to A Grade Lift</span>
              <span class="text-xs font-semibold text-slate-500 dark:text-zinc-400">Google &amp; Trustpilot Review</span>
            </div>
            <blockquote class="mt-5 text-base sm:text-lg text-slate-700 dark:text-zinc-200 leading-relaxed">
              <p>&ldquo;My tutor, Emily, has a clear passion for teaching and even goes overtime to further explain certain topics I have difficulties with. There are also videos available for each unit and a multitude of practice papers and questions to go through for each unit.&rdquo;</p>
            </blockquote>
            <figcaption class="mt-5 pt-5 border-t border-slate-200/80 dark:border-white/10 text-sm font-bold text-slate-950 dark:text-white">
              Arushi Ajmera <span class="font-normal text-slate-500 dark:text-zinc-400">· AP Biology 1-on-1 Student</span>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>

    <!-- 3. What every plan includes -->
    <section id="one-included" tabindex="-1" aria-labelledby="one-included-heading" class="surface-mist surface-full-bleed section-space-major border-b border-slate-200/90 dark:border-white/10 ap-anchor">
      <div class="max-w-7xl mx-auto px-6">
        <div class="max-w-3xl mx-auto text-center mb-12 sm:mb-16">
          <span class="ap-pill">Beyond the Sessions</span>
          <h2 id="one-included-heading" class="mt-3 text-3xl sm:text-4xl font-black font-display tracking-tight text-slate-950 dark:text-white">More Than an Hour a Week With a Tutor</h2>
          <p class="mt-3 text-base sm:text-lg text-slate-600 dark:text-zinc-300 leading-relaxed">Every plan comes with our full AP Biology course, so each session builds on real practice instead of starting from scratch.</p>
        </div>
        <div class="space-y-16 sm:space-y-24">
          ${renderApBioFeatureRows(apBioOneFeatureRows())}
        </div>
      </div>
    </section>

    <!-- 4. Mentors -->
    ${renderApBioProgramInstructorSection({ team: ["zoey", "emily", "elena", "cora"], teamHeading: "Learn From Our Top AP Biology Mentors" })}

    <!-- 5. Plans -->
    <section id="one-plans" tabindex="-1" aria-labelledby="one-plans-heading" class="bg-navy-950 ap-dark-band text-white section-space-major border-b border-white/10 ap-anchor">
      <div class="max-w-6xl mx-auto px-6">
        <div class="max-w-3xl mx-auto text-center mb-12">
          <span class="inline-block text-xs font-extrabold uppercase tracking-widest text-brand font-display">Plans &amp; Pricing</span>
          <h2 id="one-plans-heading" class="mt-2 text-3xl sm:text-5xl font-black font-display tracking-tight text-white">Choose the Hours That Fit Your Teen</h2>
          <p class="mt-3 text-base sm:text-lg text-zinc-300 leading-relaxed">We confirm the right plan with you on a 30-minute call before you pay anything.</p>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          ${AP_BIO_ONE_PLANS.map(plan =>
            plan.featured
              ? `<article class="ap-plan-card ap-plan-best relative rounded-3xl p-7 sm:p-8 flex flex-col bg-white text-slate-950 border-2 border-brand shadow-2xl">
            <span class="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-brand text-navy-950 text-[11px] font-extrabold uppercase tracking-wider font-display whitespace-nowrap">Recommended</span>
            <h3 class="text-xl font-black font-display text-center">${plan.name}</h3>
            <p class="mt-1.5 text-sm text-slate-600 text-center">${plan.fit}</p>
            <div class="my-6 text-center">
              <p class="text-5xl font-black font-display tabular-nums">${fmtUsd(plan.price)}</p>
              <p class="mt-1 text-sm font-bold text-slate-700">${plan.hours} hours · ${apBioPerHour(plan)}/hour</p>
              <p class="mt-1 text-xs text-slate-500">${plan.rhythm}</p>
            </div>
            <div class="mt-auto">${renderApBioOneButton("Book a Consultation", `${darkBtn} bg-brand hover:opacity-95 text-navy-950`)}</div>
          </article>`
              : `<article class="ap-plan-card relative rounded-3xl p-7 sm:p-8 flex flex-col bg-navy-900 text-white border border-white/15">
            <h3 class="text-xl font-black font-display text-center text-white">${plan.name}</h3>
            <p class="mt-1.5 text-sm text-zinc-300 text-center">${plan.fit}</p>
            <div class="my-6 text-center">
              <p class="text-5xl font-black font-display tabular-nums text-white">${plan.price ? fmtUsd(plan.price) : "Custom"}</p>
              <p class="mt-1 text-sm font-bold text-zinc-200">${plan.price ? `${plan.hours} hours · ${apBioPerHour(plan)}/hour` : "Quoted on your call"}</p>
              <p class="mt-1 text-xs text-zinc-400">${plan.rhythm}</p>
            </div>
            <div class="mt-auto">${renderApBioOneButton("Book a Consultation", `${darkBtn} bg-white hover:bg-zinc-100 text-navy-950`)}</div>
          </article>`
          ).join("")}
        </div>
        <div class="mt-10 rounded-3xl border border-white/10 bg-white/5 p-6 sm:p-8">
          <p class="text-center text-xs font-extrabold uppercase tracking-widest text-zinc-400 font-display">Every plan includes</p>
          <ul role="list" class="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-3 text-sm text-zinc-200">
            ${included.map(item => `<li class="flex items-start gap-2.5"><span class="mt-0.5 text-success">${apBioIcon("check", "w-4 h-4")}</span><span>${item}</span></li>`).join("")}
          </ul>
        </div>
      </div>
    </section>

    <!-- 6. Results -->
    ${renderApBioSuccessGallery()}

    <!-- 7. FAQ -->
    <section id="one-faq" tabindex="-1" aria-labelledby="one-faq-heading" class="surface-hero surface-full-bleed section-space-major ap-anchor">
      <div class="max-w-3xl mx-auto px-6">
        <div class="text-center mb-12">
          <span class="ap-pill">Questions</span>
          <h2 id="one-faq-heading" class="mt-3 text-3xl sm:text-5xl font-black font-display tracking-tight text-slate-950 dark:text-white">Frequently Asked Questions</h2>
          <p class="mt-3 text-base text-slate-600 dark:text-zinc-300">Prefer weekly group classes? See our <a href="../programs/ap-biology-cohort.html" class="font-semibold text-brand hover:underline">Live Group Cohorts</a>.</p>
        </div>
        <div class="space-y-3.5">${renderApBioFaqList(AP_BIO_ONE_ON_ONE_FAQS)}
        </div>
        ${renderApBioSiblingSwitcher("1-on-1")}
        <div class="ap-dark-band mt-14 rounded-[2.5rem] border border-white/10 bg-navy-950 text-white px-7 py-10 sm:px-12 sm:py-12 text-center shadow-2xl">
          <h2 class="text-2xl sm:text-4xl font-black font-display text-white">Get a Plan Made for Your Teen</h2>
          <p class="mt-3 text-sm sm:text-base text-zinc-300 max-w-lg mx-auto">Book a 30-minute call. We’ll recommend the right hours and match your teen with a mentor within 48 to 72 hours.</p>
          <div class="mt-8">${renderApBioOneButton("Book a Consultation", "min-h-[54px] px-9 py-3.5 rounded-2xl bg-brand hover:opacity-95 text-navy-950 font-black font-display text-base sm:text-lg inline-flex items-center justify-center gap-2 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-navy-950")}</div>
        </div>
      </div>
    </section>
  `;

  const extraBodyScripts = `
  <script>
    (function () {${renderApBioStickyTopScript()}${renderApBioMentorScript()}${renderApBioGalleryScript()}
    })();
  </script>`;

  return renderSharedShell({
    consult: { course: "ap-biology", format: "1-on-1 Mentorship" },
    prefix: "../",
    title,
    description,
    canonicalPath: "programs/ap-biology-1-on-1.html",
    noindex: false,
    jsonLd,
    extraHeadCss: renderSharedApBioStyles() + renderApBioCohortStyles(),
    bodyHtml,
    extraBodyScripts
  });
}
