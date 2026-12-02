import {
    Github,
    Linkedin,
    Mail,
    Globe,
    GraduationCap,
    Shield,
    KeyRound,
    Network,
    Brain,
    Cpu,
} from "lucide-react";
import { basePath } from "@/lib/site";

export const personalInfo = {
    name: "Muntakimur Rahaman",
    shortName: "Muntakim",
    role: "M.Eng.Sc. Candidate in Cybersecurity & Networking",
    roleShort: "AI & Cybersecurity Researcher",
    affiliation: "Multimedia University · Graduate Research Assistant",
    tagline:
        "AI-enabled cyber-physical systems security · privacy-preserving network monitoring · quantum-safe networking",
    location: "Cyberjaya / Kuala Lumpur, Malaysia",
    email: "muntakim.cse@gmail.com",
    phone: "+60 17-404 9373",
    orcid: "0009-0000-8368-6578",
    orcidUrl: "https://orcid.org/0009-0000-8368-6578",
    scholarUrl:
        "https://scholar.google.com/scholar?q=%22Muntakimur+Rahaman%22",
    availability:
        "Open to PhD opportunities starting in 2027, and to research collaborations in AI security, privacy-preserving monitoring, and quantum-safe networking.",
    bio: [
        "I am a graduate researcher in cybersecurity and networking at Multimedia University, Malaysia, where my work sits at the intersection of applied machine learning and network security. I develop reproducible methods for encrypted-traffic classification, anomaly and zero-day detection, and privacy-preserving monitoring when operational data are dynamic, noisy, and only partially labelled.",
        "Alongside my research, I have spent more than six years building applied AI and data-science systems across energy, fintech, and enterprise software. I currently serve as AI Lead / Acting Technical Lead at Orbix IT Solution and as a Graduate Research Assistant supported by Telekom Malaysia. My broader agenda connects robust learning, safe decision-making, and quantum-safe communication for future cyber-physical infrastructure.",
    ],
    image: "/images/muntakim.jpg",
    cv: `${basePath}/Muntakim_CV.pdf`,
    socials: [
        {
            name: "GitHub",
            href: "https://github.com/muntakim1",
            icon: Github,
        },
        {
            name: "LinkedIn",
            href: "https://linkedin.com/in/muntakim1",
            icon: Linkedin,
        },
        {
            name: "Google Scholar",
            href: "https://scholar.google.com/scholar?q=%22Muntakimur+Rahaman%22",
            icon: GraduationCap,
        },
        {
            name: "ORCID",
            href: "https://orcid.org/0009-0000-8368-6578",
            icon: Globe,
        },
        {
            name: "Email",
            href: "mailto:muntakim.cse@gmail.com",
            icon: Mail,
        },
    ],
};

export const researchInterests = [
    {
        title: "AI-Enabled Cyber-Physical Systems Security",
        description:
            "Machine-learning security pipelines for IoT, IoMT, O-RAN, and encrypted network environments, where operational data are dynamic, noisy, and only partially labelled.",
        icon: Shield,
    },
    {
        title: "Privacy-Preserving Network Monitoring",
        description:
            "Payload-free encrypted-traffic intelligence from packet bursts, flow statistics, TLS/QUIC behaviour, and protocol-level metadata rather than packet contents.",
        icon: Network,
    },
    {
        title: "Anomaly, Zero-Day & Drift-Robust Learning",
        description:
            "Few-shot and meta-learning, open-world traffic classification, adaptation-detection trade-offs, domain shift, and drift recovery for novel or evolving threats.",
        icon: Brain,
    },
    {
        title: "Safe Optimization & Decision Science",
        description:
            "Chance-constrained swarm search, safety-budgeted reinforcement learning, and contextual adversarial bandits for network and service-management decisions.",
        icon: Cpu,
    },
    {
        title: "Quantum-Safe & Crypto-Agile Networking",
        description:
            "QKD/PQC service management, key-pool dynamics, crypto-agility, key-as-a-service modelling, and quantum-safe O-RAN security.",
        icon: KeyRound,
    },
    {
        title: "Reproducible Cybersecurity Research Software",
        description:
            "Seed-level reporting, same-budget baselines, leakage-aware splits, ablation studies, dataset export, and controller interfaces for rigorous experimentation.",
        icon: Cpu,
    },
];

export const news = [
    {
        date: "Dec 2026",
        category: "Review",
        text: "New manuscript “When Offline AUROC Misleads” is under review at Cybersecurity (SpringerOpen).",
        href: null,
    },
    {
        date: "Nov 2026",
        category: "Publication",
        text: "Paper “Locating and Repairing Negative Transfer in Few-Shot IoT and Encrypted Traffic Classification” published in Machine Learning and Knowledge Extraction (MDPI).",
        href: "https://doi.org/10.3390/make8110377",
    },
    {
        date: "Nov 2026",
        category: "Review",
        text: "QKD Studio manuscript received a major-revision decision at IEEE Transactions on Network and Service Management.",
        href: null,
    },
    {
        date: "Jul 2026",
        category: "Talk",
        text: "Presented “Benchmarking Deep and Ensemble Learning for HTTPS Traffic Classification” at IEEE TENSYMP 2026 in Penang; received Best Presenter recognition.",
        href: "https://doi.org/10.1109/TENSYMP68909.2026.11703995",
    },
    {
        date: "May 2026",
        category: "Award",
        text: "Awarded a Gold Medal at ITEX 2026 for hybrid reinforcement-learning orchestration of PQC and QKD for quantum-safe networking.",
        href: null,
    },
    {
        date: "2026",
        category: "Patent",
        text: "Filed a patent application for an episodic Transformer framework for cross-domain encrypted-traffic analysis.",
        href: null,
    },
    {
        date: "2026",
        category: "Publication",
        text: "Systematic literature review on data-efficient and adaptive learning for encrypted traffic classification published in Computers (MDPI).",
        href: "https://doi.org/10.3390/computers15050319",
    },
    {
        date: "2026",
        category: "Service",
        text: "Volunteered on the organising team for IEEE WCNC 2026 at the Kuala Lumpur Convention Centre.",
        href: null,
    },
    {
        date: "Jun 2025",
        category: "Appointment",
        text: "Joined Multimedia University as a Graduate Research Assistant, supported by Telekom Malaysia.",
        href: null,
    },
];

export const experiences = [
    {
        "company": "Multimedia University / TM R&D-funded research",
        "role": "Graduate Research Assistant",
        "period": "Jun 2025 – Present",
        "location": "Cyberjaya, Malaysia",
        "type": "research",
        "highlights": [
            "Develop reproducible Python / PyTorch experiments for data-efficient encrypted-traffic intelligence, with matched controls, ablations and cross-domain robustness tests.",
            "Published a control-led evaluation protocol that found a +17.0-point in-domain gain and a 12.8-point reversal under held-out shift; a retrospective routing repair raised accuracy from 77.0% to 91.4% without retraining, matching a target-only classifier.",
            "Built QKD Studio, a deterministic controller-in-the-loop service-management simulator with key-pool dynamics, telemetry, replay and experiment provenance.",
            "Investigate stochastic network optimization, safety-constrained control, certified swarm search and network QoS / security trade-offs."
        ]
    },
    {
        "company": "Orbix IT Solution Sdn. Bhd.",
        "role": "AI Lead / Acting Technical Lead",
        "period": "2026 – Present",
        "location": "Malaysia",
        "type": "industry",
        "highlights": [
            "Lead client-facing AI/ML solution architecture and hands-on delivery, aligning business workflows, algorithms, engineering scope and product demonstrations.",
            "LawAI: led a legal practice CRM and intelligent-workflow prototype with client and matter lookup, searchable records, billing requirements and legal AI retrieval use cases.",
            "CetakPro AI Designer: steered the printing-industry product concept and demo, combining order and workflow management with AI-assisted design.",
            "Develop agentic AI workflows and cloud-backed services across Python, Django / FastAPI, React, PostgreSQL and AWS."
        ]
    },
    {
        "company": "VedTeq (project-based)",
        "role": "Technical Lead / GenAI Data Scientist",
        "period": "Jan – Mar 2025",
        "location": "Remote",
        "type": "industry",
        "highlights": [
            "Architected Gemini/search-enabled recommendation, retrieval and AI-assistant workflows using web-derived and user-portfolio information.",
            "Led technical design and integration of multi-agent data-ingestion pipelines and conversational interfaces."
        ]
    },
    {
        "company": "Innova Analytics",
        "role": "Senior Data Scientist",
        "period": "Jun 2022 – Jan 2025",
        "location": "Australia / Remote",
        "type": "industry",
        "highlights": [
            "Developed predictive-maintenance and time-series analytics for compressor and energy-asset operations, including telemetry, anomaly indicators and operational dashboards.",
            "Built cloud and industrial-data pipelines with Python, SQL, PySpark, GCP / AWS and AVEVA PI / OT sources for model training and stakeholder reporting.",
            "Delivered computer-vision safety monitoring, PPE detection and applied ML solutions with engineering and business teams."
        ]
    },
    {
        "company": "Leading Engineers Solutions",
        "role": "Data Scientist",
        "period": "Apr 2021 – May 2022",
        "location": "Remote · Australia",
        "type": "industry",
        "highlights": [
            "Built forecasting, regression and machine-learning solutions, translating operational requirements into reusable Python / SQL preparation, modelling and dashboard workflows."
        ]
    },
    {
        "company": "FamaCash",
        "role": "Data Science Intern",
        "period": "Nov 2020 – Apr 2021",
        "location": "Remote",
        "type": "industry",
        "highlights": [
            "Supported analytical modelling, business reporting and data processing in a financial-services environment."
        ]
    }
];

export const education = [
    {
        institution: "Multimedia University (MMU)",
        degree: "M.Eng.Sc. (by Research) — Cybersecurity & Networking",
        faculty: "Faculty of Artificial Intelligence and Engineering",
        location: "Cyberjaya, Malaysia",
        year: "2025 – Present",
        description:
            "Graduate Research Assistant. Research on AI-assisted threat detection, encrypted traffic classification, privacy-aware network monitoring, QKD/PQC orchestration, adaptive network control and quantum-safe service management. Expected completion: March 2027.",
        highlight: "Funded GRA supported by Telekom Malaysia · 2 published journal articles · 1 published IEEE TENSYMP paper · manuscripts under review",
    },
    {
        institution: "Bangladesh Army International University of Science and Technology (BAIUST)",
        degree: "B.Sc. (Hons.) in Computer Science and Engineering",
        faculty: "Faculty of Engineering",
        location: "Comilla, Bangladesh",
        year: "2016 – 2020",
        description:
            "Undergraduate thesis: Bangla Song Genre Classification using Bi-LSTM — deep sequence modelling for audio genre recognition.",
        highlight: "CGPA: 3.74 / 4.00 · Dean's List Award",
    },
];

export const publications = [
    {
        "type": "journal",
        "title": "Locating and Repairing Negative Transfer in Few-Shot IoT and Encrypted Traffic Classification with a Control-Led Evaluation Protocol",
        "authors": "Rahaman, M., Mahmud, A., Abd Aziz, A., Abujawa, O. M. S., & Chin, J.-J.",
        "venue": "Machine Learning and Knowledge Extraction, 8(11), 377",
        "year": "2026",
        "status": "Published · 12 November 2026",
        "url": "https://doi.org/10.3390/make8110377",
        "tags": [
            "Few-Shot Learning",
            "Negative Transfer",
            "Control-Led Evaluation",
            "First Author"
        ],
        "description": "A control-led protocol auditing adaptation under domain shift. It found a +17.0-point in-domain gain and a 12.8-point reversal on a held-out target. A retrospective support-set router repaired accuracy from 77.0% to 91.4% without retraining, matching a target-only classifier; unfamiliar networks remain a limitation."
    },
    {
        "type": "journal",
        "title": "A Systematic Literature Review on Data-Efficient and Adaptive Learning Techniques for Encrypted Traffic Classification Under Modern Protocols",
        "authors": "Rahaman, M., Mahmud, A., Abd Aziz, A., Abujawa, O. M. S., & Chin, J.-J.",
        "venue": "Computers, 15(5), 319",
        "year": "2026",
        "status": "Published",
        "url": "https://doi.org/10.3390/computers15050319",
        "tags": [
            "PRISMA 2020",
            "Encrypted Traffic",
            "TLS / QUIC",
            "First Author"
        ],
        "description": "A systematic review of data-efficient and adaptive learning for encrypted-traffic classification under modern protocols."
    },
    {
        "type": "conference",
        "title": "Benchmarking Deep and Ensemble Learning for HTTPS Traffic Classification: The Case for Packet-Burst Statistics and Interpretability",
        "authors": "Rahaman, M. et al.",
        "venue": "IEEE Region 10 Symposium (TENSYMP), Penang, Malaysia",
        "year": "2026",
        "status": "Published / Presented",
        "url": "https://doi.org/10.1109/TENSYMP68909.2026.11703995",
        "tags": [
            "HTTPS",
            "Packet-Burst Statistics",
            "Interpretability"
        ],
        "description": "Benchmarks deep and ensemble models for HTTPS traffic classification using packet-burst statistics and interpretable features. Received IEEE TENSYMP 2026 Best Presenter recognition.",
        "image": "/eventphotos/IEEE_10_SYMP_2026_upcoming/B859A90B-54A6-41AC-93D0-9E2851E8D7E6_1_105_c.jpeg",
        "imageAlt": "IEEE TENSYMP 2026 HTTPS traffic classification presentation"
    },
    {
        "type": "manuscript",
        "title": "QKD Studio: A Reproducible Discrete-Time Testbed for Service-Management and Closed-Loop Control Experiments in Quantum Key Distribution Networks",
        "authors": "Rahaman, M., & Mahmud, A.",
        "venue": "IEEE Transactions on Network and Service Management",
        "year": "2026",
        "status": "Under review · resubmission",
        "url": "#",
        "tags": [
            "QKD",
            "Service Management",
            "Closed-Loop Control"
        ],
        "description": "A deterministic discrete-time testbed for QKD key-pool and service-demand experiments, with telemetry, replay, run provenance and a programmable control plane. Research code is private; a demonstration or access can be requested."
    },
    {
        "type": "manuscript",
        "title": "Which Key Unit? Calibrating Skip-Free Stochastic Models of QKD Key Buffers on Real Key-Generation Traces",
        "authors": "Rahaman, M. et al.",
        "venue": "IEEE QCNC 2027, Track 3",
        "year": "2027",
        "status": "Under review",
        "url": "#",
        "tags": [
            "QKD",
            "Key Buffers",
            "Stochastic Models"
        ],
        "description": "Studies key-unit calibration for skip-free stochastic QKD buffer models using real key-generation traces."
    },
    {
        "type": "manuscript",
        "title": "IMBANG: Balancing DDoS Mitigation and Service Outages with Safety-Spanning Group-Relative Policy Optimisation",
        "authors": "Rahaman, M. et al.",
        "venue": "IEEE Transactions on Network and Service Management",
        "year": "2026",
        "status": "Under review",
        "url": "#",
        "tags": [
            "Safe RL",
            "GRPO",
            "DDoS Mitigation"
        ],
        "description": "A safety-budgeted, critic-free GRPO policy balancing mitigation and service continuity. In simulation, it reduced severe service outages by 57% against Sentinel across the reported evaluation."
    },
    {
        "type": "manuscript",
        "title": "When Offline AUROC Misleads: Memory, Context, and Causal-Alarm Trade-offs in Open-Set IoT Intrusion Detection",
        "authors": "Rahaman, M. et al.",
        "venue": "Cybersecurity (SpringerOpen)",
        "year": "2026",
        "status": "Under review",
        "url": "#",
        "tags": [
            "Open-Set Detection",
            "Intrusion Detection",
            "IoT Security",
            "Evaluation"
        ],
        "description": "Examines when offline AUROC misleads model selection in open-set IoT intrusion detection, analysing memory, context, and causal-alarm trade-offs for deployment-oriented evaluation."
    }
];

export const patents = [
    {
        title:
            "Cognitive Traffic Adaptation: An Episodic Transformer Framework for Cross-Domain Encrypted Traffic Analysis",
        inventor: "Rahaman, M.",
        year: "2026",
        status: "Patent application filed",
        description:
            "An episodic Transformer framework targeting concept drift and zero-day attacks in cross-domain encrypted-traffic analysis.",
        tags: ["Transformer", "Episodic Learning", "Zero-Day"],
    },
];

export const researchSoftware = [
    {
        title: "TrafficMAML",
        subtitle: "Few-shot and privacy-aware encrypted-traffic intelligence",
        year: "2026",
        url: "https://github.com/muntakim1/trafficmaml-framework",
        summary:
            "A reproducible few-shot learning framework for encrypted traffic classification under domain shift, zero-day classes, and drift conditions. It implements leakage-aware splits and same-budget baseline controls for TLS, QUIC, HTTPS, IoT, and IoMT traffic.",
        highlights: [
            "Few-shot and meta-learning evaluation for scarce labels",
            "Matched controls and cross-domain robustness tests",
            "Published MAKE evaluation and negative-transfer diagnosis",
        ],
        tags: ["Meta-Learning", "Zero-Day", "Traffic Classification", "Drift"],
    },
    {
        title: "QKD Studio",
        subtitle: "Quantum-safe network service-management testbed",
        year: "2026",
        url: "mailto:muntakim.cse@gmail.com?subject=QKD%20Studio%20demo%20or%20research%20access",
        summary:
            "A Rust / Tauri research testbed combining a geospatial topology editor, deterministic QKD simulation, key-pool dynamics, and controller-in-the-loop evaluation. Research code is private; demonstrations and access are available on request.",
        highlights: [
            "Discrete-time simulation with key-pool and service-demand modelling",
            "QKD/PQC selection, routing policies, and controller interfaces",
            "Deterministic replay, run provenance, and REST/WebSocket control",
        ],
        tags: ["QKD", "PQC", "Crypto-Agility", "Rust", "Tauri"],
    },
    {
        title: "Data-Efficient Encrypted Traffic Intelligence",
        subtitle: "Systematic and empirical research programme",
        year: "2026",
        url: "https://doi.org/10.3390/computers15050319",
        summary:
            "A research programme reviewing and benchmarking data-efficient, adaptive encrypted traffic classification under modern protocols, with payload-free monitoring and reproducible evaluation.",
        highlights: [
            "First-author MDPI Computers systematic review",
            "Payload-free monitoring through metadata and flow statistics",
            "Privacy-preserving cybersecurity constraints",
        ],
        tags: ["Encrypted Traffic", "Privacy", "TLS / QUIC", "IoT / IoMT"],
    },
    {
        title: "Crypto-Agile Quantum-Safe O-RAN",
        subtitle: "Adversarial bandits for adaptive security control",
        year: "2026",
        url: "#",
        summary:
            "A framework for selecting quantum-safe security options under strategic eavesdropping and adversarial operating conditions, with threat modelling and trustworthy control decisions.",
        highlights: [
            "Adaptive security for future cyber-physical communication systems",
            "Threat modelling for strategic eavesdropping scenarios",
            "Contextual EXP3 evaluation across 20 seeds",
        ],
        tags: ["O-RAN", "Adversarial Bandits", "PQC", "QKD"],
    },
];

export const achievements = [
    {
        title: "Best Presenter — IEEE TENSYMP 2026",
        organization: "IEEE Region 10 Symposium · Penang, Malaysia",
        year: "2026",
        description: "Recognition for the presentation on HTTPS traffic classification, packet-burst statistics and interpretability.",
    },
    {
        title: "Gold Medal — ITEX 2026",
        organization:
            "International Invention, Innovation & Technology Exhibition · Kuala Lumpur, Malaysia",
        year: "2026",
        description:
            "Awarded for \"Hybrid RL-based PQC and QKD Orchestration for Quantum-Safe Networking\" — a reinforcement-learning controller for jointly orchestrating post-quantum cryptography and quantum key distribution.",
    },
    {
        title: "Fully Funded Graduate Research Assistantship",
        organization: "Multimedia University · supported by Telekom Malaysia",
        year: "2025 – 2027",
        description:
            "Funded research appointment supporting work on cybersecurity and networking, AI-assisted threat detection, encrypted traffic intelligence, and quantum-safe service management.",
    },
    {
        title: "Cisco AI Innovation Award",
        organization: "Cisco",
        year: "2024",
        description:
            "Recognised for an AI-powered railway safety system achieving >90% incident-detection accuracy, deployed on edge hardware.",
    },
    {
        title: "Dean's List Award",
        organization: "Bangladesh Army International University of Science and Technology",
        year: "2016 – 2020",
        description:
            "Academic recognition during B.Sc. studies in Computer Science and Engineering.",
    },
    {
        title: "Commonwealth of Learning Scholarship",
        organization: "Coursera",
        year: "2020 – 2021",
        description:
            "Scholarship-supported online study during early applied AI and data-science training.",
    },
];

export const service = [
    {
        role: "Volunteer, Organising Team",
        organization: "IEEE Wireless Communications and Networking Conference (WCNC) 2026",
        venue: "Kuala Lumpur Convention Centre (KLCC)",
        location: "Kuala Lumpur, Malaysia",
        year: "2026",
        description:
            "Supported event operations for one of the flagship IEEE ComSoc conferences.",
    },
    {
        role: "Presenter",
        organization: "IEEE Region 10 Symposium (TENSYMP) 2026",
        venue: "Penang, Malaysia",
        location: "Penang, Malaysia",
        year: "2026",
        description:
            "Presented peer-reviewed work on HTTPS traffic classification and received Best Presenter recognition.",
    },
    {
        role: "Research Demonstration",
        organization: "Festival Idea Putrajaya 2026",
        venue: "Putrajaya, Malaysia",
        location: "Putrajaya, Malaysia",
        year: "2026",
        description:
            "Demonstrated QKD Studio and quantum-safe networking research, including hybrid PQC–QKD orchestration.",
    },
];

export const events = [
    {
        slug: "ITEX_2026",
        title: "ITEX 2026 — Gold Medal Win",
        venue: "Kuala Lumpur, Malaysia",
        date: "May 2026",
        summary:
            "Awarded a Gold Medal at the International Invention, Innovation & Technology Exhibition for the Hybrid RL-based PQC/QKD orchestration project.",
        cover: "/eventphotos/ITEX_2026/IMG_0384.JPG",
        photos: [
            "/eventphotos/ITEX_2026/IMG_0384.JPG",
            "/eventphotos/ITEX_2026/IMG_0387.JPG",
            "/eventphotos/ITEX_2026/ebd94244-1a9f-4c07-953e-680a7d27f65a.jpg",
            "/eventphotos/ITEX_2026/WhatsApp Image 2026-05-19 at 22.42.07.jpeg",
            "/eventphotos/ITEX_2026/WhatsApp Image 2026-05-19 at 22.53.22.jpeg",
            "/eventphotos/ITEX_2026/WhatsApp Image 2026-05-21 at 11.46.19.jpeg",
            "/eventphotos/ITEX_2026/WhatsApp Image 2026-05-21 at 11.46.20.jpeg",
        ],
        tag: "Award",
    },
    {
        slug: "WCNC_VOLUNTEER_2026",
        title: "IEEE WCNC 2026 — Volunteer",
        venue: "Kuala Lumpur Convention Centre (KLCC)",
        date: "2026",
        summary:
            "Volunteered on the event-management team for the IEEE Wireless Communications and Networking Conference at KLCC.",
        cover: "/eventphotos/WCNC_VOLUNTEER_2026/IMG_9115.JPG",
        photos: [
            "/eventphotos/WCNC_VOLUNTEER_2026/IMG_9115.JPG",
            "/eventphotos/WCNC_VOLUNTEER_2026/IMG_9240.JPG",
            "/eventphotos/WCNC_VOLUNTEER_2026/IMG_9260.JPG",
            "/eventphotos/WCNC_VOLUNTEER_2026/IMG_0160.jpg",
            "/eventphotos/WCNC_VOLUNTEER_2026/6b7fd180-a16c-44ea-80c8-2d6922e2b6cf.jpg",
            "/eventphotos/WCNC_VOLUNTEER_2026/a120cb98-9c91-495e-ae09-32ceb6df3e08.jpg",
        ],
        tag: "Service",
    },
    {
        slug: "IEEE_10_SYMP_2026_upcoming",
        title: "IEEE Region 10 TENSYMP 2026 — Paper Presentation",
        venue: "Penang, Malaysia",
        date: "June 30 - July 1, 2026",
        summary:
            "Presented the accepted IEEE TENSYMP 2026 paper on ensemble learning, deep learning, packet-burst statistics, and HTTPS traffic classification.",
        cover: "/eventphotos/IEEE_10_SYMP_2026_upcoming/B859A90B-54A6-41AC-93D0-9E2851E8D7E6_1_105_c.jpeg",
        photos: [
            "/eventphotos/IEEE_10_SYMP_2026_upcoming/B859A90B-54A6-41AC-93D0-9E2851E8D7E6_1_105_c.jpeg",
            "/eventphotos/IEEE_10_SYMP_2026_upcoming/ECBA5980-E8F2-4D12-AECD-AD0DBAC41731_1_102_o.jpeg",
            "/eventphotos/IEEE_10_SYMP_2026_upcoming/CDA2C3DB-EE3C-43FB-8DDA-C8DC8E400C29_1_105_c.jpeg",
            "/eventphotos/IEEE_10_SYMP_2026_upcoming/7F0082F7-8B11-4147-81E0-8F8007817459_1_105_c.jpeg",
            "/eventphotos/IEEE_10_SYMP_2026_upcoming/555F9F3C-DEC8-415D-828B-DCA96C6A6EB6_1_105_c.jpeg",
            "/eventphotos/IEEE_10_SYMP_2026_upcoming/73D4CDAB-275D-4CD0-A968-7A176783803C_1_105_c.jpeg",
            "/eventphotos/IEEE_10_SYMP_2026_upcoming/A0AF6465-AC1A-4C11-BEDF-490BF1785B7F_1_105_c.jpeg",
        ],
        tag: "Talk",
    },
    {
        slug: "GDGKL_2025",
        title: "GDG Kuala Lumpur 2025",
        venue: "Kuala Lumpur, Malaysia",
        date: "2025",
        summary:
            "Attended the Google Developer Group Kuala Lumpur meetup — community gathering on emerging developer technologies.",
        cover: "/eventphotos/GDGKL_2025/IMG_7584.JPG",
        photos: [
            "/eventphotos/GDGKL_2025/IMG_7584.JPG",
            "/eventphotos/GDGKL_2025/IMG_7592.JPG",
            "/eventphotos/GDGKL_2025/IMG_7594.JPG",
            "/eventphotos/GDGKL_2025/IMG_7600.JPG",
        ],
        tag: "Community",
    },
    {
        slug: "6G_Talk_2025",
        title: "6G Talk 2025",
        venue: "Malaysia",
        date: "2025",
        summary:
            "Attended a 6G research talk on next-generation wireless and quantum-safe networking directions.",
        cover: "/eventphotos/6G_Talk_2025/IMG_7538.JPG",
        photos: ["/eventphotos/6G_Talk_2025/IMG_7538.JPG"],
        tag: "Talk",
    },
];

export const acknowledgment = {
    title: "Festival Idea Putrajaya 2026",
    image: "/eventphotos/Festival_Idea_Putrajaya_2026/quantum-chip.jpeg",
    imageAlt:
        "Muntakimur Rahaman holding a quantum chip at Festival Idea Putrajaya 2026",
    caption: "Festival Idea Putrajaya 2026 — holding a quantum chip.",
    paragraphs: [
        "A special thanks to Tan, a theoretical physicist from Universiti Teknologi Malaysia (UTM), for kindly letting me hold the precious quantum chip, sharing his knowledge, and, most importantly, encouraging me to pursue research in quantum technologies. His words of encouragement genuinely strengthened my motivation to explore this fascinating field further.",
        "As a fully funded Master's researcher and Graduate Research Assistant (GRA) at Multimedia University (MMU), I have been exploring Quantum Key Distribution (QKD), AI-driven simulation, and quantum-secure communication through our QKD Studio research platform.",
    ],
};

export const skills = {
    securityNetworking: [
        "AI-enabled CPS security",
        "Post-Quantum Cryptography (PQC)",
        "Quantum Key Distribution (QKD)",
        "TLS 1.3",
        "QUIC",
        "VPN / Tor analysis",
        "O-RAN security",
        "IoT / IoMT security",
        "Network-flow statistics",
        "Privacy-aware monitoring",
        "Intrusion Detection",
        "Protocol Security Analysis",
    ],
    optimization: ["Particle Swarm Optimization", "Chance Constraints", "Stochastic Optimization", "Safe RL / GRPO", "Contextual EXP3", "Monte Carlo Evaluation", "Scenario-Based Safety Certification"],
    aiml: [
        "Transformers",
        "CNNs",
        "LSTMs",
        "Reinforcement Learning",
        "Few-Shot / Zero-Shot",
        "Meta-Learning",
        "Domain Adaptation",
        "Drift Detection",
        "Anomaly Detection",
        "Zero-Day Detection",
        "XGBoost",
        "CatBoost",
        "Random Forest",
        "YOLOv8",
        "Prophet",
        "SAX",
    ],
    languages: ["Golang", "JavaScript / TypeScript", "Python", "Rust", "SQL / PostgreSQL", "Java", "C++", "C#", "ReactJS", "Node.js"],
    frameworks: ["TensorFlow", "PyTorch", "Keras", "Scikit-learn", "OpenCV", "LangChain", "LangGraph", "FastAPI", "Django", "React", "Flask"],
    edgeMlops: [
        "NVIDIA Jetson",
        "Docker",
        "Git",
        "Linux",
        "Airflow",
        "MLflow",
        "DVC",
        "SageMaker",
        "Tauri",
    ],
    cloudData: [
        "AWS",
        "GCP",
        "Redshift",
        "Kafka",
        "AVEVA PI / OT Data",
        "BigQuery",
        "Spark / PySpark",
        "DuckDB",
        "Polars",
        "Pandas",
        "NumPy",
        "Plotly / Dash",
        "Mapbox",
        "GeoPandas",
    ],
    genai: [
        "OpenAI / GPT-4o",
        "RAG",
        "Faiss",
        "ChromaDB",
        "LangChain",
        "LangGraph",
    ],
};
