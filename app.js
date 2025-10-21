// Global Variables (from original step 3, adjusted for step 4)
let name = "Kacy Souvanna";
let downloadCount = 0; // Step 4: Variable to store the count of downloads.

// --- Helper Functions ---

/**
 * Calculates the number of days until a deadline.
 * @param {string} deadlineDate - The deadline date string (e.g., "YYYY-MM-DD").
 * @returns {number} The number of days remaining.
 */
function daysUntilDeadline(deadlineDate) {
    const today = new Date();
    const deadline = new Date(deadlineDate);
    // Set time to midnight for accurate day calculation
    today.setHours(0, 0, 0, 0);
    deadline.setHours(0, 0, 0, 0);

    const diffTime = deadline.getTime() - today.getTime();
    // 1000 * 60 * 60 * 24 = milliseconds in a day
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
}

/**
 * Returns a greeting string.
 * @param {string} name - The name to include in the greeting.
 * @returns {string} The greeting message.
 */
function showGreeting(name) {
    return "Hello, my name is " + name + "! Welcome to my portfolio!";
}

// --- Step 1: Accept skills from the user through input and add them accordingly ---

/**
 * Adds a new skill to the Programming Languages list.
 * @param {string} skill - The skill to add.
 */
function addSkill(skill) {
    const list = document.getElementById('programming-languages-list'); // Can be adjusted to a different list
    const newListItem = document.createElement('li');
    newListItem.textContent = skill;
    list.appendChild(newListItem);
}

document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('add-skill-form');
    if (form) {
        form.addEventListener('submit', function(event) {
            event.preventDefault(); // Stop the form from submitting normally (reloading the page)
            const inputField = document.getElementById('new-skill-input');
            const newSkill = inputField.value.trim();

            if (newSkill) {
                addSkill(newSkill);
                inputField.value = ''; // Clear the input field
                alert(`Skill "${newSkill}" added successfully!`);
            } else {
                alert("Please enter a skill.");
            }
        });
    }
});

// --- Step 2 & 3: Implement a Loop for Project Listings & Use Comparators for Deadline Display ---

const projects = [
    {
        title: "Personal Website",
        description: "A personal website with small animations and design. Built with HTML, CSS, and Bootstrap.",
        deadline: "2024-06-01", // Placeholder/Dummy Date for a completed project
        imageSrc: "personal-website.png",
        imageAlt: "Personal Website Welcome Page"
    },
    {
        title: "Local Home Server",
        description: "A fun project to host media with Jellyfin, accessible to my local network.",
        deadline: "2024-08-15", // Placeholder/Dummy Date for a completed project
        imageSrc: "https://jellyfin.org/assets/images/10.8-home-4a73a92bf90d1eeffa5081201ca9c7bb.png",
        imageAlt: "Local Home Server Jellyfin Interface"
    },
    {
        title: "Ongoing Project: AI Chatbot",
        description: "Developing an AI chatbot for educational purposes.",
        deadline: "2025-11-30", // Future Deadline
        imageSrc: null, // No image for this project
        imageAlt: null
    }
];

function generateProjects() {
    const projectsContainer = document.getElementById('projects-grid-container');
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    // Step 2: Use a for loop to iterate over the array
    for (let i = 0; i < projects.length; i++) {
        const project = projects[i];
        const projectDeadline = new Date(project.deadline);
        projectDeadline.setHours(0, 0, 0, 0);

        // Step 3: Use comparators to determine status
        let statusText = '';
        let statusClass = '';
        
        // Use comparison operators (>, <)
        if (projectDeadline > today) {
            statusText = 'Ongoing';
            statusClass = 'text-primary';
        } else if (projectDeadline < today) {
            statusText = 'Completed';
            statusClass = 'text-success';
        } else { // projectDeadline === today (or very close)
            statusText = 'Due Today!';
            statusClass = 'text-warning';
        }

        // Create the card element
        const cardCol = document.createElement('div');
        cardCol.className = 'col-md-6 mb-3';
        cardCol.innerHTML = `
            <div class="card h-100 shadow">
                ${project.imageSrc ? `<img src="${project.imageSrc}" alt="${project.imageAlt}" class="card-img-top">` : ''}
                <div class="card-body">
                    <h4 class="card-title">${project.title}</h4>
                    <p>${project.description}</p>
                    <p>
                        <small class="${statusClass} fw-bold">Status: ${statusText}</small>
                        <br>
                        <small class="text-muted">Deadline: ${project.deadline}</small>
                    </p>
                </div>
            </div>
        `;
        projectsContainer.appendChild(cardCol);
    }
}


// --- Step 4: Resume Download Tracker with Dynamic Count Display ---

/**
 * Increments the download count and updates the display on the web page.
 */
function trackAndDisplayDownload() {
    downloadCount++; // Increment the download count
    const displayElement = document.getElementById('download-count-display');
    if (displayElement) {
        displayElement.textContent = `Downloaded: ${downloadCount} time(s)`;
    }
}

document.addEventListener('DOMContentLoaded', function() {
    const downloadButton = document.getElementById('download-resume-btn');
    if (downloadButton) {
        downloadButton.addEventListener('click', function(event) {
            trackAndDisplayDownload(); // Increment and display the count
            // Note: The actual file download is handled by the 'download' attribute on the <a> tag
        });
    }
    // Initial display of the download count
    trackAndDisplayDownload();
});


// --- Step 5: Dynamically Create a Table for Experience and Education ---

const educationData = [
    {
        institution: "Northern Arizona University",
        major: "Computer Science",
        duration: "2024 - 2028"
    }
];

const experienceData = [
    {
        company: "Little Caesars",
        position: "Crew Member - Making pizza, handling the oven, taking orders, cleaning",
        duration: "June 2023 - Dec 2023"
    }
];

/**
 * Dynamically generates a table from an array of objects.
 * @param {Array<Object>} data - The data to populate the table with.
 * @param {string} tableBodyId - The ID of the <tbody> element to populate.
 * @param {Array<string>} keys - The object keys corresponding to the column order.
 */
function generateTable(data, tableBodyId, keys) {
    const tableBody = document.getElementById(tableBodyId);

    // Clear any existing content
    tableBody.innerHTML = '';

    data.forEach(item => {
        // Create a new table row element
        const row = document.createElement('tr');

        // Loop through the specified keys to create table data cells
        keys.forEach(key => {
            const cell = document.createElement('td');
            cell.textContent = item[key];
            row.appendChild(cell);
        });

        // Append the new row to the table body
        tableBody.appendChild(row);
    });
}


// --- DOMContentLoaded for main functions ---

document.addEventListener('DOMContentLoaded', function() {
    // Original Greeting Display
    const greetingElement = document.getElementById('greeting');
    if (greetingElement) {
        greetingElement.textContent = showGreeting(name);
    }

    // Step 2 & 3: Generate Projects
    generateProjects();

    // Step 5: Generate Tables
    generateTable(
        educationData,
        'education-table-body',
        ['institution', 'major', 'duration']
    );

    generateTable(
        experienceData,
        'experience-table-body',
        ['company', 'position', 'duration']
    );
});