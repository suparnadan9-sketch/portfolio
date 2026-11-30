/* =========================================
   WEEK 2 — PORTFOLIO JAVASCRIPT
========================================= */


/* =========================================
   1. MOBILE NAVIGATION
========================================= */

// Select the menu button and navigation links
const menuToggle = document.querySelector("#menu-toggle");
const navLinks = document.querySelector("#nav-links");

// Open and close the mobile menu when the button is clicked
menuToggle.addEventListener("click", function () {

    // Toggle the open class
    navLinks.classList.toggle("open");

    // Toggle the active class for hamburger animation
    menuToggle.classList.toggle("active");

    // Check whether the menu is open
    const isOpen = navLinks.classList.contains("open");

    // Update accessibility attribute
    menuToggle.setAttribute("aria-expanded", isOpen);

    // Update button label
    menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Close navigation menu" : "Open navigation menu"
    );
});


// Close the mobile menu when a navigation link is clicked
const navigationItems = navLinks.querySelectorAll("a");

navigationItems.forEach(function (link) {

    link.addEventListener("click", function () {

        navLinks.classList.remove("open");
        menuToggle.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation menu");
    });
});


// Close menu using Escape key
document.addEventListener("keydown", function (event) {

    if (event.key === "Escape") {

        navLinks.classList.remove("open");
        menuToggle.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation menu");
    }
});


/* =========================================
   2. PROJECT DATA
========================================= */

// Store all projects in an array of objects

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
   3. SELECT PROJECT CONTAINER
========================================= */

// Find the container where project cards will appear

const projectsGrid = document.querySelector("#projects-grid");


/* =========================================
   4. RENDER PROJECTS
========================================= */

// This function creates project cards from the projects array

function renderProjects(projectList) {

    // Clear the previous cards
    projectsGrid.innerHTML = "";

    // Loop through each project
    projectList.forEach(function (project, index) {

        // Create a new project card
        const projectCard = `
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

        // Add the card to the project container
        projectsGrid.innerHTML += projectCard;

    });

}


/* =========================================
   5. PROJECT FILTERS
========================================= */

// Select all filter buttons

const filterButtons = document.querySelectorAll(".filter-btn");


// Add click event to each filter button

filterButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        // Get the selected filter
        const selectedFilter = button.dataset.filter;

        // Filter the projects
        let filteredProjects;

        if (selectedFilter === "all") {

            // Show every project
            filteredProjects = projects;

        } else {

            // Show projects matching the selected category
            filteredProjects = projects.filter(function (project) {

                return project.category.includes(selectedFilter);

            });

        }

        // Render the filtered projects
        renderProjects(filteredProjects);


        // Remove active class from all buttons
        filterButtons.forEach(function (btn) {

            btn.classList.remove("active");
            btn.setAttribute("aria-pressed", "false");

        });


        // Highlight the clicked button
        button.classList.add("active");
        button.setAttribute("aria-pressed", "true");

    });

});


/* =========================================
   6. INITIAL RENDER
========================================= */

// Display all projects when the page first loads

renderProjects(projects);


/* =========================================
   7. CONSOLE MESSAGE
========================================= */

console.log("Portfolio Week 2 JavaScript loaded successfully!");
