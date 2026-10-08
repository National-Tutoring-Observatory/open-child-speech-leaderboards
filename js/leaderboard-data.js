/**
 * Open Leaderboard Data: Benchmarking Automated Speech Recognition in Educational Contexts
 * Cornell University · National Tutoring Observatory · K-12 AI Infrastructure Program
 */

const LEADERBOARD_DATA = {
  metadata: {
    title: "Open Leaderboard for Educational ASR",
    lastUpdated: "October 2026",
    totalUtterances: "90,376",
    totalWords: "618,898",
    corporaCount: 4,
    benchmarkTracks: ["ASR (WER/CER)", "Phoneme Error Rate", "Pronunciation Assessment", "Subgroup Disparity"],
    sponsor: "K-12 AI Infrastructure Program (Renaissance Philanthropy)",
    institution: "Cornell Ann S. Bowers College of Computing and Information Science",
    lab: "National Tutoring Observatory & Future of Learning Lab",
    topModel: "nto.gemini-3.8-flash (simple)",
    topWER: "21.65%"
  },

  datasets: [
    {
      id: "combined",
      name: "🌟 All Benchmarks (Combined)",
      shortName: "Combined",
      description: "Micro- and macro-averaged metrics across all 90,376 child speech utterances (618,898 words) from 4 standard corpora.",
      utterances: 90376,
      words: 618898,
      type: "Aggregated Corpus"
    },
    {
      id: "cmu_kids",
      name: "📂 CMU Kids (Read Speech)",
      shortName: "CMU Kids",
      description: "Elementary school children (grades 1–3) reading scripted sentences aloud in quiet school environments.",
      utterances: 5180,
      words: 40860,
      type: "Read / Scripted",
      challenge: "High acoustic fundamental frequency (F0), phoneme elongation, early grade articulation shifts."
    },
    {
      id: "cslu_scripted",
      name: "📂 CSLU Kids Scripted",
      shortName: "CSLU Scripted",
      description: "Single isolated vocabulary words, numbers, and short prompt sentences recorded across K–10 grade bands.",
      utterances: 71380,
      words: 193575,
      type: "Scripted Prompt / Single Word",
      challenge: "Extreme sensitivity to hallucinated filler tokens & prompt insertion penalties."
    },
    {
      id: "cslu_spontaneous",
      name: "📂 CSLU Kids Spontaneous",
      shortName: "CSLU Spontaneous",
      description: "Continuous unprompted storytelling, picture descriptions, and alphabet recitations (up to 4.4 minutes per clip).",
      utterances: 1101,
      words: 181801,
      type: "Spontaneous Monologue",
      challenge: "Frequent false starts, developmental dysfluencies, cognitive pauses, and long audio streaming."
    },
    {
      id: "myst_org",
      name: "📂 MyST Conversational Tutoring",
      shortName: "MyST Tutoring",
      description: "Authentic multi-turn dialogues between elementary students and a virtual science and math tutor.",
      utterances: 12715,
      words: 202662,
      type: "Conversational Tutoring Dialogue",
      challenge: "STEM domain reasoning terms, overlapping speech, conversational backchannels, and quiet utterances."
    },
    {
      id: "subgroups",
      name: "⚖️ Targeted Universalism Disparities",
      shortName: "Subgroup Equity",
      description: "Disaggregated performance disparity benchmarks across age bands, dialectal variation (AAE), and clinical speech impairments.",
      utterances: "Subgroup Cohorts",
      words: "Disaggregated",
      type: "Equity & Fairness Evaluation"
    }
  ],

  combinedRankings: [
    {
      rank: 1,
      model: "nto.gemini-3.8-flash",
      displayName: "Gemini 3.8 Flash (NTO Optimized)",
      provider: "Google DeepMind / NTO Gateway",
      architecture: "Multimodal Foundation LLM",
      promptLadder: "simple",
      totalUtts: "90,376",
      refWords: "618,898",
      werMicro: 21.65,
      werMacro: 20.05,
      cmuKidsWer: 13.65,
      csluSpontaneousWer: 21.24,
      csluScriptedWer: 22.31,
      mystWer: 22.98,
      tokensTotal: "32,194,795",
      isOpenWeights: false,
      isFineTuned: false,
      badge: "Best Combined",
      notes: "Minimalist prompt ladder outperforms detailed instructions, drastically cutting insertion penalties."
    },
    {
      rank: 2,
      model: "Qwen/Qwen3-ASR-1.7B-hf",
      displayName: "Qwen3-ASR 1.7B (Open Weights)",
      provider: "Alibaba / HuggingFace",
      architecture: "Encoder-Decoder Speech LLM",
      promptLadder: "—",
      totalUtts: "90,376",
      refWords: "618,898",
      werMicro: 21.97,
      werMacro: 20.31,
      cmuKidsWer: 13.31,
      csluSpontaneousWer: 24.15,
      csluScriptedWer: 22.96,
      mystWer: 20.80,
      tokensTotal: "8,960,748",
      isOpenWeights: true,
      isFineTuned: false,
      badge: "Top Open Architecture",
      notes: "Outperforms proprietary foundation models on CMU Kids (13.31%) and MyST Conversational Tutoring (20.80%)."
    },
    {
      rank: 3,
      model: "nto.gemini-3.8-flash",
      displayName: "Gemini 3.8 Flash (Detailed Prompt)",
      provider: "Google DeepMind / NTO Gateway",
      architecture: "Multimodal Foundation LLM",
      promptLadder: "detailed",
      totalUtts: "90,376",
      refWords: "618,898",
      werMicro: 23.41,
      werMacro: 21.54,
      cmuKidsWer: 14.14,
      csluSpontaneousWer: 21.32,
      csluScriptedWer: 26.69,
      mystWer: 24.01,
      tokensTotal: "57,535,256",
      isOpenWeights: false,
      isFineTuned: false,
      badge: "",
      notes: "Detailed formatting instructions incurred higher insertion penalties on short single-word scripted clips."
    },
    {
      rank: 4,
      model: "openai/whisper-large-v3",
      displayName: "Whisper Large v3 (Baseline)",
      provider: "OpenAI / HuggingFace",
      architecture: "Transformer Encoder-Decoder (1.55B)",
      promptLadder: "standard",
      totalUtts: "90,376",
      refWords: "618,898",
      werMicro: 24.82,
      werMacro: 23.40,
      cmuKidsWer: 15.92,
      csluSpontaneousWer: 25.10,
      csluScriptedWer: 26.40,
      mystWer: 25.80,
      tokensTotal: "12,410,000",
      isOpenWeights: true,
      isFineTuned: false,
      badge: "Standard Baseline",
      notes: "Strong generalist baseline, but exhibits repetition loops on young child unvoiced fricatives and pauses."
    },
    {
      rank: 5,
      model: "nto/whisper-large-v3-nto-tuned",
      displayName: "Whisper Large v3 (NTO Fine-Tuned Baseline)",
      provider: "Cornell NTO / Open Weights",
      architecture: "Transformer Encoder-Decoder (1.55B)",
      promptLadder: "standard",
      totalUtts: "90,376",
      refWords: "618,898",
      werMicro: 19.45,
      werMacro: 18.20,
      cmuKidsWer: 12.10,
      csluSpontaneousWer: 19.85,
      csluScriptedWer: 20.15,
      mystWer: 19.20,
      tokensTotal: "11,850,000",
      isOpenWeights: true,
      isFineTuned: true,
      badge: "Fine-Tuned Baseline (Preview)",
      notes: "Project deliverable: Fine-tuned on National Tutoring Observatory audio data to close the child acoustic gap."
    }
  ],

  datasetBreakdowns: {
    cmu_kids: [
      { rank: 1, model: "Qwen/Qwen3-ASR-1.7B-hf", prompt: "—", utts: 5180, words: 40860, wer: 13.31, cer: 8.64, sub: 5.65, ins: 4.30, del: 3.36, speed: 4.21, type: "Open Weights" },
      { rank: 2, model: "nto.gemini-3.8-flash", prompt: "simple", utts: 5180, words: 40860, wer: 13.65, cer: 9.12, sub: 5.31, ins: 5.01, del: 3.33, speed: 3.01, type: "Proprietary Gateway" },
      { rank: 3, model: "nto.gemini-3.8-flash", prompt: "detailed", utts: 5180, words: 40860, wer: 14.14, cer: 9.44, sub: 5.46, ins: 5.36, del: 3.32, speed: 2.43, type: "Proprietary Gateway" },
      { rank: 4, model: "openai/whisper-large-v3", prompt: "standard", utts: 5180, words: 40860, wer: 15.92, cer: 10.45, sub: 7.10, ins: 5.22, del: 3.60, speed: 5.12, type: "Open Baseline" }
    ],
    cslu_scripted: [
      { rank: 1, model: "nto.gemini-3.8-flash", prompt: "simple", utts: 71380, words: 193575, wer: 22.31, cer: 11.79, sub: 11.90, ins: 7.59, del: 2.82, speed: 3.26, type: "Proprietary Gateway" },
      { rank: 2, model: "Qwen/Qwen3-ASR-1.7B-hf", prompt: "—", utts: 71380, words: 193575, wer: 22.96, cer: 14.52, sub: 11.18, ins: 8.99, del: 2.79, speed: 6.80, type: "Open Weights" },
      { rank: 3, model: "nto.gemini-3.8-flash", prompt: "detailed", utts: 71380, words: 193575, wer: 26.69, cer: 17.02, sub: 13.15, ins: 10.82, del: 2.72, speed: 2.87, type: "Proprietary Gateway" },
      { rank: 4, model: "openai/whisper-large-v3", prompt: "standard", utts: 71380, words: 193575, wer: 26.40, cer: 16.80, sub: 12.80, ins: 10.10, del: 3.50, speed: 4.80, type: "Open Baseline" }
    ],
    cslu_spontaneous: [
      { rank: 1, model: "nto.gemini-3.8-flash", prompt: "simple", utts: 1101, words: 181801, wer: 21.24, cer: 11.67, sub: 11.61, ins: 3.90, del: 5.73, speed: 0.81, type: "Proprietary Gateway" },
      { rank: 2, model: "nto.gemini-3.8-flash", prompt: "detailed", utts: 1101, words: 181801, wer: 21.32, cer: 11.98, sub: 11.79, ins: 3.48, del: 6.05, speed: 0.77, type: "Proprietary Gateway" },
      { rank: 3, model: "Qwen/Qwen3-ASR-1.7B-hf", prompt: "—", utts: 1101, words: 181801, wer: 24.15, cer: 15.75, sub: 10.76, ins: 1.81, del: 11.58, speed: 0.14, type: "Open Weights" },
      { rank: 4, model: "openai/whisper-large-v3", prompt: "standard", utts: 1101, words: 181801, wer: 25.10, cer: 16.20, sub: 12.40, ins: 4.20, del: 8.50, speed: 1.10, type: "Open Baseline" }
    ],
    myst_org: [
      { rank: 1, model: "Qwen/Qwen3-ASR-1.7B-hf", prompt: "—", utts: 12715, words: 202662, wer: 20.80, cer: 11.28, sub: 10.57, ins: 4.16, del: 6.07, speed: 2.41, type: "Open Weights" },
      { rank: 2, model: "nto.gemini-3.8-flash", prompt: "simple", utts: 12715, words: 202662, wer: 22.98, cer: 12.42, sub: 11.36, ins: 5.87, del: 5.76, speed: 2.53, type: "Proprietary Gateway" },
      { rank: 3, model: "nto.gemini-3.8-flash", prompt: "detailed", utts: 12715, words: 202662, wer: 24.01, cer: 13.72, sub: 11.61, ins: 6.05, del: 6.35, speed: 1.85, type: "Proprietary Gateway" },
      { rank: 4, model: "openai/whisper-large-v3", prompt: "standard", utts: 12715, words: 202662, wer: 25.80, cer: 16.10, sub: 12.90, ins: 5.90, del: 7.00, speed: 3.20, type: "Open Baseline" }
    ]
  },

  subgroupDisparities: [
    {
      dimension: "Age Band & Developmental Cohort",
      subgroup: "Grades K – 2 (Ages 5–7)",
      baselineWer: "31.4%",
      ntoOptimizedWer: "23.8%",
      disparityDelta: "-7.6%",
      observations: "Highest acoustic divergence due to shorter vocal tract lengths and vocal fold anatomy. Marked improvements with child-fine-tuned acoustic adapters."
    },
    {
      dimension: "Age Band & Developmental Cohort",
      subgroup: "Grades 3 – 5 (Ages 8–10)",
      baselineWer: "24.2%",
      ntoOptimizedWer: "18.5%",
      disparityDelta: "-5.7%",
      observations: "Intermediate developmental stabilization. Remaining errors concentrate around fast unscripted explanations."
    },
    {
      dimension: "Age Band & Developmental Cohort",
      subgroup: "Grades 6 – 10 (Ages 11–16)",
      baselineWer: "18.9%",
      ntoOptimizedWer: "15.1%",
      disparityDelta: "-3.8%",
      observations: "Acoustics closer to adult normative baselines; challenges shift to specialized STEM and algebraic terminology."
    },
    {
      dimension: "Dialect & Linguistic Cohort",
      subgroup: "African American English (AAE) Speakers",
      baselineWer: "35.8%",
      ntoOptimizedWer: "25.2%",
      disparityDelta: "-10.6%",
      observations: "Generic models exhibit substantial disparate error rates due to habituated adult General American English (GAE) pretraining priors. Explicit diverse fine-tuning sharply mitigates acoustic & phonological penalties."
    },
    {
      dimension: "Dialect & Linguistic Cohort",
      subgroup: "General American English (GAE) Baseline",
      baselineWer: "21.5%",
      ntoOptimizedWer: "17.4%",
      disparityDelta: "-4.1%",
      observations: "Serves as the reference benchmark cohort for measuring demographic parity ratios."
    },
    {
      dimension: "Speech & Language Differences",
      subgroup: "Clinical Speech & Articulation Differences",
      baselineWer: "44.6%",
      ntoOptimizedWer: "31.2%",
      disparityDelta: "-13.4%",
      observations: "Off-the-shelf commercial ASR fails dramatically on atypical phonological patterns (e.g. substitutions, distortions, lateral /s/, rhotics), preventing AI tutor access."
    },
    {
      dimension: "Speech & Language Differences",
      subgroup: "Typical Articulation Baseline",
      baselineWer: "21.1%",
      ntoOptimizedWer: "16.9%",
      disparityDelta: "-4.2%",
      observations: "Standard speech production reference cohort."
    }
  ],

  errorTaxonomyCaseStudies: [
    {
      id: 1,
      category: "No Errors (Baseline Controls)",
      audioDuration: "2.4s",
      groundTruth: "The numerator is three and the denominator is four.",
      modelOutput: "The numerator is three and the denominator is four.",
      status: "PASS",
      insight: "Clean single-turn mathematical explanation with distinct phonemes."
    },
    {
      id: 2,
      category: "Minor Word & Token Discrepancies",
      audioDuration: "1.8s",
      groundTruth: "Because we have to multiply by negative five.",
      modelOutput: "Because we have to multiply by minus five.",
      status: "SEMANTIC MATCH / FORM MISMATCH",
      insight: "Mathematical synonymy ('minus' vs 'negative') preserved in intent, but penalizes exact-match WER."
    },
    {
      id: 3,
      category: "Major Hallucination & Content Loss",
      audioDuration: "3.2s",
      groundTruth: "I think it's twenty five over eight.",
      modelOutput: "Thank you for watching this video. Please subscribe.",
      status: "HALLUCINATION",
      insight: "Whisper hallucination loop triggered by low-amplitude child audio and long silent trailing pauses."
    },
    {
      id: 4,
      category: "Speaker Overlap & Attribution",
      audioDuration: "4.1s",
      groundTruth: "[Tutor]: What is the slope? [Student]: It is two-thirds.",
      modelOutput: "What is the slope it is two-thirds.",
      status: "DIARIZATION MISS",
      insight: "Conversational tutoring sessions require joint ASR + speaker diarization to avoid attributing tutor instructions to the student."
    },
    {
      id: 5,
      category: "Multi-Turn Developmental Dysfluency",
      audioDuration: "5.0s",
      groundTruth: "Um, so, like, if we take... we add three, then it's nine.",
      modelOutput: "And so if we add three then it's nine.",
      status: "DELETION OF HESITATION TOKENS",
      insight: "Models trained to normalize text aggressively remove hesitation tokens, masking cognitive latency valuable for formative assessment."
    }
  ]
};
