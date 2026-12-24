export interface ResearchPillar {
  id: string;
  number: string;
  title: string;
  shortTitle: string;
  summary: string;
  areas: string[];
  accent: 'terracotta' | 'teal' | 'ochre' | 'slate' | 'plum';
}

export interface ResearchProject {
  id: string;
  code: string;
  number: string;
  title: string;
  proposedTitle: string;
  focus: string[];
  expectedContributions: string[];
  pillarIds: string[];
}

export interface MethodologyCategory {
  code: string;
  title: string;
  items: string[];
}

export interface RoadmapPhase {
  phase: string;
  title: string;
  timeframe: string;
  status: 'Active' | 'Upcoming';
  deliverables: string[];
}

export interface TeamMember {
  role: string;
  name: string;
  badge: string;
  image: string;
  bio: string;
  researchFocus: string[];
  responsibilities: string[];
  note?: string;
}

export interface FoundingPrinciple {
  title: string;
  description: string;
}

export const ABIRI_META = {
  acronym: 'ABIRI',
  fullName: 'African Biometrics & Identity Research Initiative',
  subtitle: 'Founding Charter, Research Mandate and Strategic Direction',
  established: 'December 2026',
  initialPeriod: 'December 2026 – June 2028',
  founderRole: 'Independent Researcher',
  teamSummary: 'Founder and Young Researcher',
};

export const INTRODUCTION_PARAGRAPHS = [
  'The African Biometrics & Identity Research Initiative (ABIRI) is an independent research initiative established to advance research, knowledge, innovation and practical solutions in biometrics, digital identity, artificial intelligence and identity security, with a particular focus on the needs, opportunities and challenges of African societies.',
  'As African countries increasingly adopt digital identity systems, biometric identification technologies and artificial intelligence in public and private services, important questions arise concerning accuracy, privacy, fairness, inclusion, security, accountability and the long-term implications of these technologies.',
  'While these technologies offer significant opportunities for improving service delivery, strengthening identity management and supporting economic development, their deployment also introduces technical, ethical, social and institutional challenges that require rigorous research and contextually relevant solutions.',
  'ABIRI seeks to contribute to addressing these challenges through independent scientific research, mathematical and computational modelling, technology experimentation, interdisciplinary collaboration and evidence-based recommendations.',
  'The initiative will pursue both theoretical and applied research, ensuring that its work contributes not only to academic knowledge but also to practical technological development and the responsible deployment of identity systems.',
  'ABIRI will initially operate as an independent research initiative, with the possibility of evolving into a formal research institution or technology organisation as its activities, partnerships and institutional requirements develop.',
];

export const VISION_TEXT =
  'To become a leading African research and innovation initiative advancing trustworthy biometrics, secure digital identity and responsible artificial intelligence for the benefit of individuals, institutions and societies.';

export const MISSION_TEXT =
  'To conduct rigorous, innovative and practical research in biometrics, identity systems and artificial intelligence, developing scientific knowledge, technological solutions and frameworks that promote accuracy, privacy, security, fairness, inclusion and accountability.';

export const CORE_OBJECTIVES = [
  'Advance scientific research in biometric identification, verification, recognition and deduplication.',
  'Investigate the application of artificial intelligence and machine learning in identity management and biometric systems.',
  'Develop mathematical and computational approaches for improving the accuracy, scalability, reliability and security of biometric identification.',
  'Research privacy-preserving technologies that minimise the exposure and misuse of sensitive biometric and identity information.',
  'Examine demographic fairness, accessibility and inclusion in AI-powered identification systems.',
  'Develop frameworks and technical approaches for trustworthy digital identity infrastructure.',
  'Investigate the security, governance and accountability implications of large-scale identity systems.',
  'Develop experimental prototypes and open-source research tools where appropriate.',
  'Contribute to academic publications, international conferences, research collaborations and policy discussions.',
  'Encourage the development of African research capacity, scientific talent and technology entrepreneurship in biometrics and digital identity.',
];

export const RESEARCH_PILLARS: ResearchPillar[] = [
  {
    id: 'biometric-science',
    number: '5.1',
    title: 'Biometric Science and Intelligent Identification',
    shortTitle: 'Biometric Science',
    summary:
      'Research into the scientific and computational foundations of biometric recognition and identification.',
    areas: [
      'Fingerprint recognition',
      'Facial recognition',
      'Iris recognition',
      'Palm and vein recognition',
      'Multimodal biometrics',
      'Biometric matching and deduplication',
      'Biometric quality assessment',
      'Large-scale 1:N identification',
      'AI-based biometric recognition',
      'Biometric presentation attack detection',
    ],
    accent: 'terracotta',
  },
  {
    id: 'privacy-preserving',
    number: '5.2',
    title: 'Privacy-Preserving Digital Identity',
    shortTitle: 'Privacy-Preserving Identity',
    summary:
      'Research into methods of protecting personal and biometric information while maintaining the operational effectiveness of identity systems.',
    areas: [
      'Differential privacy',
      'Biometric template protection',
      'Secure biometric matching',
      'Privacy-preserving record linkage',
      'Federated learning',
      'Cryptographic approaches to identity protection',
      'Biometric data minimisation',
      'Privacy risk measurement and optimisation',
    ],
    accent: 'teal',
  },
  {
    id: 'trustworthy-ai',
    number: '5.3',
    title: 'Trustworthy Artificial Intelligence',
    shortTitle: 'Trustworthy AI',
    summary:
      'Research into the reliability, transparency, fairness and accountability of AI-powered identity systems.',
    areas: [
      'Algorithmic fairness',
      'Demographic performance evaluation',
      'Explainable AI',
      'AI model robustness',
      'Human oversight',
      'Automated decision-making risks',
      'AI audit methodologies',
      'Responsible AI deployment',
    ],
    accent: 'ochre',
  },
  {
    id: 'identity-infrastructure',
    number: '5.4',
    title: 'Digital Identity Infrastructure and Security',
    shortTitle: 'Infrastructure & Security',
    summary:
      'Research into the design, architecture, resilience and security of digital identity systems.',
    areas: [
      'Foundational digital identity',
      'National identity infrastructure',
      'Decentralised and interoperable identity systems',
      'Identity authentication and verification',
      'Identity fraud prevention',
      'Identity lifecycle management',
      'Cross-system interoperability',
      'Identity infrastructure resilience',
      'Digital identity sovereignty',
    ],
    accent: 'slate',
  },
  {
    id: 'human-rights-inclusion',
    number: '5.5',
    title: 'Human Rights, Inclusion and Emerging Identity Challenges',
    shortTitle: 'Human Rights & Inclusion',
    summary:
      'Research into the social implications of biometric and AI-powered identity technologies.',
    areas: [
      'Biometric exclusion',
      "Children's digital identity",
      'Consent and identity rights',
      'Identity protection for vulnerable populations',
      'Digital identity and persons with disabilities',
      'Refugees and displaced populations',
      'Alternative identity verification',
      'Long-term privacy implications of permanent biometric records',
    ],
    accent: 'plum',
  },
];

export const RESEARCH_PROJECTS: ResearchProject[] = [
  {
    id: 'project-adaptive-dp',
    code: 'ABIRI-RP-01',
    number: 'Ongoing Study',
    title:
      'Scale-Aware Adaptive Differential Privacy for Large-Scale 1:N Biometric Identification',
    proposedTitle:
      'Characterizing the Privacy-Performance-Scalability Trade-off in Civil Registry and Election Contexts.',
    focus: [
      'Investigate scale-aware adaptive differential privacy mechanisms for large-scale 1:N biometric identification systems.',
      'Characterize the joint privacy, recognition performance, and operational scalability trade-offs across civil registry and election deployments.',
    ],
    expectedContributions: [
      'Scale-aware adaptive differential privacy formulation',
      'Empirical privacy-performance-scalability trade-off characterization',
      'Benchmarking for civil registry and election-scale identification',
      'Practical deployment guidelines for privacy-preserving 1:N matching',
    ],
    pillarIds: ['biometric-science', 'privacy-preserving', 'identity-infrastructure'],
  },
  {
    id: 'project-1',
    code: 'ABIRI-RP-02',
    number: 'Charter Project 1',
    title: 'Trustworthy Biometric Identification at Scale',
    proposedTitle:
      'Predicting Demographic Differentials in Differentially Private 1:N Face Identification at Scale',
    focus: [
      'Investigate the mathematical and computational relationships between biometric identification accuracy, privacy protection, demographic fairness and operational scalability.',
      'Explore how these competing requirements can be jointly modelled, measured and optimised.',
    ],
    expectedContributions: [
      'Mathematical evaluation framework',
      'Experimental biometric performance analysis',
      'Privacy and fairness trade-off models',
      'Recommendations for large-scale identification systems',
    ],
    pillarIds: ['biometric-science', 'trustworthy-ai', 'privacy-preserving'],
  },
  {
    id: 'project-2',
    code: 'ABIRI-RP-03',
    number: 'Charter Project 2',
    title: 'Privacy-Preserving Biometrics and Digital Identity',
    proposedTitle:
      'Privacy-Preserving Biometric Identification: Evaluating Technical Approaches for Secure and Efficient Digital Identity Systems.',
    focus: [
      'Investigate how privacy-enhancing technologies can reduce the risks associated with biometric data collection, storage, processing and matching.',
    ],
    expectedContributions: [
      'Comparative evaluation of privacy-preserving approaches',
      'Experimental implementations',
      'Biometric privacy risk assessment methodology',
      'Recommendations for secure identity infrastructure',
    ],
    pillarIds: ['privacy-preserving', 'identity-infrastructure'],
  },
  {
    id: 'project-3',
    code: 'ABIRI-RP-04',
    number: 'Charter Project 3',
    title: 'Children, Artificial Intelligence and the Future of Digital Identity',
    proposedTitle:
      'Children and the Future of Digital Identity: Privacy, Consent, Biometric Rights and the Implications of AI-Powered Identification.',
    focus: [
      "Examine the long-term implications of assigning, collecting, storing and using children's biometric and digital identity information.",
    ],
    expectedContributions: [
      "Research on children's digital identity rights",
      'Analysis of consent and parental responsibility',
      'Examination of long-term biometric privacy risks',
      'Recommendations for child-centred identity protection',
    ],
    pillarIds: ['human-rights-inclusion', 'trustworthy-ai'],
  },
];

export const METHODOLOGIES: MethodologyCategory[] = [
  {
    code: 'A',
    title: 'Mathematical and theoretical research',
    items: [
      'Mathematical modelling',
      'Probability and statistical analysis',
      'Optimisation',
      'Privacy-utility trade-off analysis',
      'Fairness measurement',
    ],
  },
  {
    code: 'B',
    title: 'Experimental and computational research',
    items: [
      'Machine learning experiments',
      'Computer vision',
      'Biometric algorithm evaluation',
      'Simulation and benchmarking',
      'Prototype development',
    ],
  },
  {
    code: 'C',
    title: 'Empirical research',
    items: [
      'Comparative case studies',
      'Analysis of publicly available datasets',
      'Structured interviews where ethically approved',
      'Institutional and technology assessments',
    ],
  },
  {
    code: 'D',
    title: 'Policy and interdisciplinary research',
    items: [
      'Literature reviews',
      'Regulatory analysis',
      'Comparative policy research',
      'Human rights and technology impact assessments',
    ],
  },
];

export const GEOGRAPHIC_PRIORITIES = [
  {
    country: 'Nigeria',
    region: 'West Africa',
    note: 'Large-scale national digital identity rollout, foundational biometric registration, and deduplication at scale.',
  },
  {
    country: 'Kenya',
    region: 'East Africa',
    note: 'Digital public infrastructure, legal frameworks, and human rights jurisprudence around biometric identity.',
  },
  {
    country: 'Ghana',
    region: 'West Africa',
    note: 'National identity integration across public services, financial inclusion, and SIM/civil registries.',
  },
  {
    country: 'South Africa',
    region: 'Southern Africa',
    note: 'Data protection governance, identity verification ecosystems, and institutional research networks.',
  },
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    role: 'Lead Researcher',
    name: 'Ikechukwu Chukwu',
    badge: 'Founder & Independent Researcher',
    image: '/images/ikechukwu-chukwu.jpg',
    bio: 'Founder and Lead Researcher at ABIRI, directing the initiative’s scientific agenda, mathematical and computational modelling, experimental biometric research, and international research collaborations.',
    researchFocus: [
      'Privacy-Preserving Biometrics & Differential Privacy',
      'Large-Scale 1:N Biometric Identification',
      'Demographic Fairness & Algorithmic Auditing',
      'Digital Identity Infrastructure & Security',
    ],
    responsibilities: [
      'Establishing research priorities',
      'Developing research proposals',
      'Leading technical and academic research',
      'Supervising experimental work',
      'Coordinating research collaborations',
      'Preparing academic publications',
      'Representing ABIRI at appropriate research events',
    ],
  },
  {
    role: 'Early-Career Researcher (ECR)',
    name: 'Nufi Olanna Nana Chukwu',
    badge: 'Founding Research Team',
    image: '/images/nufi-chukwu.jpg',
    bio: 'Early-Career Researcher at ABIRI, developing foundational research competence across mathematics, programming, biometric technology studies, and machine learning experimentation.',
    researchFocus: [
      'Foundational Mathematics & Scientific Computing',
      'Biometric Technology Studies',
      'AI & Machine Learning Experiments',
      "Children's Digital Identity & Rights",
    ],
    responsibilities: [
      'Literature reviews',
      'Foundational mathematics and programming',
      'Biometric technology studies',
      'AI and machine learning experiments',
      'Research summaries',
      'Independent research questions',
      'Participation in appropriate research presentations',
    ],
    note: 'Supported through structured mentorship, age-appropriate responsibilities, and continued formal education.',
  },
];

export const EXPECTED_OUTPUTS = [
  'Peer-reviewed academic publications',
  'Working papers and technical reports',
  'Mathematical and computational models',
  'Experimental prototypes',
  'Open-source research tools where appropriate',
  'Comparative African identity systems assessments',
  'Technical evaluation frameworks',
  'Research presentations and conference contributions',
  'Policy briefs and implementation recommendations',
  'Research collaborations and capacity-building activities',
];

export const ROADMAP_PHASES: RoadmapPhase[] = [
  {
    phase: 'Phase 1',
    title: 'Foundation and Research Preparation',
    timeframe: 'December 2026 – February 2027',
    status: 'Active',
    deliverables: [
      "Establish ABIRI's research identity",
      'Complete the initial literature review',
      'Refine research questions',
      'Identify research gaps',
      'Develop detailed research protocols',
    ],
  },
  {
    phase: 'Phase 2',
    title: 'Research and Comparative Assessment',
    timeframe: 'March – May 2027',
    status: 'Upcoming',
    deliverables: [
      'Study relevant African digital identity systems',
      'Identify technical and governance challenges',
      'Review available biometric datasets',
      'Establish research collaborations',
    ],
  },
  {
    phase: 'Phase 3',
    title: 'Technical Research and Experimentation',
    timeframe: 'June – September 2027',
    status: 'Upcoming',
    deliverables: [
      'Conduct biometric and AI experiments',
      'Develop mathematical models',
      'Evaluate privacy and fairness trade-offs',
      'Document experimental findings',
    ],
  },
  {
    phase: 'Phase 4',
    title: 'Framework Development and Validation',
    timeframe: 'October 2027 – January 2028',
    status: 'Upcoming',
    deliverables: [
      'Develop technical frameworks',
      'Validate research findings',
      'Prepare working papers',
      'Seek feedback from relevant experts',
    ],
  },
  {
    phase: 'Phase 5',
    title: 'Publication and Dissemination',
    timeframe: 'February – June 2028',
    status: 'Upcoming',
    deliverables: [
      'Complete research reports',
      'Submit academic manuscripts',
      'Prepare conference presentations',
      'Demonstrate selected research prototypes',
      'Establish longer-term research partnerships',
    ],
  },
];

export const ETHICS_COMMITMENTS = [
  'Respect privacy and individual identity rights.',
  'Avoid unauthorised collection or processing of biometric data.',
  'Use appropriately licensed or publicly available datasets.',
  'Apply suitable consent and ethical safeguards.',
  'Document research limitations.',
  'Publish findings transparently.',
  'Disclose relevant funding and conflicts of interest.',
  'Avoid discriminatory or harmful applications of biometric technologies.',
];

export const PARTNERSHIP_CATEGORIES = [
  'Universities and academic research institutions',
  'Biometric and identity technology research organisations',
  'Civil society and public-interest organisations',
  'Data protection and digital rights institutions',
  'Responsible technology companies and research laboratories',
  'International research networks and professional associations',
  'Relevant public institutions, where collaboration is appropriate and independently agreed',
];

export const GOVERNANCE_PROJECT_RECORDS = [
  'A written research proposal and clearly defined research questions',
  'A literature review and record of relevant sources',
  'A documented methodology and analysis plan',
  'A data provenance, licensing and access record',
  'A risk and research ethics assessment',
  'Reproducible code, experiment logs and version-controlled materials where applicable',
  'A record of limitations, assumptions and conflicts of interest',
  'A publication and dissemination plan',
];

export const FUNDING_SOURCES = [
  'Academic and scientific research grants',
  'Scholarships, fellowships and research awards',
  'Sponsored research with appropriate independence safeguards',
  'Institutional and university collaborations',
  'Philanthropic and public-interest funding',
  'Carefully defined technical research contracts',
  'In-kind support, such as access to computing resources, software or research facilities',
];

export const INSTITUTIONAL_STRUCTURES = [
  'A non-profit research organisation for public-interest research, education and capacity development.',
  'A private limited company for commercial research services, software, technology products and intellectual property development.',
  'A partnership with an existing university or research institution.',
];

export const PROGRESS_MEASURES = [
  'Completion of a documented research agenda and project protocols.',
  'Completion of substantive literature reviews for the selected research projects.',
  'Development and documentation of reproducible technical experiments.',
  'Preparation and submission of research manuscripts to appropriate scholarly venues.',
  'Production of technical reports, working papers or policy briefs where relevant.',
  'Development and evaluation of at least one research prototype or technical tool, subject to feasibility.',
  'Engagement with qualified academic and technical reviewers.',
  'Participation in relevant research conferences and knowledge-sharing activities.',
  "Development of the young researcher's foundational research and technical skills while maintaining her formal education.",
  'Identification of credible opportunities for future collaboration and institutional development.',
];

export const FOUNDING_PRINCIPLES: FoundingPrinciple[] = [
  {
    title: 'Scientific rigour',
    description: 'Research questions, methods, analysis and conclusions will be documented and open to appropriate scrutiny.',
  },
  {
    title: 'Human dignity',
    description: 'Identity technologies should respect the rights, agency and dignity of the people they affect.',
  },
  {
    title: 'Privacy by design',
    description: 'Privacy and data protection should be considered from the earliest stages of system design and research.',
  },
  {
    title: 'Fairness and inclusion',
    description: 'Research should examine who benefits, who may be disadvantaged and what safeguards or alternatives are necessary.',
  },
  {
    title: 'Security and resilience',
    description: 'Identity systems should be assessed for threats, misuse, failure and recovery, not only for their intended functionality.',
  },
  {
    title: 'Transparency and accountability',
    description: 'Methods, limitations, funding and relevant conflicts of interest should be disclosed appropriately.',
  },
  {
    title: 'African relevance and global standards',
    description: 'ABIRI will investigate challenges grounded in African contexts while contributing to and learning from international scientific work.',
  },
  {
    title: 'Responsible innovation',
    description: 'Technical progress should be evaluated alongside its social, legal, ethical and operational consequences.',
  },
];
