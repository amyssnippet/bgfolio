// All site content lives here. Edit this file to change what the site says.

export const profile = {
  name: "Bhagyashree Gaikwad",
  intro:
    "I teach engineering physics and quantum computing in Mumbai, and research wearables that detect stress and help the body settle.",
  location: "Mumbai, Maharashtra, India",
  phone: "+91 77569 39633",
  emails: [
    { label: "Email", address: "bhagyashreegaikwad633@gmail.com" },
    { label: "PhD email", address: "bhagyashree.gaikwad.physics@gmail.com" },
  ],
  profiles: [
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/bhagyashree-gaikwad-56b14b336",
    },
    {
      label: "ORCID",
      href: "https://orcid.org/0009-0006-3224-3850",
    },
    // Add Google Scholar here once the profile URL is confirmed.
  ],
};

export const about = [
  "I am a physics researcher and SET-qualified assistant professor with about nine years of teaching behind me, around five of them as an assistant professor. My subjects are engineering physics, applied physics and quantum computing.",
  "I am pursuing a PhD at the University of Mumbai on AI-integrated wearable systems for stress detection and vagal modulation. I have published in SCI-indexed Q1 journals on renewable energy, and hold two designs granted in the UK.",
  "Alongside teaching I mentor students, develop curriculum and work on NAAC and NBA documentation. My technical work uses Python and machine learning.",
];

export const competencies = [
  "Engineering physics",
  "Quantum computing",
  "Machine learning applications",
  "Python programming",
  "Scientific research",
  "Research paper writing",
  "Laboratory instruction",
  "Curriculum development",
  "Outcome-based education (OBE)",
  "Student mentorship",
  "NAAC/NBA documentation",
  "Academic administration",
];

export const phd = {
  title:
    "Adaptive Closed-Loop Wearable Neuro-Regulation: An Integrated Ear-Worn System for Real-Time Stress Detection and Personalised Neuro-Acoustic Vagal Modulation",
  place: "Department of Physics, University of Mumbai",
  dates: "Feb 2025 to present",
};

export const research = [
  {
    title: "Brain-computer interface",
    dates: "Nov 2025 to present",
    text: "Developing an ML-based Alzheimer’s detection model and India’s first BCI model.",
  },
  {
    title: "Machine learning for interatomic potentials",
    dates: "Feb 2025 to present",
    text: "Developing ML-based descriptors and neural network models for physics simulations.",
  },
  {
    title: "Decay of even-even trans-actinide nuclei",
    dates: "2019",
    text: "Developed a pure quantum mechanical model to calculate the half-life, decay width and formation probability of alpha particles and other heavy clusters.",
  },
  {
    title: "Cluster decay of superheavy nuclei",
    dates: "2019",
    text: "Extended the model to superheavy nuclei, where results are difficult to achieve experimentally. The calculations showed that alpha particles always have a greater formation probability than heavy clusters.",
  },
  {
    title: "Proton decay from even-N, odd-Z nuclei",
    dates: "2019",
    text: "Developed a formalism for nucleon decay and used it to predict cluster decay from deformed nuclei, with more efficient and accurate readings than those achieved experimentally.",
  },
  {
    title: "Accelerator-driven subcritical systems",
    dates: "2019",
    text: "Studied the features of ADS. Using the Th-U cycle, abundant thorium could serve as an electricity source, and the toxic nuclear waste generated could be treated and reused.",
  },
];

export type Topic = "Energy and materials" | "Quantum" | "AI and computing" | "Health" | "Nuclear";

export type Publication = {
  title: string;
  authors: string;
  venue: string;
  detail: string;
  year: number;
  topic: Topic;
  doi?: string;
};

export const publications: Publication[] = [
  {
    title:
      "Quantum Principal Component Analysis for compression of 3D Medical Imaging in Cloud-Based Telemedicine",
    authors: "B. Gaikwad, Pooja Mohite, Amol Yadav",
    venue: "The Indian Journal of Technical Education",
    detail: "Volume 49, Special Issue No. 1, ICSTEMSD 2026. ISSN 0971-3034. Impact factor 2.93.",
    year: 2026,
    topic: "Quantum",
  },
  {
    title: "Design of an AI-Driven Voice-Controlled Web Vulnerability Scanning Framework",
    authors: "Urmil R. Mahale, Shubham Mahale, Jayesh Mali, Siddhi Jha, B. Gaikwad",
    venue: "The Indian Journal of Technical Education",
    detail: "Volume 49, Special Issue No. 1, ICSTEMSD 2026. ISSN 0971-3034. Impact factor 2.93.",
    year: 2026,
    topic: "AI and computing",
  },
  {
    title:
      "Benchmarking Stress Monitoring Technologies: Proving the Superiority of 24-Bit EEG Over Physiological and Consumer-Grade Modalities",
    authors: "Jeetansh Sharma, Bhavesh Divekar, Siddhant Shele, Vedant Jadhav, B. Gaikwad",
    venue: "The Indian Journal of Technical Education",
    detail: "Volume 49, Special Issue No. 1, ICSTEMSD 2026. ISSN 0971-3034. Impact factor 2.93.",
    year: 2026,
    topic: "Health",
  },
  {
    title:
      "Performance and Economic Evaluation of Fixed, Single, and Dual-Axis Solar Tracking Systems: A Review",
    authors: "Roshan Shahu, B. Gaikwad",
    venue: "The Indian Journal of Technical Education",
    detail: "Volume 49, Special Issue No. 1, ICSTEMSD 2026. ISSN 0971-3034. Impact factor 2.93.",
    year: 2026,
    topic: "Energy and materials",
  },
  {
    title:
      "Thermal Management and Design Optimization of Magnesium Hydride Reactors for Efficient Solid-State Hydrogen Storage",
    authors: "Abhay Bendekar, B. Gaikwad, S. Katakdounde",
    venue: "The Indian Journal of Technical Education",
    detail: "Volume 49, Special Issue No. 1, ICSTEMSD 2026. ISSN 0971-3034. Impact factor 2.93.",
    year: 2026,
    topic: "Energy and materials",
  },
  {
    title:
      "Hybrid Au-ZnO/(water-ethylene glycol)-nanofluid based PV/T spectral beam splitter for efficient photo-harvesting",
    authors: "Sandesh S. Chougule, Bhagyashree A. Gaikwad",
    venue: "Energy (Elsevier)",
    detail: "Volume 331, Sept 2025, 137055. SCI-indexed, Q1. Impact factor 9.4.",
    year: 2025,
    topic: "Energy and materials",
    doi: "10.1016/j.energy.2025.137055",
  },
  {
    title:
      "SHODes: A Hybrid PINN-DNN Framework for Modeling Complex Coupled Simple Harmonic Oscillator Systems",
    authors: "B. Gaikwad, A. Yadav",
    venue: "TechRxiv (IEEE)",
    detail: "Preprint, 2025.",
    year: 2025,
    topic: "AI and computing",
    doi: "10.36227/techrxiv.175699546.69025016/v1",
  },
  {
    title: "EcoAI: A comprehensive Multi-language Ecosystem for Sustainable AI",
    authors: "Bhagyashree Gaikwad, Amol Yadav",
    venue: "3rd International Conference on Recent Advances in Computational Techniques",
    detail: "IC-RACT-2025, 13 Nov 2025. Accepted.",
    year: 2025,
    topic: "AI and computing",
  },
  {
    title: "Taming the Quantum Beast: Milestones in Quantum Error Correction",
    authors: "B. Gaikwad, A. Vaghasia",
    venue: "The Indian Journal of Technical Education",
    detail: "Volume 48, Special Issue No. 2, ICSTEMSD 2025. ISSN 0971-3034. Impact factor 2.93.",
    year: 2025,
    topic: "Quantum",
  },
  {
    title:
      "Next-generation solar technologies: Unlocking the potential of Ag-ZnO hybrid nanofluids for enhanced spectral-splitting photovoltaic-thermal systems",
    authors: "Sandesh S. Chougule, Abhishek Srivastava, Gaurav G. Bolegave, Bhagyashree A. Gaikwad",
    venue: "Renewable Energy (Elsevier)",
    detail: "Volume 236, Dec 2024, 121405. SCI-indexed, Q1. Impact factor 9.1.",
    year: 2024,
    topic: "Energy and materials",
    doi: "10.1016/j.renene.2024.121405",
  },
  {
    title: "Melting of Solids: Scaling with Atomic Parameters",
    authors: "B. Gaikwad, S. Kasturirangan",
    venue: "The Indian Journal of Technical Education",
    detail: "Volume 47, Special Issue No. 2, ICSTEMSD 2024. ISSN 0971-3034. Impact factor 2.93.",
    year: 2024,
    topic: "Energy and materials",
  },
  {
    title: "Recent technologies for plastic waste treatment",
    authors: "B. Gaikwad, M. Kochar, S. Jha, R. Jethva, D. Kamble",
    venue: "The Indian Journal of Technical Education",
    detail: "Volume 52, Issue 2, No. 1, ICSTEMSD 2024. ISSN 0970-2555. Impact factor 2.93.",
    year: 2024,
    topic: "Energy and materials",
  },
  {
    title: "Cluster decay of even-odd and odd-odd superheavy nuclei",
    authors: "B. Gaikwad",
    venue: "Industrial Engineering Journal",
    detail: "Volume 52, Issue 2, No. 1, ICSTEMSD 2023. ISSN 0970-2555. Impact factor 6.82.",
    year: 2023,
    topic: "Nuclear",
  },
];

export const patents = [
  {
    title: "CropSense Pro: AI Driven Plant Leaf Disease Detection Device",
    status: "Granted 7 Jan 2026",
    office: "UK Intellectual Property Office",
    number: "6497800",
  },
  {
    title: "Biocompact – Biomass CookStove",
    status: "Granted 23 Mar 2026",
    office: "UK Intellectual Property Office",
    number: "6512208",
  },
  {
    title: "Integrated flexible loop paper clip",
    status: "Filed 1 June 2026",
    office: "Indian Design Patent",
    number: "504049-001",
  },
];

export const funded = [
  { title: "Dual Axis Solar Light Intensity Tracker system", status: "Completed", budget: "₹25,000" },
  {
    title: "Dual Axis Solar Light Intensity Tracker system with power analysis",
    status: "Completed",
    budget: "₹30,000",
  },
  {
    title: "IVNAT (Intelligent Vulnerability Network and Analysis Toolkit)",
    status: "In progress",
    budget: "₹35,000",
  },
  {
    title: "Neuro-calm (Neural Cognitive Assessment Load Monitor)",
    status: "In progress",
    budget: "₹30,000",
  },
];

const collegeTeaching =
  "Taught undergraduate and postgraduate physics through theory lectures and laboratory sessions. Mentored students in academics, projects and research, and developed course materials, assignments and evaluation methods.";
const schoolTeaching =
  "Taught physics to State, CBSE and ICSE board students and prepared them for the JEE and NEET entrance exams.";

export const jobs = [
  {
    employer: "Atharva University, Malad",
    role: "Assistant Professor",
    dates: "Dec 2025 to present",
    text: "Engineering Physics and Engineering Physics Lab for first-year B.Tech students: lectures, labs and projects.",
  },
  {
    employer: "Atharva College of Engineering, Malad",
    role: "Assistant Professor",
    dates: "Dec 2022 to present",
    text: "First-year B.E.: Applied Physics, Semiconductor Physics, Universal Human Values, Soft Skills and Communication Skills. Fourth-year B.E.: Quantum Computing. Lectures, labs and projects.",
  },
  {
    employer: "Ram Niranjan Jhunjhunwala College, Ghatkopar",
    role: "Assistant Professor",
    dates: "Aug 2022 to Dec 2022",
    text: collegeTeaching,
  },
  {
    employer: "ICLES Motilal Jhunjhunwala College",
    role: "Assistant Professor",
    dates: "June 2022 to Aug 2022",
    text: collegeTeaching,
  },
  {
    employer: "Yashika Science Academy",
    role: "Physics Teacher",
    dates: "Dec 2021 to Nov 2022",
    text: schoolTeaching,
  },
  {
    employer: "Birla College, Kalyan",
    role: "Visiting Faculty",
    dates: "June 2019 to Aug 2020",
    text: collegeTeaching,
  },
  {
    employer: "Kadam Foundations",
    role: "Physics Teacher",
    dates: "June 2017 to Dec 2019",
    text: schoolTeaching,
  },
];

export const duties = [
  { name: "Centers of Excellence labs", text: "Development of the Quantum Lab." },
  {
    name: "R&D Cell",
    text: "Planning and implementing research activities, collecting data with department members, and preparing reports for committees.",
  },
  {
    name: "NAAC",
    text: "Preparing and submitting the AQAR with criteria heads, updating data on the NAAC portal, and IQAC updates.",
  },
  { name: "NBA", text: "Preparing the SAR with departments, conducting meetings and preparing reports." },
  {
    name: "International conference",
    text: "Review team in-charge for Track 1 (Science and Technology).",
  },
  {
    name: "Exam section",
    text: "Result analysis, CAP, OSM, university exam duty chart, Mumbai University exams understudy and invigilation.",
  },
  {
    name: "FE admission committee",
    text: "Final verification of documents and online updates on the university portal.",
  },
  {
    name: "Department",
    text: "Class in-charge, mentoring, daily progress report member, PTM member, attendance and defaulter team in-charge, third floor in-charge, lobby duty.",
  },
  { name: "ISO", text: "Team member." },
];

export const guidedCount = 40;

export const guidedWinners = [
  { title: "VIV AI", result: "Top 100 projects", event: "College Youth Ideathon 2025, IIT Delhi" },
  { title: "Zenith plotter", result: "First prize", event: "Avinya Project Competition 2025" },
  {
    title: "SYNERGIA: Solar-piezo powered future",
    result: "Second prize",
    event: "Avinya Project Competition 2025",
  },
  { title: "Smart House", result: "Third prize", event: "Avinya Project Competition 2025" },
  {
    title: "Quantum Computing and Linear Systems (poster)",
    result: "Third prize",
    event: "ICSTEMSD 2025, 21 Feb 2025",
  },
];

export const guidedOthers = [
  "Human Following Robot",
  "Piezoelectric roadway system",
  "Smart Stick for the blind",
  "Smart irrigation",
  "Solar power hub",
  "Metal Detector",
  "Anti-sleeping alarm for driver",
  "Light Fidelity",
  "Maglev train",
  "Computerized Numerical Control",
  "River Trash Collecting Boat",
  "Making ink using pollution",
  "Third Eye Glove",
  "Chenab Bridge Power Issues",
  "Robotic Arm",
  "Obstacle avoiding car",
  "Vehicle speed detection using laser",
  "Electricity generation by footsteps",
  "Autowaste power car",
  "Hydraulic Labyrinth",
  "Alvana AI",
];

export const guidedPoster =
  "The poster “Humanoid Robotics: A review on Robo” was presented at ICSTEMSD 2023 on 18 Feb 2023.";

export const awards = [
  {
    title: "Top 1000 Mentor",
    org: "College Youth Ideathon 2025, IIT Delhi",
    date: "5 Apr 2025",
  },
  {
    title: "Best Guide Award, second prize",
    org: "Avinya Project Competition 2025, Atharva College of Engineering",
    date: "18 Feb 2025",
  },
  {
    title: "Best Paper Award",
    org: "ICSTEMSD 2023, Atharva College of Engineering",
    date: "17 Feb 2023",
  },
  {
    title: "Telescope making competition, first prize",
    org: "Birla College of Arts, Science and Commerce, Kalyan",
    date: "20 Sept 2013",
  },
  {
    title: "Best Naval Cadet",
    org: "National Cadet Corps, 1 MAH Naval Unit, Birla College, Kalyan",
    date: "15 Aug 2013",
  },
];

export const education = [
  { title: "PhD, Physics", org: "University of Mumbai", date: "Feb 2025 to present" },
  { title: "Internship, Quantum Computing", org: "IIT Bombay", date: "June 2024" },
  { title: "M.Sc., Physics", org: "University of Mumbai. CGPA 7.92 / 10", date: "May 2019" },
  {
    title: "B.Sc., Physics",
    org: "Birla College of Arts, Sciences and Commerce, Kalyan. CGPA 6.86 / 7",
    date: "July 2016",
  },
];

export const certifications = [
  { title: "Deep Learning", org: "MathWorks", date: "2025" },
  { title: "Machine Learning", org: "MathWorks", date: "2025" },
  {
    title: "MH-SET, qualified",
    org: "Maharashtra State Eligibility Test, Savitribai Phule Pune University",
    date: "2022",
  },
  {
    title: "IIT-JAM, qualified",
    org: "Joint Admission Test for Masters, IIT Madras",
    date: "2016",
  },
  {
    title: "NCC B Certificate, A grade",
    org: "1 Maharashtra Naval Unit, National Cadet Corps",
    date: "2015",
  },
];

export const radio = {
  callSign: "VU33BG",
  text: "Licensed amateur radio station operator. Issued by the Ministry of Communication, Government of India, and valid from 18 July 2025 to 1 July 2045.",
};

export const training = [
  {
    title: "Research Excellence using AI Tools: Idea, Publication and Patent",
    org: "National-level FDP, SPPU and Pimpri Chinchwad College of Engineering",
    date: "23 to 28 Feb 2026",
  },
  { title: "Qiskit Fall Fest 2025", org: "IBM Quantum", date: "25 Oct 2025" },
  {
    title: "Quantum Cryptography enabled Autonomous Underwater Vehicles",
    org: "ATAL FDP, AICTE",
    date: "6 to 11 Oct 2025",
  },
  {
    title: "HIPAA and GDPR Compliance",
    org: "Workshop, IS360 Technologies & Services with the Department of Physics, University of Mumbai",
    date: "10 Sept 2025",
  },
  {
    title: "Foundations of Quantum Computing",
    org: "FDP, Department of Electronics, KJ Somaiya School of Engineering",
    date: "8 to 9 July 2025",
  },
  {
    title: "Fundamentals and Applications of Quantum Computing Tools and Techniques",
    org: "FDP, NIT Warangal",
    date: "19 to 25 May 2025",
  },
  {
    title: "Applied Physics FE Sem I, NEP 2020 syllabus",
    org: "Faculty orientation, M.H. Saboo Siddik College of Engineering, Byculla",
    date: "24 July 2024",
  },
  { title: "Research Paper Writing", org: "FDP, Research Foundation of India and RFI-CARE", date: "1 to 8 July 2024" },
  {
    title: "Innovative teaching and learning pedagogy",
    org: "FDP, Research Foundation of India and RFI-CARE",
    date: "20 to 24 May 2024",
  },
  {
    title: "Introduction to Quantum Computing: Quantum Algorithms and Qiskit",
    org: "FDP, NPTEL-AICTE",
    date: "2024",
  },
  {
    title: "Project-based learning, and Project to product",
    org: "Workshop, ICSTEMSD 2023",
    date: "Feb 2023",
  },
  {
    title: "Beneficial Effects of Radiation and Indian Nuclear Energy Program",
    org: "Workshop, Indian Association for Radiation Protection",
    date: "Feb 2023",
  },
];
