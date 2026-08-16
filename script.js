/**
 * ELAKKIYA V - DEVELOPER PORTFOLIO
 * Main JavaScript File
 */

document.addEventListener('DOMContentLoaded', () => {
  // Initialize all interactive modules
  initTheme();
  initParticleCanvas();
  initDynamicTyping();
  initMobileMenu();
  initScrollSpy();
  initAboutTabs();
  initProjectFilters();
  initProjectModals();
  initQuantumLab();
  initResumeModal();
  initCopyActions();
  initContactForm();
  initStatsCounter();
});

/* ---------------- 1. Theme Management ---------------- */
function initTheme() {
  const themeToggleBtn = document.getElementById('themeToggle');
  const htmlElem = document.documentElement;
  
  // Retrieve stored theme preference or default to 'dark'
  const savedTheme = localStorage.getItem('ev_theme') || 'dark';
  htmlElem.setAttribute('data-theme', savedTheme);

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
      const currentTheme = htmlElem.getAttribute('data-theme');
      const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
      htmlElem.setAttribute('data-theme', newTheme);
      localStorage.setItem('ev_theme', newTheme);
      showToast(`Switched to ${newTheme === 'dark' ? 'Dark' : 'Light'} Mode 🌓`);
    });
  }
}

/* ---------------- 2. Particle Constellation Background ---------------- */
function initParticleCanvas() {
  const canvas = document.getElementById('particleCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  
  let particles = [];
  let width, height;
  let mouse = { x: null, y: null, radius: 120 };

  function resizeCanvas() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  }
  
  window.addEventListener('resize', resizeCanvas);
  resizeCanvas();

  window.addEventListener('mousemove', (e) => {
    mouse.x = e.x;
    mouse.y = e.y;
  });

  window.addEventListener('mouseout', () => {
    mouse.x = null;
    mouse.y = null;
  });

  class Particle {
    constructor() {
      this.x = Math.random() * width;
      this.y = Math.random() * height;
      this.size = Math.random() * 2 + 0.8;
      this.speedX = (Math.random() - 0.5) * 0.7;
      this.speedY = (Math.random() - 0.5) * 0.7;
      this.alpha = Math.random() * 0.5 + 0.2;
    }

    update() {
      this.x += this.speedX;
      this.y += this.speedY;

      if (this.x > width) this.x = 0;
      else if (this.x < 0) this.x = width;
      if (this.y > height) this.y = 0;
      else if (this.y < 0) this.y = height;

      // Mouse interaction
      if (mouse.x !== null && mouse.y !== null) {
        const dx = mouse.x - this.x;
        const dy = mouse.y - this.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        if (distance < mouse.radius) {
          const angle = Math.atan2(dy, dx);
          this.x -= Math.cos(angle) * 1.5;
          this.y -= Math.sin(angle) * 1.5;
        }
      }
    }

    draw() {
      const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
      ctx.fillStyle = isDark 
        ? `rgba(99, 102, 241, ${this.alpha})` 
        : `rgba(79, 70, 229, ${this.alpha * 0.7})`;
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Create particles count based on screen size
  const particleCount = Math.min(Math.floor((width * height) / 14000), 75);
  for (let i = 0; i < particleCount; i++) {
    particles.push(new Particle());
  }

  function connectParticles() {
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    const maxDistance = 110;

    for (let a = 0; a < particles.length; a++) {
      for (let b = a + 1; b < particles.length; b++) {
        const dx = particles[a].x - particles[b].x;
        const dy = particles[a].y - particles[b].y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < maxDistance) {
          const opacity = (1 - dist / maxDistance) * (isDark ? 0.15 : 0.08);
          ctx.strokeStyle = isDark 
            ? `rgba(99, 102, 241, ${opacity})` 
            : `rgba(79, 70, 229, ${opacity})`;
          ctx.lineWidth = 0.8;
          ctx.beginPath();
          ctx.moveTo(particles[a].x, particles[a].y);
          ctx.lineTo(particles[b].x, particles[b].y);
          ctx.stroke();
        }
      }
    }
  }

  function animate() {
    ctx.clearRect(0, 0, width, height);
    particles.forEach(p => {
      p.update();
      p.draw();
    });
    connectParticles();
    requestAnimationFrame(animate);
  }

  animate();
}

/* ---------------- 3. Dynamic Typing Effect ---------------- */
function initDynamicTyping() {
  const dynamicElement = document.getElementById('dynamicRole');
  if (!dynamicElement) return;

  const roles = [
    "Aspiring Full-Stack Developer",
    "B.Tech Information Technology Student",
    "Java & Web Solutions Builder",
    "Quantum Explorer & Problem Solver"
  ];

  let roleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let typeSpeed = 90;

  function type() {
    const currentRole = roles[roleIndex];

    if (isDeleting) {
      dynamicElement.textContent = currentRole.substring(0, charIndex - 1);
      charIndex--;
      typeSpeed = 45;
    } else {
      dynamicElement.textContent = currentRole.substring(0, charIndex + 1);
      charIndex++;
      typeSpeed = 90;
    }

    if (!isDeleting && charIndex === currentRole.length) {
      isDeleting = true;
      typeSpeed = 1800; // Pause at end of text
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      typeSpeed = 400; // Pause before typing next
    }

    setTimeout(type, typeSpeed);
  }

  type();
}

/* ---------------- 4. Mobile Menu Navigation ---------------- */
function initMobileMenu() {
  const mobileToggle = document.getElementById('mobileToggle');
  const navMenu = document.getElementById('navMenu');
  const navLinks = document.querySelectorAll('.nav-link');

  if (mobileToggle && navMenu) {
    mobileToggle.addEventListener('click', () => {
      const isOpen = navMenu.classList.toggle('open');
      mobileToggle.setAttribute('aria-expanded', isOpen);
    });

    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('open');
        mobileToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }
}

/* ---------------- 5. Active Link Scroll Spy ---------------- */
function initScrollSpy() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  window.addEventListener('scroll', () => {
    let current = '';
    const scrollPos = window.pageYOffset + 120;

    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  });
}

/* ---------------- 6. About Tabs ---------------- */
function initAboutTabs() {
  const tabButtons = document.querySelectorAll('.about-tab-btn');
  const tabContents = document.querySelectorAll('.about-tab-content');

  tabButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      tabButtons.forEach(b => b.classList.remove('active'));
      tabContents.forEach(c => c.classList.remove('active'));

      btn.classList.add('active');
      const targetTab = btn.getAttribute('data-tab');
      const targetContent = document.getElementById(`tab-${targetTab}`);
      if (targetContent) {
        targetContent.classList.add('active');
      }
    });
  });
}

/* ---------------- 7. Project Filters ---------------- */
function initProjectFilters() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');

      projectCards.forEach(card => {
        const category = card.getAttribute('data-category');
        if (filter === 'all' || category === filter) {
          card.style.display = 'flex';
          card.style.animation = 'fadeIn 0.4s ease';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });
}

/* ---------------- 8. Project Deep-Dive Modals ---------------- */
const projectDatabase = {
  hospital: {
    category: "Academic Full-Stack / DBMS",
    title: "Hospital Management System",
    summary: "An academic healthcare information portal designed to streamline patient records, doctor scheduling, and ward allocation with structured relational database architecture.",
    technologies: ["Java", "SQL", "Relational DBMS", "HTML/CSS", "Object-Oriented Design"],
    problem: "Manual and disjointed hospital recordkeeping causes scheduling delays, data redundancies, and risks inconsistent medical record retrieval during emergencies.",
    solution: "Engineered a centralized management system with normalized SQL tables (patients, doctors, appointments, prescriptions) and Java backend logic supporting reliable CRUD operations, fast search indexing, and secure access.",
    keyFeatures: [
      "Patient Registration & Longitudinal History Tracking",
      "Doctor Consultation Scheduling & Department Allocation",
      "Normalized Relational Schema reducing redundancy to 3NF",
      "SQL Query Optimization for instantaneous record retrieval",
      "Role-based view separation for administrators and medical staff"
    ],
    architecture: "MVC-inspired structure separating business logic in Java controllers, persistent relational storage via SQL queries, and clean interactive user views."
  },
  traffic: {
    category: "Algorithms & Logic Modeling",
    title: "Traffic Management System",
    summary: "An algorithmic modeling project built to simulate multi-lane traffic intersections, dynamic signal timings, and lane transition logic for optimal vehicular throughput.",
    technologies: ["Java", "Data Structures", "Algorithm Optimization", "Logic Modeling"],
    problem: "Static traffic lights lead to unnecessary congestion at variable-density junctions, increasing transit delays and emissions.",
    solution: "Designed an algorithmic state machine that models vehicle queue dynamics, calculates optimal green-light cycles dynamically, and guarantees collision-free junction routing.",
    keyFeatures: [
      "Multi-junction signal coordination logic and state transitions",
      "Queue-based vehicle arrival and clearance simulation",
      "Configurable peak-hour prioritization parameters",
      "Safety margin timing logic to prevent intersection gridlock",
      "Clean modular code structure with extensibility for sensor inputs"
    ],
    architecture: "Finite State Machine (FSM) architecture executing cycle loops with deterministic timing rules and queue-driven priority scheduling."
  },
  quantum: {
    category: "IBM Quantum Certification / Research",
    title: "Hands-on Quantum Coding with IBM",
    summary: "Exploration and implementation of introductory quantum computing principles using Qiskit, quantum logic gates, superposition, and entanglement circuit design.",
    technologies: ["Quantum Computing", "IBM Qiskit", "Python", "Quantum Logic Gates", "Linear Algebra"],
    problem: "Classical binary computing faces physical and mathematical limits when processing exponential state spaces and complex probabilistic simulations.",
    solution: "Mastered fundamental quantum circuit constructs through IBM hands-on modules, applying Hadamard, Pauli-X, Pauli-Z, and CNOT gates to construct 2-qubit Bell states and analyze probability state vectors.",
    keyFeatures: [
      "Constructed Bell State circuits achieving quantum entanglement (|Φ⁺⟩ = (|00⟩ + |11⟩)/√2)",
      "Implemented quantum gate matrices and state-vector evaluations",
      "Explored superposition state transitions and measurement collapse",
      "Interactive Quantum Mini-Lab created directly in this portfolio (try it below!)",
      "Certified by IBM for hands-on quantum programming proficiency"
    ],
    architecture: "Quantum Circuit execution flow: Qubit Initialization (|0⟩) -> Quantum Gate Transformation -> Measurement & State Vector Collapse."
  },
  rapid: {
    category: "HCI & Rapid Prototyping",
    title: "Rapid Innovation — Technical Project",
    summary: "An agile technical innovation project applying Human-Computer Interaction (HCI) usability paradigms and rapid prototyping to build intuitive digital interfaces.",
    technologies: ["JavaScript", "HTML5", "CSS3", "HCI Usability Principles", "Rapid Prototyping"],
    problem: "Complex digital utilities often suffer from unintuitive cognitive load, reducing user adoption and task completion speed.",
    solution: "Applied NPTEL Human-Computer Interface principles (heuristics, visual hierarchy, feedback loops) to rapidly prototype, test, and iterate a user-friendly digital application.",
    keyFeatures: [
      "User-Centered Design (UCD) approach with low cognitive overhead",
      "Rapid prototyping lifecycle with iterative feedback integration",
      "Responsive accessibility compliance (ARIA & keyboard navigation)",
      "Micro-interactions providing immediate sensory feedback to users",
      "Demonstrated problem-solving adaptability under fast project timelines"
    ],
    architecture: "Component-driven layout engineered with semantic HTML5, CSS custom properties, and decoupled event handling."
  }
};

function initProjectModals() {
  const projectModal = document.getElementById('projectModal');
  const modalCategory = document.getElementById('modalProjectCategory');
  const modalTitle = document.getElementById('modalProjectTitle');
  const modalBody = document.getElementById('modalProjectBody');
  const openButtons = document.querySelectorAll('.open-project-modal');
  const closeButtons = document.querySelectorAll('[data-close-modal="projectModal"]');

  openButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const projectId = btn.getAttribute('data-project-id');
      const project = projectDatabase[projectId];
      if (!project) return;

      modalCategory.textContent = project.category;
      modalTitle.textContent = project.title;

      modalBody.innerHTML = `
        <div class="project-deepdive-grid">
          <div class="deepdive-section">
            <h4>Overview</h4>
            <p>${project.summary}</p>
          </div>

          <div class="deepdive-section">
            <h4>Tech Stack & Key Concepts</h4>
            <div class="project-tags">
              ${project.technologies.map(t => `<span class="tag">${t}</span>`).join('')}
            </div>
          </div>

          <div class="deepdive-section">
            <h4>The Challenge / Problem</h4>
            <p>${project.problem}</p>
          </div>

          <div class="deepdive-section">
            <h4>Solution & Engineering Approach</h4>
            <p>${project.solution}</p>
          </div>

          <div class="deepdive-section">
            <h4>Key Features & Highlights</h4>
            <ul class="deepdive-feature-list">
              ${project.keyFeatures.map(f => `<li>${f}</li>`).join('')}
            </ul>
          </div>

          <div class="deepdive-section">
            <h4>System Architecture</h4>
            <p>${project.architecture}</p>
          </div>
        </div>
      `;

      projectModal.classList.add('active');
      projectModal.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    });
  });

  closeButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      projectModal.classList.remove('active');
      projectModal.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    });
  });

  // Close when clicking on backdrop
  if (projectModal) {
    projectModal.addEventListener('click', (e) => {
      if (e.target === projectModal) {
        projectModal.classList.remove('active');
        projectModal.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
      }
    });
  }
}

/* ---------------- 9. Interactive Quantum Mini-Lab Simulator ---------------- */
function initQuantumLab() {
  const gateButtons = document.querySelectorAll('.gate-btn');
  const resetBtn = document.getElementById('resetQuantumLab');
  const gatesRow0 = document.getElementById('gatesRow0');
  const gatesRow1 = document.getElementById('gatesRow1');
  const stateFormula = document.getElementById('stateFormula');
  const explanationText = document.querySelector('#quantumExplanation .explainer-text');

  // Probability bars
  const prob00 = document.getElementById('prob00');
  const prob01 = document.getElementById('prob01');
  const prob10 = document.getElementById('prob10');
  const prob11 = document.getElementById('prob11');
  const val00 = document.getElementById('val00');
  const val01 = document.getElementById('val01');
  const val10 = document.getElementById('val10');
  const val11 = document.getElementById('val11');

  // Simple 2-qubit state vector simulation
  // Basis states: |00>, |01>, |10>, |11>
  let state = [1, 0, 0, 0]; // starts at |00>
  let appliedSequence = [];

  function updateDisplay(explanation) {
    const p00 = Math.round(state[0] * state[0] * 100);
    const p01 = Math.round(state[1] * state[1] * 100);
    const p10 = Math.round(state[2] * state[2] * 100);
    const p11 = Math.round(state[3] * state[3] * 100);

    prob00.style.width = `${p00}%`;
    prob01.style.width = `${p01}%`;
    prob10.style.width = `${p10}%`;
    prob11.style.width = `${p11}%`;

    val00.textContent = `${p00}%`;
    val01.textContent = `${p01}%`;
    val10.textContent = `${p10}%`;
    val11.textContent = `${p11}%`;

    // Format state formula
    let terms = [];
    if (Math.abs(state[0]) > 0.001) terms.push(`${state[0].toFixed(2)}|00⟩`);
    if (Math.abs(state[1]) > 0.001) terms.push(`${state[1].toFixed(2)}|01⟩`);
    if (Math.abs(state[2]) > 0.001) terms.push(`${state[2].toFixed(2)}|10⟩`);
    if (Math.abs(state[3]) > 0.001) terms.push(`${state[3].toFixed(2)}|11⟩`);
    
    stateFormula.textContent = `|ψ⟩ = ${terms.length > 0 ? terms.join(' + ') : '0'}`;

    if (explanation) {
      explanationText.innerHTML = explanation;
    }
  }

  function renderAppliedGates() {
    if (appliedSequence.length === 0) {
      gatesRow0.innerHTML = '<span class="empty-wire-placeholder">Click a gate above to apply to q[0]</span>';
      gatesRow1.innerHTML = '<span class="empty-wire-placeholder">Controlled or target qubit for entanglement</span>';
      return;
    }

    gatesRow0.innerHTML = '';
    gatesRow1.innerHTML = '';

    appliedSequence.forEach(gate => {
      const b0 = document.createElement('span');
      b0.className = 'active-gate-badge';
      b0.textContent = gate;
      gatesRow0.appendChild(b0);

      const b1 = document.createElement('span');
      b1.className = 'active-gate-badge';
      b1.textContent = gate === 'CX' ? '●' : '—';
      if (gate === 'CX') b1.title = "Target Qubit of Entanglement";
      gatesRow1.appendChild(b1);
    });
  }

  gateButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const gate = btn.getAttribute('data-gate');
      if (appliedSequence.length >= 4) {
        showToast("Maximum of 4 gates in demo wire. Reset to start fresh!", "info");
        return;
      }

      appliedSequence.push(gate);
      renderAppliedGates();

      if (gate === 'H') {
        // Hadamard on q[0]
        if (state[0] === 1 && state[1] === 0 && state[2] === 0 && state[3] === 0) {
          state = [1 / Math.SQRT2, 0, 1 / Math.SQRT2, 0];
          updateDisplay("<strong>Hadamard Gate (H) Applied:</strong> Created an equal superposition on qubit 0. The system is now 50% |00⟩ and 50% |10⟩!");
        } else if (state[0] === 1 / Math.SQRT2 && state[2] === 1 / Math.SQRT2) {
          state = [1, 0, 0, 0];
          updateDisplay("<strong>Hadamard Reversal:</strong> Re-applying Hadamard returns the superposition back to deterministic ground state |00⟩.");
        } else {
          state = [0.5, 0.5, 0.5, 0.5];
          updateDisplay("<strong>Superposition Expanded:</strong> State distributed across basis states.");
        }
      } else if (gate === 'X') {
        // Pauli-X (NOT) on q[0]
        if (state[0] === 1) {
          state = [0, 0, 1, 0];
          updateDisplay("<strong>Pauli-X Gate (NOT) Applied:</strong> Flipped q[0] from |0⟩ to |1⟩. Total state is now deterministic |10⟩ (100%).");
        } else {
          state = [1, 0, 0, 0];
          updateDisplay("<strong>Pauli-X Inversion:</strong> State flipped back to |00⟩.");
        }
      } else if (gate === 'Z') {
        // Phase flip
        updateDisplay("<strong>Pauli-Z Gate Applied:</strong> Phase inversion applied to the negative amplitude plane without altering probability magnitude.");
      } else if (gate === 'CX') {
        // CNOT Entanglement
        if (state[0] === 1 / Math.SQRT2 && state[2] === 1 / Math.SQRT2) {
          // Bell State! (|00> + |11>)/sqrt(2)
          state = [1 / Math.SQRT2, 0, 0, 1 / Math.SQRT2];
          updateDisplay("<strong>✨ Bell State Created! (|Φ⁺⟩ = (|00⟩ + |11⟩)/√2):</strong> Qubit 0 and Qubit 1 are now <em>maximally entangled</em>. Measuring one instantaneously determines the other!");
        } else {
          state = [0, 0, 0, 1];
          updateDisplay("<strong>CNOT Applied:</strong> Conditional flip on target qubit based on control state.");
        }
      }

      showToast(`Applied ${gate} Gate to Quantum Circuit ⚛️`);
    });
  });

  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      state = [1, 0, 0, 0];
      appliedSequence = [];
      renderAppliedGates();
      updateDisplay("<strong>System Reset:</strong> Qubits re-initialized to standard ground state |00⟩ (100% probability).");
      showToast("Quantum Circuit Reset to |00⟩ 🔄");
    });
  }
}

/* ---------------- 10. Resume Modal & Printing ---------------- */
function initResumeModal() {
  const resumeModal = document.getElementById('resumeModal');
  const openButtons = [
    document.getElementById('openResumeModalBtn'),
    document.getElementById('heroResumeBtn')
  ].filter(Boolean);
  const closeButtons = document.querySelectorAll('[data-close-modal="resumeModal"]');
  const printBtn = document.getElementById('printResumeBtn');

  openButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      resumeModal.classList.add('active');
      resumeModal.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    });
  });

  closeButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      resumeModal.classList.remove('active');
      resumeModal.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    });
  });

  if (resumeModal) {
    resumeModal.addEventListener('click', (e) => {
      if (e.target === resumeModal) {
        resumeModal.classList.remove('active');
        resumeModal.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
      }
    });
  }

  if (printBtn) {
    printBtn.addEventListener('click', () => {
      window.print();
    });
  }
}

/* ---------------- 11. Copy Actions & Clipboard ---------------- */
function initCopyActions() {
  const copyButtons = document.querySelectorAll('.copy-btn');
  const copyCodeProfile = document.getElementById('copyCodeProfile');

  copyButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const textToCopy = btn.getAttribute('data-copy');
      if (!textToCopy) return;

      navigator.clipboard.writeText(textToCopy).then(() => {
        showToast(`Copied to clipboard: "${textToCopy}" 📋`);
      }).catch(() => {
        showToast(`Failed to copy to clipboard`, "error");
      });
    });
  });

  if (copyCodeProfile) {
    copyCodeProfile.addEventListener('click', () => {
      const profileCode = `{
  "name": "Elakkiya V",
  "degree": "B.Tech Information Technology",
  "institution": "Nandha Engineering College",
  "batch": "2024 - 2028",
  "cgpa": 7.2,
  "email": "elakkiya051@gmail.com",
  "phone": "+91 9361854254",
  "leetcode": "https://leetcode.com/u/elakkiyaveeranK/",
  "skills": ["Java", "JavaScript", "HTML5", "CSS3", "SQL", "Python"],
  "status": "Available for Opportunities"
}`;
      navigator.clipboard.writeText(profileCode).then(() => {
        showToast("Copied Candidate JSON Profile to clipboard! 📋");
      });
    });
  }
}

/* ---------------- 12. Interactive Contact Form ---------------- */
function initContactForm() {
  const contactForm = document.getElementById('contactForm');
  if (!contactForm) return;

  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('senderName').value.trim();
    const email = document.getElementById('senderEmail').value.trim();
    const subject = document.getElementById('messageSubject').value;
    const body = document.getElementById('messageBody').value.trim();

    if (!name || !email || !body) {
      showToast("Please fill in all required fields!", "error");
      return;
    }

    const mailtoUrl = `mailto:elakkiya051@gmail.com?subject=${encodeURIComponent(`[Portfolio] ${subject} - from ${name}`)}&body=${encodeURIComponent(`From: ${name} (${email})\n\nMessage:\n${body}`)}`;

    // Open user's default email client
    window.location.href = mailtoUrl;

    showToast(`Thank you ${name}! Opening your email client to dispatch the message. 🚀`);
    contactForm.reset();
  });
}

/* ---------------- 13. Animated Stats Counter ---------------- */
function initStatsCounter() {
  const statNumbers = document.querySelectorAll('.stat-number');
  let started = false;

  function countUp() {
    statNumbers.forEach(stat => {
      const target = parseFloat(stat.getAttribute('data-target'));
      const isDecimal = target % 1 !== 0;
      let current = 0;
      const increment = isDecimal ? 0.1 : 1;
      const duration = 1200;
      const stepTime = duration / (target / increment);

      const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
          stat.textContent = isDecimal ? target.toFixed(1) : target;
          clearInterval(timer);
        } else {
          stat.textContent = isDecimal ? current.toFixed(1) : Math.floor(current);
        }
      }, Math.max(stepTime, 20));
    });
  }

  // Trigger when stats section is visible
  const statsSection = document.querySelector('.stats-section');
  if (statsSection && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting && !started) {
        started = true;
        countUp();
      }
    }, { threshold: 0.3 });

    observer.observe(statsSection);
  }
}

/* ---------------- 14. Toast Notification Utility ---------------- */
function showToast(message, type = "success") {
  const container = document.getElementById('toastContainer');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = `toast ${type === 'error' ? 'toast-error' : ''}`;
  toast.innerHTML = `
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2">
      ${type === 'error' 
        ? '<circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line>' 
        : '<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline>'}
    </svg>
    <span>${message}</span>
  `;

  container.appendChild(toast);

  setTimeout(() => {
    toast.classList.add('toast-exit');
    setTimeout(() => {
      if (toast.parentNode) {
        toast.parentNode.removeChild(toast);
      }
    }, 300);
  }, 3500);
}
