/* =====================================================
   THEME TOGGLE (DARK / LIGHT) + PERSISTENCE
===================================================== */

const themeToggle = document.getElementById("themeToggle");
const body = document.body;

const savedTheme = localStorage.getItem("theme");

if (savedTheme === "light") {
  body.classList.add("light");
  themeToggle.textContent = "☀️";
} else {
  themeToggle.textContent = "🌙";
}

themeToggle.addEventListener("click", () => {
  body.classList.toggle("light");

  const isLight = body.classList.contains("light");
  themeToggle.textContent = isLight ? "☀️" : "🌙";
  localStorage.setItem("theme", isLight ? "light" : "dark");
});



/* ================= TIMELINE SCROLL ANIMATION ================= */


const timelineItems = document.querySelectorAll(".timeline-item");

const timelineObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  },
  { threshold: 0.2 }
);

timelineItems.forEach(item => timelineObserver.observe(item));

/* =====================================================
   EXPAND / COLLAPSE DETAILS
===================================================== */

document.querySelectorAll(".timeline-toggle").forEach(btn => {
  btn.addEventListener("click", () => {
    const card = btn.closest(".timeline-card");
    card.classList.toggle("expanded");

    btn.textContent = card.classList.contains("expanded")
      ? "Show less"
      : "More details";
  });
});
/* =====================================================
  /* =====================================================
   CONTACT FORM — EMAILJS (FINAL & SAFE)
===================================================== */

(function () {
  emailjs.init("QRKGsGSRS60mkp6xH");
})();

const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

if (contactForm) {
  contactForm.addEventListener("submit", function (e) {
    e.preventDefault();

    formStatus.textContent = "Sending...";
    formStatus.style.color = "#94a3b8";

    const data = {
      name: this.name.value,
      message: this.message.value,
      time: new Date().toLocaleString()
    };

    emailjs
      .send("service_ik05uqn", "template_g55uhcd", data)
      .then(
        () => {
          formStatus.textContent = "Message sent successfully ✔️";
          formStatus.style.color = "#22c55e";
          contactForm.reset();
        },
        (error) => {
          formStatus.textContent = "Failed to send message.";
          formStatus.style.color = "#ef4444";
          console.error("EmailJS error:", error);
        }
      );
  });
}


/* =====================================================
   ABOUT SECTION — TYPING EFFECT (FIXED)
===================================================== */

document.addEventListener("DOMContentLoaded", () => {
  const typingTarget = document.getElementById("typing-text");

  if (!typingTarget) return; // safety check

  const aboutText = `
/**
 * Hi, I'm Vaishnavi Saw 👋
 *
 * I'm a Software Developer with strong interest in
 * building reliable full-stack applications and
 * scalable cloud systems.
 *
 * I work across:
 * - Frontend (HTML, CSS, JavaScript, React)
 * - Backend (Node.js, Express, MongoDB)
 * - Cloud & DevOps (AWS, Docker, Kubernetes)
 * - Cybersecurity & Testing (Selenium)
 *
 * I enjoy solving real-world problems,
 * learning deeply, and shipping clean code.
 */
`;

  let index = 0;

  function typeCode() {
    if (index < aboutText.length) {
      typingTarget.textContent += aboutText.charAt(index);
      index++;
      setTimeout(typeCode, 25);
    }
  }

  typeCode();
});

/* =====================================================
   SKILLS SECTION — MODAL WITH PROJECT PROOF
===================================================== */

const skillData = {
  frontend: {
    title: "Frontend Development",
    skills: [
      "HTML, CSS, JavaScript",
      "React & component-based UI",
      "Responsive & accessible design",
      "Clean UI architecture"
    ],
    projects: [
      "Chit-Chat App (MERN)",
      "Resume Builder",
      "Portfolio Website"
    ]
  },

  backend: {
    title: "Backend Development",
    skills: [
      "Node.js & Express",
      "REST API design",
      "MongoDB & data modeling",
      "Authentication & authorization"
    ],
    projects: [
      "Chit-Chat App (MERN)",
      "WellSync Extension",
      "Resume Builder Backend"
    ]
  },

  cloud: {
    title: "Cloud & DevOps",
    skills: [
      "AWS (EC2, S3, IAM)",
      "Docker & containerization",
      "Kubernetes fundamentals",
      "Deployment & scalability basics"
    ],
    projects: [
      "Chit-Chat App Deployment",
      "WellSync Cloud Setup"
    ]
  },

  security: {
    title: "Security & Testing",
    skills: [
      "Static malware analysis",
      "Secure coding practices",
      "Selenium automation testing",
      "Basic vulnerability awareness"
    ],
    projects: [
      "Malware Analyzer",
      "Selenium Test Suites"
    ]
  }
};

const skillCards = document.querySelectorAll(".skill-card");
const skillModal = document.getElementById("skillModal");
const skillTitle = document.getElementById("skillTitle");
const skillList = document.getElementById("skillList");
const projectList = document.getElementById("projectList");
const skillClose = document.querySelector(".skill-close");

/* Open modal */
skillCards.forEach(card => {
  card.addEventListener("click", () => {
    const data = skillData[card.dataset.skill];

    skillTitle.textContent = data.title;
    skillList.innerHTML = "";
    projectList.innerHTML = "";

    data.skills.forEach(item => {
      const li = document.createElement("li");
      li.textContent = item;
      skillList.appendChild(li);
    });

    data.projects.forEach(project => {
      const li = document.createElement("li");
      li.textContent = project;
      projectList.appendChild(li);
    });

    skillModal.classList.add("active");
  });
});

/* Close modal */
skillClose.addEventListener("click", () => {
  skillModal.classList.remove("active");
});

/* Close on background click */
skillModal.addEventListener("click", (e) => {
  if (e.target === skillModal) {
    skillModal.classList.remove("active");
  }
});
/* =====================================================
   NAVBAR — STICKY, HIDE ON SCROLL, ACTIVE LINK
===================================================== */

const navbar = document.getElementById("navbar");
const navLinks = document.querySelectorAll(".nav-links a");
const sections = document.querySelectorAll("section");

let lastScrollY = window.scrollY;

window.addEventListener("scroll", () => {
  const currentScrollY = window.scrollY;

  /* -------------------------------
     HIDE / SHOW NAVBAR
  -------------------------------- */
  if (currentScrollY > lastScrollY && currentScrollY > 100) {
    // scrolling down
    navbar.classList.add("hide");
  } else {
    // scrolling up
    navbar.classList.remove("hide");
  }

  lastScrollY = currentScrollY;

  /* -------------------------------
     ACTIVE SECTION HIGHLIGHT
  -------------------------------- */
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 120;
    const sectionHeight = section.offsetHeight;
    const sectionId = section.getAttribute("id");

    if (
      currentScrollY >= sectionTop &&
      currentScrollY < sectionTop + sectionHeight
    ) {
      navLinks.forEach(link => link.classList.remove("active"));

      const activeLink = document.querySelector(
        `.nav-links a[href="#${sectionId}"]`
      );

      if (activeLink) {
        activeLink.classList.add("active");
      }
    }
  });
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && skillModal.classList.contains("active")) {
    skillModal.classList.remove("active");
  }
});

/* =====================================================
   HERO — TYPING ROLE EFFECT
===================================================== */

const heroRoles = [
  "Software Developer",
  "Full-Stack MERN Developer",
  "Cloud & DevOps Enthusiast",
  "Cybersecurity Learner"
];

const heroTyping = document.getElementById("hero-typing");

if (heroTyping) {
  let roleIndex = 0;
  let charIndex = 0;
  let deleting = false;

  function typeHeroRole() {
    const currentRole = heroRoles[roleIndex];

    if (!deleting) {
      heroTyping.textContent = currentRole.slice(0, charIndex++);
      if (charIndex > currentRole.length) {
        setTimeout(() => (deleting = true), 1200);
      }
    } else {
      heroTyping.textContent = currentRole.slice(0, charIndex--);
      if (charIndex === 0) {
        deleting = false;
        roleIndex = (roleIndex + 1) % heroRoles.length;
      }
    }

    setTimeout(typeHeroRole, deleting ? 40 : 70);
  }

  typeHeroRole();
}
