export default function ProfessionalPortfolioLandingPage() {
  const highlights = [
    "Canvas & Faculty Development",
    "Digital Accessibility",
    "Coaching, Mentoring & Onboarding",
    "Curriculum Design & Technology Adoption",
  ];

  const whatIDo = [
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
      bullets: ["Support faculty with Canvas and online course design as part of the Teaching and Learning team.", "Review faculty and student resources for navigation, clarity and accessibility. Document what could confuse a first-time user and recommend specific changes.", "Developing skills in interpreting YuJa Panorama reports and planning accessibility fixes."],
    },
    {
      role: "Adjunct English Instructor",
      org: "Asheville-Buncombe Technical Community College",
      location: "Asheville, NC",
      dates: "Spring 2027 · Upcoming",
      bullets: ["Preparing online and seated sections of ENG 111 (Writing and Inquiry) in Moodle.", "Planning in-person ENG 045 (English Skills Support) workshops so students can practice grammar and revise their ENG 111 drafts with guidance."],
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
        "Taught English and reading, along with media production for the school news program at Pershing K–8.",
        "Achieved 78% ELA state assessment proficiency at Timber Springs Middle School in 2017–2018 and 80% seventh-grade ELA proficiency at Pershing School.",
        "Led instructional coaching cycles including co-planning, modeling, observation, feedback, and teacher reflection.",
        "Facilitated recurring PLC data reviews, combining formative, interim, state assessment and platform data into clear reports and practical action plans.",
        "Mentored up to 12 new teachers in one year, tracking certification checkpoints and communicating progress to school, district and state-level contacts.",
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
        "Taught language arts, reading and social studies, plus a ninth-grade summer health course for rising freshmen (2012–2015).",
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
    { stat: "0% to 87%", label: "i-Ready usage in one classroom after a teacher and I introduced a new routine" },
    { stat: "D to B", label: "Westridge school accountability grade, 2020–2024 (team effort)" },
    { stat: "200/206", label: "Seniors graduated with graduation-coaching support at Oak Ridge" },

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

  const credentials = [
    "Florida • Language Arts 5–9, Social Studies 5–9, Health K–12, ESOL K–12, Reading and Literacy Coach endorsements",
    "North Carolina • Reading K–12, Language Arts 6–9 and Social Studies 6–9",
    "Missouri • Language Arts 5–9, Social Studies 5–9 and Health K–12",
    "University of Florida • Instructional Coaching Certificate",
  ];

  const journey = [
    ["18th", "Year in education", ["I started teaching in Missouri in 2009. My first questions about how students make sense of a text still shape how I design courses."]],
    ["3", "States", ["Missouri • Middle school and summer school", "Florida • Classroom teaching, coaching and college instruction", "North Carolina • Teaching and instructional design"]],
    ["206", "Seniors in my cohort", ["At Oak Ridge High School, I worked with counselors, teachers and families to help seniors meet graduation requirements. Of those 206 students, 200 graduated."]],
    ["12", "Teachers mentored in one year", ["I helped new teachers plan lessons, work through classroom challenges and keep track of certification milestones."]],
    ["3", "College appointments", ["Valencia College • Reading and writing", "Blue Ridge Community College • Instructional design", "A-B Tech • English, scheduled for spring 2027"]],
    ["2017", "First year with Canvas", ["I started by helping teachers move from Edmodo to Canvas. Since then I’ve used it to teach college writing and support faculty."]],
    ["13", "Credentials earned", ["Twelve state subject areas and endorsements across three states, plus an instructional coaching certificate.", ...credentials]],
    ["12", "Courses taught", [
      "English language arts • Grades 6, 7, 8, 9 and 10",
      "World history • Grade 6",
      "Social studies • Grade 7",
      "American history • Grade 8",
      "Intensive reading • Middle school",
      "Health • Grade 9 summer course for rising freshmen, 2012–2015",
      "Media production • School news at Pershing K–8",
      "Developmental reading and writing • Valencia College",
    ]],
  ];

  const canvas = [
    ["Helping teachers switch platforms", "At Hunter’s Creek, I helped teachers move from Edmodo to Canvas. As a school-based Canvas trainer at Timber Springs, I worked with colleagues on organizing lessons so students could find their next assignment."],
    ["Seeing the course from home", "At Westridge, I helped teachers integrate external learning tools through LTI and walked students through Canvas remotely. At Oak Ridge, I checked course pages for ACT and SAT resources seniors could use at home."],
    ["Teaching college writers", "At Valencia, I connected readings, drafts and feedback in Canvas. I wanted students to know where to start and how to use feedback when they returned to revise."],
    ["Supporting faculty at Blue Ridge", "I review courses and faculty resources from a first-time user’s perspective. When two tools have similar names, for example, I recommend annotated screenshots so instructors can see which one to use and why."],
  ];

  const quickLinks = [
    { label: "Canvas", href: "#canvas" },
    { label: "Journey", href: "#journey" },
    { label: "Work Samples", href: "#work-samples" },
    { label: "Impact", href: "#results" },
    { label: "Endorsements", href: "#endorsements" },
    { label: "Experience", href: "#experience" },
    { label: "Education", href: "#education" },
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <a className="sr-only focus:not-sr-only focus:fixed focus:z-[60] focus:bg-white focus:p-4" href="#content">Skip to content</a>
      <header className="xl:sticky top-0 z-50 border-b border-slate-200/80 bg-white/85 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-4 lg:px-10">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-sky-700">Stephen Scott</p>
            <p className="text-sm text-slate-600">Professional Portfolio</p>
          </div>

          <nav className="hidden flex-wrap items-center gap-3 text-sm text-slate-600 xl:flex">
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
        <nav aria-label="Portfolio sections" className="flex flex-wrap justify-center gap-x-4 px-3 pb-2 text-sm text-sky-800 xl:hidden">
          {quickLinks.map(link => <a className="py-1" key={link.href} href={link.href}>{link.label}</a>)}
        </nav>
      </header>
      <main id="content">

      <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-sky-900 to-emerald-800 text-white">
        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_top_left,_white,_transparent_35%),radial-gradient(circle_at_bottom_right,_#93c5fd,_transparent_30%)]" />

        <div className="relative mx-auto max-w-6xl px-6 py-20 lg:px-10 lg:py-28">
          <div className="grid gap-10 lg:grid-cols-[1.2fr_.8fr] lg:items-center">
            <div>
              <p className="mb-4 inline-flex rounded-full border border-white/20 bg-white/10 px-4 py-1 text-sm tracking-wide text-sky-100 backdrop-blur">
                Instructional Designer · College English Instructor · Literacy Educator
              </p>

              <h1 className="max-w-4xl text-4xl font-semibold leading-tight md:text-6xl">
                Stephen Scott
              </h1>

              <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-100 md:text-xl">
                I help faculty build Canvas courses students can navigate with confidence. At Blue Ridge Community College, I bring my experience teaching reading and writing to course design, accessibility reviews and faculty training.</p>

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
                  href="#work-samples"
                  className="inline-flex items-center rounded-2xl border border-white/20 bg-transparent px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
                >
                  Explore Work Samples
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
                  <p><span className="font-semibold text-white">Specialization:</span> Learning design, coaching and data-informed improvement</p>
                  <p><span className="font-semibold text-white">Preparation:</span> M.Ed. in Learning, Teaching and Curriculum – English Education</p>
                  <p><span className="font-semibold text-white">Literacy:</span> Reading and Literacy Coach endorsements, plus Florida microcredential coursework in the Science of Reading</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="canvas" aria-labelledby="canvas-heading" className="bg-white">
        <div className="mx-auto max-w-6xl px-6 py-16 lg:px-10">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-sky-800">Faculty development & technology</p>
          <h2 id="canvas-heading" className="mt-3 text-3xl font-semibold">Working with Canvas since 2017</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {canvas.map(([title, body]) => (
              <article key={title} className="border-l-2 border-sky-600 pl-5">
                <h3 className="text-lg font-semibold">{title}</h3>
                <p className="mt-2 leading-7 text-slate-700">{body}</p>
              </article>
            ))}
          </div>
          <div className="mt-9 grid gap-6 rounded-3xl bg-sky-50 p-6 md:grid-cols-2">
            <div><h3 className="font-semibold text-sky-900">Assessment design</h3>
              <p className="mt-2 leading-7">For Orange County Public Schools, I helped develop and review questions aligned with Florida’s B.E.S.T. Standards. I built technology-enhanced items in Canvas, Performance Matters and Unify, checking whether the answer choices measured the intended reading skill.</p></div>
            <div><h3 className="font-semibold text-sky-900">Tools I use</h3>
              <p className="mt-2 leading-7">I build courses in Canvas and prepare materials in Moodle. I use i-Ready, Lexia and Read 180 data to plan literacy support. I’m learning to use YuJa Panorama to find accessibility barriers and check whether a fix worked.</p></div>
          </div>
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

          <div className="grid gap-6 md:grid-cols-3">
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
          <article id="reading-lesson" aria-labelledby="reading-lesson-title" className="mb-8 scroll-mt-20 rounded-3xl bg-slate-50 p-7 shadow-sm ring-1 ring-slate-200 md:p-9">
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
          <div className="grid gap-6 lg:grid-cols-2">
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

      <section id="experience" className="bg-slate-50 py-16">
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

      <section id="journey" aria-labelledby="journey-title" className="bg-sky-950 text-white">
        <div className="mx-auto max-w-6xl px-4 py-16 text-center lg:px-10">
          <h2 id="journey-title" className="text-3xl font-semibold">The Journey So Far</h2>
          <p className="mt-3 text-sky-100">Choose a number to read the story behind it.</p>
          <div className="mt-8 grid grid-cols-2 items-start gap-3 lg:grid-cols-4 lg:gap-5">
            {journey.map(([value, label, notes]) => (
              <details key={label} className="group rounded-2xl bg-white/10 ring-1 ring-white/20 open:bg-white open:text-slate-900">
                <summary className="flex min-h-44 cursor-pointer list-none flex-col items-center justify-center rounded-2xl px-2 py-5 hover:bg-white/10">
                  <span className="text-4xl font-semibold tracking-tight text-emerald-200 group-open:text-emerald-800">{value}</span>
                  <span className="mt-2 flex min-h-10 items-center text-sm font-medium">{label}</span>
                  <span aria-hidden="true" className="mt-2 text-xl leading-none group-open:rotate-45">+</span>
                </summary>
                <ul className="space-y-3 px-3 pb-5 text-left text-sm leading-6 text-slate-700 sm:px-5">
                  {notes.map(note => <li key={note}>{note}</li>)}
                </ul>
              </details>
            ))}
          </div>
          <p className="mx-auto mt-10 max-w-2xl text-xl leading-8">Somewhere along the way, I went from teaching students how to write to helping educators rethink how they teach. Today, I get to do both.</p>
          <p className="mt-3 italic text-emerald-200">And I’m still learning, too.</p>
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
            <h2 className="mt-2 text-3xl font-semibold">Teaching Credentials & Coaching</h2>

            <div className="mt-6 flex flex-wrap gap-3">
              {credentials.map((cert) => (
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
              <h2 className="mt-2 text-3xl font-semibold">Developing people, improving performance, and designing learning</h2>
              <p className="mt-4 max-w-3xl text-base leading-8 text-slate-300">
                Outside of work, I’m usually running, playing disc golf or spending time with my family. If you’re working on a course, a faculty workshop or a literacy project, I’d love to hear about it.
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
      </main>
    </div>
  );
}

