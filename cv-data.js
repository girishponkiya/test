/* cv-data.js — All CV content and per-section independent variants */

const CV_DATA = {

  // ── STATIC ──────────────────────────────────────────────────
  name: "Girishkumar Ponkiya",
  contact: {
    location: "Mumbai, India",
    email:    "girish.isical@gmail.com",
    phone:    "+91-9004009268"
  },
  links: {
    website:    "girishp.in",
    linkedin:   "linkedin.com/in/girishponkiya",
    github:     "github.com/girishponkiya",
    scholarUrl: "https://scholar.google.com/citations?user=ubXkRzcAAAAJ&hl=en"
  },
  metricBlock: "700K articles/day · 2% → 35% relevance lift · ~70 engineers/session · ACL · EMNLP · COLING",

  // ── PER-SECTION VARIANTS ─────────────────────────────────────
  // Each section defines its own option set independently.
  // Variant keys and option counts differ per section.

  subtitle: {
    options: {
      original:   "Data Scientist (Vice President)  |  Applied AI & NLP",
      ic:         "Principal-Level Data Scientist · LLM Infrastructure & Production NLP",
      leadership: "Applied AI Leader · LLM Systems · Team Enablement · IIT Bombay PhD",
      research:   "Applied Research Scientist · NLP & LLM Systems · IIT Bombay PhD"
    },
    labels: { original: "Original", ic: "IC Track", leadership: "Leadership", research: "Research" }
  },

  summary: {
    options: {
      original: "Applied AI specialist and NLP practitioner with a Ph.D. from IIT Bombay and 6+ years building production AI systems in the financial industry. Builds LLM infrastructure at ISS STOXX — covering deployment, observability, and optimization — and serves as the organisation’s go-to resource for NLP/LLM understanding and adoption, including a company-wide workshop series for software development teams. Published in ACL, EMNLP, and COLING; brings research-grade rigour to practical, scalable AI solutions.",
      ic: "VP-level Data Scientist with a Ph.D. from IIT Bombay and 6+ years building production AI systems in finance. Deploys and optimises LLM inference infrastructure (vLLM, Gemma3:27B, FP8/tensor parallelism), engineers RAG pipelines, and delivers company-wide enablement to 70+ engineers/session. Drove ESG pipeline relevance from 2% to 35% across 700K articles/day. Published in ACL, EMNLP, COLING — 5 papers, ~73 citations, h-index 5.",
      leadership: "Applied AI leader and cross-functional advisor with a Ph.D. from IIT Bombay and 6+ years building production AI in the financial industry. Translates LLM research into operational infrastructure and organisation-wide capability — leading a company-wide workshop series (70+ engineers/session) and driving relevance from 2% to 35% on a 700K-article/day pipeline. Published in ACL, EMNLP, and COLING; trusted resource for NLP/LLM strategy across engineering and product teams.",
      research: "Applied Research Scientist with a Ph.D. (IIT Bombay, NLP) and 6+ years bridging research and production AI in the financial industry. Brings publication-grade rigour to real-world LLM systems: deploys and monitors inference infrastructure, designs novel threshold approaches and entity-linking architectures, and publishes in ACL, EMNLP, and COLING. 5 papers, ~73 citations, h-index 5."
    },
    labels: { original: "Original", ic: "IC Track", leadership: "Leadership", research: "Research" }
  },

  // skills: 2 options (fewer than subtitle/summary — each section independent)
  skills: {
    options: {
      standard: [
        { label: "Applied NLP / LLMs",  tools: "RAG pipelines, NER (spaCy fine-tuning), entity linking, knowledge graphs, text classification, word sense disambiguation" },
        { label: "LLM Infrastructure",  tools: "vLLM (deployment & monitoring), Telegraf, InfluxDB 2.0, Grafana, xGrammer (output consistency), Kubernetes, Apache NiFi, Vespa" },
        { label: "ML / DL Frameworks",  tools: "PyTorch, TensorFlow, Keras, scikit-learn, Hugging Face Transformers (BERT, RoBERTa, T5), ConvE" },
        { label: "Languages & Data",    tools: "Python, C/C++, Java, SQL; Apache Iceberg, JupyterLab, Pandas, Flask" }
      ],
      mlops: [
        { label: "Applied NLP / LLMs",  tools: "RAG pipelines, NER (spaCy fine-tuning), entity linking, knowledge graphs, text classification, word sense disambiguation" },
        { label: "LLM Infrastructure",  tools: "vLLM (deployment & monitoring), Telegraf, InfluxDB 2.0, Grafana, xGrammer, Kubernetes, Apache NiFi, Vespa" },
        { label: "ML / Experiment",     tools: "PyTorch, TensorFlow, Keras, scikit-learn, Hugging Face Transformers (BERT, RoBERTa, T5), ConvE; MLflow (experiment tracking)" },
        { label: "Languages & Data",    tools: "Python, C/C++, Java, SQL; Apache Iceberg, JupyterLab, Pandas, Flask" }
      ]
    },
    labels: { standard: "Standard", mlops: "MLOps Enhanced" }
  },

  // experienceBullets: 4 options (11 full / 3 curated sets of 5)
  experienceBullets: {
    options: {
      full: [
        "Deployed and maintain multiple LLMs on internal GPU infrastructure using <strong>vLLM</strong> (Gemma3:27B), applying FP8 quantization, kv-cache quantization, multi-GPU tensor parallelism, and optimal batch/context tuning; diagnosed a CPU-level <strong>AVX2/AVX-512</strong> bottleneck that led to a server hardware upgrade. Manager: “break-through moment for my team and the company.”",
        "Designed and currently delivering a company-wide “Introduction to LLM for Software Developers” workshop series (8 sessions planned; 3 delivered as of Mar 2026) using a flipped-classroom format covering architecture, prompt engineering, <strong>RAG</strong>, tool use, fine-tuning, and agents. ~70 participants per live session; additional reach via recordings.",
        "Grew the ESG news pipeline’s business relevance rate from ~2% to ~35% — analysts now need ~3 reads per relevant article, down from ~50. Led a Japanese-language expansion that raised business relevance for Japanese content from ~9% to ~33%. The pipeline handles ~700K articles/day across 10+ languages.",
        "Improved the pipeline’s relevance classifier from 82%+ to 85%+ accuracy by replacing a <strong>spaCy</strong>-based component with a tuned <strong>scikit-learn</strong> model (feature engineering + hyperparameter search).",
        "Evaluated 5 NER tools (open-source and commercial) against internal ESG data; selected and integrated 3 (<strong>spaCy</strong>, <strong>CoreNLP</strong>, <strong>Diffbot</strong>) into the production <strong>NiFi</strong> news filtering pipeline.",
        "Devised a novel threshold identification approach for the proprietary filtering rule that, for the first time, enabled mathematical confidence bounds on both the relevance rate and false positive rate — previously unmeasurable.",
        "Introduced entity linking into the ESG pipeline using a <strong>spaCy</strong>-based system; later redesigned it around a <strong>Memgraph</strong> knowledge graph to improve adaptability to a dynamic entity universe and index changes.",
        "Built and open-sourced <strong>vLLM Metrics Dashboard</strong> (<a href=\"https://github.com/iss-lab/vllm-dashboard\" target=\"_blank\">github.com/iss-lab/vllm-dashboard</a>) — a <strong>Telegraf → InfluxDB 2.0 → Grafana</strong> stack monitoring TTFT, throughput, KV-cache utilisation, HTTP responses, and Python GC across 3 vLLM inference instances.",
        "Built an AI-driven document processing pipeline for thematic index creation (PoC): PDF → Markdown (via <strong>Docling</strong>) → section filtering using heading matches, embeddings, and LLMs → in-house LLM summarisation to extract key business attributes from annual reports. Business stakeholders validated the output positively; pending productionisation.",
        "Developed an aspect-based sentiment analysis system (PoC): assigns entity-level positive/negative/neutral sentiment per company from news article text, disambiguating sentiment when multiple companies appear in the same headline. Business validated outcome; ongoing.",
        "Leading development of AI-driven market/sector sentiment index for STOXX using E3 APIs and <strong>Vespa</strong>-backed vector embeddings."
      ],
      ic5: [
        "Diagnosed <strong>AVX2/AVX-512</strong> CPU bottleneck → server hardware upgrade; deployed <strong>vLLM</strong> (Gemma3:27B) with FP8 quantization, kv-cache optimization, and multi-GPU tensor parallelism. Manager: “break-through moment for my team and the company.”",
        "<strong>2% → 35%</strong> business relevance on 700K-article/day ESG news pipeline (10+ languages); led Japanese expansion <strong>9% → 33%</strong>, reducing analyst reads per relevant article from ~50 to ~3.",
        "Delivers company-wide LLM workshop series — <strong>~70 engineers/session</strong>, flipped-classroom covering architecture, <strong>RAG</strong>, fine-tuning, and agents (8 planned). Cross-functional AI advisor.",
        "Built and open-sourced <strong>vLLM Metrics Dashboard</strong> (<strong>Telegraf → InfluxDB 2.0 → Grafana</strong>) monitoring TTFT, throughput, KV-cache utilisation, and Python GC across 3 inference instances.",
        "Classifier uplift <strong>82% → 85%+</strong> accuracy (<strong>scikit-learn</strong> feature engineering); NER integration of <strong>spaCy</strong>, CoreNLP, and Diffbot into production <strong>NiFi</strong> pipeline; entity linking via <strong>Memgraph</strong> knowledge graph."
      ],
      leadership5: [
        "Designed and delivers company-wide LLM enablement programme — <strong>~70 engineers/session</strong>, flipped-classroom covering <strong>RAG</strong>, fine-tuning, and agents (8 sessions). Trusted cross-functional AI advisor to engineering and product teams.",
        "<strong>2% → 35%</strong> business relevance on 700K-article/day ESG pipeline (10+ languages); led Japanese expansion <strong>9% → 33%</strong> — reduced analyst read burden from ~50 to ~3 per relevant article.",
        "Deployed <strong>vLLM</strong> (Gemma3:27B) + diagnosed <strong>AVX2/AVX-512</strong> CPU bottleneck → server hardware upgrade. Manager: “break-through moment for my team and the company.”",
        "Built and open-sourced <strong>vLLM Metrics Dashboard</strong> (Telegraf → InfluxDB 2.0 → Grafana); validated AI document pipeline PoC with business stakeholders — annual report extraction via PDF → <strong>LLM</strong> summarisation.",
        "Leading AI strategy for two product initiatives: entity-level aspect-based sentiment analysis (multi-company disambiguation) + AI-driven STOXX sector sentiment index (<strong>Vespa</strong> vector search, E3 APIs)."
      ],
      research5: [
        "Devised novel <strong>threshold identification approach</strong> for proprietary ESG filtering rule — first-ever mathematical confidence bounds on both relevance rate and false positive rate in production (previously unmeasurable).",
        "<strong>2% → 35%</strong> relevance on 700K-article/day ESG pipeline: research-grade NER evaluation (5 tools assessed), <strong>Memgraph</strong> knowledge graph redesign for entity linking, classifier uplift 82% → 85%+ (<strong>scikit-learn</strong>).",
        "Deployed <strong>vLLM</strong> (Gemma3:27B) with FP8 quantization + tensor parallelism; diagnosed <strong>AVX2/AVX-512</strong> CPU bottleneck → hardware upgrade. Built OSS <strong>vLLM Metrics Dashboard</strong> (Telegraf → InfluxDB 2.0 → Grafana).",
        "Designed AI document pipeline (PDF → Markdown via <strong>Docling</strong> → LLM summarisation): applied production NLP to structured information extraction from annual reports. Business validated; pending productionisation.",
        "Developing <strong>aspect-based sentiment analysis</strong> (entity-level positive/negative/neutral, multi-company disambiguation) and AI-driven STOXX sector sentiment index (<strong>Vespa</strong> vector embeddings + E3 APIs)."
      ]
    },
    labels: { full: "Full (11)", ic5: "IC-5", leadership5: "Leadership-5", research5: "Research-5" }
  },

  // publications: 3 options
  publications: {
    meta: "~73 citations · h-index 5 · Google Scholar (Apr 2026)",
    entries: [
      {
        authors: "G. Ponkiya, D. Kanojia, P. Bhattacharyya, G. Palshikar.",
        title:   "FrameNet-assisted Noun Compound Interpretation.",
        venue:   "Findings of ACL-IJCNLP 2021.",
        url:     "https://aclanthology.org/2021.findings-acl.256"
      },
      {
        authors: "G. Ponkiya, R. Murthy, P. Bhattacharyya, G. K. Palshikar.",
        title:   "Looking inside Noun Compounds: Unsupervised Prepositional and Free Paraphrasing.",
        venue:   "Findings of EMNLP 2020.",
        url:     "https://aclanthology.org/2020.findings-emnlp.386"
      },
      {
        authors: "G. Ponkiya, K. Patel, P. Bhattacharyya, G. K. Palshikar.",
        title:   "Treat us like the Sequences we are: Prepositional Paraphrasing of Noun Compounds using LSTM.",
        venue:   "COLING 2018, Santa Fe, USA.",
        url:     "https://aclanthology.org/C18-1155"
      },
      {
        authors: "G. Ponkiya, K. Patel, P. Bhattacharyya, G. K. Palshikar.",
        title:   "Towards a Standardized Dataset for Noun Compound Interpretation.",
        venue:   "LREC 2018, Miyazaki, Japan.",
        url:     "https://aclanthology.org/L18-1489"
      },
      {
        authors: "G. Ponkiya, P. Bhattacharyya, G. K. Palshikar.",
        title:   "On Why Coarse Class Classification is a Bottleneck for Noun Compound Interpretation.",
        venue:   "ICON 2016, Varanasi, India.",
        url:     "https://aclanthology.org/W16-6336"
      },
      {
        authors: "S. Pawar, S. Thombre, A. Mittal, G. Ponkiya, P. Bhattacharyya.",
        title:   "Tapping BERT for Preposition Sense Disambiguation.",
        venue:   "arXiv:2111.13972, 2021.",
        url:     "https://arxiv.org/abs/2111.13972"
      }
    ],
    options: {
      full:    { show: "all", note: null },
      top3:    { show: 3, note: "+ 2 more (LREC 2018, ICON 2016) · 1 arXiv" },
      summary: { show: 0, text: "5 peer-reviewed publications · ACL-IJCNLP 2021, EMNLP 2020, COLING 2018, LREC 2018, ICON 2016" }
    },
    labels: { full: "All 6", top3: "Top 3", summary: "1 Line" }
  },

  // sectionOrder: 2 options
  sectionOrder: {
    options: {
      skills_first: ["summary", "skills", "experience", "publications", "education", "talks", "achievements", "languages"],
      exp_first:    ["summary", "experience", "skills", "publications", "education", "talks", "achievements", "languages"]
    },
    labels: { skills_first: "Skills First", exp_first: "Exp First" }
  },

  // ── STATIC CONTENT (no variants) ─────────────────────────────
  experience: {
    iss_stoxx: {
      company: "ISS STOXX",
      title:   "Data Scientist (Vice President)",
      dept:    "Technology Innovation Lab",
      period:  "Mar 2021 – Present",
      context: "Mumbai · Individual contributor; cross-functional AI advisor. AVP (Mar 2021–Dec 2025) → VP (Jan 2026). Promoted in recognition of cross-team AI impact."
    },
    unfound: {
      company: "UnFound",
      title:   "Machine Learning Consultant",
      period:  "Dec 2018 – Jun 2019",
      context: "Mumbai · Pre-industry transition role.",
      bullets: [
        "Re-defined question answering and stance detection pipelines using <strong>BERT</strong>; developed multi-task learning approach for stance detection."
      ]
    },
    earlier: "Research Intern, TRDDC / TCS Research, Pune (May–Jul 2014) — internship topic became Ph.D. thesis basis; mentor became co-supervisor. · Research Intern, Institute of Mathematical Sciences, Chennai (May–Jul 2012). · Trainer & Software Developer, Ishu InfoNet, Rajkot (2009–10). · Software Developer Trainee, HCL CDC, Ahmedabad (2009) — Best Trainee Award."
  },

  education: [
    {
      degree:      "Ph.D., Computer Science (Natural Language Processing)",
      institution: "Indian Institute of Technology Bombay (IIT Bombay), Mumbai",
      detail:      "Thesis submitted: Mar 2021 · Degree awarded: 2023 · CPI: 7.7",
      note:        "Thesis: Noun Compound Interpretation — supervised by Prof. Pushpak Bhattacharyya (IIT Bombay) and Mr. Girish K. Palshikar (TRDDC). Best Poster (Technical), Research-Scholar Mela 2016."
    },
    {
      degree:      "M.Tech., Computer Science",
      institution: "Indian Statistical Institute (ISI), Kolkata · 2011–2013 · 78.54%",
      note:        "Dissertation: Priority Search Tree for Secondary Memory and its Application (Q-MER Problem). Nominated for Best Dissertation Award."
    },
    {
      degree:      "B.E., Computer Engineering",
      institution: "Saurashtra University, Rajkot · 2005–2009"
    }
  ],

  talks: [
    "Entities and Relations — AICTE-ISTE STTP Program on NLP Novice-to-Pro, Shah & Anchor Kutchhi Engineering College, Mumbai. (Jan 2020)",
    "Noun Compound Interpretation — Workshop on NLP, VIVA Institute of Technology, Virar. (Jun 2016)"
  ],

  achievements: [
    "GATE 2011: AIR 875 · GATE 2013: AIR 495, Percentile 99.78.",
    "Best Poster (Technical), Research-Scholar Mela 2016 / RISC 2016, CSE Dept., IIT Bombay."
  ],

  languages: "English (Fluent) · Gujarati (Native) · Hindi (Advanced)"
};

// ── PRESETS — convenience shortcuts, set all sections at once ─────
const CV_PRESETS = {
  original:   { subtitle: "original",   summary: "original",   skills: "standard", bullets: "full",        pubs: "full",    order: "skills_first" },
  ic:         { subtitle: "ic",         summary: "ic",         skills: "standard", bullets: "ic5",         pubs: "top3",    order: "skills_first" },
  leadership: { subtitle: "leadership", summary: "leadership", skills: "standard", bullets: "leadership5", pubs: "summary", order: "exp_first"    },
  research:   { subtitle: "research",   summary: "research",   skills: "standard", bullets: "research5",   pubs: "full",    order: "skills_first" }
};
