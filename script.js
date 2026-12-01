/* =========================================
   PORTFOLIO — WEEK 3
   GitHub API + Dark/Light Mode
========================================= */


/* =========================================
   1. MOBILE NAVIGATION
========================================= */

const menuToggle = document.querySelector("#menu-toggle");
const navLinks = document.querySelector("#nav-links");


// Open and close mobile menu

menuToggle.addEventListener("click", function () {

    navLinks.classList.toggle("open");
    menuToggle.classList.toggle("active");

    const isOpen = navLinks.classList.contains("open");

    menuToggle.setAttribute("aria-expanded", isOpen);

    menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Close navigation menu" : "Open navigation menu"
    );

});


// Close menu when a navigation link is clicked

const navigationItems = navLinks.querySelectorAll("a");

navigationItems.forEach(function (link) {

    link.addEventListener("click", function () {

        navLinks.classList.remove("open");
        menuToggle.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.setAttribute(
            "aria-label",
            "Open navigation menu"
        );

    });

});


// Close menu using Escape key

document.addEventListener("keydown", function (event) {

    if (event.key === "Escape") {

        navLinks.classList.remove("open");
        menuToggle.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.setAttribute(
            "aria-label",
            "Open navigation menu"
        );

    }

});


/* =========================================
   2. DARK / LIGHT THEME
========================================= */

const themeToggle = document.querySelector("#theme-toggle");


// Apply a theme

function applyTheme(theme) {

    document.body.classList.remove("dark", "light");

    document.body.classList.add(theme);


    if (theme === "light") {

        themeToggle.textContent = "🌙";

        themeToggle.setAttribute(
            "aria-label",
            "Switch to dark mode"
        );

        themeToggle.setAttribute(
            "title",
            "Switch to dark mode"
        );

    } else {

        themeToggle.textContent = "☀️";

        themeToggle.setAttribute(
            "aria-label",
            "Switch to light mode"
        );

        themeToggle.setAttribute(
            "title",
            "Switch to light mode"
        );

    }

}


// Read saved theme

let savedTheme = "dark";

try {

    savedTheme = localStorage.getItem("portfolio-theme") || "dark";

} catch (error) {

    console.log("Local storage is unavailable.");

}


// Make sure saved theme is valid

if (savedTheme !== "light" && savedTheme !== "dark") {

    savedTheme = "dark";

}


// Apply theme on page load

applyTheme(savedTheme);


// Toggle theme when button is clicked

themeToggle.addEventListener("click", function () {

    const currentTheme = document.body.classList.contains("light")
        ? "light"
        : "dark";

    const newTheme = currentTheme === "dark"
        ? "light"
        : "dark";


    // Apply new theme

    applyTheme(newTheme);


    // Save preference in localStorage

    try {

        localStorage.setItem("portfolio-theme", newTheme);

    } catch (error) {

        console.log("Unable to save theme preference.");

    }

});


/* =========================================
   3. PROJECT DATA
========================================= */

const projects = [

    {
        title: "Bhorosha — RakshaPoint",

        description:
            "An AI-powered disaster management and emergency response concept designed to improve emergency coordination, assistance, and communication.",

        tags: ["HTML", "CSS", "JavaScript", "AI Concept"],

        category: ["html-css", "javascript"],

        link:
            "https://suparnadan9-sketch.github.io/Smart-Disaster-Management/"
    },

    {
        title: "SafeSphere",

        description:
            "A safety-focused project concept exploring digital tools that can help users access information and support in potentially unsafe situations.",

        tags: ["HTML", "CSS", "JavaScript"],

        category: ["html-css", "javascript"],

        link:
            "https://suparnadan9-sketch.github.io/SafeSphere-Women-Safety-App/"
    },

    {
        title: "Programming Practice",

        description:
            "A growing collection of programming exercises, data structures, algorithms, and problem-solving implementations developed while learning.",

        tags: ["C", "Java", "DSA"],

        category: ["programming"],

        link:
            "https://github.com/suparnadan9-sketch"
    }

];


/* =========================================
   4. RENDER PROJECTS
========================================= */

const projectsGrid = document.querySelector("#projects-grid");


function renderProjects(projectList) {

    projectsGrid.innerHTML = projectList.map(function (project, index) {

        return `
            <article class="project-card">

                <div class="project-number">
                    ${String(index + 1).padStart(2, "0")}
                </div>

                <div class="project-tag">
                    ${project.tags.join(" · ")}
                </div>

                <h3>${project.title}</h3>

                <p>${project.description}</p>

                <div class="project-tech">
                    ${project.tags.map(function (tag) {

                        return `<span>${tag}</span>`;

                    }).join("")}
                </div>

                <a href="${project.link}"
                   target="_blank"
                   rel="noopener noreferrer"
                   class="project-link">
                    View Project ↗
                </a>

            </article>
        `;

    }).join("");

}


/* =========================================
   5. PROJECT FILTERS
========================================= */

const filterButtons = document.querySelectorAll(".filter-btn");


filterButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        const selectedFilter = button.dataset.filter;

        let filteredProjects;


        if (selectedFilter === "all") {

            filteredProjects = projects;

        } else {

            filteredProjects = projects.filter(function (project) {

                return project.category.includes(selectedFilter);

            });

        }


        // Display filtered projects

        renderProjects(filteredProjects);


        // Remove active state from every button

        filterButtons.forEach(function (btn) {

            btn.classList.remove("active");

            btn.setAttribute("aria-pressed", "false");

        });


        // Set active state on selected button

        button.classList.add("active");

        button.setAttribute("aria-pressed", "true");

    });

});


// Display all projects initially

renderProjects(projects);


/* =========================================
   6. GITHUB API
========================================= */

const reposGrid = document.querySelector("#repos-grid");
const reposStatus = document.querySelector("#repos-status");

const languageFilter = document.querySelector("#repo-language-filter");

const githubUsername = "suparnadan9-sketch";

const githubAPI =
    `https://api.github.com/users/${githubUsername}/repos?per_page=100&sort=updated`;


// Store fetched repositories

let githubRepos = [];


/* =========================================
   7. HTML ESCAPE FUNCTION
========================================= */

function escapeHTML(value) {

    return String(value)

        .replace(/&/g, "&amp;")

        .replace(/</g, "&lt;")

        .replace(/>/g, "&gt;")

        .replace(/"/g, "&quot;")

        .replace(/'/g, "&#039;");

}


/* =========================================
   8. LOAD REPOSITORIES
========================================= */

async function loadRepos() {

    // Display loading message

    reposStatus.textContent = "Loading repositories...";

    reposGrid.innerHTML = "";


    try {

        // Send request to GitHub API

        const response = await fetch(githubAPI);


        // Check whether request succeeded

        if (!response.ok) {

            throw new Error("GitHub API request failed.");

        }


        // Convert response to JSON

        const repos = await response.json();


        // Sort repositories by last updated

        githubRepos = repos.sort(function (a, b) {

            return new Date(b.updated_at) - new Date(a.updated_at);

        });


        // Handle empty repository list

        if (githubRepos.length === 0) {

            reposStatus.textContent =
                "No public repositories found.";

            return;

        }


        // Remove loading message

        reposStatus.textContent = "";


        // Create language filter

        createLanguageFilter(githubRepos);


        // Render repository cards

        renderRepos(githubRepos);


    } catch (error) {

        // Handle errors

        console.error("GitHub API error:", error);

        reposStatus.textContent =
            "Unable to load repositories right now. Please try again later.";

        reposGrid.innerHTML = "";

    }

}


/* =========================================
   9. CREATE LANGUAGE FILTER
========================================= */

function createLanguageFilter(repos) {

    // Find unique languages

    const languages = [...new Set(

        repos

            .map(function (repo) {

                return repo.language;

            })

            .filter(function (language) {

                return language !== null;

            })

    )].sort();


    // Create dropdown options

    languageFilter.innerHTML = `

        <option value="all">
            All Languages
        </option>

        ${languages.map(function (language) {

            return `

                <option value="${escapeHTML(language)}">
                    ${escapeHTML(language)}
                </option>

            `;

        }).join("")}

    `;

}


/* =========================================
   10. RENDER REPOSITORY CARDS
========================================= */

function renderRepos(repoList) {

    // Handle empty filtered results

    if (repoList.length === 0) {

        reposGrid.innerHTML = "";

        reposStatus.textContent =
            "No repositories found for this language.";

        return;

    }


    // Clear status message

    reposStatus.textContent = "";


    // Generate repository cards

    reposGrid.innerHTML = repoList.map(function (repo) {

        const description = repo.description

            ? escapeHTML(repo.description)

            : "No description yet.";


        const language = repo.language

            ? escapeHTML(repo.language)

            : "Not specified";


        return `

            <article class="repo-card">

                <div class="repo-card-top">

                    <span class="repo-icon">⌘</span>

                    <span class="repo-stars">
                        ⭐ ${repo.stargazers_count}
                    </span>

                </div>


                <h3>
                    ${escapeHTML(repo.name)}
                </h3>


                <p class="repo-description">
                    ${description}
                </p>


                <div class="repo-meta">

                    <span class="repo-language">

                        <span class="language-dot"></span>

                        ${language}

                    </span>


                    <span class="repo-forks">
                        Forks: ${repo.forks_count}
                    </span>

                </div>


                <a href="${repo.html_url}"
                   target="_blank"
                   rel="noopener noreferrer"
                   class="project-link">

                    View Repository ↗

                </a>

            </article>

        `;

    }).join("");

}


/* =========================================
   11. LANGUAGE FILTER
========================================= */

languageFilter.addEventListener("change", function () {

    const selectedLanguage = languageFilter.value;

    let filteredRepos;


    // Display all repositories

    if (selectedLanguage === "all") {

        filteredRepos = githubRepos;

    } else {

        // Filter according to language

        filteredRepos = githubRepos.filter(function (repo) {

            return repo.language === selectedLanguage;

        });

    }


    // Render filtered results

    renderRepos(filteredRepos);

});


/* =========================================
   12. FETCH GITHUB DATA
========================================= */

// Load repositories when page loads

loadRepos();


/* =========================================
   13. CONSOLE MESSAGE
========================================= */

console.log("Portfolio Week 3 JavaScript loaded successfully!");
