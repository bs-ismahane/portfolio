document.addEventListener('DOMContentLoaded', () => {
    // 1. Current Year for Footer
    document.getElementById('year').textContent = new Date().getFullYear();

    const themeToggle = document.getElementById('themeToggle');
    const themeIcon = document.getElementById('themeIcon');
    const htmlElement = document.documentElement;
    const currentTheme = localStorage.getItem('portfolio-theme') || 'dark';

    // Set initial theme
    htmlElement.setAttribute('data-theme', currentTheme);
    themeIcon.className = currentTheme === 'dark' ? 'ph ph-moon theme-icon' : 'ph ph-sun theme-icon';

    themeToggle.addEventListener('click', () => {
        const newTheme = htmlElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
        htmlElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('portfolio-theme', newTheme);
        themeIcon.className = newTheme === 'dark' ? 'ph ph-moon theme-icon' : 'ph ph-sun theme-icon';
    });

    // 3. Navbar Scroll and Mobile Menu
    const navbar = document.getElementById('navbar');
    const mobileToggle = document.getElementById('mobileToggle');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-links a');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    mobileToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        // Toggle mobile icon between list and x
        const icon = mobileToggle.querySelector('i');
        if (navMenu.classList.contains('active')) {
            icon.classList.remove('ph-list');
            icon.classList.add('ph-x');
        } else {
            icon.classList.remove('ph-x');
            icon.classList.add('ph-list');
        }
    });

    // Close mobile menu when a link is clicked
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            const icon = mobileToggle.querySelector('i');
            icon.classList.remove('ph-x');
            icon.classList.add('ph-list');
        });
    });

    // 4. Projects Logic and Data
    const projects = [
        {
            title: "Artizone",
            image: "images/artizone.png",
            description: "App for booking local craftsmen. Two types of users: Client and Craftsman. Offers system and Chat system included.",
            tech: ["Node.js", "Firebase", "Flutter"],
            time: "2 months",
            lessons: "Learned multi-user roles, booking workflow, real-time chat integration",
            demo: "https://demo.artizone.com",
            extra: "Focused on UX for both clients and craftsmen",
            github: "#"
        },
        {
            title: "TabibBook",
            image: "images/tabibbook.png",
            description: "Website for booking doctors. Three types of users: Doctors, Patients, Admin. Includes patient record system and appointment booking.",
            tech: ["React", "Node.js", "Firebase", "CSS"],
            time: "3 months",
            lessons: "Learned multi-role authentication, patient data handling, booking workflow",
            demo: "https://demo.tabibbook.com",
            extra: "Focused on secure data management and UI for multiple user types",
            github: "#"
        },
        {
            title: "Tyssir",
            image: "images/tyssir.png",
            description: "Platform and app for booking Saudi visas. Users can track application status and manage bookings.",
            tech: ["React", "Node.js", "MySQL", "CSS"],
            time: "1 month",
            lessons: "Learned database integration and booking workflow",
            demo: "https://demo.tyssir.com",
            extra: "Focused on UX for booking process and status tracking",
            github: "#"
        },
        {
            title: "Streaming",
            image: "images/streaming.png",
            description: "Pending – Project under development. Cinematic, responsive user interface designed for a modern streaming platform.",
            tech: ["HTML", "CSS", "JS", "Bootstrap"],
            time: "TBD",
            lessons: "TBD",
            demo: "#",
            extra: "Waiting for full design and implementation",
            github: "#"
        }
    ];

    const projectsGrid = document.getElementById('projectsGrid');

    // Injecting project cards into HTML
    projects.forEach((project, index) => {
        const tagsHtml = project.tech.map(t => `<span class="tech-tag">${t}</span>`).join('');

        const cardHTML = `
            <div class="project-card reveal">
                <div class="project-image-container">
                    <img src="${project.image}" alt="${project.title}" class="project-image" />
                </div>
                <div class="project-content">
                    <h3 class="project-title">${project.title}</h3>
                    <p class="project-description">${project.description}</p>
                    <div class="project-tech">
                        ${tagsHtml}
                    </div>
                </div>
                <div class="project-actions">
                    <button class="btn btn-primary btn-small open-modal-btn" data-index="${index}">
                        <i class="ph ph-info btn-icon-left"></i> View Details
                    </button>
                    <a href="${project.github}" class="btn btn-secondary btn-small" aria-label="GitHub">
                        <i class="ph ph-github-logo btn-icon-left"></i> Code
                    </a>
                </div>
            </div>
        `;
        projectsGrid.insertAdjacentHTML('beforeend', cardHTML);
    });

    // Modal Logic
    const modalOverlay = document.getElementById('projectModal');
    const closeModalBtn = document.getElementById('closeModalBtn');

    // Open Modal
    document.querySelectorAll('.open-modal-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const index = e.currentTarget.getAttribute('data-index');
            const project = projects[index];

            document.getElementById('modalImage').src = project.image;
            document.getElementById('modalImage').alt = project.title;
            document.getElementById('modalTitle').textContent = project.title;
            document.getElementById('modalDescription').textContent = project.description;
            document.getElementById('modalTime').textContent = project.time;
            document.getElementById('modalFocus').textContent = project.extra;
            document.getElementById('modalLessons').textContent = project.lessons;
            document.getElementById('modalDemoLink').href = project.demo;

            document.getElementById('modalTech').innerHTML = project.tech.map(t => `<span class="tech-tag">${t}</span>`).join('');

            modalOverlay.style.display = 'flex';
            document.body.style.overflow = 'hidden';
        });
    });

    // Close Modal
    const closeModal = () => {
        modalOverlay.style.display = 'none';
        document.body.style.overflow = 'auto';
    };

    closeModalBtn.addEventListener('click', closeModal);
    modalOverlay.addEventListener('click', (e) => {
        if (e.target === modalOverlay) closeModal();
    });

    // 5. Scroll Reveal Configuration
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15,
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, observerOptions);

    setTimeout(() => {
        const revealElements = document.querySelectorAll('.reveal');
        revealElements.forEach((el) => observer.observe(el));
    }, 100);
});
