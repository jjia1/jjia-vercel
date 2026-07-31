import type { Project } from "@/types/portfolio";

export const projects: Project[] = [
  {
    slug: "teddy",
    title: "TEDDY",
    eyebrow: "Clinical sequence modeling",
    shortDescription:
      "A transformer trained from scratch to forecast first-occurrence diagnoses from longitudinal clinical event histories.",
    thesis:
      "Developing the model, data representation, training pipeline, and evaluation framework for clinical sequence prediction at scale.",
    year: "2024–Present",
    status: "Active development",
    categories: ["ML Engineering", "Model Development", "Scientific ML"],
    technologies: ["PyTorch", "Transformers", "CUDA", "Clinical sequences"],
    metrics: [
      { value: "150M+", label: "raw clinical events tokenized", detail: "~70M after filtering" },
      { value: "0.847", label: "ADHD AUROC", detail: "Gemma-3-4B baseline: 0.512" },
      { value: "0.793", label: "asthma AUROC", detail: "Gemma-3-4B baseline: 0.627" },
    ],
    sections: [
      {
        title: "Overview",
        paragraphs: [
          "TEDDY—Temporal Event Decoder for Disease in Youth—is a transformer-based model for predicting the first occurrence of ICD-10 diagnoses from a patient’s longitudinal event history. The work treats clinical records as temporal sequences and focuses on learning the patterns that precede a future diagnosis.",
          "This is model-development work rather than an application layered over a general-purpose LLM: the transformer is pretrained from scratch on the task’s clinical sequence representation.",
        ],
      },
      {
        title: "Problem",
        paragraphs: [
          "Longitudinal health records are irregular, sparse, and highly variable in length. Useful forecasting requires a representation that preserves event order while remaining tractable across millions of patient events, plus an evaluation design that prevents future information from leaking into the prediction window.",
        ],
      },
      {
        title: "Approach",
        paragraphs: [
          "The system uses a nanoGPT-style autoregressive transformer and a task-specific vocabulary over clinical events. More than 150 million raw events were tokenized, with roughly 70 million retained after filtering. Sequence-subsampling augmentation exposes the model to varied slices of patient history during training.",
          "Evaluation compares disease-specific predictions against a Gemma-3-4B baseline on the same task and split, so model results are attributable to the modeling approach rather than a more favorable test set.",
        ],
      },
      {
        title: "My contribution",
        paragraphs: [
          "I led the project end to end: defining the sequence formulation, building the tokenizer and data pipeline, implementing from-scratch transformer pretraining, adding sequence-subsampling augmentation, and designing the evaluation framework. The work also included large-scale GPU training and baseline comparison.",
        ],
      },
      {
        title: "Evaluation & results",
        paragraphs: [
          "TEDDY reached 0.793 AUROC for asthma and 0.847 for ADHD. On the same task and evaluation split, the Gemma-3-4B baseline reached 0.627 and 0.512 respectively. These results support the value of task-specific clinical sequence pretraining for the evaluated prediction targets.",
        ],
      },
      {
        title: "Constraints & lessons",
        paragraphs: [
          "Clinical prediction metrics do not by themselves establish clinical utility. Generalization, calibration, subgroup behavior, and prospective validation remain separate questions. Public descriptions intentionally omit patient-level data and internal infrastructure details.",
        ],
      },
    ],
    featured: true,
    detailPage: true,
  },
  {
    slug: "doomed-reasoning",
    title: "Detectability of Doomed Reasoning Chains",
    eyebrow: "Independent ML research",
    shortDescription:
      "Testing whether residual-stream representations can identify reasoning trajectories that are unlikely to recover before generation completes.",
    thesis:
      "Linear probes can predict eventual correctness above chance, but separating trajectory signal from problem difficulty is the central open issue.",
    year: "2026",
    status: "Independent research · Ongoing",
    categories: ["Interpretability", "RLVR", "Evaluation"],
    technologies: ["PyTorch", "DeepSeek-R1-Distill-Qwen-1.5B", "MATH", "Linear probes"],
    metrics: [
      { value: "16K", label: "verifier-graded rollouts" },
      { value: "0.708", label: "pooled probe AUC" },
      { value: "7.4%", label: "token savings", detail: "at 80% kill precision; 0.93 advantage correlation" },
    ],
    sections: [
      {
        title: "Research question",
        paragraphs: [
          "Can a model’s internal representations reveal that a reasoning trajectory is unlikely to succeed before the model finishes generating it? If that signal is reliable, it could help allocate rollout compute more selectively during RLVR-style training.",
        ],
      },
      {
        title: "Experimental setup",
        paragraphs: [
          "I generated approximately 16,000 GRPO-style rollouts from DeepSeek-R1-Distill-Qwen-1.5B on MATH problems, graded them with a verifier, and extracted residual-stream hidden states along each reasoning chain. Linear probes were trained to predict the eventual binary outcome from intermediate representations.",
          "Probe performance was evaluated both in aggregate and by relative position within the generated chain. Threshold sweeps then simulated early termination and measured the tradeoff between token savings and preservation of the original GRPO advantage signal.",
        ],
      },
      {
        title: "My contribution",
        paragraphs: [
          "I initiated and lead this independent study. I designed the question and experimental protocol, generated and verified the rollout dataset, implemented hidden-state extraction and probe training, and built the truncation and advantage-fidelity analyses.",
        ],
      },
      {
        title: "Current results",
        paragraphs: [
          "Across pooled hidden states, probes reached approximately 0.708 AUC. Predictive performance rose from roughly 0.63 early in a chain to 0.80 later, consistent with outcome information becoming more legible as reasoning unfolds.",
          "At one simulated operating point, 80% kill precision produced 7.4% token savings while preserving a 0.93 correlation with the untruncated GRPO advantages. A more aggressive policy saved approximately 23% of tokens, but advantage correlation fell to roughly 0.75.",
        ],
      },
      {
        title: "Limitations & next questions",
        paragraphs: [
          "The strongest caveat is difficulty-versus-trajectory confounding: a probe may identify hard problems rather than uniquely diagnosing a doomed attempt. Problem-level splits and within-group analyses expose this issue, but do not fully resolve it.",
          "Calibration across problem types, uncertainty around threshold selection, statistical validation, and generalization to other models and domains remain open. The current evidence supports further investigation—not a claim that probe-guided truncation is ready for training use.",
        ],
      },
    ],
    featured: true,
    detailPage: true,
  },
  {
    slug: "mentor-matcher",
    title: "MentorMatcher",
    eyebrow: "Retrieval & ranking",
    shortDescription:
      "A production-oriented mentor search system where evaluation led from an unstable LLM judge to a fine-tuned cross-encoder reranker.",
    thesis:
      "A useful AI system depends on choosing the model that behaves reliably—not the model that sounds most sophisticated.",
    year: "2023–Present",
    status: "Deployed system",
    categories: ["AI Engineering", "Retrieval", "Evaluation"],
    technologies: ["FastAPI", "RoBERTa", "PostgreSQL", "FAISS", "Docker", "AWS"],
    sections: [
      {
        title: "Overview",
        paragraphs: [
          "MentorMatcher helps students identify relevant faculty mentors through search, ranking, and conversational discovery. The system began as a RAG-powered FAISS and LangChain prototype and evolved into a service with hybrid retrieval, a dedicated ranking stage, and production-oriented infrastructure.",
        ],
      },
      {
        title: "Problem",
        paragraphs: [
          "Faculty profiles contain overlapping terminology, sparse descriptions, and domain-specific language. Retrieval alone can surface plausible candidates but does not always order them well enough for a user deciding whom to contact.",
        ],
      },
      {
        title: "Approach",
        paragraphs: [
          "The later architecture combines lexical and vector retrieval, PostgreSQL-backed application data, and a reranking stage behind a FastAPI service. It is packaged with Docker and deployed on AWS EC2.",
          "I prototyped an LLM-as-judge for ranking and evaluated its outputs. The rankings were unstable, so I replaced that stage with a fine-tuned RoBERTa cross-encoder whose narrower objective made ranking behavior more consistent.",
        ],
      },
      {
        title: "My contribution",
        paragraphs: [
          "I built the initial search and chat prototype, designed and implemented the later retrieval and ranking pipeline, ran the LLM-judge evaluation, trained the replacement cross-encoder, and shipped the service stack. The first system was used live at a Texas Children’s Hospital research symposium.",
        ],
      },
      {
        title: "Evaluation & lessons",
        paragraphs: [
          "The pivotal result was negative: the LLM judge did not provide stable enough rankings. Treating that as an engineering signal, rather than forcing an LLM into the architecture, produced a simpler and more defensible ranking component. The project reinforced that evaluation design and model selection are part of the system architecture.",
        ],
      },
    ],
    featured: true,
    detailPage: true,
  },
  {
    slug: "decontx",
    title: "decontX Optimization",
    eyebrow: "Open-source performance engineering",
    shortDescription:
      "Profiling and redesigning a scientific Python bottleneck reduced a large single-cell workload from more than 12 hours to minutes.",
    thesis:
      "A data-representation fix and targeted concurrency turned an impractical single-cell workflow into a routine computation.",
    year: "2024",
    status: "Open-source contribution",
    categories: ["Scientific Computing", "Performance", "Open Source"],
    technologies: ["Python", "Sparse matrices", "Concurrency", "Single-cell RNA-seq"],
    metrics: [
      { value: "~99%", label: "runtime reduction" },
      { value: "12h+ → 4–5m", label: "observed runtime", detail: "on a 60k × 40k dataset" },
    ],
    sections: [
      {
        title: "Overview",
        paragraphs: [
          "decontX estimates contamination in single-cell expression data. On a dataset of roughly 60,000 cells by 40,000 genes, the Python implementation required more than 12 hours to reach L1 convergence, making iteration prohibitively slow.",
        ],
      },
      {
        title: "Diagnosis",
        paragraphs: [
          "Profiling traced the dominant cost to a dense-to-sparse conversion inside the iterative workflow. The representation change generated unnecessary memory and compute pressure at the scale of the input matrix.",
        ],
      },
      {
        title: "My contribution",
        paragraphs: [
          "I removed the avoidable dense-to-sparse path, preserved sparse data through the relevant computation, and added concurrency where work could safely be parallelized. I then tested the revised implementation on the same large single-cell workload.",
        ],
      },
      {
        title: "Result",
        paragraphs: [
          "The optimized version completed all 500 iterations in approximately four to five minutes, compared with more than 12 hours to reach convergence previously—an observed runtime reduction of about 99% on that dataset.",
        ],
      },
      {
        title: "Lesson",
        paragraphs: [
          "The largest gain did not come from a more complex algorithm. It came from understanding how a scientifically natural data structure interacted with memory, conversion overhead, and iteration. The work is a useful example of profiling before optimizing.",
        ],
      },
    ],
    featured: true,
    detailPage: true,
  },
  {
    slug: "endoscopy-ai",
    title: "Endoscopy AI",
    eyebrow: "Computer vision",
    shortDescription:
      "Semi-supervised image and video pipelines for lesion detection, with active learning and temporal propagation used to extend limited labels.",
    thesis:
      "Building useful medical computer vision models under limited annotation requires treating labeling strategy and temporal context as modeling decisions.",
    year: "2024–Present",
    status: "Research and development",
    categories: ["Computer Vision", "Scientific ML"],
    technologies: ["PyTorch", "ConvNeXt", "CBAM", "Active learning", "Video"],
    metrics: [
      { value: "3K+", label: "endoscopy images", detail: "plus dozens of videos" },
      { value: "0.88", label: "lesion classifier AUROC" },
      { value: "0.96", label: "HRME AUC-ROC", detail: "95% accuracy" },
    ],
    sections: [
      {
        title: "Overview",
        paragraphs: [
          "This work spans two related medical-imaging efforts: a lesion-detection pipeline over endoscopy images and video, and an HRME classifier for distinguishing neoplastic from non-neoplastic Barrett’s esophagus tissue.",
        ],
      },
      {
        title: "Approach",
        paragraphs: [
          "For endoscopy data, the pipeline uses pseudo-labeling, active learning, and temporal label propagation to make use of more than 3,000 images and dozens of videos while limiting manual annotation demands. The classifier reached approximately 0.88 AUROC as work progressed toward real-time video inference.",
          "The related HRME model combines ConvNeXt with convolutional block attention modules and reached approximately 95% accuracy and 0.96 AUC-ROC on neoplastic-versus-non-neoplastic classification.",
        ],
      },
      {
        title: "My contribution",
        paragraphs: [
          "I built the semi-supervised lesion-detection pipeline, including pseudo-labeling, active-learning, and temporal-propagation components. I also led development of the ConvNeXt and CBAM-based HRME classifier.",
        ],
      },
      {
        title: "Scope & limitations",
        paragraphs: [
          "These are research and development results, not claims of clinical deployment. Performance estimates are specific to the evaluated datasets; broader validation and real-time system testing remain distinct requirements.",
        ],
      },
    ],
    featured: false,
    detailPage: true,
  },
];

export const featuredProjects = projects.filter((project) => project.featured);

export const workProjects = projects.filter(
  (project) => project.slug !== "doomed-reasoning",
);

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}
