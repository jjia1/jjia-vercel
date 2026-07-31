# Johnathan Jia — Career Context

This file is source material for building my professional portfolio website.

Use it to understand my background, technical experience, research interests, and career positioning. Do not treat every item here as something that must appear on the public site.

## Professional Positioning

I want to present myself roughly 50/50 as an engineer and researcher.

Primary professional identities:

- AI / ML Engineer
- Machine Learning Researcher
- Research Engineer
- Computational Scientist

My strongest differentiator is that I can work across machine learning research, model development, scientific computing, data systems, and production engineering.

I have particularly deep experience in biomedical AI, computational biology, genomics, clinical data, and healthcare research, but I do not want to be positioned only for biotech or bioinformatics roles.

Relevant role families include:

- Applied AI Engineer
- Machine Learning Engineer
- Research Engineer
- AI Engineer
- Forward Deployed Engineer
- GenAI Engineer
- Applied Scientist
- Computational ML roles
- Life-sciences AI roles

## Current Role

### AI Engineer — Baylor College of Medicine
2024–Present

Work spans machine learning, LLM systems, clinical modeling, computer vision, computational biology, scientific software, and production engineering.

Representative work:

- Led end-to-end development of TEDDY, a transformer-based clinical sequence model for predicting first occurrence of ICD-10 diagnoses from longitudinal patient histories.
- Built and evaluated retrieval, ranking, and LLM-based systems for MentorMatcher.
- Optimized open-source computational biology tooling for major runtime improvements.
- Built computer-vision systems for endoscopy and pathology-related applications.
- Worked across single-cell, bulk transcriptomics, scATAC-seq, trajectory analysis, and multimodal biology.
- Contributed to engineering meetings, ML journal clubs, grant work, and cross-disciplinary collaborations.

## Prior Experience

### Data Analyst Associate — Baylor College of Medicine
2023–2024

- Built an early RAG-powered search and chat service for matching students and faculty.
- Deployed the system for use at a Texas Children's Hospital research symposium.
- Analyzed 30+ single-cell and bulk omics datasets across 10+ collaborations.
- Contributed to an AAV-serotype transduction study of olfactory sensory neurons as co-first author.

### Graduate Research Assistant — UTHSC Graduate School of Biomedical Sciences
2020–2022

- Developed a self-attention CNN for predicting viral transcription-factor targets from sequence data.
- Improved predictive performance over prior approaches and evaluated generalization to held-out viral integration sites.
- Used machine learning and pseudotime analysis in single-cell RNA-seq studies of COVID-19 severity.

## Major Projects

### TEDDY — Temporal Event Decoder for Disease in Youth

A transformer-based clinical sequence model for forecasting future diagnoses from longitudinal EHR event histories.

Key details:

- nanoGPT-style transformer architecture
- from-scratch pretraining
- clinical sequence modeling
- more than 150 million raw clinical events tokenized
- roughly 70 million events after filtering
- sequence-subsampling augmentation
- evaluation framework design
- PyTorch / transformer training infrastructure
- trained using large-scale GPU infrastructure

Representative results:

- Asthma AUROC: 0.793
- ADHD AUROC: 0.847
- Gemma-3-4B baseline on the same task/evaluation split:
  - Asthma: 0.627
  - ADHD: 0.512

This project should be framed as model development and clinical sequence modeling, not merely as "using an LLM."

### MentorMatcher

An AI system for matching students or mentees with faculty mentors.

The system evolved over time:

- Initial version used RAG with FAISS and LangChain.
- Later architecture incorporated FastAPI, PostgreSQL, vector retrieval, Docker, AWS, and hybrid search.
- Prototyped LLM-as-judge ranking.
- Evaluation showed LLM-based ranking was unstable.
- Replaced the ranking stage with a fine-tuned RoBERTa cross-encoder reranker.
- Emphasized evaluation and model selection rather than using LLMs by default.

This project demonstrates:

- AI engineering
- retrieval
- reranking
- architecture design
- backend development
- evaluation
- deployment
- production tradeoffs

### decontX Optimization

Open-source computational biology performance optimization.

Key result:

- Removed a major dense-to-sparse conversion bottleneck.
- Added concurrency.
- On a roughly 60,000-cell × 40,000-gene dataset, reduced runtime from more than 12 hours to reach L1 convergence to roughly 4–5 minutes for all 500 iterations.
- Approximate runtime reduction: 99%.

This project is useful evidence of scientific software engineering and performance optimization.

### Endoscopy Computer Vision

Computer-vision work on endoscopy images and video.

Representative scope:

- 3,000+ endoscopy images
- dozens of videos
- semi-supervised learning
- pseudo-labeling
- active learning
- temporal label propagation
- classifier performance around 0.88 AUROC
- work toward real-time video inference

Related HRME / Barrett's esophagus work:

- ConvNeXt + CBAM
- approximately 95% accuracy
- approximately 0.96 AUC-ROC
- neoplastic vs non-neoplastic tissue classification

### Single-Cell and Computational Biology

Experience includes:

- scRNA-seq
- snRNA-seq
- scATAC-seq
- bulk RNA-seq
- trajectory inference
- pseudotime
- differential expression
- multimodal regulatory analysis
- genomics pipelines
- NGS processing
- FASTQ / BAM / VCF familiarity
- alignment
- QC
- feature counting

Common tools and ecosystems include:

- Scanpy
- Seurat
- scvi-tools
- Bioconductor
- Python
- R

## Independent ML Research

### Detectability of Doomed Reasoning Chains from Hidden States

Independent research initiated and led by me.

Core question:

Can hidden-state representations reveal that a reasoning trajectory is unlikely to succeed before generation completes?

Current work includes:

- DeepSeek-R1-Distill-Qwen-1.5B
- MATH problems
- approximately 16,000 verifier-graded GRPO-style rollouts
- hidden-state / residual-stream representations
- linear probes
- eventual-correctness prediction
- pooled AUC around 0.708
- probe performance increasing from roughly 0.63 to 0.80 later in the reasoning chain

Probe-guided truncation experiments explore the tradeoff between inference-compute savings and RLVR training-signal fidelity.

Representative operating point:

- roughly 80% kill precision
- roughly 7.4% token savings
- roughly 0.93 GRPO advantage correlation

More aggressive truncation:

- roughly 23% token savings
- roughly 0.75 correlation

Important limitation:

Problem difficulty can confound trajectory-level probe performance. Calibration, statistical validation, and generalization remain active research questions.

Do not overclaim this work as a solved method or established production technique.

## Technical Skills

### Machine Learning and AI

- PyTorch
- TensorFlow / Keras
- Hugging Face
- transformer pretraining
- supervised fine-tuning
- RLVR-style experimentation
- GRPO-style rollouts
- reward / advantage analysis
- RAG
- hybrid retrieval
- cross-encoder reranking
- LLM evaluation
- LLM-as-judge evaluation
- hidden-state probing
- SHAP / LIME
- computer vision

### Scientific Computing and Computational Biology

- single-cell RNA-seq
- single-nucleus RNA-seq
- scATAC-seq
- bulk RNA-seq
- trajectory / pseudotime analysis
- differential expression
- multimodal analysis
- PPI networks
- genomics data processing

### Programming and Data

- Python
- R
- SQL
- Bash
- Pandas
- NumPy
- Polars
- SciPy
- PySpark / Spark
- Dask

### Backend and Infrastructure

- FastAPI
- PostgreSQL
- pgvector
- FAISS
- Docker
- AWS
- EC2
- S3
- Azure
- Slurm
- Git / GitHub
- MLflow
- Weights & Biases

Kubernetes should not be prominently featured unless newer work justifies it.

## Education

### M.Sc. Quantitative Sciences
UTHealth / UTHSC Graduate School of Biomedical Sciences  
2020–2022

Recognition included Best Seminar and Best Poster in 2022.

### Emory University
2011–2015

- B.S. Biology
- B.A. degree

Do not invent the B.A. major unless explicitly confirmed elsewhere.

## Selected Publications

### Comparative Analysis of AAV Serotypes for Transduction of Olfactory Sensory Neurons
Belfort B, Jia J*  
Frontiers in Neuroscience  
Co-first author

### Deep learning for detecting and elucidating human T-cell leukemia
Xu H, Jia J*, Jeong H, Zhao Z  
Cell Patterns  
2023  
Co-first author

### Investigating cellular trajectories in COVID-19 severity
Jeong H, Jia J, Dai Y, Simon L  
Genes  
2021

`*` indicates co-first authorship where applicable.

## Professional Themes

The website should make these points clear:

1. I have meaningful ML depth beyond API integration.
2. I can build and evaluate models.
3. I can build the systems around those models.
4. I have experience with production-oriented engineering.
5. I have strong scientific and biomedical domain expertise.
6. I can operate across engineering and research.
7. I care about evaluation, not just model novelty.
8. I am comfortable rejecting an LLM approach when a simpler model performs better.
9. I have worked with large, messy, real-world scientific and clinical datasets.
10. I am not limited to biomedical roles.

## Public-Site Guardrails

Do not invent or exaggerate:

- project ownership
- model performance
- technologies used
- publication status
- employer information
- deployment scale
- research conclusions
- production maturity

Avoid generic marketing language such as:

- cutting-edge
- revolutionary
- passionate
- thought leader
- dynamic professional
- AI enthusiast
- leveraging AI

Prefer concrete descriptions of:

- problems
- decisions
- methods
- constraints
- evaluation
- outcomes
- limitations

## Privacy and Confidentiality

Do not expose:

- PHI
- internal patient information
- private datasets
- internal Baylor infrastructure details
- unpublished collaborator information
- credentials
- secrets
- private repository information
- confidential grant or manuscript details

When uncertain, use conservative public wording.

## Contact

Location: Houston, Texas  
GitHub: https://github.com/jjia1  
Email: jdjia93@gmail.com  
Current portfolio: https://jjia.vercel.app
