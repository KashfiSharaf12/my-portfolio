/* =========================================================
   ALL SITE CONTENT LIVES HERE.
   To update the website, edit the lists below and save.
   You never need to touch index.html or app.js for content.
   ========================================================= */
window.SITE = {
  name: "Kashfi Sharaf",
  role: "Lecturer, Civil Engineering · Urban Mobility Researcher",
  email: "kashfir.sharaf@uits.edu.bd",
  location: "Dhaka, Bangladesh",
  photo: "profile.jpg",
  cv: "papers/Kashfi_Sharaf_CV.pdf", // your CV file; leave "" to hide the Download CV button
  formEndpoint: "https://formsubmit.co/ajax/kashfir.sharaf@uits.edu.bd",
  /* Google Apps Script web app URL for website endorsements (see the setup guide). Leave "" to switch it off. */
  endorseSheet: "",

  motto: "Ad Astra Per Aspera",
  headline: "I study how people transport through the megacities, and how they respond to traffic.",
  intro: [
    "I am a Lecturer in Civil Engineering at the University of Information Technology and Sciences (UITS), Dhaka, and a transport researcher who asks why people travel the way they do. My work sits where transport engineering meets psychology: how safety, fear, comfort and confidence shape the choices commuters make every day.",
    "Using Bayesian Belief Networks, econometric models and computer vision (YOLOv8), I study gendered empowerment on the Dhaka MRT, the hidden safety tax women pay to travel, the barriers that keep people from walking and cycling, and pedestrian risk on busy highways. This work has appeared in Transportation Research Part F, in a sole-authored paper, and at three consecutive TRB Annual Meetings.",
    "In the classroom I teach transportation, traffic and environmental engineering and supervise student research and design projects. My goal is to build evidence that makes cities of the Global South safer, fairer and easier to move through."
  ],

  status: [
    { label: "Now", value: "Lecturer, Dept. of Civil Engineering, UITS" },
    { label: "Up next", value: "Oral presentation at ISRC 2026, 28 Dec · TRB 2027 paper" },
    { label: "Latest paper", value: "Transportation Research Part F, 2026" },
    { label: "Based in", value: "Dhaka, Bangladesh" }
  ],

  roles: ["Lecturer in Civil Engineering", "Urban mobility researcher", "Bayesian network modeller", "TRB peer reviewer"],

  keywords: ["Bayesian Belief Networks", "Urban Mobility", "Gendered Empowerment", "Active Transport", "Dhaka MRT", "Traffic Psychology", "YOLOv8", "Econometrics", "Spatial Cognition"],

  links: [
    { label: "LinkedIn", icon: "fab fa-linkedin", url: "https://www.linkedin.com/in/kashfi-sharaf-30a300284" },
    { label: "ResearchGate", icon: "fab fa-researchgate", url: "https://www.researchgate.net/profile/Kashfi-Sharaf" },
    { label: "Google Scholar", icon: "fas fa-graduation-cap", url: "https://scholar.google.com/citations?hl=en&user=fOEB3zUAAAAJ" },
    { label: "ORCID", icon: "fab fa-orcid", url: "https://orcid.org/0009-0004-5665-7471" },
    { label: "alphaXiv", icon: "ax", url: "https://www.alphaxiv.org/@kashfi-sharaf" },
    { label: "UITS profile", icon: "fas fa-university", url: "https://uits.ac.bd/faculty-profile-ce/6" }
  ],

  stats: [
    { value: 1700, suffix: "+", label: "Commuters modelled" },
    { value: 3, suffix: "+", label: "Journal papers" },
    { value: 7, suffix: "+", label: "Conference papers" },
    { value: 3, suffix: "+", label: "Posters presented" }
  ],

  education: [
    {
      degree: "B.Sc. in Civil Engineering",
      school: "Islamic University of Technology (IUT), Bangladesh",
      dates: "Jan 2020 – Jul 2024",
      facts: [["GPA", "3.79 / 4.00"], ["Class rank", "5th of 96"], ["Distinction", "First Class with Honors"]],
      thesis: "Gender Difference in Active Transport Uptake in context of a Developing Megacity",
      thesisPdf: "papers/BSc_Thesis_Gender_Active_Transport.pdf",
      supervisors: "Prof. Dr. Md. Moinul Hossain & Dr. Md. Asif Raihan"
    }
  ],

  /* Standardized test scores. Add GRE etc. as another entry. */
  scores: [
    { test: "IELTS Academic", overall: "8.0", max: 9,
      bands: [["Listening", 8], ["Reading", 8.5], ["Writing", 6.5], ["Speaking", 8]] }
  ],

  interests: [
    { icon: "fas fa-brain", title: "Transport psychology", text: "How perceptions, fear and confidence shape the way commuters choose and use transport." },
    { icon: "fas fa-person-walking", title: "Active transport", text: "Why people do or don't walk and cycle, and which barriers matter most in dense cities." },
    { icon: "fas fa-venus-mars", title: "Gendered mobility", text: "The distinct needs of women travellers and how transit like the Dhaka MRT empowers them." },
    { icon: "fas fa-diagram-project", title: "Bayesian Belief Networks", text: "Probabilistic models that capture how many uncertain factors combine into behaviour." },
    { icon: "fas fa-video", title: "Computer vision for safety", text: "YOLO-based detection of pedestrian behaviour such as jaywalking from traffic video." },
    { icon: "fas fa-water", title: "GIS & flood risk", text: "Integrating rainfall indices into GIS-AHP frameworks to map flood susceptibility." }
  ],

  /* Research in motion: animated explainers (video + poster image in research/) */
  videos: [
    { id: "mrt-empowerment", title: "Who feels empowered on Dhaka's metro?", venue: "Transportation Research Part F · 2026", len: "0:20",
      text: "A Bayesian Belief Network of 14 factors shows what makes Dhaka MRT riders feel psychologically empowered. Frequent metro use boosts empowerment, but women's agency stays bounded, pointing to last-mile solutions and gender-sensitive policy.",
      facts: [["70%", "riders psychologically empowered"], ["94%", "travel by day"]] },
    { id: "invisible-tax", title: "The invisible mobility tax", venue: "TRB Annual Meeting 2027", len: "0:20",
      text: "Unsafe commutes cost students far more than fares. Across 1,000 university students, women reported much lower night safety and a much higher overall life impact than men.",
      facts: [["67.5%", "of women report low night safety (men 37.1%)"], ["42.5%", "of women report high life impact (men 18.5%)"]] },
    { id: "safety-tax", title: "Paying for safety without a fare", venue: "ISRC 2026 · Oral presentation", len: "0:20",
      text: "A framework that follows women from context and exposure to distress, a seven-part Safety Tax Index and, finally, constrained mobility.",
      facts: [["2.76 vs 1.77", "mean safety-tax burden, women vs men"], ["1,000", "public transit commuters"]] },
    { id: "jaywalking", title: "Jaywalking risk through the lens", venue: "TRB Annual Meeting 2026 · with YOLOv8 detection", len: "0:38",
      text: "2,299 real crossings filmed in 4K and analysed with a custom YOLOv8 model. The clip ends with real detection frames from the study and an illustration of how a red alert is triggered.",
      facts: [["66%", "of jaywalking events were risky"], ["1,573", "crossings made in herds"]] },
    { id: "active-transport", title: "What gets Dhaka walking and cycling?", venue: "Journal of EASTS · 2025", len: "0:20",
      text: "Five groups of factors, from socio-economics to safety and culture, explain active transport choices, and point to the interventions people want most.",
      facts: [["54%", "changed routes because they felt unsafe"], ["37%", "want infrastructure development first"]] },
    { id: "sensitivity", title: "Mode choice, cost and commuter well-being", venue: "Transportation Research Record · Under review", len: "0:20",
      text: "From the study of utilitarian and psychological determinants of commuter mode choice in Dhaka. A Bayesian Belief Network sensitivity map links 14 predictors to five psychological outcomes. The strongest links come from ridership type, gender, income and mode choice.",
      facts: [["14", "predictor factors"], ["5", "well-being outcomes"]] },
    { id: "flood", title: "Mapping flood risk across Bangladesh", venue: "ICCEI 2025 · GIS-AHP", len: "0:20",
      text: "Six GIS layers, including the Standardized Precipitation Index, combined with AHP weights into a nationwide flood susceptibility map.",
      facts: [["6", "flood-conditioning layers"], ["SPI", "rainfall variability added"]] },
    { id: "level-crossings", title: "Road safety at railway level crossings", venue: "ICACE 2026 · Systematic review", len: "0:20",
      text: "A PRISMA systematic review that narrows 347 records to 37 studies on challenges, interventions and future directions for Bangladesh.",
      facts: [["347 → 37", "records to included studies"], ["78", "full texts excluded"]] }
  ],

  /* To attach a PDF: copy it into the papers/ folder and set pdf: "papers/file-name.pdf" */
  publications: [
    { kind: "journal", year: 2026, badge: "Under review", venue: "Transportation Research Record: Journal of the Transportation Research Board",
      title: "Understanding How Utilitarian and Psychological Determinants Shape Urban Commuter Mode Choice in Dhaka Using a Bayesian Belief Network Analysis",
      authors: "Kashfi Sharaf",
      summary: "Links utilitarian factors, such as the mode chosen or avoided, cost, distance and income, to psychological outcomes: environmental stress, subjective well-being, time anxiety, psychological distress and energy deficit. Ridership type, gender, income and mode choice move these outcomes the most." },
    { kind: "journal", year: 2026, venue: "Transportation Research Part F: Traffic Psychology and Behaviour",
      title: "Understanding gendered empowerment of MRT commuters in the global south: A Bayesian Belief Network of psychological determinants in Dhaka, Bangladesh",
      authors: "Kashfi Sharaf", doi: "https://doi.org/10.1016/j.trf.2026.103634", pdf: "papers/TRF_2026_Sharaf.pdf", featured: true },
    { kind: "journal", year: 2025, venue: "Journal of the Eastern Asia Society for Transportation Studies",
      title: "Determinants of Active Transport in Emerging Megacities: A Bayesian Belief Network Framework for Sustainable Mobility Solutions",
      authors: "Kashfi Sharaf, E.H. Munmun, M.S.I. Akash, S.N. Wali, M.A. Raihan, M. Hossain", doi: "https://doi.org/10.11175/easts.16.PP4086", pdf: "papers/EASTS_2025_Sharaf.pdf",
      summary: "A BBN of what drives walking and cycling in Dhaka, built to guide sustainable mobility policy in emerging megacities." },
    { kind: "conference", year: 2026, badge: "ISRC 2026 · Oral", venue: "2nd International Student Research Conference (ISRC 2026), DURS, University of Dhaka · 28 December 2026",
      title: "Paying for Safety Without a Fare: A Deep Dive into Gender, Psychological Distress and Constrained Mobility Patterns in Dhaka",
      authors: "Kashfi Sharaf, Taslim, F.A., Momin, N.B.", slides: "talks/ISRC_2026_Paying_for_Safety_slides.pdf", abstract: "talks/ISRC_2026_Paying_for_Safety_abstract.pdf",
      summary: "Builds a Safety Tax Index of the costs commuters pay to feel safe. Across 1,000 Dhaka transit users, women's burden was far higher than men's (2.76 vs 1.77), much of it through perceived risk and psychological distress." },
    { kind: "conference", year: 2026, badge: "ICACE 2026", venue: "8th International Conference on Advances in Civil Engineering (ICACE 2026), CUET, Chattogram · 10–12 December 2026",
      title: "Road Safety at Railway Level Crossings in Bangladesh: Challenges, Interventions, and Future Directions",
      authors: "Sagor, M.R.C., Kashfi Sharaf", pdf: "papers/ICACE_2026_Railway_Level_Crossings.pdf", note: "Accepted for presentation · Paper ID 372",
      summary: "A structured review of railway level crossing safety in Bangladesh, which has more than 3,300 crossings. It links crashes to train speed, gatekeeper performance, road-user violations and poor sight distance, and points to low-cost barriers and IoT and computer-vision gate systems as practical fixes." },
    { kind: "conference", year: 2027, badge: "TRB 2027", venue: "106th Annual Meeting of the Transportation Research Board, Washington, D.C.",
      title: "The Invisible Mobility Tax: A Gender-Centered Bayesian Belief Network of Unsafe University Commutes in Dhaka",
      authors: "Taslim, F.A., Momin, N.B., Kashfi Sharaf, Sharif, R.S., Raihan, M.A.", pdf: "papers/TRB_2027_Invisible_Mobility_Tax.pdf", note: "Recommended for presentation at TRB 2027 · Paper TRBAM-27-04171",
      summary: "1,000 students across four Dhaka universities. 67.5% of women reported low night safety versus 37.1% of men, and 42.5% of women reported a high overall life impact versus 18.5% of men." },
    { kind: "conference", year: 2026, badge: "TRB 2026", venue: "105th Annual Meeting of the Transportation Research Board, Washington, D.C.",
      title: "Jaywalking Risk through the Lens: YOLO-Based Pedestrian Behavior Detection with Probabilistic Risk Modeling",
      authors: "Hassan, M.I.S., Wali, S.N., Kashfi Sharaf, Munmun, E.H., Akash, M.S.I., Hossain, M., Sakib, N.", pdf: "papers/TRB_2026_Jaywalking_Risk.pdf", poster: "TRB_2026",
      summary: "YOLOv8 analysis of 2,299 crossings on a Dhaka highway. 66% of jaywalking events were risky, driven mainly by herd behaviour and closeness to vehicles." },
    { kind: "conference", year: 2025, badge: "EASTS 2025", venue: "16th Eastern Asia Society for Transportation Studies Conference",
      title: "Determinants of Active Transport in Emerging Megacities: A Bayesian Belief Network Framework for Sustainable Mobility Solutions",
      authors: "Kashfi Sharaf, Munmun, E.H., Akash, M.S.I., Wali, S.N., Raihan, M.A., Hossain, M.", pdf: "papers/EASTS_2025_Sharaf.pdf", doi: "https://doi.org/10.11175/easts.16.PP4086" },
    { kind: "conference", year: 2025, badge: "ICCEI 2025", venue: "International Conference on Civil Engineering Research & Innovations, RUET, Rajshahi, 12–14 Dec 2025",
      title: "Assessment of Flood Susceptibility in Bangladesh: Integrating SPI into a GIS-AHP Decision Framework",
      authors: "Prantor, R.M., Mayukh, A.A., Rimi, N.A., Kashfi Sharaf, Fariha, Z., Joy, R.S., Islam, M.S.", pdf: "papers/ICCEI_2025_Flood_Susceptibility.pdf",
      summary: "A nationwide flood susceptibility map of Bangladesh that adds the Standardized Precipitation Index to a GIS-AHP multi-criteria framework." },
    { kind: "conference", year: 2025, badge: "TRB 2025", venue: "104th Annual Meeting of the Transportation Research Board, Washington, D.C.",
      title: "Gender Difference in Active Transport Uptake in the Context of a Developing Megacity",
      authors: "Akash, M.S.I., Kashfi Sharaf, Wali, S.N., Munmun, H., Raihan, M.A., Hossain, M.", pdf: "papers/TRB_2025_Active_Transport.pdf", poster: "TRB_2025" }
  ],

  projects: [
    { cat: "Research", title: "What shapes commuter mode choice in Dhaka", dates: "TRR · Under review",
      text: "A Bayesian Belief Network that weighs utilitarian against psychological determinants of how urban commuters choose their travel mode, with a sensitivity analysis of 14 predictors and five well-being outcomes.",
      tags: ["BBN", "GeNIe", "Mode choice", "Sensitivity analysis"] },
    { cat: "Research", title: "Gendered empowerment of Dhaka MRT commuters", dates: "TRF 2026",
      text: "A Bayesian Belief Network of the psychological determinants of empowerment among women and men riding Dhaka's new metro.",
      tags: ["BBN", "GeNIe", "Survey design"] },
    { cat: "Research", title: "Gender difference in active transport uptake", dates: "Jun 2023 – Jun 2024",
      text: "Undergraduate thesis. Surveyed travellers across Dhaka suburbs and modelled how socio-cultural, personal and infrastructural barriers keep women from walking and cycling.",
      tags: ["BBN", "STATA", "SPSS"], pdf: "papers/BSc_Thesis_Gender_Active_Transport.pdf" },
    { cat: "Research", title: "The invisible mobility tax", dates: "TRB 2027",
      text: "A gender-centred Bayesian Belief Network of unsafe university commutes in Dhaka, and the hidden costs women pay to travel safely.",
      tags: ["BBN", "Gender", "Safety"] },
    { cat: "Computer vision", title: "Jaywalking risk detection", dates: "TRB 2026",
      text: "YOLOv8 detection of pedestrians, vehicles and jaywalking events from traffic video, feeding a probabilistic risk model.",
      tags: ["YOLOv8", "Python", "Risk modelling"] },
    { cat: "GIS", title: "Flood susceptibility mapping of Bangladesh", dates: "ICCEI 2025",
      text: "Integrated the Standardized Precipitation Index into a GIS-AHP multi-criteria framework.",
      tags: ["GIS", "AHP", "SPI"] },
    { cat: "Design", title: "Final Year Design Project: Peaceful Haven", dates: "Nov 2023 – Mar 2024",
      text: "A sustainable housing development for Patuakhali, with an Initial Environmental Examination. A full urban residential development combining geotechnical, environmental, structural and transportation design, with traffic microsimulation and structural layout drawings.",
      tags: ["VISSIM", "CUBE", "SUMO", "AutoCAD"], pdf: "papers/FYDP_Peaceful_Haven_Project.pdf" }
  ],

  /* Footprint map. type: study | talk | work. Coordinates are approximate (city or campus level). */
  footprint: [
    { name: "Dhaka MRT Line 6 corridor", type: "study", lon: 90.372, lat: 23.798, dhaka: true,
      items: ["Gendered empowerment of MRT commuters (TRF 2026)", "Commuter mode choice and well-being (TRR, under review)"] },
    { name: "Dhaka universities", type: "study", lon: 90.355, lat: 23.752, dhaka: true,
      items: ["The invisible mobility tax: 1,000 students across four universities (TRB 2027)", "Safety Tax Index of 1,000 transit users (ISRC 2026)"] },
    { name: "Dhaka suburbs", type: "study", lon: 90.36, lat: 23.88, dhaka: true,
      items: ["Gender difference in active transport uptake (B.Sc. thesis, TRB 2025)", "Determinants of active transport (EASTS 2025)"] },
    { name: "Dhaka highway crossing", type: "study", lon: 90.43, lat: 23.83, dhaka: true,
      items: ["YOLOv8 jaywalking risk detection, 2,299 crossings (TRB 2026)"] },
    { name: "UITS, Baridhara", type: "work", lon: 90.428, lat: 23.801, dhaka: true,
      items: ["Lecturer, Department of Civil Engineering", "Faculty Moderator, UITS Civil Engineering Club", "Interdepartmental Poster Presentation Competition 2026"] },
    { name: "City Bank, Gulshan-1", type: "work", lon: 90.417, lat: 23.781, dhaka: true, items: ["Internship, Jun – Sep 2024"] },
    { name: "Roads and Highways Department, Tejgaon", short: "RHD Tejgaon", type: "work", lon: 90.399, lat: 23.764, dhaka: true, items: ["Industrial training, May – Jun 2023"] },
    { name: "University of Dhaka", type: "talk", lon: 90.393, lat: 23.734, dhaka: true, items: ["Oral presentation, ISRC 2026 (28 Dec)"] },
    { name: "IUT, Gazipur", type: "work", lon: 90.379, lat: 23.948, dhaka: true,
      items: ["B.Sc. in Civil Engineering and thesis research", "Guest Judge, 3-Minute Thesis (Speedolite 2026)"] },
    { name: "CUET, Chattogram", type: "talk", lon: 91.970, lat: 22.462, items: ["ICACE 2026: Road safety at railway level crossings"] },
    { name: "RUET, Rajshahi", type: "talk", lon: 88.628, lat: 24.364, items: ["ICCEI 2025: Flood susceptibility of Bangladesh"] },
    { name: "Patuakhali", type: "study", lon: 90.33, lat: 22.36, items: ["Final Year Design Project: Peaceful Haven housing development"] }
  ],
  footprintAbroad: [
    ["Washington, D.C., USA", "TRB Annual Meeting 2025, 2026 and 2027 · TRB peer reviewer"],
    ["Nationwide", "Flood susceptibility mapping and railway level crossing review cover all of Bangladesh"]
  ],

  /* Add image: "folder/file.jpg" to any role to show a photo beside it */
  experience: [
    { cat: "Teaching", role: "Lecturer, Department of Civil Engineering", org: "University of Information Technology & Sciences (UITS)", dates: "Jan 2025 – Present", logo: "experience/logos/uits.jpg",
      meta: "Full-time · Dhaka, Bangladesh · On-site",
      points: ["Deliver lectures and prepare course materials for Civil Engineering subjects, covering both theory and practice: Transportation & Traffic Engineering, Wastewater & Sanitation Engineering, Pollution Management, Fluid Mechanics, Geotechnical Engineering Lab I and Transportation Engineering Lab II.",
        "Design and update course outlines, set assignments, and assess students through exams, projects and assignments with constructive feedback.",
        "Supervise final year projects and theses, offering mentorship and academic guidance.",
        "Conduct and publish research, contribute to curriculum reviews and faculty committees, and collaborate with colleagues on academic initiatives."] },
    { cat: "Research", role: "Peer Reviewer", org: "Transportation Research Board (TRB)", dates: "Aug 2025 – Aug 2026", logo: "experience/logos/trb.jpg",
      meta: "Seasonal · Washington, D.C., USA · Remote",
      points: ["Peer-reviewed papers for the 105th TRB Annual Meeting, helping evaluate and select high-quality transportation research."] },
    { cat: "Service", role: "Faculty Moderator", org: "UITS Civil Engineering Club (UCEC)", dates: "Feb 2025 – Aug 2026", logo: "experience/logos/uits.jpg",
      meta: "Dhaka, Bangladesh · On-site", image: "experience/ucec_moderator.jpg",
      points: ["Supervised club members in all their activities and initiatives.", "In-house Program Coordinator for Civil Day 2025.", "Judge for the Central Debate Tournament of the UITS Debating Society."] },
    { cat: "Service", role: "Guest Judge, 3-Minute Thesis Competition", org: "IUT ITE Student Chapter (Speedolite 2026)", dates: "Aug 2026", logo: "experience/logos/iut.jpg",
      meta: "Contract · Gazipur, Bangladesh · On-site", image: "experience/3mt_guest_judge.jpg",
      points: ["Evaluated students' research presentations, communication skills and ability to explain complex engineering ideas with clarity and impact.", "The competition challenges students to convey the essence, significance and impact of their research in just three minutes."] },
    { cat: "Research", role: "Undergraduate Thesis Researcher", org: "Islamic University of Technology (IUT)", dates: "Jun 2023 – Jun 2024", logo: "experience/logos/iut.jpg",
      meta: "Gazipur, Bangladesh",
      points: ["Investigated gender differences in active transport uptake across diverse Dhaka suburbs.", "Applied survey analysis and BBN modelling to socio-cultural, personal and infrastructural barriers."] },
    { cat: "Industry", role: "Sustainable Finance Intern", org: "City Bank PLC", dates: "Jun 2024 – Sep 2024", logo: "experience/logos/citybank.jpg",
      meta: "Internship · Gulshan-1 Head Office, Dhaka · On-site", image: "experience/citybank_sustainable_finance.jpg",
      points: ["Researched and analysed sustainable finance trends and ESG factors.", "Supported the evaluation and monitoring of green finance projects.", "Assisted in ESG reporting and compliance with sustainability policies.", "Contributed to developing new sustainable finance products and services."] },
    { cat: "Industry", role: "Industrial Training", org: "Roads and Highways Department (RHD), Bangladesh", dates: "May 2023 – Jun 2023", logo: "experience/logos/rhd.jpg",
      meta: "15-day program · Tejgaon, Dhaka · On-site",
      points: ["A 15-day industrial training program (CEE 4790) for IUT third-year students, rotating through RHD's design, construction and maintenance sections.", "Worked on real-life projects and learned from experienced engineers and technicians."] }
  ],

  /* Skill levels: 3 = Advanced, 2 = Intermediate, 1 = Basic, 0 = no rating shown */
  skills: [
    { group: "Modelling & statistics", items: [["GeNIe", "Bayesian networks: structure learning, inference, scenarios", 3], ["STATA", "Econometrics, regression, marginal effects", 3], ["SPSS", "Descriptive and inferential tests", 3], ["Python", "Data cleaning and analysis", 2]] },
    { group: "Computer vision & GIS", items: [["YOLOv8", "Detection of pedestrians, vehicles, jaywalking", 2], ["QGIS", "Spatial analysis and mapping", 2]] },
    { group: "Traffic simulation", items: [["VISSIM", "Microsimulation", 2], ["CUBE", "Network modelling", 2], ["SUMO", "Open-source simulation", 2]] },
    { group: "Design & office", items: [["AutoCAD", "Structural and spatial drawings", 2], ["MS Office", "Word, Excel, PowerPoint", 0]] }
  ],

  leadership: [
    { cat: "Faculty", role: "PSAC Member", org: "UITS", dates: "Apr 2025 – Present", text: "Support BAETE accreditation and continuous curriculum improvement." },
    { cat: "Events", role: "Head of Registration", org: "CENNOVATION 2024, Bangladesh's largest civil engineering festival", dates: "2024", text: "Organised workshops and national competitions for 100+ participants." },
    { cat: "Student chapter", role: "Head of Content Marketing", org: "ACI IUT Student Chapter", dates: "2021 – 2024", text: "Led content, mentored juniors and hosted the flagship events Admixture 2.0 and 3.0." },
    { cat: "Work", role: "Operations Manager (part time)", org: "Student Operations", dates: "2022 – 2023", text: "" }
  ],

  /* Endorsements: short excerpts from recommendation letters. No contact details are shown. */
  endorsements: [
    { name: "Prof. Md. Moinul Hossain, Ph.D.", initials: "MH", title: "Professor, Department of Civil and Environmental Engineering, Islamic University of Technology (IUT)",
      relation: "Undergraduate thesis supervisor and research collaborator",
      quote: "Her individual contribution to the Bayesian modeling was particularly impressive. She demonstrated the patience to work through demanding analytical tasks and the intellectual curiosity to investigate the meaning behind her results.",
      extra: "On her sole-authored paper in Transportation Research Part F: “This sole-authored publication represents an important milestone in her development as a researcher.”" },
    { name: "Prof. Dr. Shakil Mohammad Rifaat", initials: "SR", title: "Professor and Head, Department of Civil and Environmental Engineering, Islamic University of Technology (IUT)",
      relation: "Head of her undergraduate department",
      quote: "Her research accomplishments demonstrate a clear direction in transportation engineering, particularly in sustainable mobility, travel behavior, pedestrian safety, and quantitative transportation analysis.",
      extra: "“What I find particularly encouraging about Ms. Sharaf is the continuity of her academic development.”" },
    { name: "Prof. Dr. Engr. Md. Rashidul Hasan", initials: "RH", title: "Dean, Faculty of Science and Engineering, University of Information Technology and Sciences (UITS)",
      relation: "Faculty dean and collaborator on research and accreditation work",
      quote: "Among the early-career academics I have worked with, Ms. Sharaf stands out for her focused research interests, analytical approach, and commitment to scholarly development.",
      extra: "“I have observed Ms. Sharaf approach complex tasks systematically, respond thoughtfully to technical feedback, and communicate her reasoning clearly.”" },
    { name: "Mohammed Minhazur Rahman", initials: "MR", title: "EVP and Head of Corporate Credit Risk, City Bank PLC",
      relation: "Mentor · Credit Risk Management Division, City Bank PLC", src: "Recommendation from her internship at City Bank PLC",
      quote: "Her punctuality, attention to detail and the quality of work has made real impact and we truly appreciated having her as a part of Sustainable Finance Team, here at City Bank." }
  ],

  awards: [
    ["Bachelor's Degree with Honors", "First Class Honors at IUT: CGPA 3.79 out of 4.00, 5th of 96"],
    ["General Scholarship (H.S.C.)", "Higher secondary merit, Rajuk Uttara Model College"]
  ],

  /* Professional life accolades: announcement graphics */
  accolades: [
    { title: "New published research", sub: "Understanding gendered empowerment of MRT commuters in the global south", where: "Transportation Research Part F: Traffic Psychology and Behaviour", date: "2026",
      image: "accolades/trf2026.jpg", thumb: "accolades/trf2026_thumb.jpg", link: "#publications" },
    { title: "Paper recommended for presentation at TRB 2027", sub: "The Invisible Mobility Tax: A Gender-Centered Bayesian Belief Network of Unsafe University Commutes in Dhaka", where: "Transportation Research Board Annual Meeting 2027 · more than 6,800 papers were submitted", date: "2027",
      image: "accolades/trb2027.jpg", thumb: "accolades/trb2027_thumb.jpg", link: "#publications" },
    { title: "Paper accepted at ICACE 2026", sub: "Road Safety at Railway Level Crossings in Bangladesh: Challenges, Interventions, and Future Directions", where: "8th International Conference on Advances in Civil Engineering, CUET, Chattogram · Co-author", date: "Dec 2026",
      image: "accolades/icace2026.jpg", thumb: "accolades/icace2026_thumb.jpg", link: "#publications" },
    { title: "Abstract accepted for oral presentation at ISRC 2026", sub: "Paying for Safety Without a Fare", where: "2nd International Student Research Conference, Dhaka University Research Society (DURS) · Presenting author", date: "28 Dec 2026",
      image: "accolades/isrc2026.jpg", thumb: "accolades/isrc2026_thumb.jpg", link: "#posters" }
  ],

  /* Posters: image = full-resolution picture, thumb = small preview */
  posters: [
    { id: "TRB_2026", title: "Jaywalking Risk through the Lens: YOLO Based Pedestrian Behaviour Detection with Probabilistic Risk Modelling",
      event: "105th Annual Meeting, Transportation Research Board (TRB), Washington, D.C.", year: "2026",
      details: [["Presentation", "TRBAM-26-03899"], ["Session", "Pedestrian Research Roundup (Event 3025)"], ["Committee", "Safety, Human Factors, Pedestrians, Bicycles (ACD00)"]],
      authors: "Hassan, M.I.S., Wali, S.N., Kashfi Sharaf, Munmun, E.H., Akash, M.S.I., Sakib, N., Hossain, M.",
      image: "posters/TRB_2026_Jaywalking_poster.jpg", thumb: "posters/TRB_2026_Jaywalking_poster_thumb.jpg", pdf: "papers/TRB_2026_Jaywalking_Risk.pdf" },
    { id: "TRB_2025", title: "Gender Difference in Active Transport Uptake in the Context of a Developing Megacity",
      event: "104th Annual Meeting, Transportation Research Board (TRB), Washington, D.C.", year: "2025",
      details: [["Presentation", "TRBAM-25-05683"], ["Session", "Mainstreaming Gendered Travel in a Non-Automobile World (Event 2164)"], ["Board", "A191"]],
      authors: "Akash, M.S.I., Kashfi Sharaf, Wali, S.N., Munmun, E.H., Raihan, M.A., Hossain, M.",
      image: "posters/TRB_2025_Active_Transport_poster.jpg", thumb: "posters/TRB_2025_Active_Transport_poster_thumb.jpg", pdf: "papers/TRB_2025_Active_Transport.pdf" },
    { id: "N2", title: "N2 Corridor Under Scrutiny: Black-Spot Analysis and Road Safety Assessment of the Dhaka–Sylhet Highway",
      event: "Interdepartmental Poster Presentation Competition 2026, ACI UITS Student Chapter & Dept. of Civil Engineering, UITS", year: "2026",
      details: [["Result", "Special mention"], ["Team", "Team Vision Zero (Tanvir Hossain, Moon Babu)"], ["My role", "Faculty advisor"]],
      authors: "Tanvir Hossain, Moon Babu · Advisor: Kashfi Sharaf",
      image: "posters/N2_Corridor_poster.jpg", thumb: "posters/N2_Corridor_poster_thumb.jpg" }
  ],

  /* Gallery: edit "caption" to change the text under each photo. "cat" sets the filter tab.
     Photos with pin: true always come first; the rest shuffle on every visit. */
  gallery: [
    { cat: "Campus life", caption: "Sports managers with Batch Arundipto 41", image: "gallery/photo_01.jpg", thumb: "gallery/photo_01_thumb.jpg" },
    { cat: "Research", caption: "Thesis defense day with my supervisor, Moinul Hossain Sir", image: "gallery/photo_02.jpg", thumb: "gallery/photo_02_thumb.jpg" },
    { cat: "Milestones", caption: "Convocation day as an undergrad at IUT", image: "gallery/photo_03.jpg", thumb: "gallery/photo_03_thumb.jpg", pin: true },
    { cat: "Events", caption: "Working as a volunteer at CENNOVATION 2023", image: "gallery/photo_04.jpg", thumb: "gallery/photo_04_thumb.jpg" },
    { cat: "Guest judge", caption: "Announced as a guest judge for Speedolite 2026 by ITE IUT Student Chapter", image: "gallery/photo_05.jpg", thumb: "gallery/photo_05_thumb.jpg", pin: true },
    { cat: "Guest judge", caption: "Received my first-ever professional honorary crest for serving as a judge at Speedolite, hosted by ITE IUT Student Chapter", image: "gallery/photo_06.jpg", thumb: "gallery/photo_06_thumb.jpg", pin: true },
    { cat: "Research", caption: "Presenting research on active transport at my thesis pre-defense", image: "gallery/photo_07.jpg", thumb: "gallery/photo_07_thumb.jpg" },
    { cat: "Guest judge", caption: "Judging the Speedolite event hosted by ITE IUT Student Chapter", image: "gallery/photo_08.jpg", thumb: "gallery/photo_08_thumb.jpg" },
    { cat: "Campus life", caption: "My university life would be incomplete without my friends, who encouraged, inspired and motivated me every semester and beyond", image: "gallery/photo_09.jpg", thumb: "gallery/photo_09_thumb.jpg" },
    { cat: "Research", caption: "My last presentation of undergrad life, showcasing our Final Year Design Project", image: "gallery/photo_10.jpg", thumb: "gallery/photo_10_thumb.jpg" },
    { cat: "Research", caption: "Presenting the Bayesian Belief Network methodology at my final thesis defense", image: "gallery/photo_11.jpg", thumb: "gallery/photo_11_thumb.jpg" },
    { cat: "Guest judge", caption: "On the judge panel", image: "gallery/photo_12.jpg", thumb: "gallery/photo_12_thumb.jpg" },
    { cat: "Guest judge", caption: "Prize Giving Ceremony of Speedolite 2026", image: "gallery/photo_13.jpg", thumb: "gallery/photo_13_thumb.jpg" },
    { cat: "Family & friends", caption: "Without my parents, I wouldn't be where I am today", image: "gallery/photo_14.jpg", thumb: "gallery/photo_14_thumb.jpg", pin: true },
    { cat: "Milestones", caption: "Holding my thesis book at IUT", image: "gallery/photo_15.jpg", thumb: "gallery/photo_15_thumb.jpg" },
    { cat: "Events", caption: "Organizing team at CENNOVATION 2024", image: "gallery/photo_16.jpg", thumb: "gallery/photo_16_thumb.jpg" },
    { cat: "Milestones", caption: "Attended the 4th UITS Convocation as a faculty member, a memorable milestone in my academic career", image: "gallery/photo_17.jpg", thumb: "gallery/photo_17_thumb.jpg", pin: true },
    { cat: "Campus life", caption: "Holding the Champions trophy with my cricket team, our first-ever tournament win", image: "gallery/photo_18.jpg", thumb: "gallery/photo_18_thumb.jpg" },
    { cat: "Family & friends", caption: "With my sister, who has been the backbone of my every decision, success and my ultimate inspiration", image: "gallery/photo_19.jpg", thumb: "gallery/photo_19_thumb.jpg" },
    { cat: "Family & friends", caption: "My school friends shaped my early years, and to this day they continue to motivate me to become a better individual", image: "gallery/photo_20.jpg", thumb: "gallery/photo_20_thumb.jpg" }
  ],

  /* Oral presentations */
  talks: [
    { title: "Paying for Safety Without a Fare: A Deep Dive into Gender, Psychological Distress and Constrained Mobility Patterns in Dhaka",
      event: "2nd International Student Research Conference (ISRC 2026), DURS, University of Dhaka", date: "28 December 2026",
      track: "Engineering, Architecture and Applied Sciences", id: "ISRC-2026-498",
      cover: "talks/ISRC_2026_cover.jpg", slides: "talks/ISRC_2026_Paying_for_Safety_slides.pdf", abstract: "talks/ISRC_2026_Paying_for_Safety_abstract.pdf" }
  ],

  /* Certificates: image = picture of the certificate, pdf = original file */
  certificates: [
    { title: "PTV Vissim & Viswalk: Academic Exercises", issuer: "PTV Group", date: "Feb 2024", cat: "Software",
      image: "certificates/PTV_Vissim.jpg", thumb: "certificates/PTV_Vissim_thumb.jpg", pdf: "certificates/PTV_Vissim_Certificate.pdf" },
    { title: "Industrial Training Program (15 days)", issuer: "Roads & Highways Department, Govt. of Bangladesh", date: "May – Jun 2023", cat: "Training",
      image: "certificates/RHD_Industrial_Training.jpg", thumb: "certificates/RHD_Industrial_Training_thumb.jpg", pdf: "certificates/RHD_Industrial_Training_Certificate.pdf" },
    { title: "Internship, Sustainable Finance Unit", issuer: "City Bank PLC", date: "Jun – Sep 2024", cat: "Internship",
      image: "certificates/City_Bank_Internship.jpg", thumb: "certificates/City_Bank_Internship_thumb.jpg", pdf: "certificates/City_Bank_Internship_Certificate.pdf" }
  ],

  memberships: [
    ["Student Member", "Institute of Transportation Engineers (ITE)"],
    ["Student Member", "American Concrete Institute (ACI)"],
    ["Head of Content Marketing", "ACI IUT Student Chapter · Jul 2023 – Jul 2024 · 1 yr 1 mo"],
    ["Secretary, Content Marketing", "ACI IUT Student Chapter · Apr 2022 – Dec 2022 · 9 mos"],
    ["Junior Executive, Content Marketing", "ACI IUT Student Chapter · Nov 2021 – Feb 2022 · 4 mos"]
  ]
};
