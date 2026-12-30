export const email = "alinoor3865@gmail.com";
export const github = "https://github.com/alinoor4";
export const linkedin = "https://www.linkedin.com/in/ali-noor04/";

export type Project = {
  name: string;
  context?: string;
  summary: string;
  // A project with results or bars gets a full-width panel; the rest share a grid
  results?: [value: string, label: string][];
  bars?: { caption: string; rows: [label: string, value: number, display: string, highlight?: boolean][] };
  tools: string;
  links: [label: string, href: string][];
};

export const sections: { title: string; intro: string; projects: Project[] }[] = [
  {
    title: "Machine learning and research",
    intro:
      "I run controlled experiments and test on held-out data, so I can say why a model behaves the way it does and how far a result holds.",
    projects: [
      {
        name: "Search ranking research at FlyRank",
        context: "ML internship capstone, 8 weeks",
        summary:
          "I trained models on 10,000 anonymized pages from 30 client domains to predict which ones will get at least 5 clicks in the next 30 days, so editors know which to review first. The models learned from 22 domains and were tested on 8 they never saw. Gradient boosting scored highest, but sorting by last month's clicks comes close, so most of the signal is already in past traffic.",
        results: [
          ["0.961", "ROC-AUC, gradient boosting"],
          ["0.956", "ROC-AUC, sorting by past clicks"],
          ["0.910", "ROC-AUC, rule baseline"],
        ],
        // From the results table in work/capstone_report.md: 2,019 held-out pages, 19.86% base rate
        bars: {
          caption: "Precision@50 on 8 unseen client domains",
          rows: [
            ["Gradient boosting", 1, "100%", true],
            ["Sorting by past clicks", 1, "100%"],
            ["Logistic regression", 1, "100%"],
            ["Random forest", 0.94, "94%"],
            ["Decision tree", 0.88, "88%"],
            ["Rule baseline", 0.86, "86%"],
            ["Base rate", 0.1986, "19.9%"],
          ],
        },
        tools: "Python and scikit-learn",
        links: [
          ["Open the interactive page", "https://alinoor4.github.io/flyrank-internship/"],
          [
            "Open the notebook",
            "https://colab.research.google.com/github/alinoor4/flyrank-internship/blob/main/work/notebooks/capstone.ipynb",
          ],
          ["View the code", "https://github.com/alinoor4/flyrank-internship"],
        ],
      },
      {
        name: "What sets the delay in grokking",
        context: "Pre-registered study, 100 training runs",
        summary:
          "A small transformer learning modular division first memorizes its training set and only later starts to generalize. I registered 16 predictions in advance, then ran 100 training runs to find what sets the delay. The time to generalize scales as 1 / (learning rate × weight decay), and pinning the weight norm in a mid-range band can trigger generalization with weight decay turned off. 13 of the 16 predictions held.",
        // Median delay ratios from results/summary.json in the repo, scaled to the longest
        bars: {
          caption: "Time to generalize ÷ time to memorize, by weight decay",
          rows: [
            ["1.0", 1.29 / 22.111, "1.3×"],
            ["0.3", 6.364 / 22.111, "6.4×"],
            ["0.1", 1, "22.1×", true],
          ],
        },
        tools: "PyTorch and NumPy",
        links: [
          ["Read the study", "https://alinoor4.github.io/grokking-repo/"],
          ["View the code", "https://github.com/alinoor4/grokking-repo"],
        ],
      },
      {
        name: "Malaria forecasting in Sindh",
        context: "30 districts, one to four weeks ahead",
        summary:
          "Suspected malaria cases extracted from 183 weekly PDF bulletins of Pakistan's National Institute of Health, keeping the 175 that pass every check. Gradient boosting then forecasts each district up to four weeks ahead. In 2026 its average miss was 17% smaller than repeating last week's count (95% interval: 6% to 28%). Its lead over a linear model is within the margin of error.",
        // 2026 averages from data/scores.csv in the repo
        bars: {
          caption: "Average miss in 2026, cases per district and week (lower is better)",
          rows: [
            ["Gradient boosting", 257 / 624, "257", true],
            ["Linear model", 282 / 624, "282"],
            ["Same as last week", 310 / 624, "310"],
            ["Same week last year", 1, "624"],
          ],
        },
        tools: "Python, scikit-learn, Pandas and pdfplumber",
        links: [["View the code", "https://github.com/alinoor4/sindh-malaria-forecast"]],
      },
      {
        name: "Shrinking a particle-jet classifier",
        context: "Compression study, 15 models",
        summary:
          "A neural network that sorts simulated LHC jets into five particle types, shrunk step by step to find where it breaks. The study compares 15 models on 830,000 jets, using fewer neurons, fewer bits per weight and pruning. Cutting to 8 bits costs almost nothing, and after that halving the neurons beats halving the bits. The small networks stay well calibrated, but the large one at 4 bits per weight has 3.5 times its original calibration error.",
        // Means over 5 seeds from results/summary.json in the repo
        results: [
          ["525 bytes", "Smallest neural network"],
          ["75.97%", "Its accuracy, 0.96 points below the best"],
          ["33.4×", "Smaller than the best network"],
        ],
        tools: "PyTorch, ONNX Runtime, PQuantML and scikit-learn",
        links: [
          ["Open the interactive page", "https://alinoor4.github.io/jet-tagging-latency/"],
          ["Read the guide (PDF)", "https://alinoor4.github.io/jet-tagging-latency/jet-tagging-latency-guide.pdf"],
          ["View the code", "https://github.com/alinoor4/jet-tagging-latency"],
        ],
      },
      {
        name: "Computer vision lab series",
        summary:
          "Ten course labs, mostly on medical images, covering filters, edge detection, HOG, SIFT, transfer learning, object detection and vision transformers. The write-up shows what breaks the models. Genetic feature selection gained 1.8 points of macro-F1 on validation X-rays but nothing on the test set. A small CNN and a small vision transformer tied on normal photos, but shuffling image blocks cost the CNN 11.6 points of accuracy against 4.4 for the transformer. YOLO11s was the best of three ulcer detectors, at 0.60 mAP@0.50, and still missed almost half of the ulcers.",
        tools: "OpenCV, torchvision, Ultralytics, scikit-image, scikit-learn and XGBoost",
        links: [
          ["Read the write-up", "https://alinoor4.github.io/computer-vision/"],
          ["View the code", "https://github.com/alinoor4/computer-vision"],
        ],
      },
    ],
  },
  {
    title: "Agents and LLM security",
    intro:
      "In these systems plain code enforces the math, the budgets and the security boundaries, and the LLM does the reasoning.",
    projects: [
      {
        name: "Project Learner AI",
        context: "Team project, core contributor",
        summary:
          "A project-based coding education platform. Learners write each step of a generated project themselves, and only then do four AI agents explain the approach, streaming in parallel. I built the intake and planning flow, where the learner approves a researched tech stack and code checks the plan written against it, and moved the security gateway from Python into the TypeScript API. The platform also maps what each learner has mastered, examines them with a multiple-choice round and a rubric-scored viva, and runs Python and JavaScript checkpoints in an isolated in-browser sandbox.",
        results: [
          ["4", "AI agents"],
          ["970", "Unit tests"],
          ["14", "Documented invariants"],
        ],
        tools: "Next.js, Supabase, Pyodide and d3-force",
        links: [
          ["Open the live app", "https://project-learner-ai-web.vercel.app"],
          ["View the code", "https://github.com/ahmedmustafakhan125-coder/Project-Learner-AI"],
        ],
      },
      {
        name: "Secure LLM gateway",
        summary:
          "A gateway that sits in front of an LLM. It scores prompt-injection attempts, detects personal data with custom recognizers for API keys, internal IDs and Pakistani ID numbers, then allows, masks or blocks the request. Its threshold was tuned on training data only. On the original test set it blocks no safe prompts, but on three datasets it had never seen it blocks 48% to 100% of the safe prompts: the classifier learned the vocabulary of its training data, not what an attack looks like. A public transformer detector has the same problem.",
        // The shipped default (hybrid detector, threshold 0.55) in benchmarks/results.json and robustness_results.json
        results: [
          ["48 of 60", "Attacks caught, original test set"],
          ["0 of 56", "Safe prompts blocked, original test set"],
          ["48–100%", "Safe prompts blocked, three new datasets"],
        ],
        tools: "FastAPI, Microsoft Presidio, spaCy and scikit-learn",
        links: [
          ["Open the demo (slow to start)", "https://llm-security-gateway-44p5.onrender.com/"],
          ["View the code", "https://github.com/alinoor4/llm-security-gateway"],
        ],
      },
      {
        name: "LogLeak",
        context: "IBM Bob 2.0 hackathon, co-built",
        summary:
          "Finds personal data leaking into an app's logs. It plants fake card numbers, emails and tokens in the test suite, records every log line, print and traceback while the tests run, and traces each leak to its file and line. IBM's coding agent fixes the code from a masked report, and a six-check gate confirms that the leaks are gone and the useful logs are still there. I built the dashboard and the live watch mode, which sends an alert when personal data appears in a running app's logs.",
        tools: "Python, pytest, FastAPI and FastMCP",
        links: [["View the code", "https://github.com/ahmedmustafakhan125-coder/Logleaks"]],
      },
      {
        name: "SubKiller",
        context: "AWS Hackathon, co-built",
        summary:
          "A financial triage agent that finds subscriptions quietly getting more expensive. Plain Python does the math: merchant normalization, billing cadence clustering and price-hike detection. The agent then flags the subscriptions and drafts the cancellation emails, so no number ever comes from the model.",
        tools: "Strands Agents SDK, Pydantic, Pandas and Streamlit",
        links: [["View the code", "https://github.com/alinoor4/aws-hackathon"]],
      },
      {
        name: "Squeeze",
        context: "MLH hackathon, co-built",
        summary:
          "An offline runtime that routes each task between two local models, Qwen3-1.7B and Qwen3-0.6B. Under RAM pressure it falls back to the smaller model and resizes the context. It ships with a socket-level privacy guard, a terminal UI and a local web dashboard.",
        tools: "llama.cpp and Rich",
        links: [["View the code", "https://github.com/ahmedmustafakhan125-coder/MLH-Hackathon"]],
      },
    ],
  },
  {
    title: "Software engineering",
    intro: "Applications built end to end: a C++ planning tool, an offline Android app and a full-stack web platform.",
    projects: [
      {
        name: "Smart Vertical Farm",
        context: "Team project, lead developer",
        summary:
          "A C++17 planner for an indoor farm. It forecasts demand, then decides what to plant, where each tray goes and when to harvest, within weekly budgets for labor, water, nutrients, energy and space. Every algorithm is hand-written, from dynamic programming and branch and bound to a genetic algorithm, and the exact solvers are checked against independent reference solvers. A desktop app and a command-line tool compare the methods on the same farm, using generated data.",
        results: [
          ["5", "Planning stages"],
          ["16", "Algorithms compared"],
          ["128", "Automated tests"],
        ],
        tools: "C++17, CMake, Dear ImGui and ImPlot",
        links: [["View the code", "https://github.com/alinoor4/smart-vertical-farm"]],
      },
      {
        name: "LEDGR",
        context: "Team project, lead developer",
        summary:
          "An Android expense tracker that fills itself in. It reads payment messages from bank and wallet apps and turns them into categorized records. Anything it can't fully read goes to a review queue instead of being guessed. The app has no internet permission, and its database is encrypted with a key held in the Android Keystore. A first build is out, and message formats for more banks are still being added.",
        tools: "Flutter, Dart, Kotlin, Drift and SQLCipher",
        links: [
          ["Download the APK (early build)", "https://github.com/alinoor4/ledgr/releases/latest/download/ledgr.apk"],
          ["View the code", "https://github.com/alinoor4/ledgr"],
        ],
      },
      {
        name: "Game Sense",
        context: "Team project, co-built",
        summary:
          "A learning site for competitive games, with 33 lessons across four tracks. An aim trainer, a sensitivity converter and interactive demos run in the browser, and a short quiz finds each player's weakest skill and recommends lessons. I built the lineup maps, the admin panel and the 3D scenes.",
        tools: "MongoDB, Express, React, Node.js and three.js",
        links: [["View the code", "https://github.com/alinoor4/game-sense"]],
      },
    ],
  },
];

// "A, B and C" -> ["A", "B", "C"]
export function splitTools(items: string): string[] {
  return items
    .split(/,\s+|\s+and\s+/)
    .map((item) => item.trim())
    .filter(Boolean);
}

export const tools: [group: string, items: string][] = [
  ["Languages", "Python, TypeScript, JavaScript, Java, Dart, C and C++"],
  ["Machine learning", "PyTorch, scikit-learn, OpenCV, NumPy and Pandas"],
  ["Web, mobile and APIs", "FastAPI, Django, Next.js, React, Node.js, Flutter and Tailwind CSS"],
  ["Data", "Postgres, MySQL, SQLite, Supabase and MongoDB"],
  ["Infrastructure", "Docker, Git, Linux, AWS, GCP, Vercel and Cloudflare"],
];
