// ==========================================================================
// COURSE INTENSITY DATA STORAGE (Simplified for Manya)
// ==========================================================================
const courseData = {
  ame: {
    title: "✈️ Aircraft Maintenance & Aeronautical Studies",
    desc: "This path is all about understanding physical aircraft and ensuring they fly safely. The studies are deeply centered on physics, machinery, and physical lab workshops.",
    syllabus: [
      "<strong>How Planes Fly (Aerodynamics):</strong> Studying wind currents, wing shapes, and lift forces.",
      "<strong>Jet Engines & Propulsion:</strong> How engines burn fuel to push massive aircraft forward.",
      "<strong>Cockpit Systems (Avionics):</strong> How radars, radios, and computer panels inside the cockpit talk to each other.",
      "<strong>Metal & Material Strength:</strong> Learning which metal alloys can handle speed and prevent wings from bending.",
      "<strong>DGCA Aviation Rules:</strong> Studying strict safety laws to ensure every repair matches national air regulations."
    ],
    math: 7,
    physics: 9,
    chemistry: 5,
    lab: 10,
    mathDesc: "Applied Math: Calculus and algebra used to calculate engine thrust, fuel weight, and wind resistance.",
    physicsDesc: "Super Heavy! Involves gravity, heat, air pressure, electrical wiring, and the physical force of flight.",
    chemistryDesc: "Moderate. Learning how materials corrode in rain, how fuel burns, and how plastic composites behave.",
    labDesc: "Maximum Hands-on! You will be inside real hangars, taking apart gearboxes, checking engine parts, and wiring control circuits."
  },
  cs: {
    title: "💻 Computer Science & Software Engineering",
    desc: "This path is about the logic of computing and writing code to build software. The mathematics is about logical thinking, graphs, and codes, rather than physical forces.",
    syllabus: [
      "<strong>Recipes for Computers (Algorithms):</strong> How to write code that sorts information or searches for things instantly.",
      "<strong>How Operating Systems Work:</strong> Understanding how Windows, macOS, or Android manage memory and run programs.",
      "<strong>Databases (DBMS):</strong> How big apps like Instagram store millions of user passwords and photos securely.",
      "<strong>Computer Networks:</strong> How data travels from your phone, through the air, and onto a server across the world.",
      "<strong>Building Web & Mobile Apps:</strong> Practicing building real websites and apps that people can use."
    ],
    math: 8,
    physics: 3,
    chemistry: 2,
    lab: 8,
    mathDesc: "Logic Math: Focuses on discrete math, sets, graphs, probability, and algebra. No heavy physics equations!",
    physicsDesc: "Very Light. Only general physics in the first year of college (optics and basic electrical circuits), then none.",
    chemistryDesc: "Minimal. Just first-year general chemistry (like water treatment or polymers), which you won't use when writing software.",
    labDesc: "Screen Labs: Sitting at a computer terminal writing code, testing if your app has bugs, and hosting it online."
  },
  ai: {
    title: "🤖 Artificial Intelligence & Data Science",
    desc: "A specialized branch of computer science focused on teaching machines to learn from examples. This path is extremely heavy on statistics, probability, and advanced math.",
    syllabus: [
      "<strong>Teaching Machines (Machine Learning):</strong> Writing code that spots patterns in data (like predicting house prices based on size).",
      "<strong>Brain-Like Networks (Deep Learning):</strong> Building complex software brains that recognize faces in photos or translate speech.",
      "<strong>Data Cleaning & Science:</strong> Formatting millions of rows of messy text or images so a computer can read them without error.",
      "<strong>Gradients & Optimization:</strong> Tweaking the AI's internal numbers step-by-step so it makes fewer mistakes.",
      "<strong>NLP & Computer Vision:</strong> Giving computers the ability to read articles (like ChatGPT) and see objects (like self-driving cars)."
    ],
    math: 10,
    physics: 2,
    chemistry: 1,
    lab: 8,
    mathDesc: "Maximum Math! Heavy linear algebra (matrices), multivariable calculus (slopes and curves), and advanced probability.",
    physicsDesc: "Practically none. You won't need physics unless you are building brains for physical walking robots.",
    chemistryDesc: "None. You will not study chemistry at all after the general first-year introductory class.",
    labDesc: "Data-heavy Labs: Using interactive python scripts to load data, train machine learning models, and check accuracy graphs."
  }
};

// ==========================================================================
// TIMELINE (DAY IN THE LIFE) DATA STORAGE (Simplified for Manya)
// ==========================================================================
const timelineData = {
  ame: {
    morning: {
      time: "07:00 AM",
      title: "Morning Safety Briefing 📋",
      location: "Active Airport Hangar / Runway (Under shade, but noisy)",
      action: "Reviewing safety logs from the overnight crew. We put on high-visibility vests, protective shoes, and ear defenders. We checkout our toolboxes and check that every tool is present.",
      tools: "Safety checklist clipboard, calibrated tools, ear protection.",
      insight: "Safety is number one. Missing a single item in a toolbox or skipping a line in a manual could lead to flight issues. Accuracy is everything.",
      vibeEmoji: "☀️",
      vibeText: "Focus & Safety"
    },
    midday: {
      time: "10:30 AM",
      title: "Inspecting a Giant Jet ✈️",
      location: "Under a Boeing 737 / Airbus A320 Wing",
      action: "Walking around a passenger jet. We check the landing gear for wear, inspect engines for leaks, and use a small inspection camera to look deep inside parts. We follow a thick instruction manual step-by-step.",
      tools: "Borescope camera, torque wrenches, pressure gauges, aircraft manuals.",
      insight: "You never guess. Even if you've done a repair 100 times, you must read the official manual for every single bolt to know exactly how tight to screw it.",
      vibeEmoji: "🔧",
      vibeText: "Hands-on Action"
    },
    lunch: {
      time: "01:30 PM",
      title: "Double-Checking the Tools 📝",
      location: "Technical records office",
      action: "Writing down exactly what parts we inspected and what we fixed. We check in our toolbox to prove that we didn't leave a wrench inside the engine cowling by mistake.",
      tools: "Logbook database, tool inventory scanner.",
      insight: "In aviation, if a repair isn't recorded in the log, it didn't happen! A lost tool inside a plane is a huge hazard, so tracking is extremely strict.",
      vibeEmoji: "🍎",
      vibeText: "Neat & Organized"
    },
    afternoon: {
      time: "03:30 PM",
      title: "Quick Fix on the Runway 🚨",
      location: "Active Airplane Cockpit on the Tarmac",
      action: "The pilot reports that a warning light came on right before take-off. We hurry to the cockpit, run a system check, find a loose electrical wire under the control board, and snap it back in.",
      tools: "Handheld multimeter, electronic wiring map.",
      insight: "When passengers are waiting, you must work fast but remain calm. You troubleshoot the problem under time pressure while strictly following rules.",
      vibeEmoji: "⚡",
      vibeText: "Quick Problem-Solving"
    },
    evening: {
      time: "05:30 PM",
      title: "Safe to Fly Release Stamp! ✈️",
      location: "Hangar Office Gate",
      action: "Signing the safety release stamp. This is the official signature that gives the pilot permission to take off. We clean our tools and brief the next crew.",
      tools: "Personal AME validation stamp, digital signoff log.",
      insight: "This is the best part! Signing the form means you take full responsibility for the safety of the plane. It is a highly respected and satisfying job.",
      vibeEmoji: "✨",
      vibeText: "Job Done!"
    }
  },
  cs: {
    morning: {
      time: "09:30 AM",
      title: "Morning Team Catch-Up 💬",
      location: "Air-conditioned Tech Office (or WFH Desk)",
      action: "A quick 15-minute sync with the development team. We share what features we wrote yesterday, what we'll code today, and if anyone is stuck.",
      tools: "Zoom, Slack chat, digital project board.",
      insight: "Standups keep software teams aligned. It is highly collaborative, and communication is key to ensure code conflicts are resolved early.",
      vibeEmoji: "☕",
      vibeText: "Friendly Catch-up"
    },
    midday: {
      time: "10:45 AM",
      title: "Building App Blocks (Coding) 🧱",
      location: "Desk with dual monitors and coffee",
      action: "Writing instructions (code) for a website. It is like writing a super-detailed cooking recipe for the computer to follow, like adding a 'Login with Google' button.",
      tools: "Code editor (VS Code), web browser.",
      insight: "Coding is about breaking big problems into tiny steps. You try things, look up guides online when stuck, and watch your code make things happen on screen.",
      vibeEmoji: "⌨️",
      vibeText: "Creative Focus"
    },
    lunch: {
      time: "01:30 PM",
      title: "Checking Teammates' Homework 📝",
      location: "Office cafeteria or desk",
      action: "Reading the code written by another programmer on the team. We check if they made any logic typos, suggest cleaner ways to write it, and approve it.",
      tools: "GitHub code review tool.",
      insight: "Sharing is caring. Programmers check each other's code to catch mistakes early before real users find bugs on their phones.",
      vibeEmoji: "🍕",
      vibeText: "Reviewing & Learning"
    },
    afternoon: {
      time: "03:00 PM",
      title: "Whiteboard Blueprint Session 📐",
      location: "Office Meeting Room",
      action: "Drawing diagrams on a whiteboard with other coders to design how a new feature (like streaming video) will work without making the servers crash.",
      tools: "Whiteboard markers, diagram software.",
      insight: "Designing is like playing with Lego blocks. You decide where data goes and how servers talk to each other before writing the code.",
      vibeEmoji: "🎨",
      vibeText: "Team Brainstorming"
    },
    evening: {
      time: "05:30 PM",
      title: "Sending Features to the World! 🚀",
      location: "Work Desk",
      action: "Clicking a button that uploads our new code to the live app. We open the app on our phones, test it, and watch our new buttons go live for real users.",
      tools: "Deployment pipeline dashboard.",
      insight: "It is super satisfying to see your code work. Within minutes, code you wrote at your desk is being used by thousands of people.",
      vibeEmoji: "🎉",
      vibeText: "Success!"
    }
  },
  ai: {
    morning: {
      time: "09:00 AM",
      title: "Checking the AI's Brain Exam 🎓",
      location: "Desk with a high-end monitor",
      action: "Checking on a deep learning model that was left running overnight. The AI was trying to learn a task (like identifying photos of cats). We check if it got an A+ or if it's still making mistakes.",
      tools: "Training graphs dashboard, cloud servers.",
      insight: "Training AI is like tutoring. You set up the lessons, let the computer study overnight, and check its exam score curves in the morning.",
      vibeEmoji: "📊",
      vibeText: "Analyzing Results"
    },
    midday: {
      time: "10:30 AM",
      title: "Preparing the Study Material 🍎",
      location: "Desk / Home Workstation",
      action: "AI learn from examples, so we spend time cleaning up data. Imagine downloading millions of customer reviews and removing weird typos and garbage text so the AI can read them clearly.",
      tools: "Data cleaning scripts (Python, Pandas).",
      insight: "Clean data makes smart models. If you feed the AI messy or incorrect examples, it will learn the wrong things. AI engineers spend a lot of time cleaning data.",
      vibeEmoji: "🧹",
      vibeText: "Data Cleaning"
    },
    lunch: {
      time: "01:30 PM",
      title: "Reading Tech Wizard Books 📚",
      location: "Office Lounge / Cafe",
      action: "Reading research articles written by other AI researchers to see if they discovered a newer, faster way to teach computer brains.",
      tools: "AI research papers, notebook.",
      insight: "AI changes super fast. Reading papers is a key part of the job to learn new tricks and make your AI model smarter.",
      vibeEmoji: "💡",
      vibeText: "Research & Learning"
    },
    afternoon: {
      time: "03:30 PM",
      title: "Fitting the AI in a Pocket 📱",
      location: "Workplace desk",
      action: "AI models can be huge and slow down mobile phones. We write scripts to compress the model's file size so it runs fast inside a phone app without draining the battery.",
      tools: "Model optimization libraries, test phone.",
      insight: "Making AI practical is a puzzle. You want the brain to be as smart as possible, but small enough to fit inside a pocket app.",
      vibeEmoji: "🔋",
      vibeText: "Optimizing Details"
    },
    evening: {
      time: "05:30 PM",
      title: "Testing the AI in the Wild 🧪",
      location: "Team Zoom call",
      action: "Showing the new AI recommendations to a small group of users and checking if they like it better (like suggesting the perfect movie on Netflix). We review metrics.",
      tools: "Analytics charts, database query tools.",
      insight: "Seeing your AI make smart predictions that help real people find what they need is the ultimate goal of an AI engineer.",
      vibeEmoji: "🎯",
      vibeText: "Testing Success"
    }
  }
};

// ==========================================================================
// QUIZ QUESTIONS & ENGINE (Personalized for Manya)
// ==========================================================================
const quizQuestions = [
  {
    q: "Where would you feel most energized and happy working every day?",
    opts: [
      { text: "Outdoors in airport hangars, around huge passenger airplanes and mechanical tools.", track: "ame" },
      { text: "At a comfortable desk in a modern tech office or from home, coding on a computer.", track: "cs" },
      { text: "Exploring charts, reviewing data, and working out patterns using statistics.", track: "ai" }
    ]
  },
  {
    q: "What kind of problems excite you most to solve?",
    opts: [
      { text: "Finding why a physical wire is loose, why a gear is stuck, or how a physical system works.", track: "ame" },
      { text: "Building useful software, designing cool websites, or making an app run faster.", track: "cs" },
      { text: "Figuring out how a computer can guess what movie a user wants to watch next.", track: "ai" }
    ]
  },
  {
    q: "How do you feel about doing math and statistics?",
    opts: [
      { text: "I like applied math (like calculus for physics), but I prefer real-world mechanical problems.", track: "ame" },
      { text: "I like logical math (puzzles, discrete math), but I don't want to calculate formulas all day.", track: "cs" },
      { text: "I love linear algebra, probability, and statistics! Math is super interesting to me.", track: "ai" }
    ]
  },
  {
    q: "How do you feel about strict safety rules and instructions?",
    opts: [
      { text: "I appreciate having a detailed checklist to follow. Knowing that lives depend on my safety sign-off sounds exciting.", track: "ame" },
      { text: "I prefer fast-paced work where I can try things, run code, make mistakes, and fix them in a few minutes.", track: "cs" },
      { text: "I prefer setting up experiments, analyzing metrics, and letting the data prove if my idea works.", track: "ai" }
    ]
  },
  {
    q: "What is your dream final deliverable at the end of a big project?",
    opts: [
      { text: "A massive passenger jet stamped and signed off as 100% safe to fly.", track: "ame" },
      { text: "A fresh website or app feature that millions of people can download and use.", track: "cs" },
      { text: "An intelligent AI model that makes smart decisions or speaks like a human.", track: "ai" }
    ]
  }
];

// ==========================================================================
// APP CONTROLLER STATE
// ==========================================================================
let currentQuizQuestion = 0;
let quizAnswers = [];
let activeCourseTab = "ame";
let activeTimelineCareer = "ame";
let activeTimelineHour = "morning";

// ==========================================================================
// DOM ELEMENT SELECTORS & SETUP
// ==========================================================================
document.addEventListener("DOMContentLoaded", () => {
  // Navigation Tabs
  const navTabs = document.querySelectorAll(".nav-tab");
  const sections = document.querySelectorAll(".content-section");
  
  // Math & Science Elements
  const vTabs = document.querySelectorAll(".v-tab-btn");
  const detailsCard = document.querySelector(".details-card");
  
  // Timeline Elements
  const timelineContainer = document.querySelector(".timeline-container");
  const timelineNavBtns = document.querySelectorAll(".timeline-nav-btn");
  const hourBtns = document.querySelectorAll(".hour-btn");
  
  // Quiz Elements
  const quizFlowBox = document.getElementById("quiz-flow-box");
  const quizResultsBox = document.getElementById("quiz-results-box");
  const qNumText = document.getElementById("quiz-q-num");
  const qTitleText = document.getElementById("quiz-q-text");
  const optionsContainer = document.getElementById("quiz-options-container");
  const prevBtn = document.getElementById("quiz-prev-btn");
  const nextBtn = document.getElementById("quiz-next-btn");
  const restartBtn = document.getElementById("quiz-restart-btn");

  // ==========================================================================
  // TAB NAVIGATION CONTROLLER
  // ==========================================================================
  navTabs.forEach(tab => {
    tab.addEventListener("click", () => {
      navTabs.forEach(t => {
        t.classList.remove("active");
        t.setAttribute("aria-selected", "false");
      });
      sections.forEach(s => s.classList.remove("active"));
      
      tab.classList.add("active");
      tab.setAttribute("aria-selected", "true");
      
      const targetId = tab.getAttribute("data-target");
      const targetSection = document.getElementById(targetId);
      targetSection.classList.add("active");

      // Trigger animations / reloads for specific tabs
      if (targetId === "section-math-science") {
        updateMathSciencePanel(activeCourseTab);
      } else if (targetId === "section-timeline") {
        updateTimelineDisplay();
      }
    });
  });

  // ==========================================================================
  // MATH & SCIENCE PANEL LOGIC
  // ==========================================================================
  vTabs.forEach(vTab => {
    vTab.addEventListener("click", () => {
      vTabs.forEach(t => {
        t.classList.remove("active");
        t.setAttribute("aria-selected", "false");
      });
      vTab.classList.add("active");
      vTab.setAttribute("aria-selected", "true");
      
      activeCourseTab = vTab.getAttribute("data-course");
      updateMathSciencePanel(activeCourseTab);
    });
  });

  function updateMathSciencePanel(courseKey) {
    const data = courseData[courseKey];
    if (!data) return;

    // Update details card border class
    detailsCard.className = `custom-card details-card details-${courseKey}`;
    
    // Update Text Details
    document.getElementById("details-course-title").textContent = data.title;
    
    let syllabusHtml = `<p>${data.desc}</p><ul>`;
    data.syllabus.forEach(item => {
      syllabusHtml += `<li>${item}</li>`;
    });
    syllabusHtml += `</ul>`;
    document.getElementById("details-course-content").innerHTML = syllabusHtml;

    // Update Visual Meters (with short timeout to trigger transition)
    document.getElementById("val-math").textContent = `${data.math} / 10`;
    document.getElementById("val-physics").textContent = `${data.physics} / 10`;
    document.getElementById("val-chemistry").textContent = `${data.chemistry} / 10`;
    document.getElementById("val-lab").textContent = `${data.lab} / 10`;

    document.getElementById("desc-math").textContent = data.mathDesc;
    document.getElementById("desc-physics").textContent = data.physicsDesc;
    document.getElementById("desc-chemistry").textContent = data.chemistryDesc;
    document.getElementById("desc-lab").textContent = data.labDesc;

    setTimeout(() => {
      document.getElementById("bar-math").style.width = `${data.math * 10}%`;
      document.getElementById("bar-physics").style.width = `${data.physics * 10}%`;
      document.getElementById("bar-chemistry").style.width = `${data.chemistry * 10}%`;
      document.getElementById("bar-lab").style.width = `${data.lab * 10}%`;
    }, 50);
  }

  // Set initial Math panel load
  updateMathSciencePanel("ame");

  // ==========================================================================
  // TIMELINE SIMULATOR LOGIC
  // ==========================================================================
  timelineNavBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      timelineNavBtns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      
      activeTimelineCareer = btn.getAttribute("data-career");
      updateTimelineDisplay();
    });
  });

  hourBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      hourBtns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      
      activeTimelineHour = btn.getAttribute("data-hour");
      updateTimelineDisplay();
    });
  });

  function updateTimelineDisplay() {
    const data = timelineData[activeTimelineCareer][activeTimelineHour];
    if (!data) return;

    const displayCard = document.getElementById("timeline-display-card");
    
    // Add brief cartoon scale-down/fade animation
    displayCard.style.opacity = 0.5;
    displayCard.style.transform = "scale(0.98)";
    
    setTimeout(() => {
      document.getElementById("display-time-label").textContent = data.time;
      document.getElementById("display-vibe-emoji").textContent = data.vibeEmoji;
      document.getElementById("display-vibe-text").textContent = data.vibeText;
      document.getElementById("display-task-title").textContent = data.title;
      document.getElementById("display-location").textContent = data.location;
      document.getElementById("display-action").textContent = data.action;
      document.getElementById("display-tools").textContent = data.tools;
      document.getElementById("display-insight").textContent = data.insight;
      
      // Dynamic notes box styling matches career color
      const noteBox = document.getElementById("display-note-box");
      noteBox.className = `critical-note-box note-${activeTimelineCareer}`;

      displayCard.style.opacity = 1;
      displayCard.style.transform = "scale(1)";
    }, 80);
  }

  updateTimelineDisplay();

  // ==========================================================================
  // CAREER QUIZ LOGIC (Customized for Manya)
  // ==========================================================================
  function loadQuizQuestion() {
    const qData = quizQuestions[currentQuizQuestion];
    qNumText.textContent = `Question ${currentQuizQuestion + 1} of ${quizQuestions.length}`;
    qTitleText.textContent = qData.q;
    
    const progressPct = ((currentQuizQuestion + 1) / quizQuestions.length) * 100;
    document.getElementById("quiz-progress").style.width = `${progressPct}%`;

    optionsContainer.innerHTML = "";
    
    qData.opts.forEach((opt) => {
      const btn = document.createElement("button");
      btn.className = "quiz-opt-btn";
      btn.setAttribute("data-weight", opt.track);
      
      if (quizAnswers[currentQuizQuestion] === opt.track) {
        btn.classList.add("selected");
      }
      
      btn.innerHTML = `
        <div class="opt-indicator"></div>
        <span>${opt.text}</span>
      `;
      
      btn.addEventListener("click", () => {
        const allOpts = optionsContainer.querySelectorAll(".quiz-opt-btn");
        allOpts.forEach(o => o.classList.remove("selected"));
        
        btn.classList.add("selected");
        quizAnswers[currentQuizQuestion] = opt.track;
        
        nextBtn.removeAttribute("disabled");
      });
      
      optionsContainer.appendChild(btn);
    });

    if (currentQuizQuestion > 0) {
      prevBtn.style.visibility = "visible";
    } else {
      prevBtn.style.visibility = "hidden";
    }

    if (quizAnswers[currentQuizQuestion]) {
      nextBtn.removeAttribute("disabled");
    } else {
      nextBtn.setAttribute("disabled", "true");
    }

    if (currentQuizQuestion === quizQuestions.length - 1) {
      nextBtn.textContent = "Show Manya's Results! 🏆";
    } else {
      nextBtn.textContent = "Next Question 👉";
    }
  }

  nextBtn.addEventListener("click", () => {
    if (currentQuizQuestion < quizQuestions.length - 1) {
      currentQuizQuestion++;
      loadQuizQuestion();
    } else {
      showQuizResults();
    }
  });

  prevBtn.addEventListener("click", () => {
    if (currentQuizQuestion > 0) {
      currentQuizQuestion--;
      loadQuizQuestion();
    }
  });

  function showQuizResults() {
    const counts = { ame: 0, cs: 0, ai: 0 };
    quizAnswers.forEach(ans => {
      if (counts[ans] !== undefined) {
        counts[ans]++;
      }
    });

    const total = quizQuestions.length;
    const pctAme = Math.round((counts.ame / total) * 100);
    const pctCs = Math.round((counts.cs / total) * 100);
    const pctAi = Math.round((counts.ai / total) * 100);

    document.getElementById("result-pct-ame").textContent = `${pctAme}%`;
    document.getElementById("result-pct-cs").textContent = `${pctCs}%`;
    document.getElementById("result-pct-ai").textContent = `${pctAi}%`;

    quizFlowBox.style.display = "none";
    quizResultsBox.style.display = "block";

    setTimeout(() => {
      document.getElementById("result-fill-ame").style.width = `${pctAme}%`;
      document.getElementById("result-fill-cs").style.width = `${pctCs}%`;
      document.getElementById("result-fill-ai").style.width = `${pctAi}%`;
    }, 100);

    const recTextBox = document.getElementById("result-rec-text");
    let recTitle = "";
    let recBody = "";

    const maxScore = Math.max(pctAme, pctCs, pctAi);

    if (maxScore === pctAme) {
      recTitle = "✈️ Manya's Perfect Fit: Aircraft Maintenance Engineering!";
      recBody = "Manya, you are a natural match for working on high-stakes, real-world machines! You love working with your hands, appreciate strict safety checklists, and prefer physical mechanics over writing code in front of a screen all day. Study Aeronautical Engineering in college or join a DGCA-approved licensing program, and you'll be stamping flights for departure in no time!";
    } else if (maxScore === pctCs) {
      recTitle = "💻 Manya's Perfect Fit: Computer Science & Software!";
      recBody = "Manya, you belong in the creative world of software building! You like logical puzzles, writing clear instructions, and building tools (like websites or apps) that people can click. A B.Tech in CSE gives you a great mix of logical thinking, high job placement rates in India, and the flexibility to work from anywhere in the world!";
    } else if (maxScore === pctAi) {
      recTitle = "🤖 Manya's Perfect Fit: Artificial Intelligence Specialist!";
      recBody = "Manya, you have the analytical brain of a future AI scientist! You love advanced math, finding patterns in large charts, and training computers to make decisions rather than writing step-by-step code. Look into specialized B.Tech programs in AI & Data Science or a CSE degree with AI/ML modules to start training future smart systems!";
    } else {
      recTitle = "🌟 Manya's Fit: A Playful Blended Engineering Profile!";
      recBody = "Manya, you have highly balanced interests! You show talent in multiple tracks. You might enjoy studying general Computer Science in B.Tech first (to keep your coding options wide open) while picking specialized electives in AI modules, or exploring robotics telemetry which intersects computer software and physical aerospace machinery!";
    }

    recTextBox.innerHTML = `
      <h3>${recTitle}</h3>
      <p>${recBody}</p>
      <div class="note-box" style="margin-top: 14px; font-size: 0.85rem; font-weight: 700; color: rgba(0,0,0,0.7);">
        💡 Next Step: Check out Class 12 PCM eligibility standards for board admission exams (JEE Main, State CETs) in India!
      </div>
    `;
  }

  restartBtn.addEventListener("click", () => {
    currentQuizQuestion = 0;
    quizAnswers = [];
    quizFlowBox.style.display = "block";
    quizResultsBox.style.display = "none";
    loadQuizQuestion();
  });

  loadQuizQuestion();
});
