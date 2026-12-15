const STORAGE_KEY = "arham_portfolio_projects_v2";
const THEME_KEY = "arham_portfolio_theme";

const DEFAULT_PROJECTS = [
  {
    id: "cpp-karez-26",
    title: "KAREZ-26 Water & Pipeline Simulator",
    language: "C++",
    filename: "KAREZ_599783_x.cpp",
    repoUrl: "https://github.com/arham721/karez",
    description:
      "Full-scale C++ CLI simulation engine for mohalla water demand, tanker allocation, memoized terrain drainage basin mapping, and pipe network planning.",
    tags: ["C++", "Memoization", "Graph & Map CLI", "Flagship"],
    code: `// Student: Muhammad Arham, CMS ID 599783
#include <iostream>
#include <iomanip>
using namespace std;

const char CMDS[15][10] = {"ID", "PARAMS", "PEOPLE", "SHARE", "TANKER", "MAP", "PIPES",
                           "REPORT", "FIND", "TESTMAP", "TESTPIPES", "ALL", "SIGN", "HELP", "QUIT"};

int main() {
    char line[101];
    long long id = -1;
    cout << "KAREZ-26 by Muhammad Arham, CMS ID 599783\\n";
    while (cin.getline(line, 101))
        if (!handleLine(line, id)) break;
    return 0;
}`
  },
  {
    id: "cpp-pathfinder",
    title: "Dijkstra Shortest Path Engine",
    language: "C++",
    filename: "dijkstra_graph.cpp",
    description:
      "Fast adjacency-list graph solver using a min-heap priority queue to compute shortest routes across weighted networks.",
    tags: ["STL", "Graphs", "Priority Queue"],
    code: `#include <iostream>
#include <vector>
#include <queue>
#include <limits>

using namespace std;

struct Edge { int to, weight; };

vector<int> dijkstra(int start, const vector<vector<Edge>>& graph) {
    const int INF = numeric_limits<int>::max();
    vector<int> dist(graph.size(), INF);
    priority_queue<pair<int, int>, vector<pair<int, int>>, greater<>> pq;

    dist[start] = 0;
    pq.push({0, start});

    while (!pq.empty()) {
        auto [d, u] = pq.top();
        pq.pop();
        if (d > dist[u]) continue;

        for (const auto& e : graph[u]) {
            if (dist[u] + e.weight < dist[e.to]) {
                dist[e.to] = dist[u] + e.weight;
                pq.push({dist[e.to], e.to});
            }
        }
    }
    return dist;
}`
  },
  {
    id: "c-student-records",
    title: "Dynamic Student Record Manager",
    language: "C",
    filename: "student_db.c",
    description:
      "Memory-managed CLI database in C using linked lists, structs, and binary file persistence for storing student records.",
    tags: ["Pointers", "Linked List", "File I/O"],
    code: `#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct Student {
    int id;
    char name[64];
    float gpa;
    struct Student* next;
} Student;

Student* create_student(int id, const char* name, float gpa) {
    Student* node = (Student*)malloc(sizeof(Student));
    if (!node) return NULL;
    node->id = id;
    snprintf(node->name, sizeof(node->name), "%s", name);
    node->gpa = gpa;
    node->next = NULL;
    return node;
}

void free_list(Student* head) {
    while (head) {
        Student* tmp = head;
        head = head->next;
        free(tmp);
    }
}`
  },
  {
    id: "py-log-analyzer",
    title: "CLI System Log Analyzer",
    language: "Python",
    filename: "log_analyzer.py",
    description:
      "Lightweight Python utility that parses server and application log files, summarizes error frequencies, and exports JSON reports.",
    tags: ["CLI", "Parsing", "JSON"],
    code: `from collections import Counter
from pathlib import Path
import json
import re

LEVEL_RE = re.compile(r"\\[(INFO|WARNING|ERROR|CRITICAL)\\]")

def analyze_log(path: Path) -> dict:
    counts = Counter()
    with path.open("r", encoding="utf-8") as fh:
        for line in fh:
            match = LEVEL_RE.search(line)
            if match:
                counts[match.group(1)] += 1
    return dict(counts)

if __name__ == "__main__":
    summary = analyze_log(Path("app.log"))
    print(json.dumps(summary, indent=2))`
  },
  {
    id: "cpp-matrix-oop",
    title: "Generic Matrix Library",
    language: "C++",
    filename: "matrix.hpp",
    description:
      "Template-based matrix class supporting operator overloading, safe bounds checking, and matrix multiplication.",
    tags: ["Templates", "OOP", "Linear Algebra"],
    code: `#include <vector>
#include <stdexcept>

template <typename T>
class Matrix {
    size_t rows_, cols_;
    std::vector<T> data_;
public:
    Matrix(size_t r, size_t c, T init = T{})
        : rows_(r), cols_(c), data_(r * c, init) {}

    T& at(size_t r, size_t c) {
        if (r >= rows_ || c >= cols_) throw std::out_of_range("Index out of range");
        return data_[r * cols_ + c];
    }

    size_t rows() const { return rows_; }
    size_t cols() const { return cols_; }
};`
  },
  {
    id: "c-stack-evaluator",
    title: "Infix to Postfix Calculator",
    language: "C",
    filename: "expr_eval.c",
    description:
      "Stack-driven expression parser in pure C implementing operator precedence and parenthesis balancing.",
    tags: ["Stacks", "Algorithms", "Parsing"],
    code: `#include <ctype.h>
#include <stdio.h>

#define MAX_STACK 128

int precedence(char op) {
    if (op == '+' || op == '-') return 1;
    if (op == '*' || op == '/') return 2;
    return 0;
}

void to_postfix(const char* expr) {
    char stack[MAX_STACK];
    int top = -1;
    for (int i = 0; expr[i]; ++i) {
        if (isalnum((unsigned char)expr[i])) putchar(expr[i]);
        else if (expr[i] == '(') stack[++top] = '(';
        else if (expr[i] == ')') {
            while (top >= 0 && stack[top] != '(') putchar(stack[top--]);
            if (top >= 0) top--;
        } else {
            while (top >= 0 && precedence(stack[top]) >= precedence(expr[i]))
                putchar(stack[top--]);
            stack[++top] = expr[i];
        }
    }
    while (top >= 0) putchar(stack[top--]);
}`
  },
  {
    id: "py-file-organizer",
    title: "Automated Workspace Organizer",
    language: "Python",
    filename: "organizer.py",
    description:
      "Python automation script that classifies downloads by file extension into clean folders without overwriting existing files.",
    tags: ["Automation", "pathlib", "Productivity"],
    code: `from pathlib import Path
import shutil

CATEGORIES = {
    "Code": {".c", ".cpp", ".h", ".hpp", ".py"},
    "Documents": {".pdf", ".docx", ".txt", ".md"},
    "Images": {".png", ".jpg", ".jpeg", ".webp"},
}

def organize_folder(target: Path) -> None:
    for item in target.iterdir():
        if not item.is_file():
            continue
        ext = item.suffix.lower()
        folder = next((k for k, v in CATEGORIES.items() if ext in v), "Other")
        dest_dir = target / folder
        dest_dir.mkdir(exist_ok=True)
        shutil.move(str(item), str(dest_dir / item.name))`
  }
];

let projects = loadProjects();
let activeFilter = "all";
let searchQuery = "";
let activeProjectId = null;

// DOM Elements
const projectsGrid = document.getElementById("projectsGrid");
const emptyState = document.getElementById("emptyState");
const filterPills = document.querySelectorAll(".filter-pill");
const projectSearch = document.getElementById("projectSearch");

const codeModal = document.getElementById("codeModal");
const modalLangBadge = document.getElementById("modalLangBadge");
const modalTitle = document.getElementById("modalTitle");
const modalDesc = document.getElementById("modalDesc");
const modalTags = document.getElementById("modalTags");
const modalFilename = document.getElementById("modalFilename");
const modalCode = document.getElementById("modalCode");
const copyCodeBtn = document.getElementById("copyCodeBtn");
const deleteProjectBtn = document.getElementById("deleteProjectBtn");
const modalRepoLink = document.getElementById("modalRepoLink");

const addModal = document.getElementById("addModal");
const addProjectForm = document.getElementById("addProjectForm");
const inputTitle = document.getElementById("inputTitle");
const inputLanguage = document.getElementById("inputLanguage");
const inputFilename = document.getElementById("inputFilename");
const inputRepoUrl = document.getElementById("inputRepoUrl");
const inputDesc = document.getElementById("inputDesc");
const inputTags = document.getElementById("inputTags");
const inputCode = document.getElementById("inputCode");

const themeToggle = document.getElementById("themeToggle");
const menuToggle = document.getElementById("menuToggle");
const mobileNav = document.getElementById("mobileNav");

function loadProjects() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed;
    }
  } catch {
    // Fall back to default list if storage is unavailable
  }
  return structuredClone(DEFAULT_PROJECTS);
}

function saveProjects() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(projects));
  } catch {
    // Ignore storage quota errors
  }
}

function langClass(language) {
  if (language === "C++") return "lang-cpp";
  if (language === "C") return "lang-c";
  return "lang-python";
}

function defaultFilename(language) {
  if (language === "C++") return "main.cpp";
  if (language === "C") return "main.c";
  return "main.py";
}

function renderProjects() {
  const query = searchQuery.trim().toLowerCase();
  const filtered = projects.filter((proj) => {
    const matchesLang = activeFilter === "all" || proj.language === activeFilter;
    const matchesQuery =
      !query ||
      proj.title.toLowerCase().includes(query) ||
      proj.description.toLowerCase().includes(query) ||
      proj.tags.some((t) => t.toLowerCase().includes(query));
    return matchesLang && matchesQuery;
  });

  projectsGrid.innerHTML = "";
  emptyState.hidden = filtered.length > 0;

  for (const proj of filtered) {
    const card = document.createElement("article");
    card.className = "card project-card";

    const top = document.createElement("div");
    top.className = "project-top";

    const badge = document.createElement("span");
    badge.className = `lang-badge ${langClass(proj.language)}`;
    badge.textContent = proj.language;

    const fname = document.createElement("span");
    fname.className = "project-filename";
    fname.textContent = proj.filename || defaultFilename(proj.language);

    top.append(badge, fname);

    const title = document.createElement("h3");
    title.className = "project-title";
    title.textContent = proj.title;

    const desc = document.createElement("p");
    desc.className = "project-desc";
    desc.textContent = proj.description;

    const tags = document.createElement("div");
    tags.className = "project-tags";
    for (const tagText of proj.tags) {
      const chip = document.createElement("span");
      chip.className = "tag-chip";
      chip.textContent = tagText;
      tags.appendChild(chip);
    }

    const snippet = document.createElement("pre");
    snippet.className = "project-snippet";
    snippet.textContent = proj.code.split("\n").slice(0, 4).join("\n");

    const footer = document.createElement("div");
    footer.className = "project-footer";

    const viewBtn = document.createElement("button");
    viewBtn.type = "button";
    viewBtn.className = "btn btn-secondary btn-sm";
    viewBtn.textContent = "View Code & Details";
    viewBtn.addEventListener("click", () => openCodeModal(proj.id));

    footer.appendChild(viewBtn);
    if (proj.repoUrl) {
      const repoBtn = document.createElement("a");
      repoBtn.href = proj.repoUrl;
      repoBtn.target = "_blank";
      repoBtn.rel = "noopener noreferrer";
      repoBtn.className = "btn btn-primary btn-sm";
      repoBtn.textContent = "GitHub Repo";
      footer.appendChild(repoBtn);
    }
    card.append(top, title, desc, tags, snippet, footer);
    projectsGrid.appendChild(card);
  }
}

function openCodeModal(projectId) {
  const proj = projects.find((p) => p.id === projectId);
  if (!proj) return;

  activeProjectId = projectId;
  modalLangBadge.className = `lang-badge ${langClass(proj.language)}`;
  modalLangBadge.textContent = proj.language;
  modalTitle.textContent = proj.title;
  modalDesc.textContent = proj.description;
  modalFilename.textContent = proj.filename || defaultFilename(proj.language);
  modalCode.textContent = proj.code;

  modalTags.innerHTML = "";
  for (const tagText of proj.tags) {
    const chip = document.createElement("span");
    chip.className = "tag-chip";
    chip.textContent = tagText;
    modalTags.appendChild(chip);
  }

  copyCodeBtn.textContent = "Copy Code";
  if (proj.repoUrl) {
    modalRepoLink.href = proj.repoUrl;
    modalRepoLink.hidden = false;
  } else {
    modalRepoLink.hidden = true;
  }
  codeModal.showModal();
}

function openAddModal() {
  addProjectForm.reset();
  addModal.showModal();
  inputTitle.focus();
}

// Event Listeners
filterPills.forEach((pill) => {
  pill.addEventListener("click", () => {
    filterPills.forEach((p) => {
      p.classList.remove("active");
      p.setAttribute("aria-selected", "false");
    });
    pill.classList.add("active");
    pill.setAttribute("aria-selected", "true");
    activeFilter = pill.dataset.filter;
    renderProjects();
  });
});

projectSearch.addEventListener("input", (e) => {
  searchQuery = e.target.value;
  renderProjects();
});

document.getElementById("openAddModalBtn").addEventListener("click", openAddModal);
document.getElementById("openAddModalHero").addEventListener("click", openAddModal);
document.getElementById("closeAddModal").addEventListener("click", () => addModal.close());
document.getElementById("cancelAddModal").addEventListener("click", () => addModal.close());

document.getElementById("closeCodeModal").addEventListener("click", () => codeModal.close());
document.getElementById("closeCodeModalFooter").addEventListener("click", () => codeModal.close());

addProjectForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const language = inputLanguage.value;
  const tags = inputTags.value
    .split(",")
    .map((t) => t.trim())
    .filter(Boolean);

  const newProject = {
    id: `custom-${Date.now()}`,
    title: inputTitle.value.trim(),
    language,
    filename: inputFilename.value.trim() || defaultFilename(language),
    repoUrl: inputRepoUrl.value.trim() || "",
    description: inputDesc.value.trim(),
    tags: tags.length ? tags : [language],
    code: inputCode.value
  };

  projects.unshift(newProject);
  saveProjects();
  renderProjects();
  addModal.close();
});

copyCodeBtn.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(modalCode.textContent);
    copyCodeBtn.textContent = "Copied!";
    setTimeout(() => {
      copyCodeBtn.textContent = "Copy Code";
    }, 1500);
  } catch {
    copyCodeBtn.textContent = "Copy failed";
  }
});

deleteProjectBtn.addEventListener("click", () => {
  if (!activeProjectId) return;
  projects = projects.filter((p) => p.id !== activeProjectId);
  saveProjects();
  renderProjects();
  codeModal.close();
});

document.getElementById("exportJsonBtn").addEventListener("click", () => {
  const blob = new Blob([JSON.stringify(projects, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "arham-projects.json";
  link.click();
  URL.revokeObjectURL(url);
});

document.getElementById("resetProjectsBtn").addEventListener("click", () => {
  projects = structuredClone(DEFAULT_PROJECTS);
  saveProjects();
  renderProjects();
});

const copyEmailBtn = document.getElementById("copyEmailBtn");
copyEmailBtn.addEventListener("click", async () => {
  const email = document.getElementById("emailDisplay").textContent;
  try {
    await navigator.clipboard.writeText(email);
    copyEmailBtn.textContent = "Copied!";
    setTimeout(() => {
      copyEmailBtn.textContent = "Copy";
    }, 1500);
  } catch {
    copyEmailBtn.textContent = "Error";
  }
});

// Close dialogs when clicking backdrop
[codeModal, addModal].forEach((dialog) => {
  dialog.addEventListener("click", (e) => {
    if (e.target === dialog) dialog.close();
  });
});

// Theme Management
function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  themeToggle.querySelector(".theme-icon").textContent = theme === "dark" ? "☀" : "☾";
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch {
    // Ignore
  }
}

const savedTheme = (() => {
  try {
    return localStorage.getItem(THEME_KEY);
  } catch {
    return null;
  }
})();
applyTheme(savedTheme === "light" ? "light" : "dark");

themeToggle.addEventListener("click", () => {
  const current = document.documentElement.getAttribute("data-theme");
  applyTheme(current === "dark" ? "light" : "dark");
});

// Mobile Navigation
menuToggle.addEventListener("click", () => {
  const isHidden = mobileNav.hidden;
  mobileNav.hidden = !isHidden;
  menuToggle.setAttribute("aria-expanded", String(isHidden));
});

mobileNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    mobileNav.hidden = true;
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

// Init
document.getElementById("year").textContent = new Date().getFullYear();
renderProjects();
