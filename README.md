# 🎙️ Open Leaderboards for Benchmarking Automated Speech Recognition in Educational Contexts

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![K-12 AI Infrastructure](https://img.shields.io/badge/Grantee-K--12%20AI%20Infrastructure%20(RFP%20%231)-indigo)](https://k12-ai-infrastructure.org/cornell-university/)
[![Cornell CIS](https://img.shields.io/badge/Institution-Cornell%20Bowers%20CIS-red)](https://cis.cornell.edu/)
[![Total Utterances](https://img.shields.io/badge/Utterances-90%2C376%20Clips-emerald)](https://github.com/SatwikDutta)
[![Words Evaluated](https://img.shields.io/badge/Words-618%2C898%20Words-blue)](https://github.com/SatwikDutta)

> **Official Grant Project:** [K-12 AI Infrastructure Program – Cornell University](https://k12-ai-infrastructure.org/cornell-university/)  
> **Principal Investigators & Authors:** Satwik Dutta, Allison Koenecke, Rachel Slama, Rene Kizilcec, Kirk Vanacore  
> **Grant Program Director:** Pati Ruiz (K-12 AI Infrastructure Program / Renaissance Philanthropy)  
> **Institutional Partners:** Cornell Ann S. Bowers College of Computing and Information Science, National Tutoring Observatory (NTO), and Future of Learning Lab  

---

## 🌟 Overview

Automated Speech Recognition (ASR) systems are increasingly integrated into classroom technologies, intelligent tutoring systems, and formative assessment tools. However, existing commercial and open-source models suffer from a fundamental equity gap: **they severely underperform on children, marginalized speakers, dialectal varieties, and speech sound differences.**

This project addresses this critical K–12 AI infrastructure gap by:
1. **Expanding tutoring audio datasets** with multi-turn real-classroom recordings.
2. **Releasing child-optimized open ASR baselines and training recipes** (fine-tuned Whisper, wav2vec 2.0, Qwen-ASR).
3. **Establishing a public, reproducible leaderboard** to benchmark speech models using education-specific metrics and disaggregated equity criteria.

---

## ⚖️ Targeted Universalism Framework

Rather than evaluating speech models solely on aggregate Word Error Rates (WER) that mask acute failures on vulnerable student cohorts, this benchmark operationalizes **Targeted Universalism**:

- **Universal Educational Goal:** High-accuracy, fluent, actionable speech AI understanding for 100% of students in AI-assisted tutoring.
- **Targeted Subgroup Disaggregations:**
  - **Early Age Bands (Grades K–2):** Shorter vocal tracts, high acoustic fundamental frequencies ($F_0$), and early developmental pause patterns.
  - **Minoritized Dialects & Vernaculars:** African American English (AAE) and regional accents over-penalized by standard language priors.
  - **Clinical Speech Impairments:** Atypical phonological and articulation differences (rhotics, lisping, dysfluencies) that cause catastrophic errors on generic models.

---

## 📦 RFP #1 Public Goods & Deliverables

1. **Open Leaderboard on Hugging Face:** Community-driven evaluation platform tracking aggregate and subgroup-disaggregated metrics across leading proprietary, open-source, and fine-tuned ASR services.
2. **Model Weights & Reproducible Recipes:** Open checkpoints and PyTorch/Hugging Face training recipes fine-tuned on National Tutoring Observatory partner data.
3. **Standard Disparity Reporting Template:** Standardized rubric and scoring harness for measuring disparities across age bands, accents, socio-economic backgrounds, and clinical speech impairments.

---

## 🚀 Live Interactive Project Website

This repository contains the standalone, high-performance static project website for the benchmark, ready to be published via **GitHub Pages** under `https://satwikdutta.github.io/open-educational-asr-leaderboard/`.

### Website Highlights:
- **Interactive Leaderboard:** Real-time search, column sorting (WER, CER, S/I/D, speed, tokens), and detailed modal inspections.
- **Corpora Breakdown Tabs:**
  - `🌟 All Datasets (Combined)`: 90,376 utterances (618,898 words)
  - `📂 CMU Kids`: Elementary scripted read speech (5,180 utts)
  - `📂 CSLU Kids Scripted`: Single-word and short sentences across K-10 (71,380 utts)
  - `📂 CSLU Kids Spontaneous`: Unscripted monologues and stories (1,101 utts)
  - `📂 MyST Conversational Tutoring`: Authentic dialogue with virtual tutors (12,715 utts)
  - `⚖️ Targeted Universalism Disparities`: Disaggregated cohort equity benchmarks
- **NTO Error Taxonomy:** Real classroom case studies from authentic 6th-grade math tutoring sessions.
- **BibTeX Citation Box:** 1-click clipboard copy for academic citations.
- **Adaptive Dark / Light Mode:** Automatic system preference detection and manual toggle saved in `localStorage`.
- **Zero NPM Build Dependency:** Pure modern HTML5 + CSS + JavaScript, deployable instantly.

---

## 🛠️ How to Publish to Your GitHub Profile

Follow these steps to publish this website to your personal GitHub profile (`https://github.com/SatwikDutta`):

### Step 1: Create a New Repository on GitHub
1. Go to [https://github.com/new](https://github.com/new).
2. Repository name: `open-educational-asr-leaderboard` (or your preferred name).
3. Set visibility to **Public**.
4. Leave "Add a README file" unchecked (this repository already has one).
5. Click **Create repository**.

### Step 2: Initialize Git and Push

In your local terminal, navigate to this project folder:

```bash
cd /Users/sd2353/Documents/open-educational-asr-leaderboard

# Initialize git if not already initialized
git init

# Stage all files
git add .

# Create initial commit
git commit -m "feat: initial commit for K-12 Educational ASR Leaderboard website"

# Rename default branch to main
git branch -M main

# Add your GitHub remote
git remote add origin https://github.com/SatwikDutta/open-educational-asr-leaderboard.git

# Push to GitHub
git push -u origin main
```

### Step 3: Enable GitHub Pages
1. In your GitHub repository, navigate to **Settings** &rarr; **Pages**.
2. Under **Build and deployment**:
   - **Source:** Choose either **Deploy from a branch** (select `main` and `/ (root)`) or **GitHub Actions** (the included `.github/workflows/deploy.yml` workflow will automatically deploy on every push).
3. Click **Save**.
4. Within 1–2 minutes, your live website will be accessible at:
   ```
   https://satwikdutta.github.io/open-educational-asr-leaderboard/
   ```

---

## 💻 Local Testing & Preview

To preview the website locally on your computer:

```bash
cd /Users/sd2353/Documents/open-educational-asr-leaderboard

# Using Python's built-in HTTP server:
python3 -m http.server 8080
```

Open your browser and navigate to:
```
http://localhost:8080
```

---

## 📂 Project Structure

```
open-educational-asr-leaderboard/
├── index.html                   # Main landing page & interactive leaderboard
├── style.css                    # Modern CSS variables, glassmorphism & responsive typography
├── js/
│   ├── app.js                   # Application logic (tabs, search, sort, modal, theme, toast)
│   └── leaderboard-data.js      # Structured benchmark data across all corpora & models
├── assets/
│   └── images/
│       ├── pipeline-diagram.svg # End-to-end benchmarking architecture diagram
│       └── targeted-universalism.svg # Targeted universalism framework graphic
├── .github/
│   └── workflows/
│       └── deploy.yml           # GitHub Actions Pages deployment workflow
├── .nojekyll                    # Disables Jekyll processing on GitHub Pages
├── LICENSE                      # MIT Open Source License
└── README.md                    # Project documentation & GitHub setup instructions
```

---

## 📖 Citation

If you use this benchmark suite, leaderboard data, or findings in your academic work, please cite:

```bibtex
@article{dutta2026educational_asr_leaderboard,
  title     = {Open Leaderboards for Benchmarking Automated Speech Recognition in Educational Contexts},
  author    = {Dutta, Satwik and Koenecke, Allison and Slama, Rachel and Kizilcec, Rene and Vanacore, Kirk},
  journal   = {K-12 AI Infrastructure Program, Cornell Ann S. Bowers College of Computing and Information Science},
  year      = {2026},
  url       = {https://k12-ai-infrastructure.org/cornell-university/},
  note      = {Supported by Renaissance Philanthropy and the National Tutoring Observatory}
}
```

---

## 🤝 Acknowledgements

This research is supported by the **K-12 AI Infrastructure Program** funded by **Renaissance Philanthropy** and partnered with the **National Tutoring Observatory (NTO)** and the **Future of Learning Lab** at the Cornell Ann S. Bowers College of Computing and Information Science.
