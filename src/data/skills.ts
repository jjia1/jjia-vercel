import type { SkillGroup } from "@/types/portfolio";

export const skillGroups: SkillGroup[] = [
  {
    category: "Machine Learning",
    description: "Developing models, designing evaluations, and understanding failure modes.",
    skills: [
      "PyTorch",
      "TensorFlow / Keras",
      "Hugging Face",
      "Transformer pretraining",
      "SFT",
      "RLVR",
      "RAG",
      "Retrieval / reranking",
      "Evaluation",
      "Representation analysis",
      "Computer vision",
    ],
  },
  {
    category: "Scientific ML",
    description: "Working with biological data whose structure and provenance shape the model.",
    skills: [
      "Single-cell RNA-seq",
      "scATAC-seq",
      "Trajectory inference",
      "Differential expression",
      "Computational genomics",
    ],
  },
  {
    category: "Engineering",
    description: "Building the data, service, and compute systems around models.",
    skills: [
      "Python",
      "R",
      "SQL",
      "Bash",
      "FastAPI",
      "PostgreSQL",
      "Docker",
      "AWS",
      "Slurm",
      "Git",
    ],
  },
];
