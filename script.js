 /* =========================================
   PORTFOLIO — WEEK 4
   GitHub API | Theme Toggle | Form Validation
   Accessibility
========================================= */


/* =========================================
   1. MOBILE NAVIGATION
========================================= */

const menuToggle = document.querySelector("#menu-toggle");
const navLinks = document.querySelector("#nav-links");

function closeMobileMenu() {
    navLinks.classList.remove("open");
    menuToggle.classList.remove("active");

    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation menu");
}

menuToggle.addEventListener("click", function () {

    const isOpen = navLinks.classList.toggle("open");

    menuToggle.classList.toggle("active", isOpen);

    menuToggle.setAttribute(
        "aria-expanded",
        String(isOpen)
    );

    menuToggle.setAttribute(
        "aria-label",
        isOpen
            ? "Close navigation menu"
            : "Open navigation menu"
    );

});


// Close menu after clicking a navigation link
navLinks.querySelectorAll("a").forEach(function (link) {

    link.addEventListener("click", closeMobileMenu);

});


// Close menu with Escape key
document.addEventListener("keydown", function (event) {

    if (event.key === "Escape") {
        closeMobileMenu();
    }

});



/* =========================================
   2. DARK / LIGHT THEME
========================================= */

const themeToggle = document.querySelector("#theme-toggle");

function applyTheme(theme) {

    document.body.classList.remove("dark", "light");

    document.body.classList.add(theme);

    const targetTheme = theme === "light"
        ? "dark"
        : "light";

    const buttonText = theme === "light"
        ? "🌙"
        : "☀️";

    const buttonLabel = `Switch to ${targetTheme} mode`;

    themeToggle.textContent = buttonText;

    themeToggle.setAttribute(
        "aria-label",
        buttonLabel
    );

    themeToggle.setAttribute(
        "title",
        buttonLabel
    );

}


// Load saved theme
let savedTheme = "dark";

try {

    savedTheme =
        localStorage.getItem("portfolio-theme") || "dark";

} catch (error) {

    console.info(
        "Local storage is unavailable; using dark theme."
    );

}


// Validate saved theme
if (
    savedTheme !== "light" &&
    savedTheme !== "dark"
) {

    savedTheme = "dark";

}


// Apply initial theme
applyTheme(savedTheme);


// Theme button
themeToggle.addEventListener("click", function () {

    const nextTheme =
        document.body.classList.contains("light")
            ? "dark"
            : "light";

    applyTheme(nextTheme);

    try {

        localStorage.setItem(
            "portfolio-theme",
            nextTheme
        );

    } catch (error) {

        console.info(
            "Could not save theme preference."
        );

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

        tags: [
            "HTML",
            "CSS",
            "JavaScript",
            "AI Concept"
        ],

        category: [
            "html-css",
            "javascript"
        ],

        link:
            "https://suparnadan9-sketch.github.io/Smart-Disaster-Management/"
    },


    {
        title: "SafeSphere",

        description:
            "A safety-focused project concept exploring digital tools that can help users access information and support in potentially unsafe situations.",

        tags: [
            "HTML",
            "CSS",
            "JavaScript"
        ],

        category: [
            "html-css",
            "javascript"
        ],

        link:
            "https://suparnadan9-sketch.github.io/SafeSphere-Women-Safety-App/"
    },


    {
        title: "Programming Practice",

        description:
            "A growing collection of programming exercises, data structures, algorithms, and problem-solving implementations developed while learning.",

        tags: [
            "C",
            "Java",
            "DSA"
        ],

        category: [
            "programming"
        ],

        link:
            "https://github.com/suparnadan9-sketch"
    }

];



/* =========================================
   4. RENDER PROJECTS
========================================= */

const projectsGrid =
    document.querySelector("#projects-grid");


// Escape HTML to avoid inserting unsafe content
function escapeHTML(value) {

    return String(value)

        .replace(/&/g, "&amp;")

        .replace(/</g, "&lt;")

        .replace(/>/g, "&gt;")

        .replace(/"/g, "&quot;")

        .replace(/'/g, "&#039;");

}


// Render project cards
function renderProjects(projectList) {

    projectsGrid.innerHTML =
        projectList.map(function (project, index) {

            return `

                <article class="project-card">

                    <div class="project-number">
                        ${String(index + 1).padStart(2, "0")}
                    </div>

                    <div class="project-tag">
                        ${project.tags.map(escapeHTML).join(" · ")}
                    </div>

                    <h3>
                        ${escapeHTML(project.title)}
                    </h3>

                    <p>
                        ${escapeHTML(project.description)}
                    </p>

                    <div class="project-tech">

                        ${project.tags.map(function (tag) {

                            return `
                                <span>
                                    ${escapeHTML(tag)}
                                </span>
                            `;

                        }).join("")}

                    </div>

                    <a
                        href="${escapeHTML(project.link)}"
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

const filterButtons =
    document.querySelectorAll(".filter-btn");


filterButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        const selectedFilter =
            button.dataset.filter;


        // Filter project list
        const filteredProjects =
            selectedFilter === "all"

                ? projects

                : projects.filter(function (project) {

                    return project.category.includes(
                        selectedFilter
                    );

                });


        // Display filtered projects
        renderProjects(filteredProjects);


        // Update filter button states
        filterButtons.forEach(function (btn) {

            btn.classList.remove("active");

            btn.setAttribute(
                "aria-pressed",
                "false"
            );

        });


        button.classList.add("active");

        button.setAttribute(
            "aria-pressed",
            "true"
        );

    });

});


// Display all projects initially
renderProjects(projects);



/* =========================================
   6. GITHUB API
========================================= */

const reposGrid =
    document.querySelector("#repos-grid");

const reposStatus =
    document.querySelector("#repos-status");

const languageFilter =
    document.querySelector("#repo-language-filter");


const githubUsername =
    "suparnadan9-sketch";


const githubAPI =
    `https://api.github.com/users/${githubUsername}/repos?per_page=100&sort=updated`;


let githubRepos = [];



/* =========================================
   LOAD REPOSITORIES
========================================= */

async function loadRepos() {

    reposStatus.textContent =
        "Loading repositories...";

    reposGrid.innerHTML = "";


    try {

        const response =
            await fetch(githubAPI);


        if (!response.ok) {

            throw new Error(
                `GitHub API responded with ${response.status}`
            );

        }


        const repos =
            await response.json();


        // Sort repositories by last update
        githubRepos = repos.sort(function (a, b) {

            return new Date(b.updated_at) -
                   new Date(a.updated_at);

        });


        if (!githubRepos.length) {

            reposStatus.textContent =
                "No public repositories found.";

            return;

        }


        createLanguageFilter(githubRepos);

        renderRepos(githubRepos);


    } catch (error) {

        console.error(
            "GitHub API error:",
            error
        );

        reposStatus.textContent =
            "Unable to load repositories right now. Please try again later.";

        reposGrid.innerHTML = "";

    }

}



/* =========================================
   CREATE LANGUAGE FILTER
========================================= */

function createLanguageFilter(repos) {

    const languages = [

        ...new Set(

            repos

                .map(function (repo) {
                    return repo.language;
                })

                .filter(Boolean)

        )

    ].sort();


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
   RENDER REPOSITORIES
========================================= */

function renderRepos(repoList) {

    if (!repoList.length) {

        reposGrid.innerHTML = "";

        reposStatus.textContent =
            "No repositories found for this language.";

        return;

    }


    reposStatus.textContent = "";


    reposGrid.innerHTML =
        repoList.map(function (repo) {


            const description =
                repo.description

                    ? escapeHTML(repo.description)

                    : "No description yet.";


            const language =
                repo.language

                    ? escapeHTML(repo.language)

                    : "Not specified";


            const safeRepoUrl =
                typeof repo.html_url === "string" &&
                repo.html_url.startsWith(
                    "https://github.com/"
                )

                    ? escapeHTML(repo.html_url)

                    : "https://github.com/";


            return `

                <article class="repo-card">

                    <div class="repo-card-top">

                        <span
                            class="repo-icon"
                            aria-hidden="true">

                            ⌘

                        </span>

                        <span
                            class="repo-stars"
                            aria-label="${Number(repo.stargazers_count) || 0} stars">

                            ⭐ ${Number(repo.stargazers_count) || 0}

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

                            <span
                                class="language-dot"
                                aria-hidden="true">
                            </span>

                            ${language}

                        </span>


                        <span class="repo-forks">

                            Forks:
                            ${Number(repo.forks_count) || 0}

                        </span>

                    </div>


                    <a
                        href="${safeRepoUrl}"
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
   LANGUAGE FILTER
========================================= */

languageFilter.addEventListener(
    "change",
    function () {

        const selectedLanguage =
            languageFilter.value;


        const filteredRepos =
            selectedLanguage === "all"

                ? githubRepos

                : githubRepos.filter(function (repo) {

                    return repo.language ===
                           selectedLanguage;

                });


        renderRepos(filteredRepos);

    }
);


// Load GitHub repositories
loadRepos();



/* =========================================
   7. WEEK 4 — CONTACT FORM VALIDATION
========================================= */

const contactForm =
    document.querySelector("#contact-form");

const nameInput =
    document.querySelector("#contact-name");

const emailInput =
    document.querySelector("#contact-email");

const messageInput =
    document.querySelector("#contact-message");

const formStatus =
    document.querySelector("#form-status");


const formFields = [

    {
        input: nameInput,
        error: document.querySelector("#name-error")
    },

    {
        input: emailInput,
        error: document.querySelector("#email-error")
    },

    {
        input: messageInput,
        error: document.querySelector("#message-error")
    }

];



/* =========================================
   ERROR HANDLING
========================================= */

function setFieldError(
    input,
    errorElement,
    message
) {

    errorElement.textContent = message;

    input.setAttribute(
        "aria-invalid",
        message ? "true" : "false"
    );

}



/* =========================================
   NAME VALIDATION
========================================= */

function validateName() {

    const name =
        nameInput.value.trim();


    if (!name) {

        setFieldError(
            nameInput,
            document.querySelector("#name-error"),
            "Please enter your name."
        );

        return false;

    }


    setFieldError(
        nameInput,
        document.querySelector("#name-error"),
        ""
    );

    return true;

}



/* =========================================
   EMAIL VALIDATION
========================================= */

function validateEmail() {

    const email =
        emailInput.value.trim();


    const emailPattern =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


    if (!email) {

        setFieldError(
            emailInput,
            document.querySelector("#email-error"),
            "Please enter your email address."
        );

        return false;

    }


    if (!emailPattern.test(email)) {

        setFieldError(
            emailInput,
            document.querySelector("#email-error"),
            "Please enter a valid email address (example: name@example.com)."
        );

        return false;

    }


    setFieldError(
        emailInput,
        document.querySelector("#email-error"),
        ""
    );

    return true;

}



/* =========================================
   MESSAGE VALIDATION
========================================= */

function validateMessage() {

    const message =
        messageInput.value.trim();


    if (!message) {

        setFieldError(
            messageInput,
            document.querySelector("#message-error"),
            "Please enter a message."
        );

        return false;

    }


    if (message.length < 20) {

        setFieldError(
            messageInput,
            document.querySelector("#message-error"),

            `Your message must be at least 20 characters long. (${message.length}/20)`
        );

        return false;

    }


    setFieldError(
        messageInput,
        document.querySelector("#message-error"),
        ""
    );

    return true;

}



/* =========================================
   LIVE VALIDATION
========================================= */


// Name
nameInput.addEventListener(
    "input",
    function () {

        if (nameInput.value.trim()) {

            setFieldError(
                nameInput,
                document.querySelector("#name-error"),
                ""
            );

        }

    }
);


// Email
emailInput.addEventListener(
    "input",
    validateEmail
);


// Message
messageInput.addEventListener(
    "input",
    function () {

        const message =
            messageInput.value.trim();


        if (message.length >= 20) {

            setFieldError(
                messageInput,
                document.querySelector("#message-error"),
                ""
            );

        }

        else if (message.length > 0) {

            setFieldError(
                messageInput,
                document.querySelector("#message-error"),

                `Your message must be at least 20 characters long. (${message.length}/20)`
            );

        }

    }
);



/* =========================================
   FORM SUBMISSION
========================================= */

contactForm.addEventListener(
    "submit",
    function (event) {


        // Prevent actual form submission
        event.preventDefault();


        // Clear previous status
        formStatus.textContent = "";

        formStatus.className = "form-status";


        // Validate fields
        const nameValid =
            validateName();

        const emailValid =
            validateEmail();

        const messageValid =
            validateMessage();


        // If validation fails
        if (
            !nameValid ||
            !emailValid ||
            !messageValid
        ) {


            formStatus.textContent =
                "Please correct the highlighted fields and try again.";

            formStatus.classList.add("error");


            // Focus first invalid field
            const firstInvalidField =
                formFields.find(function (field) {

                    return field.input.getAttribute(
                        "aria-invalid"
                    ) === "true";

                });


            if (firstInvalidField) {

                firstInvalidField.input.focus();

            }


            return;

        }



        // If validation succeeds
        formStatus.textContent =
            "Validation successful! Your form is valid. (Demo only—no email has been sent.)";

        formStatus.classList.add("success");


        // Reset form
        contactForm.reset();


        // Clear errors
        formFields.forEach(function (field) {

            setFieldError(
                field.input,
                field.error,
                ""
            );

        });

    }
);



/* =========================================
   8. CONSOLE MESSAGE
========================================= */

console.log(
    "Portfolio Week 4 JavaScript loaded successfully!"
);
