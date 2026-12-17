export const asset = (name: string) => `${import.meta.env.BASE_URL}images/${name}`;
export type Entry = {
  id: string; category: string; title: string; subtitle: string;
  description: string; details: string[]; tags: string[];
  links?: { label: string; href: string }[];
  image?: string; imageAlt?: string;
  status?: 'Coming soon';
};
export const links = {
  apha: 'https://apha.confex.com/apha/2026/meetingapp.cgi/Paper/595449',
  youtube: 'https://www.youtube.com/@takinouob_b/videos',
  vtuberYoutube: 'https://www.youtube.com/@yp1786',
  bolero: 'https://bolero.tokyo/',
  github: 'https://github.com/yangpings', linkedin: 'https://www.linkedin.com/in/eyangucsf/',
  pixiv: 'https://www.pixiv.net/users/63676153', pittan: 'https://www.pittan.life/lang/en', cv: asset('eric_cv.pdf'),
};
export const timeADLinks = [
  { label: 'TIME AD Projects', href: 'https://www.time-ad.org/projects' },
  { label: 'TIME AD Team', href: 'https://www.time-ad.org/leadership-1' },
  { label: 'Research Abstract', href: 'https://docs.google.com/document/d/11eGrURvvL8WGgiO9oDmD2h_Cb47VtLhjsPz2RPUrBOw/edit?usp=sharing' },
  { label: 'Full-resolution Poster', href: asset('limits.png') },
];
export const entries: Entry[] = [
  {
    id: 'annie', category: 'UPCOMING / RESEARCH', title: 'Project ANNIE: Retinal biomarkers and AI for Alzheimer\'s disease',
    subtitle: 'Planned research · Retinal biomarkers · Multimodal and agentic AI',
    status: 'Coming soon',
    description: 'A planned research program investigating retinal biomarkers before Alzheimer\'s diagnosis, external population validation, improved retinal AI methods, and human-guided versus autonomous multimodal AI.',
    details: ['The proposed program extends the existing retinal imaging research through clinical and epidemiologic validation alongside AI methodology development. Work and results are forthcoming.'],
    tags: ['Retinal biomarkers', 'Multimodal AI', 'Agentic AI'],
  },
  {
    id: 'odir', category: 'PROJECT / COMPUTER VISION', title: 'ODIR-5K: Deep learning benchmarks for retinal disease detection',
    subtitle: 'Retinal disease detection · Architecture benchmarking',
    description: 'Built a unified training and evaluation framework comparing multiple deep-learning architectures on ODIR-5K for retinal disease detection.',
    details: ['The original portfolio describes this project as a framework for comparing deep-learning architectures and establishing retinal disease detection baselines.', 'This is a separate project from the RETFound-based Alzheimer\'s disease study using UK Biobank images and clinical data. The repository contains the ODIR-5K implementation.'],
    tags: ['Computer vision', 'Retinal imaging', 'Model evaluation'],
    links: [{ label: 'ODIR-5K on GitHub', href: 'https://github.com/yangpings/ODIR-5K' }],
  },
  {
    id: 'nlp', category: 'RESEARCH / NLP', title: 'Nicotine pouch discourse: Topic modeling and sentiment analysis',
    subtitle: 'Nicotine-pouch discourse · Public health',
    description: "Analyzed 37,797 Reddit posts using topic modeling and sentiment analysis to study nicotine-pouch use, product endorsement, availability, and competing narratives about health effects.",
    details: ["Used latent Dirichlet allocation (LDA) and VADER sentiment analysis to identify discussion themes and quantify sentiment across 37,797 Reddit posts.", "Found 53.6% positive sentiment alongside competing narratives about harm reduction, addiction, withdrawal, and adverse health effects.", "Conducted at UCSF Hswen Lab. The manuscript, \u201cThemes of Online Discussions of Nicotine Pouch Use,\u201d is under revision following peer review at Social Influence."],
    tags: ['NLP', 'Public health'],
    links: [{ label: 'Reddit / NLP project', href: 'https://github.com/yangpings/Reddit-Nicotine-Sentiment' }, { label: 'APHA 2026 Conference Abstract', href: links.apha }],
  },
  {
    id: 'llm', category: 'AI / RESEARCH LAB', title: 'Clinical LLM evaluation against physician judgment',
    subtitle: 'LLM evaluation · Clinical reasoning',
    description: "Benchmarked GPT-5 Pro, GPT-4.1, and GPT-3.5 against four physician evaluators across approximately 500 medical-student OSCE encounters, examining agreement and where model feedback diverged from clinical judgment.",
    details: ["Designed a cross-model evaluation framework using structured scoring, Cohen\u2019s kappa, semantic similarity, and natural language inference. Under the same protocol, agreement was 0.67 for GPT-5 Pro, 0.62 for GPT-4.1, and 0.60 for GPT-3.5.", "Identified clinical organization and presentation structure as a major source of disagreement: models over-credited coherent responses that physicians penalized for not following clinically actionable presentation conventions.", "Built reproducible Python evaluation pipelines and translated failure analyses into rubric refinements for an AI-assisted medical simulation and feedback platform.", "Presented this work at the 2026 UCSF AI & Education Symposium as \u201cSimulating the Expert Evaluator: Immediate AI-Driven Feedback for Medical Student Oral Presentations and Written Documentation.\u201d"],
    tags: ['LLM evaluation', 'Reliable AI', 'Healthcare'],
    links: [{ label: 'Clinical LLM Evaluation on GitHub', href: 'https://github.com/yangpings/Clinical-LLM-Evaluation' }, { label: 'MedSim AI Website', href: 'https://medsimai.com/about?tab=team' }, { label: '2026 UCSF AI and Education Symposium', href: 'https://educationandstudentaffairs.ucsf.edu/2026-ucsf-ai-and-education-symposium' }],
  },
  {
    id: 'retina', category: 'VISION LAB', title: 'TIME AD: Retinal foundation models for Alzheimer\'s disease prediction',
    subtitle: 'Retinal imaging · Alzheimer\'s disease',
    description: "Led first-author research benchmarking retinal foundation models on 156,724 fundus images from 78,349 UK Biobank participants, testing how much imaging added beyond demographic and OCT-derived clinical measures.",
    details: ["Evaluated 156,724 fundus images from 78,349 participants, including 535 Alzheimer\u2019s disease cases, with consistent participant-level splits.", "Compared RETFound, ViT-B16, ResNet-50, EfficientNet-B3, demographic baselines, multimodal fusion, and OCT-derived clinical models. Built PyTorch pipelines for image quality control, preprocessing, class imbalance, training, inference, and evaluation.", "Tested anatomical ablations: RETFound achieved AUROC 0.671 on full-fundus images, 0.658 on central-retinal representations, and 0.608 on vessel-enhanced representations.", "Fundus features added little discrimination beyond demographics in this benchmark (AUROC 0.710 to 0.714); OCT-derived measures increased AUROC to 0.795.", "Presented first-author findings at AAIC 2026 in London. The manuscript, \u201cLimits of Fundus-Based Deep Learning for Alzheimer\u2019s Disease Classification: Anatomical Ablation and Clinical Benchmarking,\u201d is in peer review at npj Digital Medicine."],
    tags: ['Computer vision', 'Foundation models', 'Multimodal AI'],
    links: timeADLinks,
  },
  {
    id: 'music', category: 'MUSIC / ON AND OFF THE CLOCK', title: 'The music room.',
    subtitle: 'BOLERO · Tokyo · Lead Data Scientist',
    description: "Led a six-person AI/data engineering team building a music analytics platform for 100,000+ multilingual tracks. Delivered the initial production demo in three weeks and reduced analytical reporting from about two days to minutes.",
    details: ["Built multimodal pipelines combining librosa-derived audio features with metadata, behavioral, streaming, time-series, social-platform, and popularity signals across 100,000+ tracks.", "Developed PyTorch multimodal neural networks for track similarity, streaming, engagement, and longitudinal popularity modeling. Used 10-fold cross-validation on the 70% training partition and evaluated final models on a held-out 15% test set.", "Built representation-learning and cosine-similarity retrieval against a reference database refreshed weekly with song-performance data.", "Developed a Llama 4 conversational assistant and web application for 12+ employees and four music-group clients. Users could upload tracks, find comparable songs, inspect forecasts, and ask questions about the results.", "Containerized and deployed the platform with Docker and Microsoft Azure, integrating ML pipelines, databases, APIs, and backend services. Supported investor diligence and live demonstrations ahead of the company\u2019s JPY 20M seed round."],
    tags: ['Audio ML', 'Data systems', 'Drums', 'Singing', 'Listening'],
    links: [{ label: 'BOLERO Website', href: links.bolero }],
  },
  {
    id: 'sweat', category: 'RESEARCH / BIOMARKERS', title: 'Sweat amino acid biomarkers for noninvasive skin assessment',
    subtitle: 'UCLA & PITTAN · Undergraduate honors thesis',
    description: 'Designed and executed a study of sweat amino-acid biomarkers for non-invasive skin assessment, using 500+ clinical samples collected with Kobe University.',
    details: ['Designed experimental workflows, coordinated international sample collection, and statistically analyzed biochemical measurements.', 'Developed and evaluated random forest and multimodal neural-network models integrating biochemical measurements for dermatological outcome prediction.', 'Evaluated diagnostic performance, clinical feasibility, and translational potential relative to biopsy-based assessment.', 'Completed as an undergraduate honors thesis from June 2023 to June 2024. Presented at the UCLA Quantitative Biosciences Research Symposium in May 2024.'],
    tags: ['Biomarkers', 'Multimodal ML', 'Clinical research'],
    links: [{ label: 'PITTAN Website', href: links.pittan }],
  },
  {
    id: 'ehrasof', category: 'OPEN SOURCE / CLINICAL ML ENGINEERING', title: 'ehr-asof: Catching EHR models that peek at the future',
    subtitle: 'Temporal leakage · Point-in-time features · FastAPI service',
    description: 'A tested Python package and Dockerized API that builds EHR features only from what was known at prediction time, and measures how much leakage inflates reported model performance.',
    details: ['On synthetic data with a planted leak, mortality AUROC was 0.996 as reported, 0.884 when trained honestly, and 0.857 when the leaky model was deployed on what was actually available.', 'The service handles about 320 requests per second on 8 workers with zero errors, serves 3,680 admissions per second in batches, and fails fast under overload or a database outage.'],
    tags: ['Clinical ML', 'Data leakage', 'FastAPI', 'PostgreSQL', 'Docker'],
    links: [{ label: 'ehr-asof on GitHub', href: 'https://github.com/yangpings/ehr-asof' }],
    image: asset('optimized/ehr-asof-scaling.webp'), imageAlt: 'Throughput and p95 latency vs concurrent clients for 1, 2, 4 and 8 workers',
  },
  {
    id: 'cohortdiff', category: 'OPEN SOURCE / CLINICAL DATA', title: 'cohort-diff: Are "the same" MIMIC cohorts really the same?',
    subtitle: 'Cohort definitions · Tested SQL · Command-line tool',
    description: 'A pip-installable CLI (v0.3.0 on PyPI) that runs 18 definitions of AKI, diabetes and 30-day readmission, 10 of them from published papers, side by side on MIMIC-IV, and measures how much the cohorts and the results built on them disagree.',
    details: ['Each definition is a versioned SQL file run on DuckDB, checked against an independent pandas oracle and Hypothesis property tests. Overlap and the ratio of mortality odds ratios come with patient-level bootstrap CIs.', 'On the MIMIC-IV demo, AKI definitions with similar prevalence (19–25%) share only 31–56% of their admissions. Anchoring the same KDIGO rule to the ICU stay changes the mortality association (ratio of ORs 0.51 [0.36, 0.71]).', 'An ICD-10-only diabetes definition misses almost half of coded admissions, because most were coded in ICD-9 before October 2015.', 'An LLM extension graded 684 cohort-SQL drafts from Claude Haiku, Sonnet and Opus against the same oracle tests: 41–46% were correct from a paper’s methods text, and 70–85% from the full specification.'],
    tags: ['Clinical cohorts', 'SQL', 'DuckDB', 'CLI', 'LLM evaluation'],
    links: [{ label: 'cohort-diff on GitHub', href: 'https://github.com/yangpings/cohort-diff' }, { label: 'cohort-diff on PyPI', href: 'https://pypi.org/project/cohort-diff/' }],
  },
  {
    id: 'atsuki', category: 'APP / PERSONAL AI ASSISTANT', title: 'Atsuki: A desktop assistant that asks before it acts',
    subtitle: 'Windows app · Google Calendar, Tasks and Gmail · Claude API',
    description: 'A personal assistant that reads my calendar, to-dos and email, reminds me before events, turns emails and pictures of schedules into calendar events, and changes nothing until I press Yes.',
    details: ['Every change to the calendar or to-dos passes an approval gate enforced in code, not in the prompt, so neither the model nor a malicious email can skip it. The question shows the event as the calendar holds it, with clashes across a whole repeating series.', 'It reads pictures: a syllabus or a flyer becomes a repeating series of events, every other week included, with reminders a day and an hour before.', 'It runs only on my computer, as a Windows app around a React chat interface, served on 127.0.0.1 behind a per-run key and Host and Origin checks.', 'Measured rather than assumed: 139 automated tests, and a fixed set of questions graded in code, including declined approvals and a prompt-injection email. Its first baseline scored 34 of 34.', 'Her pixel portrait is rebuilt from one of my own illustrations.'],
    tags: ['AI agents', 'Tool use', 'Claude API', 'React', 'Python'],
    links: [{ label: "Atsuki's page", href: './atsuki/' }, { label: 'Privacy policy', href: './atsuki/privacy.html' }, { label: 'Terms of service', href: './atsuki/terms.html' }],
    image: asset('optimized/atsuki.webp'), imageAlt: 'Pixel-art portrait of Atsuki: a dark bob, red eyes, and a bloody knife',
  },
  {
    id: 'art', category: 'ART STUDIO', title: 'Another way of seeing.',
    subtitle: 'Digital illustration · Original characters',
    description: 'I created Concept Code 02: Flora in Procreate and edited it in Adobe Illustrator.',
    details: ['Explore original characters and fan art in my illustration archive.'],
    tags: ['Digital art', 'Procreate', 'Illustration'],
    image: asset('optimized/pro.webp'), imageAlt: 'Concept Code 02: Flora, a digital illustration by Eric Yang',
    links: [{ label: 'View Flora on Pixiv', href: 'https://www.pixiv.net/artworks/128093526' }, { label: 'Visit my art archive', href: links.pixiv }],
  },
  {
    id: 'arcade', category: 'ARCADE', title: 'One more round?', subtitle: 'Side quest unlocked',
    description: 'I play rhythm games. You can try a four-lane rhythm game here.',
    details: ['The arcade has a rhythm game and a sequence memory game.', 'Follow the four-lane chart using D, F, J, and K, or tap the lanes. In the memory game, study and repeat a color sequence.'],
    tags: ['Games', 'Side quests'],
    links: [{ label: 'Watch my rhythm-game channel on YouTube', href: links.youtube }],
  },
  {
    id: 'library', category: 'LIBRARY / ARCHIVE', title: 'The longer story.', subtitle: 'Education · Research archive · CV',
    description: 'M.S. in Health Data Science, UCSF. B.S. in Computational and Systems Biology, UCLA.',
    details: ["My research spans LLM-to-physician benchmarking, retinal foundation models, nicotine-pouch discourse analysis, and sweat biomarkers for skin assessment.", "My retinal imaging manuscript is in peer review at npj Digital Medicine. My nicotine-pouch manuscript is under revision at Social Influence. I presented research at AAIC 2026 and the UCSF AI & Education Symposium. In 2026, I received an AAIC Conference Fellowship and a UCSF AGSD Summer Travel Award."],
    tags: ['UCSF', 'UCLA', 'Research'],
    links: [{ label: 'Open CV', href: links.cv }, { label: 'Reddit / NLP project', href: 'https://github.com/yangpings/Reddit-Nicotine-Sentiment' }],
  },
  {
    id: 'home', category: 'HOME / WHOAMI', title: 'Hi, I\'m Eric.', subtitle: 'Researcher / Engineer / Artist',
    image: asset('optimized/aboutme.webp'), imageAlt: 'Eric Yang outdoors among green plants',
    description: "I am a machine learning researcher and engineer specializing in AI evaluation, foundation models, and multimodal learning. I combine experimental design and failure analysis with end-to-end Python, SQL, and PyTorch implementation.",
    details: ['I also make digital art, sing, play games, and enjoy creative writing. I speak Mandarin Chinese and intermediate Japanese.', 'I completed graduate study, trained neural networks, and presented research in London.', 'I study which image information neural networks use. This website includes interactive demonstrations and games.'],
    tags: ['Curiosity first', 'Many tabs open'],
    links: [{ label: 'GitHub', href: links.github }, { label: 'LinkedIn', href: links.linkedin }],
  },
  {
    id: 'travel', category: 'TRAVEL MAP', title: 'Conferences and travel', subtitle: 'London · AAIC 2026',
    description: 'Presented retinal imaging / Alzheimer\'s disease research at AAIC 2026 in London.',
    details: ['I will add conference photos and presentation figures here when available.'], tags: ['Conferences', 'Research presentations'],
  },
  {
    id: 'plant', category: 'SECRET DISCOVERED', title: 'Office plant', subtitle: 'Hidden object found',
    description: 'You found the office plant at the end of the hallway.',
    details: ['Return to the hallway to explore another room.'], tags: ['Easter egg', 'Photosynthesis'],
  },
];
export const research = ['llm', 'retina', 'odir', 'nlp', 'sweat', 'annie'].map(id => entries.find(entry => entry.id === id)!);
export const openSource = ['ehrasof', 'cohortdiff'].map(id => entries.find(entry => entry.id === id)!);
export const apps = ['atsuki'].map(id => entries.find(entry => entry.id === id)!);
export const findEntry = (id: string) => entries.find(entry => entry.id === id);
