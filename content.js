/* ==========================================================================
   content.js: everything written on the website lives in this file.

   Edit any text below, save, and reload the page.
   Strings may contain a little HTML:
     <b>bold</b>     <a href='https://...'>link</a>
     <mark>highlight</mark>     <span class='hl'>highlight</span>
   Lists are shown in the order written here (newest first).
   ========================================================================== */

window.SITE = {
  meta: {
    lastUpdated: "December 2026",
  },

  /* Homepage sections listed here are hidden (their content below is kept).
     Section ids, in page order: about, news, setbacks, education, research,
     publications, contact on the homepage; experience, skills, academic,
     honors, languages, volunteering on the CV page (cv/), with the
     numbers in about.glance.
     The homepage shows short versions of research and publications;
     the full pages (research/, publications/) are drawn by
     assets/js/research.js from `home.themes` and `research.items`. */
  hiddenSections: ["news", "setbacks", "interests"],

  // Optional custom headings for sections, by id
  sectionTitles: { experience: "Research Experience" },

  // Menu items that open another page instead of scrolling the homepage
  navLinks: [
    { text: "Research", url: "research/" },
    { text: "Publications", url: "publications/" },
    { text: "Notes", url: "notes/" },
    { text: "Activities", url: "activities/" },
    { text: "CV", url: "cv/" },
  ],

  /* ---------- Left sidebar ---------- */
  profile: {
    name: "Hai Canh LE",
    initials: "HCL", // shown until a photo exists at the path below
    photo: "assets/img/avatar.jpg", // a square photo
    subtitle: "Applied Mathematics",
    affiliation: [
      "Research Assistant · <a href='https://cei.vinuni.edu.vn/' target='_blank' rel='noopener'>COSMOS Lab</a>, <a href='https://vinuni.edu.vn' target='_blank' rel='noopener'>VinUniversity</a>",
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

  /* ---------- Research page ----------
     One short paragraph per direction; papers lists slugs from research.items. */
  home: {
    themes: [
      {
        title: "Algorithms for variational inequalities",
        id: "variational-inequalities", // research/#<id>
        figure: "vi",
        short: "Projection-type methods with inertial terms and self-adaptive step sizes, their convergence proofs, and applications to traffic and electricity. With Thuy Thu Thi NGUYEN.",
        text: "With Thuy Thu Thi NGUYEN at Hanoi University of Science and Technology, I work on projection-type methods for variational inequalities, with inertial terms and self-adaptive step sizes. We prove convergence and test the methods numerically. One paper treats split variational inequalities, with an application to traffic network equilibrium. Two further papers, both submitted, drop the monotonicity assumption, with applications to demand-side management and to an electricity market.",
        papers: ["split-vi-traffic", "golden-ratio-extragradient", "hierarchical-vi-golden-tseng"],
      },
      {
        title: "Fishery dynamics",
        id: "fishery-dynamics",
        figure: "fishery",
        short: "An open-access fishery in which the price rises as fish become scarce: stability, maximum sustainable yield and Hopf bifurcations, with and without a marine reserve. With Ali Moussaoui.",
        text: "With Ali Moussaoui at the COSMOS Lab, I study an open-access fishery model in which the price of fish rises as the stock becomes scarce, with and without a marine reserve: its equilibria and their stability, the maximum sustainable yield, and the Hopf bifurcations at which the steady state gives way to oscillations.",
        papers: ["fishery-msy-hopf"],
      },
    ],
  },

  /* ---------- 01 About ---------- */
  about: {
    paragraphs: [
      "I work on optimization and nonlinear dynamical systems. I graduated in 2026 from <a href='https://hust.edu.vn' target='_blank' rel='noopener'>Hanoi University of Science and Technology</a> with a B.Sc. in Mathematics and Informatics, as valedictorian of the <a href='https://fami.hust.edu.vn/en/' target='_blank' rel='noopener'>Faculty of Mathematics and Informatics</a>.",
      "I am a Research Assistant at the <a href='https://cei.vinuni.edu.vn/' target='_blank' rel='noopener'>COSMOS Lab</a>, <a href='https://vinuni.edu.vn' target='_blank' rel='noopener'>VinUniversity</a>, where I study the stability and Hopf bifurcations of fishery models with <span class='hl'>Prof. Ali Moussaoui</span>. At Hanoi University of Science and Technology, I continue to work on algorithms for variational inequalities with <span class='hl'>Assoc. Prof. Thuy Thu Thi NGUYEN</span>.",
      "I am looking for a research-oriented Master's programme in applied mathematics, as a step towards a PhD.",
    ],
    glance: [
      { value: "3.89<small>/4</small>", label: "CGPA" },
      { value: "1st<small>/166</small>", label: "In programme · Valedictorian" },
      { value: "03", label: "Papers · 1 published" },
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
      { date: "Sep 2026", key: true, text: "Joined the <b><a href='https://cei.vinuni.edu.vn/' target='_blank' rel='noopener'>COSMOS Lab</a>, VinUniversity</b> as a Research Assistant, working with Prof. Ali Moussaoui on fishery models with rarity-dependent prices." },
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
        slug: "fishery-msy-hopf",
        status: "preparation",
        authors: "Hai Canh LE, supervised by Ali Moussaoui",
        where: "Manuscript in preparation, COSMOS Lab, VinUniversity",
        title: "Maximum Sustainable Yield and Hopf Bifurcation for a Fishery with a Rarity-Dependent Price and a Marine Reserve",
        people: "<b>Hai Canh LE</b> · supervised by Prof. Ali Moussaoui",
        venue: "<a href='https://cei.vinuni.edu.vn/' target='_blank' rel='noopener'>COSMOS Lab</a>, VinUniversity · since Sep 2026",
        keywords: ["Fishery models", "Hopf bifurcation", "Marine protected area", "Maximum sustainable yield"],
        tags: [{ text: "In preparation", tone: "coral" }],
        links: [{ text: "manuscript coming soon" }],
        bullets: [
          "Extended a model suggested by my supervisor to study how prices that rise with scarcity affect open-access fisheries, with and without marine reserves.",
          "Proved the stability and bifurcation results using dynamical systems theory.",
          "Ran the numerical simulations and drafted the manuscript.",
        ],
        diagram: "fishery",
      },
      {
        year: 2026,
        slug: "golden-ratio-extragradient",
        thumb: "load",
        summary: "A projection method with adaptive step sizes for variational inequalities without monotonicity. Applied to electricity demand-side management.",
        status: "submitted",
        authors: "Thuy Thu Thi NGUYEN and Hai Canh LE",
        where: "<b>Submitted</b> to <i>Optimization</i>, 2026",
        title: "A Relaxed Golden-Ratio Extragradient Method for Variational Inequalities Beyond Monotonicity",
        people: "Thuy Thu Thi NGUYEN · <b>Hai Canh LE</b>",
        venue: "Submitted to <i>Optimization</i> (Taylor &amp; Francis) · Hanoi University of Science and Technology",
        keywords: ["Variational inequality", "Projection methods", "Non-monotone operators"],
        msc: "49J40 · 47J20 · 65K15 · 47J25 · 90C33",
        tags: [{ text: "Submitted · Optimization", tone: "coral" }],
        links: [],
        bullets: [
          "Co-developed, with my supervisor, a projection method with adaptive step sizes for variational inequalities without monotonicity assumptions, together with its convergence proofs.",
          "Carried out the numerical experiments and the application to demand-side management.",
        ],
        diagram: "golden",
      },
      {
        // Not public yet: title, authors, status and the application example only
        // (no abstract, algorithm or convergence details).
        year: 2026,
        slug: "hierarchical-vi-golden-tseng",
        thumb: "market",
        summary: "A strongly convergent algorithm for variational inequalities without monotonicity assumptions. Applied to dispatch selection in a Nash–Cournot electricity market.",
        status: "submitted",
        authors: "Thuy Thu Thi NGUYEN and Hai Canh LE",
        where: "<b>Submitted</b> to <i>Journal of Applied Mathematics and Computing</i>, 2026",
        title: "Strongly Convergent Relaxed Golden-Ratio Algorithm with Adaptive Step Sizes for Nonmonotone Variational Inequalities",
        links: [],
        bullets: [
          "Co-developed, with my supervisor, a strongly convergent algorithm for variational inequalities without monotonicity assumptions.",
          "Carried out the numerical experiments and the application to dispatch selection in a Nash–Cournot electricity market.",
        ],
        diagram: "cournot",
        diagramTitle: "Application: a Nash–Cournot electricity market",
        // Application text: $...$ and $$...$$ are rendered with KaTeX.
        application: [
          "<b>Market.</b> $N$ generating companies compete in a Nash–Cournot electricity market. Company $i$ chooses its output $q_i\\in[\\ell_i,u_i]$. With total output $Q=\\sum_i q_i$, every company is paid the price $P(Q)=\\alpha-\\beta Q$, and company $i$ has cost $c_i(q_i)=a_iq_i-\\tfrac12 b_iq_i^2$, so its profit is $\\pi_i(q)=q_i\\,P(Q)-c_i(q_i)$.",
          "<b>Equilibrium as a variational inequality.</b> With $C=\\prod_i[\\ell_i,u_i]$, a Nash equilibrium is a point $q^*\\in C$ such that $$\\langle F(q^*),\\,q-q^*\\rangle\\ge 0\\quad\\text{for all } q\\in C,$$ where $$F_i(q)=-\\frac{\\partial\\pi_i}{\\partial q_i}(q)=\\beta Q+(\\beta-b_i)\\,q_i+a_i-\\alpha.$$ If $b_i\\le\\beta$ for every $i$, then $F$ is monotone. If the marginal cost of some company falls faster than the price ($b_i>\\beta$), then $F$ is not monotone: the set $\\mathcal S^P$ of equilibria can be nonconvex, and it can be larger than the set $\\mathcal S^D$ of Minty equilibria, the points $q^*\\in C$ with $\\langle F(q),\\,q-q^*\\rangle\\ge0$ for all $q\\in C$. The set $\\mathcal S^D$ is always closed and convex.",
          "<b>Choosing one equilibrium.</b> A regulator selects, among the Minty equilibria, the dispatch closest to a reference dispatch $q^{\\mathrm{ref}}$ after a penalty $\\gamma\\ge0$ on the emission rates $e$: $$\\min_{q\\in\\mathcal S^D}\\ \\tfrac12\\|q-q^{\\mathrm{ref}}\\|^2+\\gamma\\,\\langle e,q\\rangle.$$ Its solution is $$p^\\dagger=P_{\\mathcal S^D}\\big(q^{\\mathrm{ref}}-\\gamma e\\big).$$ This is an optimization problem over the solution set of a variational inequality, and $\\mathcal S^D$ is not known in advance.",
        ],
      },
      {
        year: 2026,
        slug: "split-vi-traffic",
        thumb: "traffic",
        summary: "An algorithm for split variational inequalities that adapts its own step sizes, so it needs no Lipschitz constant or operator norm. Applied to a time-dependent traffic network joining two cities.",
        status: "published",
        authors: "Hai Canh LE",
        where: "<i>Thang Long Journal of Science: Mathematics and Mathematical Sciences</i> 5(2), 51–82, 2026",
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
        bullets: [
          "Designed an algorithm that combines Tseng's splitting with inertia and self-adaptive step sizes, following a direction suggested by my thesis supervisor. It needs no Lipschitz constant or operator norm.",
          "Proved strong convergence to the minimum-norm solution for monotone, Lipschitz continuous operators, without assuming co-coercivity.",
          "Modelled a time-dependent two-city traffic network as a split variational inequality.",
          "Implemented the method and compared it with existing algorithms; it needed fewer iterations and less CPU time on the tested examples.",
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
  // points: bullet list under an entry
  experience: [
    {
      group: "Research",
      items: [
        {
          when: "Sep 2026 – Present",
          title: "Research Assistant",
          org: "<a href='https://cei.vinuni.edu.vn/' target='_blank' rel='noopener'>COSMOS Lab</a>, Center for Environmental Intelligence, VinUniversity · Hanoi, Vietnam",
          desc: "Bioeconomic fishery model, supervised by Prof. Ali Moussaoui.",
          points: [
            "Extending a fishery model with scarcity-driven prices and marine reserves, and analysing its global stability and Hopf bifurcation.",
            "Running simulations to identify harvesting costs and reserve sizes that achieve maximum sustainable yield or prevent oscillations.",
          ],
        },
        {
          when: "Feb 2025 – Aug 2026",
          title: "Student Researcher",
          org: "<a href='https://fami.hust.edu.vn/en/' target='_blank' rel='noopener'>Faculty of Mathematics and Informatics</a>, Hanoi University of Science and Technology · Hanoi, Vietnam",
          desc: "Variational inequalities, supervised by Assoc. Prof. Thuy Thu Thi NGUYEN. The collaboration has continued since graduation. I carried out the numerical experiments for all the projects.",
          points: [
            "Line-search-free projection method for nonmonotone variational inequalities (manuscript in preparation): proposed the idea, co-developed the algorithm, and proved its strong convergence with my supervisor.",
            "<a href='research/golden-ratio-extragradient/'>Relaxed golden-ratio extragradient method</a>: co-developed a projection method with adaptive step sizes for problems without monotonicity, and applied it to demand-side management.",
            "<a href='research/hierarchical-vi-golden-tseng/'>Strongly convergent golden-ratio method</a>: co-developed the algorithm and applied it to dispatch selection in a Nash–Cournot electricity market.",
            "<a href='research/split-vi-traffic/'>Split variational inequalities</a> (bachelor thesis): designed a self-adaptive inertial Tseng-type algorithm, proved its strong convergence, and applied it to a time-dependent two-city traffic network.",
          ],
        },
      ],
    },
  ],

  /* ---------- Conferences and programmes (CV page) ---------- */
  academic: [
    { when: "Jul 2026", title: "Summer School on Optimization and Decision Theory", org: "Vietnam Institute for Advanced Study in Mathematics · Quy Nhon, Vietnam", desc: "Lectures by Prof. Patrick L. Combettes on Krasnosel'skii–Mann iterations and their convergence rates, and by Khai T. Nguyen on control theory." },
    { when: "May 2026", title: "43rd Student Research Conference", org: "Hanoi University of Science and Technology · Hanoi, Vietnam", desc: "Oral presentation of my research on a self-adaptive inertial algorithm for split variational inequalities, with an application to traffic-network equilibrium." },
    { when: "Nov 2025", title: "“Red Journey” Vietnam–China Youth Cultural &amp; Academic Exchange", org: "Wuhan and Chongqing, China", desc: "Represented Hanoi University of Science and Technology on a visit to Wuhan University of Technology and Chongqing University." },
    { when: "Jul 2025", title: "Fifth International Summer School for Advanced Undergraduate Students", org: "KAIST · Daejeon, South Korea", desc: "Fully funded participant. Courses in partial differential equations, stochastic analysis, financial mathematics, algebra and statistics." },
  ],

  /* ---------- Volunteering (CV page) ---------- */
  volunteering: [
    {
      when: "2023 – Present",
      title: "Volunteer Tutor and Tutoring Programme Coordinator",
      org: "Chap Canh Bach Khoa Community, CC Foundation · Mu Cang Chai, Vietnam",
      points: [
        "Tutor (2023–present): teach free mathematics classes to more than 50 secondary-school students in Mu Cang Chai, a remote mountainous area of northern Vietnam.",
        "Coordinator (2024–2025): organised volunteer tutors, schedules and communication with local schools.",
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
  // Same four groups as the CV (EM_2027/CV_MATHSDISC_Europass.typ).
  skills: [
    { group: "Optimization", items: ["Convex optimization (KKT conditions, quadratic programming)", "Variational inequalities and monotone operators", "Projection, extragradient and proximal-point methods", "Nash equilibrium problems"] },
    { group: "Modelling &amp; Simulation", items: ["ODE models in bioeconomics", "Stability and Hopf bifurcation analysis", "Equilibrium models for traffic, smart grids and electricity markets", "Numerical simulation"] },
    { group: "Machine Learning &amp; Data Science", items: ["Linear and logistic regression", "SVM", "Tree-based methods", "k-means", "PCA", "Model validation", "Time series analysis", "Data visualisation"] },
    { group: "Programming", items: ["Python (NumPy, SciPy, pandas, scikit-learn, Matplotlib, Jupyter)", "MATLAB", "C/C++", "Git", "LaTeX"] },
  ],

  /* ---------- Languages ---------- */
  languages: [
    { name: "Vietnamese", level: "Native" },
    { name: "English", level: "IELTS Academic 6.5 (2026)" },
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
      { slug: "vi-residual-error-bounds", series: "optimization", group: "theory", part: 4, title: "Residuals and Error Bounds", date: "Dec 2026", summary: "The natural residual, when it bounds the distance to the solution set, and how conditioning enters the bound." },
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
