export default function ProfessionalPortfolioLandingPage() {
  const highlights = [
    "Instructional Design & Digital Accessibility",
    "ELA Curriculum & Assessment Development",
    "College Composition & Literacy",
    "Faculty Development & Coaching",
  ];

  const whatIDo = [
    { title: "Instructional design & online course quality", text: "Evaluate Canvas courses and faculty resources for alignment, usability, digital accessibility and meaningful instructor–student interaction. Translate findings into practical recommendations." },
    { title: "ELA assessment development & editorial review", text: "Develop and review passages, standards-aligned items, answer keys and distractor rationales. Collaborate on assessment blueprints and evaluate cognitive demand, accuracy and clarity." },
    { title: "Data-informed improvement", text: "Organize assessment and usage data, develop clear tables and charts, identify barriers, and turn findings into practical action plans." },
    { title: "Onboarding & professional development", text: "Identify learning needs, design practical workshops and support new team members through structured check-ins, milestone tracking and actionable feedback. Evaluate how learning transfers into practice." },
    { title: "Technology adoption & user support", text: "Help users build confidence with new systems through demonstrations, practical resources, and ongoing support. Experience includes Performance Matters, Canvas, i-Ready, Lexia, and Read 180." },
    {
      title: "College Reading & Writing Instruction",
      text: "Teach developing college readers and writers through active reading, academic writing, feedback, revision, and reflection.",
    },
    {
      title: "Developmental Literacy",
      text: "Support students as they strengthen comprehension, academic vocabulary, written response, analysis, and confidence.",
    },
    {
      title: "Curriculum design & content quality",
      text: "Develop and review learning materials for accuracy, standards alignment, rigor, accessibility and usability. Use backward design to connect learning outcomes, assessment and differentiated practice.",
    },
    {
      title: "Instructional Coaching",
      text: "Partner with educators through non-evaluative coaching, reflective questioning, modeling and evidence-based feedback. Help them identify their own next steps, implement changes and monitor progress.",
    },
    {
      title: "Leadership & Collaboration",
      text: "Contribute to teams through PLC facilitation, curriculum work, mentoring, and practical literacy leadership.",
    },
  ];

  const collegeFocus = [
    {
      title: "College Teaching Practice",
      tags: ["College Readiness", "Writing Instruction", "Academic Literacy"],
      bullets: [
        "Teach integrated reading and writing courses for developing college readers and writers.",
        "Use structured writing cycles that move students from reading to drafting to revision.",
        "Build student confidence through clear expectations, feedback, reflection, and practical next steps.",
      ],
    },
    {
      title: "Curriculum Implementation & Educator Growth",
      tags: ["Content Quality", "Professional Learning", "Performance Improvement"],
      bullets: [
        "Review instructional materials for standards alignment, accessibility, rigor and classroom usability.",
        "Help educators translate curriculum and technology into practical instruction through collaborative planning and modeling.",
        "Use evidence and reflective questions to support educator ownership and evaluate implementation over time.",
      ],
    },
  ];

  const philosophy = [
    {
      title: "Feedback Should Create Movement",
      text: "Effective feedback helps students understand what is working, what needs attention, and what specific next step will strengthen the next draft.",
    },
    {
      title: "Revision Builds Confidence",
      text: "Revision teaches students that writing is not a one-shot performance. It is a process of discovery, decision-making, ownership, and growth.",
    },
    {
      title: "Academic Literacy Is Teachable",
      text: "Students can learn how to read actively, explain ideas, use evidence, organize thinking, and build stronger academic habits.",
    },
    {
      title: "Students Need Ownership",
      text: "My goal is to help students move from compliance to control by understanding their choices as readers and writers.",
    },
  ];

  const experience = [
    {
      role: "Instructional Designer (Part-Time)",
      org: "Blue Ridge Community College",
      location: "Flat Rock, NC",
      dates: "Dec 2026 – Present",
      bullets: ["Evaluate online courses in Canvas using YuJa Panorama and the college's Regular and Substantive Interaction (RSI) review framework.", "Use strategic evidence sampling to evaluate instructional alignment, accessibility, assessment and instructor feedback; develop actionable recommendations for faculty.", "Collaborate on calibration of review criteria and contribute to evaluation-form revisions for accurate evidence-based reporting.", "Completed a Faculty Resource Guide evaluation with an executive summary and detailed, actionable recommendations."],
    },
    {
      role: "Adjunct English Instructor",
      org: "Asheville-Buncombe Technical Community College",
      location: "Asheville, NC",
      dates: "Spring 2027 · upcoming appointment",
      bullets: ["Contracted to teach two ENG 111 Writing and Inquiry sections and one linked ENG 045 academic support section.", "Preparing online and face-to-face instruction for the spring semester."],
    },
    {
      role: "Developmental Reading and Writing Instructor",
      org: "Valencia College",
      location: "Orlando, FL",
      dates: "Aug 2024 – Summer 2026",
      bullets: [
        "Taught integrated developmental reading and writing courses focused on college readiness, academic literacy, writing confidence, and student persistence.",
        "Designed recursive learning cycles that connected active reading, annotation, discussion, drafting, feedback, revision, and reflection.",
        "Supported developing college writers through instruction in paragraph structure, essay development, organization, evidence use, explanation, and revision.",
        "Used consistent feedback and accessible routines to help students understand their growth and take ownership of their work.",
      ],
    },
    {
      role: "Intensive Reading Teacher",
      org: "Pinecrest Four Corners",
      location: "Orlando, FL",
      dates: "Aug 2025 – May 2026",
      bullets: [
        "Taught structured literacy instruction focused on comprehension, vocabulary, written response, fluency, and reading confidence.",
        "Used student work, assessment evidence, and classroom observation to adjust instruction and provide targeted support.",
        "Differentiated through small-group teaching, modeling, guided practice, and scaffolded academic routines.",
        "Collaborated with ELA teachers to align reading support with grade-level standards and student needs.",
        "Sixth-grade ELA proficiency increased from 0% to 50%." ,
      ],
    },
    {
      role: "ELA Teacher | Reading Teacher | Instructional Coach | Graduation Coach",
      org: "Orange County Public Schools",
      location: "Orlando, FL",
      dates: "Aug 2015 – May 2025",
      bullets: [
        "Supported student growth through standards-aligned literacy instruction, responsive academic support, and student-centered classroom systems.",
        "Achieved 78% ELA state assessment proficiency at Timber Springs Middle School in 2017–2018 and 80% seventh-grade ELA proficiency at Pershing School.",
        "Led instructional coaching cycles including co-planning, modeling, observation, feedback, and teacher reflection.",
        "Facilitated recurring PLC data reviews, combining formative, interim, state assessment and platform data into clear reports and practical action plans.",
        "Mentored up to 12 new teachers in one year, tracking certification checkpoints and communicating progress to school, district and state-level contacts.",
        "Contributed to the development and review of hundreds of districtwide ELA assessment items between 2020 and 2023 (estimated), including reading passages, technology-enhanced items and distractor rationales.",
        "Vetted curriculum and standards-based unit assessments aligned to Florida’s B.E.S.T. benchmarks; facilitated collaborative assessment blueprint planning.",
        "Trained educators to create and modify assessments in Performance Matters and supported adoption of educational technology.",
        "Supported Westridge Middle School's improvement from a D to a B (2020–2024); helped 200 of 206 seniors graduate as graduation coach at Oak Ridge High School.",
        "Contributed to schoolwide literacy improvement through leadership teams, curriculum work, digital content creation, mentoring, and multilingual learner support.",
      ],
    },
    {
      role: "Middle School Language Arts, Social Studies, and Reading Teacher",
      org: "Lewis and Clark Middle School & Eldon R1",
      location: "Jefferson City, MO",
      dates: "Aug 2009 – May 2015",
      bullets: [
        "Taught Language Arts, Reading, and Social Studies.",
        "Led literacy initiatives including reading diagnostics, assessment design, writing instruction, and curriculum planning.",
        "Recognized as a Teacher of the Year Finalist.",
      ],
    },
  ];

  const studentFeedback = [
    {
      quote: "The professor doesn't just assign stuff—he actually coaches you through it.",
      context: "Valencia College student feedback",
    },
    {
      quote: "The feedback provided throughout the course has really supported my learning.",
      context: "Valencia College student feedback",
    },
    {
      quote: "The professor gives clear instructions and helpful feedback that shows how to improve.",
      context: "Valencia College student feedback",
    },
    {
      quote: "His teaching truly increased my confidence and helped me grow as a writer.",
      context: "Valencia College student feedback",
    },
  ];

  const endorsements = [
    {
      name: "Ian Dreilinger",
      title: "Associate Dean, Valencia College",
      quote:
        "Stephen's dedication, thoughtful curriculum design, and rapport with students exemplify the qualities of an effective and impactful educator.",
    },
    {
      name: "Kristen Williamson",
      title: "Professor and Faculty Mentor, Valencia College",
      quote:
        "Stephen consistently demonstrates enthusiasm, a strong work ethic, and a willingness to engage with a variety of pedagogical approaches. He asks thoughtful questions and shows genuine dedication to his students.",
    },
    {
      name: "Alisha Teague",
      title: "Program Specialist, Secondary Literacy",
      quote:
        "Stephen brings clarity, engaging instructional ideas, adolescent literacy expertise, and a strong commitment to student success.",
    },
  ];

  const impactStats = [
    { stat: "18th", label: "Year in K–12 and higher education" },
    { stat: "Hundreds", label: "Districtwide ELA items contributed to or reviewed, 2020–2023 (estimate)" },
    { stat: "30", label: "Online courses assigned for quality review (ongoing)" },
    { stat: "2017", label: "Year I began using and supporting Canvas LMS" },
    { stat: "D to B", label: "Westridge school accountability grade, 2020–2024 (team effort)" },
    { stat: "200/206", label: "Seniors graduated with graduation-coaching support at Oak Ridge" },
    { stat: "12", label: "New teachers mentored in one year" },
  ];

  const classroomResults = [
    { stat: "78%", label: "ELA state assessment proficiency at Timber Springs Middle School, 2017–2018" },
    { stat: "80%", label: "Seventh-grade ELA proficiency at Pershing School" },
    { stat: "0% to 50%", label: "Sixth-grade ELA proficiency at Pinecrest Four Corners", note: "50-percentage-point increase" },
  ];

  const workSamples = [
    { title: "Employee onboarding and credentialing", context: "Westridge Middle School · Lead mentor, 2020–2024", text: "Supported new educators through needs assessments, professional goals, action plans, certification examinations, coursework deadlines, mentoring logs and portfolio checkpoints. A February–March 2023 program survey contained 21 submissions from 17 educators. Using each educator's latest response, 14 of 17 rated the impact on teaching practice at least 3 out of 5; 13 of 17 intended to remain in teaching. Feedback identified opportunities for more proactive check-ins, peer observations, subject-aligned mentoring and individualized certification support.", transfer: "Onboarding, compliance tracking, training needs analysis, program evaluation and continuous improvement. Survey results describe participant perceptions and intentions, not verified retention.", credit: "Program resources: OCPS PDCP participant checklist and collaboration/goal-setting tasks; Just ASK New Teacher Needs Assessment. Aggregate survey results; individual identities omitted." },
    { title: "Coaching classroom routines through observable evidence", context: "Sixth-grade mathematics · November 2021", text: "Partnered with a teacher to establish a focused question about how teacher actions affected student engagement. We reviewed routines, practiced an explain–rehearse–reinforce approach, and arranged reciprocal modeling and observation. During one observation of 13 students, complete adherence to the entry routine rose from 2 of 13 on the first attempt to 11 of 13 on the second. Attention cues produced variable responses (4, 1 and 6 of 13), providing a specific focus for reflection and further practice.", transfer: "Performance observation, behavioral measurement, modeling, actionable feedback and iterative improvement. Counts reflect one observation, not sustained outcomes.", credit: "Source: November 2021 coaching planning notes and classroom management data display." },
    { title: "Instructional coaching in practice", context: "Recorded coaching training conversation · circa March 2020", text: "During my instructional coaching training, I recorded a practice conversation with a fellow educator. My coaching approach distinguishes factual clarification from probing questions that invite reflection, consider evidence and support educator ownership of next steps.", transfer: "Active listening, reflective questioning, non-directive facilitation and professional growth.", credit: "Questioning framework: Pocket Guide to Probing Questions, Gene Thompson-Grove (adapted from Thompson-Grove and Edorah Frazer), Center for Leadership and Educational Equity." },
    { title: "Technology adoption: listen before prescribing", context: "Instructional coaching · Sixth-grade mathematics", text: "A usage report identified a class with low i-Ready adoption. Listening to the teacher revealed that he needed help assigning targeted lessons. I modeled the process and supported implementation. The reported class usage measure rose from 0% to 87%. The class recorded a 65% math passing rate in 2023.", transfer: "Needs assessment, product training, user enablement and progress monitoring." },
    { title: "From Data to Action", context: "Professional development design · 75-minute workshop plan", text: "What does an unfinished assignment tell us about a reader? I used ChatGPT to question my assumptions, then paired assessment scores with classroom observations to design a planning activity for teachers.", transfer: "Facilitation, evidence-based decisions and responsible AI use.", resource: "/From_Data_to_Action_AI.pdf" },
    { title: "Questions that build ownership", context: "Instructional coaching · Social studies", text: "Designed an observation instrument to distinguish open and closed questions and capture student responses. Reflective questioning helped the teacher identify a new issue: which students received which types of questions.", transfer: "Consultative coaching, evidence collection, equitable participation and collaborative problem-solving." },
    { title: "Designing a complete learning experience", context: "Blue Ridge Community College · ENG 111 interview demonstration", text: "Designed an asynchronous Canvas module with measurable learning outcomes, a captioned mini-lesson, practice, discussion, assessment, peer feedback and revision. The demonstration supported my successful instructional designer candidacy.", transfer: "Backward design, accessible digital learning, assessment and feedback." },
  ];

  const certifications = [
    "M.Ed. English Education, Literacy Emphasis",
    "Reading Endorsement",
    "Literacy Coach Endorsement",
    "Language Arts 5–9",
    "Social Studies 5–9",
    "ESOL K–12",
    "Instructional Coaching Certified – University of Florida",
    "North Carolina: Reading K–12, Language Arts 6–9, Social Studies 6–9",
  ];

  const quickLinks = [
    { label: "Instructional Design", href: "#instructional-design" },
    { label: "Assessment", href: "#assessment" },
    { label: "Literacy & Teaching", href: "#reading-lesson" },
    { label: "Coaching", href: "#coaching" },
    { label: "Experience", href: "#experience" },
    { label: "Scholarship", href: "#scholarship" },
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/85 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-4 lg:px-10">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-sky-700">Stephen Scott</p>
            <p className="text-sm text-slate-600">Professional Portfolio</p>
          </div>

          <nav aria-label="Portfolio sections" className="hidden flex-wrap items-center gap-x-4 gap-y-2 text-sm text-slate-600 lg:flex">
            {quickLinks.map((link) => (
              <a key={link.href} href={link.href} className="transition hover:text-slate-900">
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href="/StephenScott_CV.pdf"
              target="_blank"
              rel="noreferrer"
              className="hidden rounded-xl border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 sm:inline-flex"
            >
              View CV
            </a>
            <a
              href="mailto:scottstephena@gmail.com"
              className="inline-flex rounded-xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-800"
            >
              Contact
            </a>
          </div>
        </div>
        <nav aria-label="Portfolio sections on mobile" className="flex gap-4 overflow-x-auto border-t border-slate-200 px-6 py-3 text-sm text-slate-700 lg:hidden">
          {quickLinks.map((link) => <a key={link.href} href={link.href} className="shrink-0 font-medium hover:text-sky-700">{link.label}</a>)}
        </nav>
      </header>

      <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-sky-900 to-emerald-800 text-white">
        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_top_left,_white,_transparent_35%),radial-gradient(circle_at_bottom_right,_#93c5fd,_transparent_30%)]" />

        <div className="relative mx-auto max-w-6xl px-6 py-20 lg:px-10 lg:py-28">
          <div className="grid gap-10 lg:grid-cols-[1.2fr_.8fr] lg:items-center">
            <div>
              <p className="mb-4 max-w-2xl text-base font-medium leading-7 text-sky-100">
                Instructional Designer | ELA & Literacy Specialist | Curriculum & Assessment Developer
              </p>

              <h1 className="max-w-4xl text-4xl font-semibold leading-tight md:text-6xl">
                Stephen Scott, M.Ed.
              </h1>

              <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-100 md:text-xl">
                I design, evaluate, and improve learning experiences. Now in my 18th year in education, I bring together instructional design, districtwide ELA assessment development, literacy instruction, and faculty coaching across K–12 and higher education. My work connects clear learning goals, accessible content, meaningful assessment, and evidence-based feedback.
              </p>

              <div className="mt-8 flex flex-wrap gap-3 text-sm text-slate-100">
                {highlights.map((item) => (
                  <span key={item} className="rounded-full bg-white/10 px-4 py-2">
                    {item}
                  </span>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap gap-4">
                <a
                  href="/StephenScott_CV.pdf"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center rounded-2xl bg-white px-5 py-3 text-sm font-semibold text-slate-900 shadow-lg transition hover:bg-slate-100"
                >
                  View CV
                </a>
                <a
                  href="mailto:scottstephena@gmail.com"
                  className="inline-flex items-center rounded-2xl border border-white/20 bg-white/10 px-5 py-3 text-sm font-semibold text-white backdrop-blur transition hover:bg-white/15"
                >
                  Contact Stephen
                </a>
                <a
                  href="#instructional-design"
                  className="inline-flex items-center rounded-2xl border border-white/20 bg-transparent px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
                >
                  Explore Featured Projects
                </a>
                <a href="#reading-lesson" className="inline-flex items-center rounded-2xl border border-white/20 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10">
                  View Reading Lesson
                </a>
              </div>
            </div>

            <div className="space-y-5">
              <div className="overflow-hidden rounded-3xl border border-white/15 bg-white/10 p-3 shadow-2xl backdrop-blur">
                <div className="flex h-[520px] items-center justify-center overflow-hidden rounded-2xl bg-slate-950/20">
                  <img
                    src="/headshot.jpg"
                    alt="Stephen Scott"
                    className="h-full w-full object-contain object-center"
                  />
                </div>
              </div>

              <div className="rounded-3xl border border-white/15 bg-white/10 p-6 shadow-2xl backdrop-blur">
                <h2 className="text-lg font-medium">Quick Snapshot</h2>
                <div className="mt-4 space-y-3 text-sm text-slate-100">
                  <p><span className="font-semibold text-white">Experience:</span> 18th year in education</p>
                  <p><span className="font-semibold text-white">Current role:</span> Part-time Instructional Designer, Blue Ridge Community College</p>
                  <p><span className="font-semibold text-white">Upcoming:</span> Adjunct English Instructor, A-B Tech · Spring 2027</p>
                  <p><span className="font-semibold text-white">Specialization:</span> Instructional design, ELA assessment, literacy and faculty development</p>
                  <p><span className="font-semibold text-white">Preparation:</span> M.Ed. in Learning, Teaching and Curriculum – English Education</p>
                  <p><span className="font-semibold text-white">Literacy:</span> Reading and Literacy Coach endorsements, plus Florida microcredential coursework in the Science of Reading</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="instructional-design" className="scroll-mt-36 mx-auto max-w-6xl px-6 py-14 lg:px-10">
        <div className="mb-8">
          <h2 className="text-3xl font-semibold tracking-tight">Instructional Design &amp; Assessment</h2>
          <p className="mt-3 max-w-3xl text-base leading-7 text-slate-700">Selected projects in online learning quality, faculty support, and districtwide ELA assessment development. These examples highlight my contributions, evaluation methods, and evidence-based recommendations.</p>
        </div>
        <div className="grid gap-6 lg:grid-cols-2">
          <article id="assessment" className="scroll-mt-36 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm md:p-8 lg:col-span-2">
            <p className="text-sm font-semibold text-emerald-800">Orange County Public Schools · 2020–2023</p>
            <h3 className="mt-2 text-2xl font-semibold">Districtwide ELA Assessment Development &amp; Curriculum Vetting</h3>
            <p className="mt-3 max-w-4xl leading-7 text-slate-700">As an instructional coach and district curriculum vetter, I contributed to the development and review of hundreds of ELA assessment items for districtwide use (estimated). The work supported implementation of Florida’s B.E.S.T. Standards and required attention to accuracy, alignment, accessibility, and the decisions students make as readers.</p>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              <div className="rounded-2xl bg-slate-50 p-5"><h4 className="font-semibold text-slate-900">Passages &amp; items</h4><p className="mt-2 text-base leading-7 text-slate-700">Developed and selected passages; considered vocabulary, text complexity, background knowledge, engagement, and grade-level appropriateness. Developed technology-enhanced questions including multipart, multi-select, matching, drag-and-drop, and evidence-based items.</p></div>
              <div className="rounded-2xl bg-slate-50 p-5"><h4 className="font-semibold text-slate-900">Blueprints &amp; alignment</h4><p className="mt-2 text-base leading-7 text-slate-700">Collaborated with teachers to connect standards and learning targets to item types, distribution, cognitive complexity, and anticipated misconceptions.</p></div>
              <div className="rounded-2xl bg-slate-50 p-5"><h4 className="font-semibold text-slate-900">Editorial review</h4><p className="mt-2 text-base leading-7 text-slate-700">Reviewed benchmark alignment, question clarity, answer keys and distractor rationales through independent review, discussion, and iterative revision.</p></div>
            </div>
            <div className="mt-6 border-t border-slate-200 pt-5">
              <h4 className="font-semibold">Documented examples</h4>
              <p className="mt-2 leading-7 text-slate-700">May 2022 review records preserve my comments on passage publication context, vocabulary complexity, anticipated reader engagement, interpretation of literary standards, misconceptions, and clarity of instructional guidance. Retained assessment drafts, a vetting checklist, and a collaborative blueprint template illustrate the team’s review process.</p>
              <p className="mt-3 text-sm leading-6 text-slate-600">The item volume is a retrospective estimate of work developed and/or reviewed, not a verified item count. District-owned assessments, answer keys, private links, and identifiable information are not published.</p>
            </div>
          </article>
          <article id="course-evaluation" className="scroll-mt-36 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm md:p-8 lg:col-span-2">
            <p className="text-sm font-semibold text-emerald-800">Blue Ridge Community College · December 2026–present</p>
            <h3 className="mt-2 text-2xl font-semibold">Online Course Quality, Accessibility &amp; RSI</h3>
            <p className="mt-3 max-w-4xl leading-7 text-slate-700">I evaluate online courses across academic disciplines using Canvas, YuJa Panorama, and the college’s Regular and Substantive Interaction (RSI) framework. My goal is to identify meaningful instructional practices, evaluate barriers to learning, and translate evidence into practical recommendations that support faculty and students.</p>
            <div className="mt-6 rounded-2xl border border-emerald-200 bg-emerald-50 p-5 sm:flex sm:items-center sm:gap-8">
              <div className="shrink-0">
                <p className="text-3xl font-semibold tabular-nums text-emerald-950">10 of 30</p>
                <p className="mt-1 text-sm font-medium text-emerald-900">Evaluations completed and submitted</p>
              </div>
              <div className="mt-4 min-w-0 flex-1 sm:mt-0">
                <progress aria-label="Course evaluations completed and submitted at the December 2026 checkpoint" value={10} max={30} className="block h-3 w-full overflow-hidden rounded-full accent-emerald-700" />
                <p className="mt-2 text-sm leading-6 text-slate-700">December 2026 checkpoint · Project ongoing</p>
              </div>
            </div>
            <h4 className="mt-7 text-lg font-semibold">Evidence-based evaluation methodology</h4>
            <p className="mt-2 max-w-4xl leading-7 text-slate-700">I refined a repeatable review process within the institutional evaluation framework, balancing depth, consistency, and the time available for each course.</p>
            <ol className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {[
                ["Verify the course", "Confirm active Canvas sections and terms; distinguish live instructional courses from development environments and account for cross-listed sections."],
                ["Evaluate digital accessibility", "Use YuJa Panorama to examine documents, pages, presentations, and multimedia for barriers such as contrast, alternative text, heading structure, reading order, tables, descriptive links, and captions. Prioritize remediation by instructional importance, severity, and recurrence; automated scores alone do not establish compliance."],
                ["Evaluate substantive interaction", "Examine direct instruction, assessment and feedback, responses to student questions, and facilitation of instructional discussions. Distinguish the presence of tools or activities from evidence of meaningful instructor interaction."],
                ["Sample and validate evidence", "Sample announcements, modules, instructional resources, assignments, discussions, rubrics, and SpeedGrader feedback at the beginning, middle, and end of the course. Expand sampling when evidence is inconclusive; document limits on what can be verified."],
                ["Analyze instructional design", "Evaluate alignment, backward design, scaffolding, cognitive load, authentic assessment, navigation, instructor presence, inclusive design, and opportunities for feedback and revision."],
                ["Document and recommend", "Record evidence-based strengths and opportunities in standardized evaluation forms. Recommend targeted Teaching and Learning support and identify effective practices that could inform faculty development."],
              ].map(([title, description], index) => (
                <li key={title} className="rounded-2xl bg-slate-50 p-5">
                  <h5 className="font-semibold text-slate-900"><span className="mr-2 text-emerald-800">{index + 1}.</span>{title}</h5>
                  <p className="mt-2 leading-7 text-slate-700">{description}</p>
                </li>
              ))}
            </ol>
            <div className="mt-6 grid gap-5 lg:grid-cols-2">
              <div className="rounded-2xl border border-slate-200 p-5">
                <h4 className="font-semibold">Professional judgment in practice</h4>
                <ul className="mt-3 list-disc space-y-2 pl-5 leading-7 text-slate-700">
                  <li>A discussion forum does not, by itself, demonstrate instructor facilitation.</li>
                  <li>A grade or rubric is not necessarily individualized, actionable feedback.</li>
                  <li>An otherwise strong accessibility score can conceal significant barriers in individual resources.</li>
                  <li>Third-party platforms may limit what can be verified; incomplete evidence is not proof of absent instruction.</li>
                </ul>
              </div>
              <div className="rounded-2xl border border-slate-200 p-5">
                <h4 className="font-semibold">Effective practices worth sharing</h4>
                <ul className="mt-3 list-disc space-y-2 pl-5 leading-7 text-slate-700">
                  <li>Personalized feedback that addresses misconceptions, directs learners to resources, and supports revision.</li>
                  <li>Whole-class responses that synthesize discussion, model disciplinary thinking, and extend learning.</li>
                  <li>Instructor-created multimedia and authentic assessments tied to real-world applications.</li>
                  <li>Metacognitive scaffolds that help learners identify patterns and develop independent strategies.</li>
                </ul>
              </div>
            </div>
            <div className="mt-6 rounded-2xl bg-slate-900 p-6 text-white">
              <h4 className="text-lg font-semibold">Improving the evaluation process</h4>
              <p className="mt-2 leading-7 text-slate-100">I collaborated with my supervisor to calibrate evaluation criteria and improve reporting consistency. By raising questions about how to record findings when supporting evidence was unavailable, I contributed to revisions of the evaluation form that support more accurate, evidence-based reporting. I also refined a sampling approach that balances thoroughness with institutional time constraints.</p>
            </div>
            <p className="mt-5 text-sm leading-6 text-slate-600">Observations are preliminary and non-identifying. My responsibilities are evaluation, analysis, documentation, and remediation recommendations, not directly modifying faculty courses or certifying accessibility compliance. No identifiable course, instructor, or student data are published.</p>
          </article>
          <article className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm md:p-8 lg:col-span-2">
            <p className="text-sm font-semibold text-emerald-800">Blue Ridge Community College · December 2026</p>
            <h3 className="mt-2 text-2xl font-semibold">Faculty Resource Guide Evaluation</h3>
            <p className="mt-3 leading-7 text-slate-700">Evaluated a Canvas-based faculty guide from the perspective of a newly hired employee, with attention to onboarding, information architecture, instructional clarity, accessibility, and cognitive load.</p>
            <h4 className="mt-5 font-semibold">Recommendation framework</h4>
            <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {[
                ["Provide", "Practical, accessible resources for faculty needs."],
                ["Connect", "Make relationships between guidance, resources and practice clear."],
                ["Reduce", "Limit unnecessary redundancy and cognitive load."],
                ["Clarify", "Strengthen navigation, terminology and next steps."]
              ].map(([label, description]) => (
                <div key={label} className="rounded-2xl bg-emerald-50 p-4">
                  <p className="font-semibold text-emerald-900">{label}</p>
                  <p className="mt-1 text-base leading-6 text-slate-700">{description}</p>
                </div>
              ))}
            </div>
            <div className="mt-5 border-t border-slate-200 pt-4">
              <h4 className="font-semibold">Deliverables</h4>
              <p className="mt-2 leading-7 text-slate-700">Presented a one-page executive evaluation and detailed, actionable page-level recommendations to Teaching and Learning leadership.</p>
              <p className="mt-2 text-sm leading-6 text-slate-600">Evaluation completed; implementation and resulting outcomes have not been measured.</p>
            </div>
          </article>
        </div>
      </section>

      <section id="what-i-do" className="mx-auto max-w-6xl px-6 py-16 lg:px-10">
        <div className="grid gap-8 lg:grid-cols-2">
          <div className="rounded-3xl bg-white p-8 shadow-sm ring-1 ring-slate-200">
            <h2 className="text-center text-2xl font-semibold">What I Do</h2>
            <p className="mx-auto mt-3 max-w-xl text-center text-sm leading-7 text-slate-600">
              My process is consistent across settings: identify needs, collect evidence, design a solution, support implementation and evaluate results. Education is my foundation; helping people grow is the purpose.
            </p>

            <div className="mt-6 grid gap-4">
              {whatIDo.map((item) => (
                <div key={item.title} className="rounded-2xl bg-slate-50 p-4 ring-1 ring-slate-200">
                  <h3 className="text-sm font-semibold">{item.title}</h3>
                  <p className="mt-1 text-sm leading-7 text-slate-700">{item.text}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl bg-slate-900 p-8 text-white shadow-sm">
            <h2 className="text-center text-2xl font-semibold">Professional Focus</h2>

            <div className="mt-6 grid gap-4">
              {collegeFocus.map((focus) => (
                <div key={focus.title} className="rounded-2xl border border-white/10 bg-white/5 p-5">
                  <h3 className="text-center text-base font-semibold">{focus.title}</h3>

                  <div className="mt-3 flex flex-wrap justify-center gap-2 text-xs">
                    {focus.tags.map((tag) => (
                      <span key={tag} className="rounded-full bg-white/10 px-3 py-1">
                        {tag}
                      </span>
                    ))}
                  </div>

                  <ul className="mt-4 space-y-3 text-left text-sm leading-7 text-slate-100">
                    {focus.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="results" className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-6 lg:px-10">
          <div className="mb-10 text-center">
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-purple-700">Impact at a Glance</p>
            <h2 className="mt-2 text-3xl font-semibold">People Development and Measurable Results</h2>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {impactStats.map((item) => (
              <div key={item.label} className="rounded-3xl bg-slate-50 p-7 text-center shadow-sm ring-1 ring-slate-200">
                <p className="text-4xl font-semibold text-slate-900">{item.stat}</p>
                <p className="mt-2 text-sm font-medium text-slate-600">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
          <div className="mx-auto mt-10 max-w-6xl px-6 lg:px-10">
            <h3 className="text-center text-xl font-semibold text-slate-900">Classroom Achievement</h3>
            <div className="mt-5 grid gap-6 md:grid-cols-3">
              {classroomResults.map((item) => (
                <article key={item.label} className="rounded-3xl bg-emerald-50 p-7 text-center ring-1 ring-emerald-100">
                  <p className="text-4xl font-semibold text-emerald-900">{item.stat}</p>
                  <p className="mt-3 text-sm font-medium leading-6 text-slate-700">{item.label}</p>
                  {item.note && <p className="mt-2 text-sm font-semibold text-emerald-800">{item.note}</p>}
                </article>
              ))}
            </div>
          </div>
      </section>

      <section id="work-samples" className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-6 lg:px-10">
          <div className="mb-10 text-center">
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-emerald-700">Selected Work Samples</p>
            <h2 className="mt-2 text-3xl font-semibold">Evidence of Practice</h2>
            <p className="mx-auto mt-4 max-w-3xl text-base leading-8 text-slate-700">Examples of how I identify needs, develop people, design solutions and monitor progress. Each connects educational practice to broader learning and development needs.</p>
          </div>
          <article id="reading-lesson" aria-labelledby="reading-lesson-title" className="mb-8 scroll-mt-36 rounded-3xl bg-slate-50 p-7 shadow-sm ring-1 ring-slate-200 md:p-9">
            <p className="text-sm font-semibold text-emerald-700">Pinecrest Four Corners · Grade 6 Intensive Reading</p>
            <h3 id="reading-lesson-title" className="mt-2 text-2xl font-semibold"><em>Muffin</em>, Part II</h3>
            <p className="mt-3 max-w-3xl leading-7 text-slate-700">Students use what characters do and say to make predictions, explain how their choices move the plot forward, and trace a theme through specific details.</p>

            <h4 className="mt-6 font-semibold">Prompts from the student handout</h4>
            <ol className="mt-2 list-decimal space-y-2 pl-5 leading-7 text-slate-700">
              <li>What do you think is going to happen next — and why? <em>Because the character has already ___, I predict ___.</em></li>
              <li>Was your prediction correct? Why or why not?</li>
              <li>Explain how the theme is developed throughout the text.</li>
            </ol>

            <h4 className="mt-6 font-semibold">How student responses guide rotations</h4>
            <p className="mt-2 leading-7 text-slate-700">This portfolio adaptation shows how I would use classroom responses alongside FAST benchmark patterns to choose a rotation.</p>
            <dl className="mt-4 grid gap-4 md:grid-cols-3">
              <div className="rounded-2xl bg-white p-4 ring-1 ring-slate-200">
                <dt className="font-semibold">Teacher-led group</dt>
                <dd className="mt-2 text-sm leading-6 text-slate-700">Students can retell the scene but miss how an action changes what happens. Model how Muffin’s intervention changes what Daisy does next, then have students explain another action and its consequence.</dd>
              </div>
              <div className="rounded-2xl bg-white p-4 ring-1 ring-slate-200">
                <dt className="font-semibold">Partner task cards</dt>
                <dd className="mt-2 text-sm leading-6 text-slate-700">Students can explain a consequence but give vague evidence. Partners locate a specific detail and use the frame “When ___, it shows ___ because ___” to connect it to their explanation.</dd>
              </div>
              <div className="rounded-2xl bg-white p-4 ring-1 ring-slate-200">
                <dt className="font-semibold">Independent application</dt>
                <dd className="mt-2 text-sm leading-6 text-slate-700">Students already connect an action and its consequence with relevant evidence. They use details from two moments to explain how a theme develops.</dd>
              </div>
            </dl>
            <p className="mt-5 leading-7 text-slate-700"><strong>Exit ticket</strong> Choose one character’s action. Explain how it changes what happens next and support your answer with a detail from the text. I would use the responses to regroup students for the next lesson.</p>
            <p className="mt-3 text-sm text-slate-600">Florida B.E.S.T. ELA.6.R.1.1, ELA.6.R.1.2, and ELA.K12.EE.1.1</p>
          </article>
          <div id="coaching" className="scroll-mt-36 grid gap-6 lg:grid-cols-2">
            <h3 className="text-2xl font-semibold lg:col-span-2">Coaching, Professional Learning &amp; Course Design</h3>
            {workSamples.map((sample) => (
              <article key={sample.title} className="rounded-3xl bg-slate-50 p-7 shadow-sm ring-1 ring-slate-200">
                <p className="text-sm font-semibold text-emerald-700">{sample.context}</p>
                <h3 className="mt-3 text-xl font-semibold">{sample.title}</h3>
                <p className="mt-4 text-base leading-7 text-slate-700">{sample.text}</p>
                {sample.resource && <a className="mt-4 inline-block font-semibold text-emerald-800 underline" href={sample.resource}>Read the AI-assisted design case study (PDF)</a>}
                <div className="mt-5 border-t border-slate-200 pt-4">
                  <p className="text-sm font-semibold text-slate-900">Transferable capabilities</p>
                  <p className="mt-1 text-sm leading-6 text-slate-700">{sample.transfer}</p>
                  {sample.credit && <p className="mt-4 text-xs leading-6 text-slate-600">{sample.credit}</p>}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="philosophy" className="mx-auto max-w-6xl px-6 py-16 lg:px-10">
        <div className="rounded-3xl bg-gradient-to-br from-sky-900 to-emerald-800 p-10 text-white shadow-xl">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-sky-200">Teaching Philosophy</p>
          <h2 className="mt-3 text-3xl font-semibold md:text-4xl">
            Strong readers and writers are built through practice, feedback, revision, and reflection
          </h2>
          <p className="mt-6 max-w-4xl text-lg leading-8 text-slate-100">
            I believe students grow when reading and writing are taught as connected, learnable processes. Strong literacy
            instruction gives students clear expectations, meaningful models, time to practice, feedback they can use, and
            opportunities to revise. My teaching is built around the belief that confidence grows when students understand what
            they are doing, why it matters, and how to improve.
          </p>

          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {philosophy.map((item) => (
              <div key={item.title} className="rounded-2xl border border-white/10 bg-white/10 p-5 backdrop-blur">
                <h3 className="text-base font-semibold">{item.title}</h3>
                <p className="mt-2 text-sm leading-7 text-slate-100">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="impact" className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-6 lg:px-10">
          <div className="mb-10 text-center">
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-sky-700">Student Impact</p>
            <h2 className="mt-2 text-3xl font-semibold">Student Feedback & Classroom Impact</h2>
            <p className="mx-auto mt-4 max-w-4xl text-base leading-8 text-slate-700">
              My strongest measure of impact is whether students leave class with more confidence, clearer thinking, and stronger
              control over their reading and writing. I focus on the conditions that help students persist, revise, and grow.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {studentFeedback.map((item) => (
              <div key={item.quote} className="rounded-2xl bg-slate-50 p-6 shadow-sm ring-1 ring-slate-200">
                <p className="text-lg leading-8 text-slate-800">"{item.quote}"</p>
                <p className="mt-4 text-sm font-semibold text-emerald-700">{item.context}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="feedback-in-action" className="bg-slate-50 py-16">
        <div className="mx-auto max-w-6xl px-6 lg:px-10">
          <div className="mb-10 text-center">
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-emerald-700">Instructional Evidence</p>
            <h2 className="mt-2 text-3xl font-semibold text-slate-900">Feedback in Action: Teaching Analysis, Not Just Summary</h2>
            <p className="mx-auto mt-4 max-w-3xl text-base leading-8 text-slate-700">
              A documented writing-and-feedback sequence from developmental reading and writing, alongside a separate body-paragraph and reflection cycle using Charles Duhigg&apos;s <em>The Power of Habit</em>. The distinction matters: revision, self-assessment, and demonstrated improvement are not interchangeable.
            </p>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            <article className="rounded-3xl bg-white p-7 shadow-sm ring-1 ring-slate-200">
              <p className="text-sm font-semibold uppercase tracking-wider text-sky-700">Case 1 · Documented revision cycle</p>
              <h3 className="mt-3 text-xl font-semibold text-slate-900">Clearer Language Was Not Yet Deeper Analysis</h3>
              <div className="mt-6 space-y-5 text-sm leading-7 text-slate-700">
                <div>
                  <p className="font-semibold text-slate-900">Initial writing</p>
                  <p>In an essay on habits, the student explained the cue–routine–reward cycle and related it to automatic behavior and everyday choices. The writing developed the topic, but several explanations remained broad.</p>
                </div>
                <div className="border-l-4 border-sky-400 bg-sky-50/60 py-2 pl-4 pr-3">
                  <p className="font-semibold text-slate-900">Actual instructor feedback · April 23, 2026</p>
                  <blockquote className="mt-2 italic text-slate-800">
                    &ldquo;This version is a bit clearer, but it does not significantly change the depth of your explanation, which was the main focus of the feedback.&rdquo;
                  </blockquote>
                  <p className="mt-2">My feedback then asked the writer to explain more fully why examples mattered and how they affected behavior.</p>
                </div>
                <div>
                  <p className="font-semibold text-slate-900">Subsequent writing · April 27, 2026</p>
                  <p>The next submission used more formal phrasing and expanded some explanations. These changes did not, by themselves, establish that the student had met the analytical goal.</p>
                </div>
                <div className="rounded-2xl bg-amber-50 p-4 ring-1 ring-amber-100">
                  <p className="font-semibold text-slate-900">Assessment decision</p>
                  <p>I distinguished improved expression from improved reasoning and maintained the assessment standard for analytical depth. This case illustrates feedback that names a specific learning target rather than rewarding surface-level changes alone.</p>
                </div>
              </div>
              <p className="mt-6 border-t border-slate-200 pt-4 text-xs leading-6 text-slate-500">Source basis: the original response, dated instructor feedback, and a subsequent submitted essay. Student passages are summarized pending permission for public reproduction; the instructor feedback excerpt is verbatim.</p>
            </article>

            <article className="rounded-3xl bg-white p-7 shadow-sm ring-1 ring-slate-200">
              <p className="text-sm font-semibold uppercase tracking-wider text-emerald-700">Case 2 · Writing and metacognitive reflection</p>
              <h3 className="mt-3 text-xl font-semibold text-slate-900">Students Learning to Explain Why Evidence Matters</h3>
              <div className="mt-6 space-y-5 text-sm leading-7 text-slate-700">
                <div>
                  <p className="font-semibold text-slate-900">Analyze a model</p>
                  <p>Students first identified a paragraph&apos;s main idea, supporting evidence, explanation, strength, and potential improvement. Responses revealed differences in how precisely they could distinguish evidence from analysis.</p>
                </div>
                <div>
                  <p className="font-semibold text-slate-900">Compose an analytical paragraph</p>
                  <p>Students wrote about habit formation using Duhigg&apos;s concepts and examples. Their drafts offered concrete opportunities to address repetitive explanations, textual specificity, and claims that went beyond the available evidence.</p>
                </div>
                <div className="border-l-4 border-emerald-400 bg-emerald-50/60 py-2 pl-4 pr-3">
                  <p className="font-semibold text-slate-900">Reflect on the process</p>
                  <p>In follow-up reflections, students independently identified recurring challenges: summarizing quotations instead of interpreting them, repeating the same idea, and losing sight of how evidence supports a claim. Some described specific strategies they intended to try on their next draft.</p>
                </div>
                <div className="rounded-2xl bg-emerald-50 p-4 ring-1 ring-emerald-100">
                  <p className="font-semibold text-slate-900">What the evidence does—and does not—show</p>
                  <p>The artifacts document students&apos; writing and their awareness of next steps. Reflections are evidence of self-assessment, not independent proof of subsequent writing improvement.</p>
                </div>
              </div>
              <p className="mt-6 border-t border-slate-200 pt-4 text-xs leading-6 text-slate-500">Source basis: model-paragraph breakdowns, body-paragraph drafts, and matched reflections from the same instructional sequence. Student wording is paraphrased pending permission for public use.</p>
            </article>
          </div>

          <p className="mt-7 text-center text-xs leading-6 text-slate-500">Student names, identifying details, and verbatim student passages are not published here. The case descriptions preserve the limits of the available evidence.</p>
        </div>
      </section>

      <section id="endorsements" className="bg-slate-50 py-16">
        <div className="mx-auto max-w-6xl px-6 lg:px-10">
          <div className="mb-10 text-center">
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-emerald-700">Professional Endorsements</p>
            <h2 className="mt-2 text-3xl font-semibold">Colleagues on Teaching, Curriculum, and Leadership</h2>
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            {endorsements.map((item) => (
              <div key={item.name} className="rounded-3xl bg-white p-7 shadow-sm ring-1 ring-slate-200">
                <p className="text-base leading-8 text-slate-800">"{item.quote}"</p>
                <div className="mt-6 border-t border-slate-200 pt-4">
                  <h3 className="text-base font-semibold text-slate-900">{item.name}</h3>
                  <p className="mt-1 text-sm leading-6 text-slate-600">{item.title}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="experience" className="scroll-mt-36 bg-slate-50 py-16">
        <div className="mx-auto max-w-6xl px-6 lg:px-10">
          <div className="mb-10 text-center">
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-sky-700">Experience</p>
            <h2 className="mt-2 text-3xl font-semibold">Selected Professional Roles</h2>
          </div>

          <div className="space-y-6">
            {experience.map((job) => (
              <div key={job.role + "-" + job.org} className="rounded-3xl bg-white p-7 shadow-sm ring-1 ring-slate-200">
                <div className="flex flex-col gap-2 md:flex-row md:items-start md:justify-between">
                  <div>
                    <h3 className="text-xl font-semibold">{job.role}</h3>
                    <p className="mt-1 text-slate-700">{job.org} · {job.location}</p>
                  </div>
                  <span className="rounded-full bg-slate-100 px-4 py-2 text-sm text-slate-700">{job.dates}</span>
                </div>

                <ul className="mt-5 grid gap-3 text-sm leading-7 text-slate-700">
                  {job.bullets.map((bullet) => (
                    <li key={bullet} className="flex gap-3">
                      <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-emerald-500" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="scholarship" className="scroll-mt-36 mx-auto max-w-6xl px-6 pt-16 lg:px-10">
        <article className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm md:p-9">
          <h2 className="text-3xl font-semibold">Scholarship &amp; Presentations</h2>
          <p className="mt-5 text-sm font-semibold text-emerald-800">National Council of Teachers of English (NCTE) · 2013</p>
          <h3 className="mt-2 text-xl font-semibold leading-8">Getting Used to a State of ‘Wobble’: Learning to ‘Use the Difficulty’ in Writing for Public Inquiry and Public Dialogue</h3>
          <p className="mt-3 max-w-4xl leading-7 text-slate-700">Presented work grounded in middle-school language arts practice at Lewis and Clark Middle School, in collaboration with Dr. Jennifer Clifton. The presentation explored generative critical incidents, dialogical pedagogy, authentic writing, student voice, and community dialogue.</p>
          <p className="mt-3 text-sm leading-6 text-slate-600">Conference presentation; not a journal publication.</p>
        </article>
      </section>

      <section id="education" className="mx-auto max-w-6xl px-6 py-16 lg:px-10">
        <div className="grid gap-8 lg:grid-cols-[1fr_.9fr]">
          <div className="rounded-3xl bg-emerald-50 p-8 ring-1 ring-emerald-100">
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-emerald-800">Education</p>
            <h2 className="mt-2 text-3xl font-semibold">Academic Preparation</h2>

            <div className="mt-6 space-y-5 text-slate-800">
              <div>
                <h3 className="text-lg font-semibold">University of Missouri – Columbia</h3>
                <p className="text-slate-700">M.Ed. in English Education, Emphasis in Literacy · Conferred 2013</p>
              </div>

              <div>
                <h3 className="text-lg font-semibold">Missouri State University</h3>
                <p className="text-slate-700">B.S. in Middle School Education, Language Arts & Social Studies 5–9 · Conferred 2008</p>
              </div>
            </div>
          </div>

          <div className="rounded-3xl bg-white p-8 shadow-sm ring-1 ring-slate-200">
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-sky-700">Credentials</p>
            <h2 className="mt-2 text-3xl font-semibold">Licensure & Endorsements</h2>

            <div className="mt-6 flex flex-wrap gap-3">
              {certifications.map((cert) => (
                <span key={cert} className="rounded-full bg-slate-100 px-4 py-2 text-sm text-slate-700">
                  {cert}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-16 lg:px-10">
        <div className="rounded-3xl bg-slate-900 px-8 py-10 text-white shadow-xl">
          <div className="grid gap-6 lg:grid-cols-[1.2fr_.8fr] lg:items-center">
            <div>
              <p className="text-sm font-medium uppercase tracking-[0.2em] text-sky-300">Professional Materials</p>
              <h2 className="mt-2 text-3xl font-semibold">Designing learning, strengthening literacy, and improving assessment</h2>
              <p className="mt-4 max-w-3xl text-base leading-8 text-slate-300">
                Explore my experience in instructional design, ELA curriculum and assessment, college literacy instruction, faculty development, and technology adoption. I welcome opportunities in higher education, educational technology, assessment development, and professional learning.
              </p>
            </div>

            <div className="flex flex-wrap gap-3 lg:justify-end">
              <a
                href="/StephenScott_CV.pdf"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center rounded-2xl bg-white px-5 py-3 text-sm font-semibold text-slate-900 transition hover:bg-slate-100"
              >
                View CV
              </a>
              <a
                href="mailto:scottstephena@gmail.com"
                className="inline-flex items-center rounded-2xl border border-white/15 bg-white/10 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/15"
              >
                Contact Stephen
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

