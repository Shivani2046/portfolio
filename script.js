
// ===== TYPING ANIMATION =====

const roleText = document.getElementById("roleText");

const roles = [
    "Computer Science Engineering Student",
    "Cybersecurity Enthusiast",
    "Aspiring Java Full Stack Developer",
    "Technology Explorer"
];

let roleIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect() {

    const currentRole = roles[roleIndex];

    roleText.textContent = currentRole.substring(0, charIndex);

    if (!deleting) {
        charIndex++;

        if (charIndex > currentRole.length) {
            deleting = true;
            setTimeout(typeEffect, 1200);
            return;
        }

    } else {
        charIndex--;

        if (charIndex === 0) {
            deleting = false;
            roleIndex = (roleIndex + 1) % roles.length;
        }
    }

    setTimeout(typeEffect, deleting ? 45 : 90);
}

typeEffect();


// ===== DARK / LIGHT MODE =====

const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", function() {

    document.body.classList.toggle("light-mode");

    if (document.body.classList.contains("light-mode")) {
        themeBtn.textContent = "🌙";
    } else {
        themeBtn.textContent = "☀️";
    }

});


// ===== CONTACT FORM =====

const contactForm = document.getElementById("contactForm");

const formMessage = document.getElementById("formMessage");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    if (!name || !email || !message) {
        formMessage.textContent = "Please fill all fields!";
        return;
    }

    formMessage.textContent =
        "Mission completed! Thanks for contacting me, " + name + " 🎮";

    contactForm.reset();

});

// ===== INTERACTIVE GAME TERMINAL =====

const terminalForm = document.getElementById("terminalForm");
const terminalInput = document.getElementById("terminalInput");
const terminalOutput = document.getElementById("terminalOutput");

terminalForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const command = terminalInput.value.trim().toLowerCase();

    if (command === "") return;

    const userCommand = document.createElement("p");
    userCommand.textContent = "visitor@shivani:~$ " + command;

    terminalOutput.appendChild(userCommand);

    const response = document.createElement("p");

    switch(command) {

        case "help":
            response.textContent =
                "Available commands: about, skills, projects, contact, clear";
            break;

        case "about":
            response.textContent =
                "Shivani Mahurkar | Computer Science Engineering Student | Cybersecurity Enthusiast";
            break;

        case "skills":
            response.textContent =
                "Python | Java | C++ | HTML | CSS | JavaScript";
            break;

        case "projects":
            response.textContent =
                "Student Management System | Personal Portfolio | Security Automation";
            break;

        case "contact":
            response.textContent =
                "Explore the Contact section on this portfolio to connect with me.";
            break;

        case "clear":
            terminalOutput.innerHTML = "";
            terminalInput.value = "";
            return;

        default:
            response.textContent =
                "Command not found. Type 'help' to see available commands.";
    }

    terminalOutput.appendChild(response);

    terminalInput.value = "";
    terminalOutput.scrollTop = terminalOutput.scrollHeight;

});

/* ===== START GAME INTERACTION ===== */

const startGame = document.getElementById("startGame");
const gameIntro = document.getElementById("gameIntro");

startGame.addEventListener("click", function() {

    startGame.textContent = "LOADING...";

    startGame.disabled = true;

    setTimeout(function() {

        gameIntro.classList.add("hide");

        document.body.style.overflow = "auto";

    }, 700);

});

// ===== MISSION SELECTION SYSTEM =====

const missionData = {

    student: {
        title: "Student Management System",
        description: "A Python-based application that manages student records and attendance using an SQLite database.",
        tech: "Python | SQLite",
        link: "https://github.com/Shivani2046/Student-Management-System"
    },

    portfolio: {
        title: "Personal Portfolio",
        description: "An interactive gaming-inspired portfolio showcasing my education, skills and projects.",
        tech: "HTML | CSS | JavaScript",
        link: "https://github.com/Shivani2046/portfolio"
    },

    security: {
        title: "Security Automation",
        description: "A project focused on automation for cyber threat detection.",
        tech: "Cybersecurity | Automation",
        link: "https://github.com/Shivani2046/Security-Automation-for-Cyber-Threat-Detection"
    }

};

const missionButtons = document.querySelectorAll(".mission-btn[data-mission]");

const missionModal = document.getElementById("missionModal");
const closeMission = document.getElementById("closeMission");

const modalTitle = document.getElementById("modalTitle");
const modalDescription = document.getElementById("modalDescription");
const modalTech = document.getElementById("modalTech");
const modalLink = document.getElementById("modalLink");

missionButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        const mission = missionData[button.dataset.mission];

        if (!mission) return;

        modalTitle.textContent = mission.title;
        modalDescription.textContent = mission.description;
        modalTech.textContent = "TECHNOLOGIES: " + mission.tech;

        if (mission.link) {
            modalLink.href = mission.link;
            modalLink.style.display = "inline-block";
        } else {
            modalLink.style.display = "none";
        }

        missionModal.classList.add("show");

    });

});

closeMission.addEventListener("click", function() {
    missionModal.classList.remove("show");
});

missionModal.addEventListener("click", function(event) {
    if (event.target === missionModal) {
        missionModal.classList.remove("show");
    }
});

document.addEventListener("keydown", function(event) {
    if (event.key === "Escape") {
        missionModal.classList.remove("show");
    }
});

/* ===== ACHIEVEMENT SCROLL REVEAL ===== */

const achievements = document.querySelectorAll(".achievement");

const achievementObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add("show-achievement");
            achievementObserver.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.2
});

achievements.forEach((achievement, index) => {
    achievement.style.transitionDelay = `${index * 0.12}s`;
    achievementObserver.observe(achievement);
});
/* ===== BACK TO TOP BUTTON ===== */

const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", () => {
    if (window.scrollY > 300) {
        backToTop.style.display = "block";
    } else {
        backToTop.style.display = "none";
    }
});

backToTop.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});
backToTop.style.display = "none";
