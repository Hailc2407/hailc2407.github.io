/* ==========================================================================
   content.js: everything written on the website lives in this file.

   Edit any text below, save, and reload the page.
   Strings may contain a little HTML:
     <b>bold</b>     <a href='https://...'>link</a>
     <mark>gold highlight</mark>     <span class='hl'>coral highlight</span>
   Lists are shown in the order written here (newest first).
   ========================================================================== */

window.SITE = {
  meta: {
    lastUpdated: "December 2026",
  },

  /* Sections listed here are hidden (their content below is kept, so you
     can show one again by deleting it from this list). Section ids, in
     page order: about, news, setbacks, education, research, interests,
     experience, skills, honors, languages, referees, contact */
  hiddenSections: ["news", "setbacks", "experience", "interests"],

  // Optional custom headings for sections, by id
  sectionTitles: { experience: "Research Experience" },

  // Extra menu items that open another page instead of scrolling this one
  navLinks: [
    { text: "Notes", url: "notes/" },
    { text: "Activities", url: "activities/" },
  ],

  /* ---------- Left sidebar ---------- */
  profile: {
    name: "Hai Canh LE",
    initials: "HCL", // shown until a photo exists at the path below
    photo: "assets/img/avatar.jpg", // a square photo
    subtitle: "Applied Mathematics",
    affiliation: [
      "Research Assistant · <a href='https://cosmos-vn.org/' target='_blank' rel='noopener'>COSMOS Lab</a>, <a href='https://vinuni.edu.vn' target='_blank' rel='noopener'>VinUniversity</a>",
      "B.Sc. Mathematics &amp; Informatics · <a href='https://hust.edu.vn' target='_blank' rel='noopener'>Hanoi University of Science and Technology</a>",
    ],
    location: "Hanoi, Vietnam",
    timezone: "Asia/Ho_Chi_Minh",
    email: "hai.lc.math@gmail.com",
    cv: "assets/files/CV_Le_Canh_Hai.pdf", // opened in the on-page viewer, which also offers a download
    // words that circle the photo, and a one-line status under the name
    ring: "Optimization · Dynamical systems · Mathematical modelling · ",
    status: "Open to graduate study &amp; RA roles",
    // Paste full URLs to show the icons; empty ones stay hidden.
    links: {
      scholar: "", // https://scholar.google.com/citations?user=...
      orcid: "", // https://orcid.org/0000-0000-0000-0000
      github: "https://github.com/hailc2407",
      linkedin: "https://www.linkedin.com/in/hai-lc/",
      researchgate: "",
    },
  },

  /* ---------- Big opening panel ---------- */
  // The three cards travel around the limit cycle drawn in the background.
  hero: {
    left: "A research loop",
    right: "21.03° N · 105.85° E",
    loop: [
      { word: "Model", note: "real systems into equations" },
      { word: "Analyze", note: "stability, cycles, thresholds" },
      { word: "Optimize", note: "algorithms with guarantees" },
    ],
    footer: "Background: orbits of ṙ = r(1 − r²), θ̇ = ω, all drawn to one limit cycle",
  },

  /* ---------- 01 About ---------- */
  about: {
    paragraphs: [
      "I work on optimization and nonlinear dynamical systems. I graduated in 2026 from <a href='https://hust.edu.vn' target='_blank' rel='noopener'>Hanoi University of Science and Technology</a> with a B.Sc. in Mathematics and Informatics, as valedictorian of the <a href='https://fami.hust.edu.vn/en/' target='_blank' rel='noopener'>Faculty of Mathematics and Informatics</a>.",
      "I am a Research Assistant at the <a href='https://cosmos-vn.org/' target='_blank' rel='noopener'>COSMOS Lab</a>, <a href='https://vinuni.edu.vn' target='_blank' rel='noopener'>VinUniversity</a>, where I study the stability and Hopf bifurcations of fishery models with <span class='hl'>Prof. Ali Moussaoui</span>. At Hanoi University of Science and Technology, I continue to work on algorithms for variational inequalities with <span class='hl'>Assoc. Prof. Thuy Thu Thi NGUYEN</span>.",
      "I am looking for a research-oriented Master's programme in applied mathematics, as a step towards a PhD.",
      "Outside research, I <a href='activities/#chap-canh'>volunteer as a mathematics teacher</a> for secondary-school students in Mu Cang Chai, a remote mountainous district of northern Vietnam.",
    ],
    glance: [
      { value: "3.89<small>/4</small>", label: "CGPA" },
      { value: "1st<small>/166</small>", label: "In programme · Valedictorian" },
      { value: "02", label: "Papers · 1 published" },
    ],
  },

  /* Scrolling ribbon after About: two rows of quotes that
     drift in opposite directions. Large row first, small row second. */
  quotes: [
    { text: "Nothing at all takes place in the universe in which some rule of maximum or minimum does not appear.", by: "Leonhard Euler" },
    { text: "The great watershed in optimization isn't between linearity and nonlinearity, but convexity and nonconvexity.", by: "R. Tyrrell Rockafellar" },
    { text: "All models are wrong, but some are useful.", by: "George Box" },
    { text: "Nature is thrifty in all its actions.", by: "Pierre-Louis Maupertuis" },
  ],
  quotesSmall: [
    { text: "The purpose of computing is insight, not numbers.", by: "Richard Hamming" },
    { text: "Nature always acts by the shortest paths.", by: "Pierre de Fermat" },
    { text: "We must know. We will know.", by: "David Hilbert" },
    { text: "Premature optimization is the root of all evil.", by: "Donald Knuth" },
  ],

  /* ---------- 03 News ---------- */
  // key: true colours the date gold. "initial" items show before "Show more".
  news: {
    initial: 6,
    items: [
      { date: "Nov 2026", key: true, text: "Submitted our paper <b>“A Relaxed Golden-Ratio Extragradient Method for Variational Inequalities Beyond Monotonicity”</b>, with Assoc. Prof. Thuy Thu Thi NGUYEN, to the journal <i>Optimization</i>." },
      { date: "Sep 2026", key: true, text: "Joined the <b><a href='https://cosmos-vn.org/' target='_blank' rel='noopener'>COSMOS Lab</a>, VinUniversity</b> as a Research Assistant, working with Prof. Ali Moussaoui on fishery models with rarity-dependent prices." },
      { date: "Aug 2026", key: true, text: "Graduated from Hanoi University of Science and Technology with a B.Sc. in Mathematics and Informatics: CGPA 3.89/4.00, ranked 1st of 166 in my programme, and <b>valedictorian of the <a href='https://fami.hust.edu.vn/en/' target='_blank' rel='noopener'>Faculty of Mathematics and Informatics</a></b>." },
      { date: "Jul 2026", text: "Attended the <b><a href='https://viasm.edu.vn/en/hdkh/SWOPDT-2026' target='_blank' rel='noopener'>VIASM Summer School on Optimization and Decision Theory</a></b> in Quy Nhon, with lectures by Prof. Patrick L. Combettes on Krasnosel'skii–Mann iterations." },
      { date: "May 2026", key: true, text: "Presented my paper on split variational inequalities, as first author, at the <b>43rd Student Research Conference</b>, Hanoi University of Science and Technology." },
      { date: "Nov 2025", text: "Represented Hanoi University of Science and Technology at the <b>“Red Journey”</b> Vietnam–China Youth Cultural &amp; Academic Exchange in Wuhan and Chongqing." },
      { date: "Jul 2025", key: true, text: "Took part in the <b>KAIST International Summer School for Advanced Undergraduate Students</b> in Daejeon as a fully funded participant." },
      { date: "Feb 2025", text: "Started as a Research Assistant at Hanoi University of Science and Technology with Assoc. Prof. Thuy Thu Thi NGUYEN, working on algorithms for variational inequalities." },
      { date: "2024", text: "Took over coordination of the Chap Canh Bach Khoa tutoring programme for students in Mu Cang Chai." },
      { date: "2023", text: "Started teaching free mathematics lessons to secondary-school students in Mu Cang Chai." },
      { date: "2022", text: "Started my B.Sc. in Mathematics and Informatics at Hanoi University of Science and Technology." },
    ],
  },

  /* Optional honest log of rejections and misses, shown only when non-empty.
     Example: { date: "Mar 2026", text: "Application to ... was not successful." } */
  setbacks: [],

  /* ---------- Education ---------- */
  // Newest first. Each entry: institution, degree, lines (plain lines under
  // the degree), when, where, fields ([bold label, text] pairs).
  education: {
    entries: [
      {
        institution: "Hanoi University of Science and Technology",
        degree: "B.Sc. in Mathematics and Informatics",
        lines: ["CGPA <mark>3.89/4.00</mark> · Excellent · ranked <b>1st of 166</b> · <span class='hl'>Graduation Valedictorian</span>"],
        when: "2022 – 2026",
        where: "Hanoi, Vietnam",
        fields: [
          ["Selected Coursework", "Optimization Methods, Functional Analysis, Partial Differential Equations, Numerical Analysis, Probability and Statistics, Complex Analysis."],
          ["Thesis", "<i>A Self-Adaptive Inertial Algorithm for Split Variational Inequalities with Applications to Traffic Networks</i> (Grade: 9.6/10), advised by Assoc. Prof. Thuy Thu Thi NGUYEN; presented at the 43rd Student Research Conference (May 2026), and published in <i>Thang Long Journal of Science</i> (2026)."],
        ],
      },
    ],
  },

  /* ---------- Research ---------- */
  // diagram: "fishery" | "svi" (interactive panels drawn by assets/js/diagrams.js)
  // tags tone: "coral" (primary accent) | "gold" (secondary accent) | "paper"
  // links: { text, url }; without url the text shows as a [note]
  research: {
    note: "Each project pairs analysis with numerical experiments. Open <b>Method</b> for an interactive schematic, and <b>Abstract</b> for a paper's summary.",
    items: [
      {
        year: 2026,
        title: "Maximum Sustainable Yield and Hopf Bifurcation for a Fishery with a Rarity-Dependent Price and a Marine Reserve",
        people: "<b>Hai Canh LE</b> · supervised by Prof. Ali Moussaoui",
        venue: "<a href='https://cosmos-vn.org/' target='_blank' rel='noopener'>COSMOS Lab</a>, VinUniversity · since Sep 2026",
        keywords: ["Rarity-dependent price", "Hopf bifurcation", "Aggregation of variables", "Marine protected area", "Maximum sustainable yield"],
        tags: [{ text: "In preparation", tone: "coral" }],
        links: [{ text: "manuscript coming soon" }],
        abstract: [
          "We study four open-access fishery models in which prices rise as fish biomass decreases. We consider bilinear and saturated catch, each with and without a marine reserve, and determine the equilibria, their stability, and the conditions for maximum sustainable yield (MSY).",
          "For bilinear catch, the interior equilibrium is globally asymptotically stable whenever it exists. Saturated catch can give rise to a supercritical Hopf bifurcation and a unique stable limit cycle. In the saturated-catch reserve model, a reserve covering at least the fraction <span class='m'>1 − D/K</span> of the habitat rules out periodic oscillations, where <span class='m'>D</span> is the half-saturation biomass and <span class='m'>K</span> is the carrying capacity.",
          "In all four models, equilibrium yield is at most <span class='m'>rK/4</span>, with equality only at biomass <span class='m'>K/2</span>, where <span class='m'>r</span> is the intrinsic growth rate. If the corresponding model without a reserve has an interior equilibrium, a positive reserve size attains this upper bound if and only if the cost of fishing effort exceeds the MSY cost in the model without a reserve. The yield-maximizing equilibrium is then globally asymptotically stable for bilinear catch and locally asymptotically stable for saturated catch.",
          "The reserve results apply to reduced models with fast fish movement, fishing effort concentrated outside the reserve, and prices based on biomass in the fishing area.",
        ].join(" "),
        bullets: [
          "Open-access fishery models in which the price <span class='m'>p(N) = a + b/N</span> rises as fish biomass <span class='m'>N</span> falls, with bilinear or saturated catch, each with and without a marine reserve.",
          "Uses aggregation of variables to derive the reserve models and analyzes equilibrium stability, sustainable yield, and Hopf bifurcations.",
          "The interactive panel shows how changing the cost of fishing effort can trigger a Hopf bifurcation in the saturated-catch model without a reserve.",
        ],
        diagram: "fishery",
      },
      {
        year: 2026,
        title: "A Relaxed Golden-Ratio Extragradient Method for Variational Inequalities Beyond Monotonicity",
        people: "Thuy Thu Thi NGUYEN · <b>Hai Canh LE</b>",
        venue: "Submitted to <i>Optimization</i> (Taylor &amp; Francis) · Hanoi University of Science and Technology",
        keywords: ["Variational inequality", "Dual variational inequality", "Golden-ratio extragradient method", "Alternated inertial extrapolation", "Self-adaptive stepsize", "R-linear convergence"],
        msc: "49J40 · 47J20 · 65K15 · 47J25 · 90C33",
        tags: [{ text: "Submitted · Optimization", tone: "coral" }],
        links: [{ text: "Dataset (Zenodo)", url: "https://doi.org/10.5281/zenodo.20525554" }],
        abstract: "We study variational inequality problems in real Hilbert spaces without assuming monotonicity, pseudomonotonicity, or quasimonotonicity of the underlying operator. Our analysis is developed within the dual variational inequality framework, whose nonempty solution set is closed and convex. We propose a relaxed golden-ratio extragradient algorithm that combines alternated inertial extrapolation with an explicit self-adaptive stepsize rule requiring no prior knowledge of the Lipschitz constant. The extrapolation parameter is allowed to take any value greater than one, thereby including the classical golden-ratio choice as a special case. Under a gap-type characterization of the dual solution set and a sequential weak-limit condition on the associated gap function, we establish weak convergence of the entire generated sequence to a solution of the dual variational inequality. Furthermore, we obtain an R-linear convergence rate under a global error-bound condition formulated in terms of the natural projection residual. We show that strong pseudomonotonicity is sufficient, but not necessary, for this error bound. Numerical experiments on finite-dimensional and infinite-dimensional problems, together with an application to demand-side management, illustrate the applicability and computational performance of the proposed algorithm.",
        bullets: [
          "A golden-ratio extragradient method for variational inequalities with <b>no monotonicity-type assumption</b>, analysed on the dual solution set <span class='m'>S<sup>D</sup></span>, which stays closed and convex even when the primal solution set is not.",
          "<b>Alternated inertia</b>: the average <span class='m'>w<sub>k</sub> = ((θ − 1)/θ)x<sub>k</sub> + (1/θ)w<sub>k−1</sub></span> is taken on odd steps only, for any θ &gt; 1 (the golden ratio φ is one choice). Step sizes adapt without a Lipschitz constant.",
          "Proves <b>weak convergence</b> of the whole sequence, and an <b>R-linear rate</b> under a residual error bound that strong pseudomonotonicity implies but does not require.",
          "Tested on a pseudomonotone benchmark, a non-quasimonotone Volterra problem in <span class='m'>L<sup>2</sup>[0, 1]</span>, and a <b>demand-side management game</b> for 300 households built from smart-meter data, where it needed the fewest iterations and the least CPU time in every case.",
        ],
        diagram: "golden",
      },
      {
        year: 2026,
        title: "A Self-Adaptive Inertial Algorithm for Split Variational Inequalities with Applications to Traffic Networks",
        people: "<b>Hai Canh LE</b> (sole author)",
        venue: "<i>Thang Long Journal of Science: Mathematics and Mathematical Sciences</i>, 5(2), 51–82, 2026 · Hanoi University of Science and Technology",
        keywords: ["Split variational inequality", "Self-adaptive step size", "Monotone operator", "Traffic network equilibrium"],
        msc: "49J40 · 90C33 · 47H05 · 47H09",
        tags: [{ text: "Published · 2026", tone: "coral" }],
        links: [
          { text: "Article", url: "https://science.thanglong.edu.vn/index.php/volc/user/setLocale/en_US?source=%2Findex.php%2Fvolc%2Farticle%2Fview%2F361" },
          { text: "PDF", url: "https://science.thanglong.edu.vn/index.php/volc/article/view/361/285" },
        ],
        abstract: "This paper investigates the split variational inequality problem in real Hilbert spaces. We propose a novel iterative algorithm that combines Tseng's modified forward–backward splitting method with an inertial extrapolation technique and self-adaptive step sizes. The proposed method requires only monotonicity and Lipschitz continuity of the operators, without assuming co-coerciveness. A key feature of the algorithm is that the step sizes are updated at each iteration via simple computations, eliminating the need for prior knowledge of the norm of the transfer operator or the Lipschitz constants. Strong convergence of the generated sequence is established under standard conditions. As an application, we model traffic network equilibrium as a split variational inequality problem and present numerical experiments to demonstrate the efficiency and practical implementability of the proposed method.",
        abstract: "This paper investigates the split variational inequality problem in real Hilbert spaces. We propose a novel iterative algorithm that combines Tseng's modified forward–backward splitting method with an inertial extrapolation technique and self-adaptive step sizes. The proposed method requires only monotonicity and Lipschitz continuity of the operators, without assuming co-coerciveness. A key feature of the algorithm is that the step sizes are updated at each iteration via simple computations, eliminating the need for prior knowledge of the norm of the transfer operator or the Lipschitz constants. Strong convergence of the generated sequence is established under standard conditions. As an application, we model traffic network equilibrium as a split variational inequality problem and present numerical experiments to demonstrate the efficiency and practical implementability of the proposed method.",
        bullets: [
          "Combines Tseng's forward–backward–forward splitting with a <b>one-step inertial extrapolation</b> that builds the viscosity anchor into the inertial step: <span class='m'>w<sub>k</sub> = (1 − α<sub>k</sub>)x<sub>k</sub> + θ<sub>k</sub>(x<sub>k</sub> − x<sub>k−1</sub>)</span>.",
          "Needs only monotone, Lipschitz continuous operators (no co-coercivity). Self-adaptive step sizes remove any need to know the Lipschitz constants or the operator norm ‖F‖.",
          "Proves <b>strong convergence to the minimum-norm solution</b>, and introduces a two-phase, sigmoid-scheduled viscosity parameter α<sub>k</sub> for faster early progress.",
          "Models a time-dependent <b>two-city traffic network</b> as a split variational inequality. On the tested examples the method needed fewer iterations and less CPU time than the algorithms of Izuchukwu et al. (2020) and Pham et al. (2020).",
        ],
        diagram: "svi",
      },
    ],
  },

  /* ---------- Research interests ---------- */
  // kind: Theoretical | Analytical | Applied | Computational
  // flow icons: operator, projection, iterates, solution, equilibrium, jacobian,
  //   eigen, cycle, fish, assumptions, ode, msy, theorem, code, simulate,
  //   compare, momentum, split, step, network, price, boat, net, mpa, tseng, adjoint
  interests: [
    {
      title: "Optimization &amp; Variational Inequalities",
      kind: "Theoretical",
      topics: ["Optimization", "Functional Analysis"],
      when: "Since 2025",
      flow: [
        { icon: "operator", label: "operator B" },
        { icon: "projection", label: "projection", tone: "coral" },
        { icon: "iterates", label: "iterates", tone: "gold" },
        { icon: "solution", label: "solution x*", tone: "paper" },
      ],
      bullets: [
        "Projection, extragradient and Tseng-type methods for variational inequalities, including split and non-monotone problems, with inertial terms and adaptive step sizes.",
        "Proving convergence (strong, weak, or at an R-linear rate), then checking it numerically on traffic networks and smart-grid demand-side management.",
      ],
    },
    {
      title: "Nonlinear Dynamical Systems",
      kind: "Analytical",
      topics: ["Dynamical Systems", "Bifurcation Theory"],
      when: "Current",
      flow: [
        { icon: "equilibrium", label: "equilibrium" },
        { icon: "jacobian", label: "linearize" },
        { icon: "eigen", label: "eigenvalues", tone: "gold" },
        { icon: "cycle", label: "limit cycle", tone: "coral" },
      ],
      bullets: [
        "Local and global stability of equilibria, and the thresholds at which stability is lost.",
        "Hopf bifurcations: how a parameter change turns a steady state into sustained oscillations.",
      ],
    },
    {
      title: "Mathematical Modelling",
      kind: "Applied",
      topics: ["Bioeconomics", "Population Dynamics"],
      when: "Current",
      flow: [
        { icon: "fish", label: "real system" },
        { icon: "assumptions", label: "assumptions" },
        { icon: "ode", label: "ODE model", tone: "coral" },
        { icon: "msy", label: "insight", tone: "gold" },
      ],
      bullets: [
        "Bioeconomic fishery models with rarity-dependent prices, bilinear and saturated catch, and marine reserves.",
        "Turning what a model predicts (yield, stability, oscillations) into statements about the real system.",
      ],
    },
    {
      title: "Numerical Analysis &amp; Scientific Computing",
      kind: "Computational",
      topics: ["Numerical Methods", "Python · MATLAB"],
      when: "Ongoing",
      flow: [
        { icon: "theorem", label: "theorem", tone: "paper" },
        { icon: "code", label: "code" },
        { icon: "simulate", label: "simulation", tone: "gold" },
        { icon: "compare", label: "compare", tone: "coral" },
      ],
      bullets: [
        "Numerical experiments that test theoretical guarantees, implemented in Python and MATLAB.",
        "Comparing analytical thresholds with simulations, and explaining any gap through the mathematics.",
      ],
    },
  ],

  /* ---------- Experience ---------- */
  experience: [
    {
      group: "Research",
      items: [
        {
          when: "Sep 2026 – Present",
          title: "Research Assistant",
          org: "<a href='https://cosmos-vn.org/' target='_blank' rel='noopener'>COSMOS Lab</a>, <a href='https://vinuni.edu.vn' target='_blank' rel='noopener'>VinUniversity</a>",
          desc: "Fishery models with rarity-dependent prices: equilibria, stability, maximum sustainable yield and Hopf bifurcations. Supervisor: <span class='hl'>Prof. Ali Moussaoui</span>.",
        },
        {
          when: "Feb 2025 – Present",
          title: "Research Assistant",
          org: "<a href='https://fami.hust.edu.vn/en/' target='_blank' rel='noopener'>Faculty of Mathematics and Informatics</a>, Hanoi University of Science and Technology",
          desc: "Optimization algorithms for variational inequalities: a relaxed golden-ratio extragradient method (submitted to <i>Optimization</i>) and a self-adaptive inertial algorithm for split variational inequalities (published in <i>Thang Long Journal of Science</i>, 2026). Supervisor: <span class='hl'>Assoc. Prof. Thuy Thu Thi NGUYEN</span>.",
        },
      ],
    },
    {
      group: "Leadership &amp; Service",
      hidden: true, // not shown on the site; delete this line to show it again
      items: [
        {
          when: "Nov 2025",
          title: "Hanoi University of Science and Technology Representative",
          org: "“Red Journey” Vietnam–China Youth Cultural &amp; Academic Exchange",
          desc: "Represented Hanoi University of Science and Technology in academic and cultural exchanges with Chinese universities and youth organizations in Wuhan and Chongqing.",
        },
        {
          when: "2022 – Present",
          title: "Volunteer Tutor, then Tutoring Program Coordinator",
          org: "Chap Canh Bach Khoa Community",
          desc: "Taught and later coordinated a volunteer program giving free mathematics lessons to more than 50 secondary-school students in Mu Cang Chai, a remote mountainous area of northern Vietnam. As coordinator, organized volunteer tutors, schedules and communication with local schools.",
        },
      ],
    },
  ],

  /* ---------- Honors & Awards ---------- */
  honors: [
    { when: "2026", title: "Graduation Valedictorian", org: "Faculty of Mathematics and Informatics, Hanoi University of Science and Technology", desc: "Ranked 1st of 166 in the Mathematics and Informatics programme; CGPA 3.89/4.00." },
    { when: "2024 – 2025", title: "University Outstanding Student", org: "Hanoi University of Science and Technology" },
    { when: "6 semesters", title: "Academic Achievement Scholarship", org: "Hanoi University of Science and Technology", desc: "Awarded on academic results." },
    { when: "7 semesters", title: "“Chap Canh Bach Khoa” Scholarship", org: "Hanoi University of Science and Technology", desc: "For outstanding students facing financial hardship." },
    { when: "", title: "Outstanding Student Certificate for Academic and Research Excellence", org: "Faculty of Mathematics and Informatics, Hanoi University of Science and Technology (faculty level)" },
  ],

  /* ---------- Skills ---------- */
  skills: [
    { group: "Dynamical Systems &amp; Modelling", items: ["ODE modelling (bioeconomics, population dynamics)", "Equilibria &amp; stability analysis", "Hopf bifurcation", "Phase-plane simulation", "Optimal control (Pontryagin maximum principle)"] },
    { group: "Data Science &amp; Optimisation", items: ["Variational inequalities &amp; equilibrium problems", "Convex &amp; non-monotone optimisation", "Data cleaning &amp; analysis (pandas, NumPy)", "Real-world datasets (smart-meter data)", "Numerical benchmarking"] },
    { group: "Machine Learning", items: ["Regression &amp; gradient boosting", "Quantile forecasting", "Sparse identification of dynamics (SINDy)", "scikit-learn"] },
    { group: "Technical Toolset", items: ["Python", "SciPy", "Matplotlib", "MATLAB", "C/C++", "Git", "LaTeX"] },
  ],

  /* ---------- Languages ---------- */
  languages: [
    { name: "Vietnamese", level: "Native" },
    { name: "English", level: "IELTS Academic 6.5 (2026)" },
  ],

  /* ---------- Referees ---------- */
  // email is optional: add it only after the referee agrees to have it public.
  referees: [
    {
      name: "Assoc. Prof. Thuy Thu Thi NGUYEN",
      org: "<a href='https://fami.hust.edu.vn/en/' target='_blank' rel='noopener'>Faculty of Mathematics and Informatics</a>, <a href='https://hust.edu.vn' target='_blank' rel='noopener'>Hanoi University of Science and Technology</a>",
      relation: "Undergraduate thesis advisor and co-author",
      email: "thuy.nguyenthithu2@hust.edu.vn",
    },
    {
      name: "Prof. Ali Moussaoui",
      org: "<a href='https://cosmos-vn.org/' target='_blank' rel='noopener'>COSMOS Lab</a>, <a href='https://vinuni.edu.vn' target='_blank' rel='noopener'>VinUniversity</a>",
      relation: "Research supervisor since Sep 2026",
      email: "",
    },
  ],

  /* ---------- Notes (separate pages under notes/) ---------- */
  // Each post lives in notes/<slug>/index.html (copy notes/_template/ to start).
  // A series only shows on the Notes page once it has a post.
  // For a grouped series, use a group id below and number parts within that group.
  // Publication dates are kept here as metadata.
  notes: {
    series: [
      { id: "optimization", title: "Optimization &amp; Variational Inequalities", label: "Optimization &amp; VI", groups: [{ id: "theory", title: "Theory" }, { id: "applications", title: "Applications" }] },
      { id: "mpc", title: "Model Predictive Control", label: "MPC", groups: [{ id: "theory", title: "Theory" }, { id: "models", title: "Models" }] },
      { id: "dynamics", title: "Dynamical Systems" },
      { id: "modelling", title: "Mathematical Modelling" },
      { id: "numerical", title: "Numerical Analysis" },
      { id: "control", title: "Control Theory", desc: "Notes from <a href='https://tnguye13.math.ncsu.edu/' target='_blank' rel='noopener'>Khai T. Nguyen</a>’s <i>Introduction to Control Theory</i> lectures at the <a href='https://viasm.edu.vn/en/hdkh/SWOPDT-2026' target='_blank' rel='noopener'>VIASM summer school</a> in Quy Nhon." },
    ],
    posts: [
      // { slug: "ten-bai", series: "optimization", part: 1, title: "...", date: "Jan 2027", summary: "..." },
      { slug: "vi-foundations", series: "optimization", group: "theory", part: 1, title: "Variational Inequalities: Foundations", date: "Dec 2026", summary: "The VI condition, projection, normal cones, operator assumptions, and the Stampacchia–Minty relationship." },
      { slug: "vi-formulations", series: "optimization", group: "theory", part: 2, title: "Variational Inequalities: Equivalent Formulations", date: "Dec 2026", summary: "Convex minimization, fixed points, Nash equilibria, saddle points, zero inclusions, and complementarity." },
      { slug: "vi-classical-methods", series: "optimization", group: "theory", part: 3, title: "Variational Inequalities: Classical Solution Methods", date: "Dec 2026", summary: "Projection, extragradient, Tseng’s forward–backward–forward method, and proximal point, with interactive comparisons." },
      // { slug: "vi-residual-error-bounds", series: "optimization", group: "theory", part: 4, title: "What Does a Small Residual Tell Us?", date: "Dec 2026", summary: "The natural projection residual, conditioning, and distance bounds for VI and MPC." },
      { slug: "vi-vaccine-allocation", series: "optimization", group: "applications", part: 1, title: "Vaccine Allocation Between Two Connected Regions", date: "Dec 2026", summary: "A shared vaccine stock, a generalized Nash game, and a VI that compares marginal benefits." },
      { slug: "mpc-receding-horizon", series: "mpc", group: "theory", part: 1, title: "From Optimal Control to MPC", date: "Dec 2026", summary: "Receding-horizon feedback, the first applied move, and a simulator with a disturbance." },
      { slug: "mpc-quadratic-program", series: "mpc", group: "theory", part: 2, title: "Why Linear MPC Leads to a Quadratic Program", date: "Dec 2026", summary: "Condensing linear dynamics, box-constrained quadratic programs, and the VI of a two-move plan." },
      { slug: "mpc-active-constraints", series: "mpc", group: "theory", part: 3, title: "Active Constraints and Saturation", date: "Dec 2026", summary: "The gradient test at an input bound, KKT multipliers, and active-set identification." },
      { slug: "mpc-early-stopping", series: "mpc", group: "theory", part: 4, title: "When Can an MPC Solver Stop?", date: "Dec 2026", summary: "Feasibility, objective accuracy, and a certified interval for the first input." },
      { slug: "mpc-energy-community", series: "mpc", group: "models", part: 1, title: "Model Predictive Control for Energy Communities", date: "Dec 2026", summary: "Charging EVs, trading EVs, and prosumers plan and match energy transactions over a moving horizon." },
      { slug: "mpc-energy-vi", series: "mpc", group: "models", part: 2, title: "From Energy Scheduling to a Variational Inequality", date: "Dec 2026", summary: "The variational equilibrium, its equivalent convex QP, and methods for solving both formulations." },
      { slug: "control-systems", series: "control", part: 1, title: "Control Systems and Optimal Control Problems", date: "Dec 2026", summary: "Controlled ODEs, admissible controls, and the standard problems: minimum time, optimal harvesting, the rocket railroad car." },
      { slug: "linear-control", series: "control", part: 2, title: "Linear Control Systems: Bang-Bang Controls and Stabilization", date: "Dec 2026", summary: "Reachable sets, the bang-bang principle, controllability, and stabilization with Lyapunov functions." },
      { slug: "pontryagin", series: "control", part: 3, title: "The Bolza Problem and the Pontryagin Maximum Principle", date: "Dec 2026", summary: "Existence of trajectories and of optimal controls, and the necessary conditions of Pontryagin, worked out on the linear pendulum." },
    ],
  },

  /* ---------- Activities (separate page: activities/) ---------- */
  // Newest first. Photos live in activities/img/ (keep them about 1600 px wide).
  // id is the anchor, so the homepage can link to activities/#<id>.
  activities: {
    intro: "Summer schools, exchanges and volunteer teaching.",
    items: [
      {
        id: "viasm-2026",
        title: "Summer School on Optimization and Decision Theory",
        when: "Jul 2026",
        where: "Quy Nhon, Vietnam",
        role: "Participant",
        photo: { src: "img/viasm-2026.jpg", w: 1600, h: 996, alt: "Participants and lecturers of the summer school standing in front of a whiteboard", caption: "Participants and lecturers, Quy Nhon." },
        paragraphs: [
          "A summer school organized by the Vietnam Institute for Advanced Study in Mathematics in Quy Nhon. I followed Prof. Patrick L. Combettes's lectures on Krasnosel'skii–Mann iterations, from the fundamentals to stochastic iterations and convergence rates, and Khai T. Nguyen's lectures <i>Introduction to Control Theory</i>, which I wrote up as a series of notes.",
        ],
        links: [
          { text: "School page", url: "https://viasm.edu.vn/en/hdkh/SWOPDT-2026" },
          { text: "My notes: Control Theory", url: "../notes/#control" },
        ],
      },
      {
        id: "red-journey-2025",
        title: "The “Red Journey”: Vietnam–China Youth Cultural &amp; Academic Exchange",
        when: "Nov 2025",
        where: "Wuhan and Chongqing, China",
        role: "Representative of Hanoi University of Science and Technology",
        photo: { src: "img/red-journey-2025.jpg", w: 1600, h: 1082, alt: "The Vietnamese student delegation holding the study camp banner on the steps of a building in Wuhan", caption: "The delegation in Wuhan, Hubei." },
        paragraphs: [
          "A study camp for Vietnamese students in Wuhan and Chongqing. I was one of the students representing the university, and took part in academic and cultural exchanges with Chinese universities and youth organizations.",
        ],
      },
      {
        id: "kaist-2025",
        title: "KAIST International Summer School for Advanced Undergraduate Students",
        when: "Jul 2025",
        where: "Daejeon, South Korea",
        role: "Fully funded participant",
        photo: { src: "img/kaist-2025.jpg", w: 1600, h: 1386, alt: "Closing slide showing a group photo of the summer school class in a KAIST classroom", caption: "The closing slide, with our class photo." },
        paragraphs: [
          "A summer school at KAIST for undergraduate students from several Asian countries. I completed advanced courses in partial differential equations, stochastic analysis, financial mathematics, algebra and statistics.",
        ],
      },
      {
        id: "chap-canh",
        title: "Chap Canh Bach Khoa",
        when: "2022 – present",
        where: "Hanoi and Mu Cang Chai, Vietnam",
        role: "Scholarship recipient · Volunteer tutor, then coordinator",
        photo: { src: "img/chap-canh.jpg", w: 1600, h: 1067, alt: "Scholarship recipients holding certificates in front of building C1 at Hanoi University of Science and Technology", caption: "Chap Canh Bach Khoa scholarship recipients at Hanoi University of Science and Technology." },
        paragraphs: [
          "Chap Canh Bach Khoa supports students of Hanoi University of Science and Technology with strong academic results who face financial hardship. I received its scholarship for seven semesters.",
          "Alongside the fund, I taught free mathematics classes to more than 50 secondary-school students in Mu Cang Chai, a remote mountainous district of northern Vietnam, and later coordinated the volunteer tutors, schedules and contact with local schools.",
        ],
      },
    ],
  },

  /* ---------- Contact ---------- */
  contact: {
    title: "Thank you for visiting!",
    text: "I am always happy to talk about optimization, dynamical systems or mathematical modelling, whether you have a question, a collaboration idea, or an opportunity to share. Email is the best way to reach me.",
    // Optional visitor map: register at mapmyvisitors.com (or clustrmaps.com),
    // copy the src of their script tag and paste it below.
    visitorMap: { provider: "mapmyvisitors", src: "" },
  },
};
