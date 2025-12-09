// ---------------------------
// THEME MODE (dark/light)
// ---------------------------
const body = document.body;
const themeToggle = document.getElementById("themeToggle");

if (localStorage.getItem("theme") === "light") {
  body.classList.add("light");
  themeToggle.textContent = "☀️";
}

themeToggle.addEventListener("click", () => {
  body.classList.toggle("light");

  if (body.classList.contains("light")) {
    themeToggle.textContent = "☀️";
    localStorage.setItem("theme", "light");
  } else {
    themeToggle.textContent = "🌙";
    localStorage.setItem("theme", "dark");
  }
});

// ---------------------------
// Phase Config
// ---------------------------
const phaseConfig = [
  {
    weeks: [1, 2, 3],
    phase: "Java Core, DSA & Spring Boot Fundamentals",
    main: "Java + Spring Boot",
    notes:
      "Focus on Java OOP, collections, exceptions, and building basic REST APIs with Spring Boot. Start simple DSA (arrays, strings).",
  },
  {
    weeks: [4, 5],
    phase: "APIs, Microservices & Docker",
    main: "Spring Boot Microservices",
    notes:
      "Learn API integration, microservice communication, basic Spring Cloud patterns, and containerising services using Docker.",
  },
  {
    weeks: [6, 7],
    phase: "AWS Core Services & Deployments",
    main: "AWS + Deployments",
    notes:
      "Work with EC2, S3, RDS, IAM and deploy your Spring Boot apps. Connect them to RDS and experiment with S3.",
  },
  {
    weeks: [8],
    phase: "Web Basics & Frontend–Backend Integration",
    main: "HTML/CSS/JS",
    notes:
      "Learn HTML, CSS and modern JS basics, then call your backend APIs from the browser.",
  },
  {
    weeks: [9],
    phase: "Big Data Concepts & NoSQL",
    main: "Big Data + NoSQL",
    notes:
      "Understand Hadoop, Spark and Kafka at a high level. Learn basics of MongoDB & when to use NoSQL.",
  },
  {
    weeks: [10],
    phase: "AI/ML Foundations & Mini Project",
    main: "ML Basics",
    notes:
      "Learn ML fundamentals and build a small project such as house price prediction or Iris classifier.",
  },
  {
    weeks: [11, 12],
    phase: "Major Project & Interview Preparation",
    main: "Capstone + Interview Prep",
    notes:
      "Build a full project (microservices + AWS) and revise core concepts, DSA basics and common interview questions.",
  },
  {
    weeks: [13],
    phase: "Revision, Mock Interviews & Resume Polishing",
    main: "Revision + Resume",
    notes:
      "Use these days to revise, polish projects, refine your resume & practice mock interviews.",
  },
];

function getPhaseForWeek(week) {
  return phaseConfig.find((p) => p.weeks.includes(week)) || phaseConfig[0];
}

// ---------------------------
// Day Focus Generation
// ---------------------------
function getFocusForDay(day, week) {
  const dInWeek = ((day - 1) % 7) + 1;

  if (week <= 3) {
    if (dInWeek <= 2) {
      return ["Java OOP basics", "Collections (List/Set/Map)", "Build simple REST endpoints"];
    } else if (dInWeek <= 4) {
      return ["Exception handling", "Streams & lambdas", "CRUD API with Spring Boot"];
    } else if (dInWeek <= 6) {
      return ["Spring Data JPA", "Entity relationships", "Mini CRUD project with DB"];
    } else {
      return ["Weekly review", "DSA (arrays/strings)", "Refactor + document code"];
    }
  }

  if (week <= 5) {
    if (dInWeek <= 3) {
      return ["Service to service calls", "Feign/WebClient integration", "Design microservice endpoints"];
    } else if (dInWeek <= 6) {
      return ["API Gateway concepts", "Resilience patterns (timeouts/retries) high level", "Dockerising services"];
    } else {
      return ["Finish microservice features", "Write README", "Push project to GitHub"];
    }
  }

  if (week <= 7) {
    if (dInWeek <= 3) {
      return ["EC2 basics", "Deploy Spring Boot to EC2", "Secure access & SGs"];
    } else if (dInWeek <= 6) {
      return ["S3 buckets", "File upload/download", "RDS integration"];
    } else {
      return ["Review AWS concepts", "Clean up unused resources", "Document deployment steps"];
    }
  }

  if (week === 8) {
    if (dInWeek <= 3) {
      return ["HTML structure", "CSS layout (Flexbox)", "Simple landing page UI"];
    } else if (dInWeek <= 6) {
      return ["JS basics + DOM", "Fetch API calls", "Simple frontend for your API"];
    } else {
      return ["Review frontend", "Improve UI for project", "Push frontend code"];
    }
  }

  if (week === 9) {
    if (dInWeek <= 3) {
      return ["Big Data concepts", "HDFS & MapReduce overview", "YARN basics"];
    } else if (dInWeek <= 6) {
      return ["Spark concepts", "Kafka basics", "MongoDB/NoSQL modelling"];
    } else {
      return ["Summary notes", "Real-world use cases", "Decide resume lines"];
    }
  }

  if (week === 10) {
    if (dInWeek <= 3) {
      return ["Supervised vs unsupervised", "Regression intuition", "Walk through one example"];
    } else if (dInWeek <= 6) {
      return ["Python + ML stack setup", "Build small ML project", "Evaluate metrics"];
    } else {
      return ["Prepare ML explanations", "Polish ML project", "Push to GitHub"];
    }
  }

  if (week <= 12) {
    if (dInWeek <= 3) {
      return ["Design project architecture", "Define entities/APIs", "Implement core services"];
    } else if (dInWeek <= 6) {
      return ["Finish main features", "Add authentication/security", "Deploy & test end-to-end"];
    } else {
      return ["DSA revision", "Mock technical Q&A", "HR/behavioral prep"];
    }
  }

  // Week 13
  return ["Full revision", "Mock interviews", "Profile & resume polish"];
}

// ---------------------------
// Build Day List
// ---------------------------
const allDays = [];
for (let day = 1; day <= 90; day++) {
  const week = Math.ceil(day / 7);
  const phase = getPhaseForWeek(week);
  const focus = getFocusForDay(day, week);

  allDays.push({
    day,
    week,
    phaseTitle: phase.phase,
    mainTheme: phase.main,
    notes: phase.notes,
    focus,
  });
}

// ---------------------------
// Completion storage & progress
// ---------------------------
let completedDays = JSON.parse(localStorage.getItem("completedDays") || "{}");

function toggleDayComplete(dayNumber) {
  completedDays[dayNumber] = !completedDays[dayNumber];
  localStorage.setItem("completedDays", JSON.stringify(completedDays));
  renderDays();
  updateProgressBar();
}

function updateProgressBar() {
  const total = 90;
  const completedCount = Object.values(completedDays).filter(Boolean).length;
  const percent = Math.round((completedCount / total) * 100);
  const percentSpan = document.getElementById("progressPercent");
  const bar = document.getElementById("progressBar");

  if (percentSpan && bar) {
    percentSpan.textContent = percent + "%";
    bar.style.width = percent + "%";
  }
}

// ---------------------------
// Rendering helpers
// ---------------------------
function renderWeekOptions() {
  const weekSelect = document.getElementById("weekSelect");
  const maxWeek = Math.ceil(90 / 7);
  weekSelect.innerHTML = "";

  for (let w = 1; w <= maxWeek; w++) {
    const option = document.createElement("option");
    option.value = w;
    option.textContent = `Week ${w}`;
    weekSelect.appendChild(option);
  }
  weekSelect.value = "1";
}

function formatDate(baseDate, dayOffset) {
  if (!baseDate) return "No date";
  const d = new Date(baseDate.getTime());
  d.setDate(d.getDate() + dayOffset);
  const options = { day: "2-digit", month: "short" };
  return d.toLocaleDateString(undefined, options);
}

function makeTag(text) {
  const span = document.createElement("span");
  span.className = "tag";
  span.textContent = text;
  return span;
}

// ---------------------------
// Render days list
// ---------------------------
function renderDays() {
  const weekSelect = document.getElementById("weekSelect");
  const startDateInput = document.getElementById("startDate");
  const daysContainer = document.getElementById("daysContainer");
  const weekSummary = document.getElementById("weekSummary");

  const selectedWeek = parseInt(weekSelect.value, 10);
  const baseDate = startDateInput.value ? new Date(startDateInput.value) : null;
  const weekDays = allDays.filter((d) => d.week === selectedWeek);
  const phase = getPhaseForWeek(selectedWeek);

  weekSummary.textContent = `Week ${selectedWeek}: ${phase.phase}`;

  daysContainer.innerHTML = "";
  weekDays.forEach((d) => {
    const dayCard = document.createElement("article");
    dayCard.className = "day-card";
    dayCard.dataset.day = d.day;

    if (completedDays[d.day]) {
      dayCard.classList.add("completed");
    }

    const left = document.createElement("div");
    const right = document.createElement("div");

    // Left section
    const header = document.createElement("div");
    header.className = "day-header";

    const title = document.createElement("div");
    title.className = "day-title";
    title.textContent = `Day ${d.day}`;

    const dateSpan = document.createElement("div");
    dateSpan.className = "day-date";
    const formatted = baseDate ? formatDate(baseDate, d.day - 1) : "No date";
    dateSpan.textContent = formatted;

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.className = "day-check";
    checkbox.checked = !!completedDays[d.day];

    checkbox.addEventListener("click", (e) => {
      e.stopPropagation();
      toggleDayComplete(d.day);
    });

    header.appendChild(title);
    header.appendChild(dateSpan);
    header.appendChild(checkbox);

    const theme = document.createElement("div");
    theme.className = "day-theme";
    theme.textContent = d.mainTheme;

    const phaseLabel = document.createElement("div");
    phaseLabel.className = "day-phase";
    phaseLabel.textContent = d.phaseTitle;

    left.appendChild(header);
    left.appendChild(theme);
    left.appendChild(phaseLabel);

    // Right section: focus + tags + notes
    const ul = document.createElement("ul");
    ul.className = "focus-list";
    d.focus.forEach((item) => {
      const li = document.createElement("li");
      li.textContent = item;
      ul.appendChild(li);
    });

    const tagRow = document.createElement("div");
    tagRow.className = "tag-row";

    const mainTag = document.createElement("span");
    mainTag.className = "tag main";
    mainTag.textContent = d.mainTheme;
    tagRow.appendChild(mainTag);

    if (d.week <= 3) {
      tagRow.appendChild(makeTag("DSA basics"));
    } else if (d.week <= 5) {
      tagRow.appendChild(makeTag("APIs & microservices"));
    } else if (d.week <= 7) {
      tagRow.appendChild(makeTag("AWS core"));
    } else if (d.week === 8) {
      tagRow.appendChild(makeTag("Frontend basics"));
    } else if (d.week === 9) {
      tagRow.appendChild(makeTag("Big Data"));
    } else if (d.week === 10) {
      tagRow.appendChild(makeTag("ML mini-project"));
    } else if (d.week <= 12) {
      tagRow.appendChild(makeTag("Capstone project"));
      tagRow.appendChild(makeTag("Interview prep"));
    } else {
      tagRow.appendChild(makeTag("Revision"));
    }

    const notes = document.createElement("p");
    notes.className = "notes";
    notes.textContent = d.notes;

    right.appendChild(ul);
    right.appendChild(tagRow);
    right.appendChild(notes);

    dayCard.appendChild(left);
    dayCard.appendChild(right);

    // Clicking card → load schedule
    dayCard.addEventListener("click", () => loadSchedule(d));

    daysContainer.appendChild(dayCard);
  });
}

// ---------------------------
// Dynamic schedule renderer
// ---------------------------
function loadSchedule(dayObj) {
  const grid = document.getElementById("scheduleGrid");
  grid.innerHTML = "";

  const blocks = [
    ["08:00 – 09:00", "DSA / Revision: " + dayObj.focus[0]],
    ["09:00 – 11:00", "Deep Work: " + dayObj.focus[0]],
    ["11:30 – 13:00", "Hands-on Practice: " + dayObj.focus[1]],
    ["14:00 – 15:30", "Secondary Topic: " + dayObj.focus[2]],
    ["16:00 – 17:30", "Mini Project: " + dayObj.mainTheme],
    ["17:30 – 19:00", "Interview Prep: " + dayObj.mainTheme],
  ];

  blocks.forEach(([time, label]) => {
    const row = document.createElement("div");
    row.className = "schedule-row";
    row.innerHTML = `
      <div class="schedule-time">${time}</div>
      <div class="schedule-label">${label}</div>
    `;
    grid.appendChild(row);
  });
}

// ---------------------------
// Init
// ---------------------------
renderWeekOptions();
renderDays();
updateProgressBar();

document.getElementById("weekSelect").addEventListener("change", () => {
  renderDays();
});

document.getElementById("startDate").addEventListener("change", () => {
  renderDays();
});
