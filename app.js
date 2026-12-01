const JOBS = [
  {
    id: 1,
    title: "Staff Backend Engineer (Distributed Systems)",
    company: "Series B Cloud Infrastructure",
    department: "Engineering",
    location: "Remote (US / EU)",
    comp: "$210k – $250k + Equity",
    tags: ["Go", "Kubernetes", "Kafka"]
  },
  {
    id: 2,
    title: "VP of Product",
    company: "AI Developer Platform",
    department: "Executive",
    location: "San Francisco / Hybrid",
    comp: "$260k – $310k + Equity",
    tags: ["B2B SaaS", "PLG", "Strategy"]
  },
  {
    id: 3,
    title: "Principal Product Designer",
    company: "FinTech Payments Leader",
    department: "Design",
    location: "London / Hybrid",
    comp: "£125k – £150k",
    tags: ["Design Systems", "Figma", "0-to-1"]
  },
  {
    id: 4,
    title: "Senior Product Manager, Core AI",
    company: "Enterprise Automation Co.",
    department: "Product",
    location: "New York / Remote",
    comp: "$185k – $220k",
    tags: ["LLMs", "Enterprise", "Analytics"]
  },
  {
    id: 5,
    title: "Head of People Operations",
    company: "Climate Tech Scale-up",
    department: "Operations",
    location: "Berlin / Hybrid",
    comp: "€130k – €155k",
    tags: ["Global HR", "Comp & Ben", "Scaling"]
  },
  {
    id: 6,
    title: "Senior Frontend Engineer (React / TypeScript)",
    company: "Next-Gen Design Tooling",
    department: "Engineering",
    location: "Remote (Global)",
    comp: "$170k – $200k",
    tags: ["React", "TypeScript", "WebGL"]
  }
];

let activeDept = "All";
let searchQuery = "";

const jobListEl = document.getElementById("jobList");
const jobSearchEl = document.getElementById("jobSearch");
const filterBtns = document.querySelectorAll(".filter-btn");

function renderJobs() {
  const q = searchQuery.trim().toLowerCase();
  const filtered = JOBS.filter((job) => {
    const matchesDept = activeDept === "All" || job.department === activeDept;
    const matchesQuery =
      !q ||
      job.title.toLowerCase().includes(q) ||
      job.company.toLowerCase().includes(q) ||
      job.tags.some((t) => t.toLowerCase().includes(q));
    return matchesDept && matchesQuery;
  });

  if (filtered.length === 0) {
    jobListEl.innerHTML = `
      <div class="job-item">
        <div>
          <strong>No matching roles found</strong>
          <div class="job-meta">Try clearing your search or switching departments.</div>
        </div>
      </div>`;
    return;
  }

  jobListEl.innerHTML = filtered
    .map(
      (job) => `
      <article class="job-item">
        <div>
          <h3>${job.title}</h3>
          <div class="job-meta">
            <span>${job.company}</span>
            <span>•</span>
            <span>${job.location}</span>
            <span>•</span>
            <span class="job-comp">${job.comp}</span>
          </div>
        </div>
        <button class="btn btn-primary btn-sm" data-apply-role="${job.title}">Apply Now</button>
      </article>`
    )
    .join("");
}

jobSearchEl.addEventListener("input", (e) => {
  searchQuery = e.target.value;
  renderJobs();
});

filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    activeDept = btn.dataset.dept;
    renderJobs();
  });
});

// Modal Management
const employerModal = document.getElementById("employerModal");
const candidateModal = document.getElementById("candidateModal");
const employerRoleInput = document.getElementById("employerRoleInput");
const candidateRoleInput = document.getElementById("candidateRoleInput");
const toastEl = document.getElementById("toast");

function openModal(type, prefillRole = "") {
  if (type === "employer") {
    employerRoleInput.value = prefillRole;
    employerModal.hidden = false;
  } else {
    candidateRoleInput.value = prefillRole;
    candidateModal.hidden = false;
  }
}

function closeModals() {
  employerModal.hidden = true;
  candidateModal.hidden = true;
}

function showToast(message) {
  toastEl.textContent = message;
  toastEl.hidden = false;
  setTimeout(() => {
    toastEl.hidden = true;
  }, 3500);
}

document.addEventListener("click", (e) => {
  const openBtn = e.target.closest("[data-open-modal]");
  if (openBtn) {
    openModal(openBtn.dataset.openModal, openBtn.dataset.role || "");
    return;
  }

  const applyBtn = e.target.closest("[data-apply-role]");
  if (applyBtn) {
    openModal("candidate", applyBtn.dataset.applyRole);
    return;
  }

  if (e.target.closest("[data-close-modal]") || e.target.classList.contains("modal-backdrop")) {
    closeModals();
  }
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeModals();
});

document.getElementById("employerForm").addEventListener("submit", (e) => {
  e.preventDefault();
  e.target.reset();
  closeModals();
  showToast("Request received! A partner will reach out within 24 hours.");
});

document.getElementById("candidateForm").addEventListener("submit", (e) => {
  e.preventDefault();
  e.target.reset();
  closeModals();
  showToast("Application submitted! Thank you for joining Vanguard Talent.");
});

renderJobs();
