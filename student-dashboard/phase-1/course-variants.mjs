/**
 * Course pages that have no platform snapshot of their own yet. Each one is built from a saved
 * course page (the template) by swapping that course's text for this course's.
 *
 * Unit and lesson names come from the course content repository:
 *   Content/AP Physics 1/LMS Content/Unit_1_Kinematics/Micro_Videos (videos 1.1.01, 1.1.02)
 *   Content/AP Physics 1/LMS Content/Course Planning/AP_Physics_1_Master_Curriculum_Map.md (Unit 2)
 *
 * Replacements run in order, so specific sentences come before the general names they contain.
 * "\\u2014" and "\\u2192" are written as they appear inside the page's JSON data.
 */
export const COURSE_VARIANTS = {
  "ap-physics-1": {
    template: "course-ap-biology.html",
    // Words from the template course that must not survive (checked by the tests).
    leftovers: /biolog|mitosis|cohesion|adhesion|xylem|meniscus|organelle|\bcells?\b|chi-square|water & ph|water &amp; ph|chemistry of life/i,
    replace: [
      // Community threads
      ["How do I remember the stages of mitosis?", "How do I tell speeding up from slowing down on a graph?"],
      ["Use PMAT and draw the cell at each stage \\u2014 label centromeres in metaphase vs anaphase.", "Compare the signs of v and a \\u2014 same sign means speeding up, opposite signs mean slowing down."],
      ["Try PMAT: Prophase \\u2192 Metaphase \\u2192 Anaphase \\u2192 Telophase. Sketch one cell at each stage in your notebook.", "On a position-time graph, watch the slope: getting steeper means speeding up. Sketch a motion diagram next to it to check."],
      ["The Unit 2 practice quiz has an ordering question on mitosis \\u2014 worth doing twice.", "The Unit 1 test has a graph-matching question on exactly this \\u2014 worth doing twice."],
      ["Rewatch Properties of Water if you missed cohesion/adhesion \\u2014 that showed up twice on my mock.", "Rewatch Average Speed vs. Velocity if you mixed them up \\u2014 that showed up twice on my mock."],
      ["Water properties — cohesion vs adhesion", "Average speed vs. average velocity"],
      ["Water properties \\u2014 cohesion vs adhesion", "Average speed vs. average velocity"],
      ["Can someone explain a real example of each inside cells (not just test tubes)?", "Can someone give a real example where they are different (not just a textbook one)?"],
      ["Can someone explain a real example of each in cells?", "Can someone give a real example where they are different?"],
      ["In leaves, transpiration pulls water up \\u2014 cohesion keeps the column intact along xylem.", "A runner who finishes one lap of a 400 m track ends where they started: distance 400 m, displacement zero."],
      ["Cohesion: water sticks to water \\u2014 think xylem pulling a continuous column in plants. Adhesion: water sticks to other surfaces \\u2014 capillary action in glass or cell walls.", "Speed uses total distance; velocity uses displacement. Drive 10 km to school and 10 km back in one hour: average speed 20 km/h, average velocity zero."],
      ["So meniscus in a test tube is adhesion + cohesion together?", "So average velocity can be zero even though the speedometer never read zero?"],
      ["Chi-square test setup", "Projectile motion setup"],
      // Live sessions and office hours
      ["Cell Division", "Projectile Motion"],
      ["Water &amp; pH Q&amp;A", "Free-Body Diagrams Q&amp;A"],
      ["Water & pH Q&A", "Free-Body Diagrams Q&A"],
      ["Cells &amp; Energy", "Kinematics Graphs"],
      ["Cells & Energy", "Kinematics Graphs"],
      ["Live Session: Chemistry Review", "Live Session: Forces Review"],
      // Course, units and lessons
      ["Comprehensive AP Biology bootcamp covering all major units.", "Comprehensive AP Physics 1 bootcamp covering all 8 units, from kinematics to fluids."],
      ["AP Biology", "AP Physics 1"],
      ["ap-biology-mock-exam-2", "ap-physics-1-mock-exam-2"],
      ["Unit 1: Chemistry of Life", "Unit 1: Kinematics"],
      ["Unit 2: Cell Structure", "Unit 2: Force and Translational Dynamics"],
      ["Introduction to Cells", "Position, Distance and Displacement"],
      ["Properties of Water", "Average Speed vs. Velocity"],
      ["Organelles Overview", "Free-Body Diagrams"],
      ["intro-cells", "position-displacement"],
      ["water-properties", "speed-vs-velocity"],
      ["organelles", "free-body-diagrams"]
    ]
  }
};

/** Builds a course page from its template's HTML. Throws if a replacement no longer matches the template. */
export function applyCourseVariant(templateHtml, variant) {
  let html = templateHtml;
  for (const [from, to] of variant.replace) {
    if (!html.includes(from)) throw new Error(`Course variant: "${from.slice(0, 60)}" is no longer in ${variant.template}`);
    html = html.split(from).join(to);
  }
  return html;
}
