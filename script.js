
document.addEventListener('DOMContentLoaded', () => {
    // 1. Scroll Animation Observer
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    const animatedElements = document.querySelectorAll('.fade-in-up');
    animatedElements.forEach(el => observer.observe(el));

    // 2. Enhanced Navbar with Active Links & Smooth Scroll
    const header = document.querySelector('header');
    const navLinksElements = document.querySelectorAll('.nav-links a');
    const sections = document.querySelectorAll('section[id]');

    if (header) {
        window.addEventListener('scroll', () => {
            // Navbar scroll effect
            if (window.scrollY > 50) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }

            // Active link tracking
            let current = '';
            sections.forEach(section => {
                const sectionTop = section.offsetTop;
                if (window.scrollY >= (sectionTop - 200)) {
                    current = section.getAttribute('id');
                }
            });

            navLinksElements.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${current}`) {
                    link.classList.add('active');
                }
            });
        });

        // Smooth scroll for navigation links
        navLinksElements.forEach(link => {
            link.addEventListener('click', (e) => {
                const href = link.getAttribute('href');
                if (href && href.startsWith('#')) {
                    e.preventDefault();
                    const targetSection = document.querySelector(href);
                    if (targetSection) {
                        targetSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    }
                }
            });
        });
    }

    // 3. Mobile Menu Toggle
    const mobileMenuBtn = document.querySelector('#mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');

    if (mobileMenuBtn && navLinks) {
        mobileMenuBtn.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });
    }

    // 4. 3D Tilt Effect
    const tiltCards = document.querySelectorAll('.card, .tilt-card, .gallery-item');

    tiltCards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            // Calculate rotation (center is 0,0)
            const xPct = x / rect.width;
            const yPct = y / rect.height;

            const xRotation = (yPct - 0.5) * 20 * -1; // -10 to +10 degrees
            const yRotation = (xPct - 0.5) * 20;      // -10 to +10 degrees

            card.style.transform = `perspective(1000px) rotateX(${xRotation}deg) rotateY(${yRotation}deg) scale(1.05)`;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1)';
        });
    });

    // 5. Cinematic Intro Sequencing
    const cinematicIntro = document.getElementById('cinematic-intro');
    const scenes = document.querySelectorAll('.intro-scene');
    const skipBtn = document.getElementById('skip-intro');
    const enterBtn = document.getElementById('enter-site-btn');

    let currentScene = 0;
    const sceneDuration = 5000; // 5 seconds per scene

    function showScene(index) {
        scenes.forEach((scene, i) => {
            scene.classList.remove('active');
            if (i === index) {
                scene.classList.add('active');
            }
        });
    }

    function nextScene() {
        if (currentScene < scenes.length - 1) {
            currentScene++;
            showScene(currentScene);
            if (currentScene === scenes.length - 1) {
                skipBtn.style.opacity = '0';
                skipBtn.style.pointerEvents = 'none';
            }
        }
    }

    function finishIntro() {
        cinematicIntro.classList.add('exit');
        document.body.style.overflow = 'auto'; // Re-enable scrolling
        setTimeout(() => {
            cinematicIntro.style.display = 'none';
        }, 1000);
    }

    if (cinematicIntro) {
        document.body.style.overflow = 'hidden'; // Lock scrolling during intro
        showScene(0);

        const introInterval = setInterval(() => {
            if (currentScene < scenes.length - 1) {
                nextScene();
            } else {
                clearInterval(introInterval);
            }
        }, sceneDuration);

        skipBtn.addEventListener('click', finishIntro);
        enterBtn.addEventListener('click', finishIntro);
    }

    // 6. Project Visit Tour Logic
    const tourModal = document.getElementById('visit-tour-modal');
    const startTourBtn = document.getElementById('start-tour-btn');
    const closeTourBtn = document.getElementById('close-tour-modal');
    const endTourBtn = document.getElementById('end-tour-btn');
    const tourScenes = document.querySelectorAll('.tour-scene');
    const progressBar = document.getElementById('tour-progress-bar');

    let currentTourScene = 0;
    let tourInterval;
    const tourSceneDuration = 6000; // 6 seconds per scene

    function showTourScene(index) {
        tourScenes.forEach((scene, i) => {
            scene.classList.remove('active');
            if (i === index) {
                scene.classList.add('active');
            }
        });
        updateProgressBar(index);
    }

    function updateProgressBar(index) {
        const progress = ((index + 1) / tourScenes.length) * 100;
        progressBar.style.width = `${progress}%`;
    }

    function nextTourScene() {
        if (currentTourScene < tourScenes.length - 1) {
            currentTourScene++;
            showTourScene(currentTourScene);
        } else {
            clearInterval(tourInterval);
        }
    }

    function startTour() {
        tourModal.classList.add('active');
        document.body.style.overflow = 'hidden';
        currentTourScene = 0;
        showTourScene(0);

        tourInterval = setInterval(nextTourScene, tourSceneDuration);
    }

    function closeTour() {
        tourModal.classList.remove('active');
        document.body.style.overflow = 'auto';
        clearInterval(tourInterval);
    }

    if (startTourBtn) startTourBtn.addEventListener('click', startTour);
    if (closeTourBtn) closeTourBtn.addEventListener('click', closeTour);
    if (endTourBtn) endTourBtn.addEventListener('click', closeTour);

    // 7. Contact Form Logic (Auto-correction & Feedback)
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            // Auto-correction: Trim inputs
            const inputs = contactForm.querySelectorAll('input, textarea');
            inputs.forEach(input => {
                input.value = input.value.trim();
            });

            // Simulate submission
            const submitBtn = contactForm.querySelector('button[type="submit"]');
            const originalText = submitBtn.textContent;
            submitBtn.textContent = 'Sending...';
            submitBtn.disabled = true;

            setTimeout(() => {
                submitBtn.textContent = 'Message Sent!';
                submitBtn.style.background = '#22c55e';

                // Show success message
                let successMsg = contactForm.querySelector('.success-message');
                if (!successMsg) {
                    successMsg = document.createElement('div');
                    successMsg.className = 'success-message';
                    successMsg.textContent = 'Thank you! We will get back to you shortly.';
                    contactForm.appendChild(successMsg);
                }

                successMsg.style.display = 'block';
                setTimeout(() => successMsg.classList.add('visible'), 50);

                // Reset form after delay
                setTimeout(() => {
                    contactForm.reset();
                    submitBtn.textContent = originalText;
                    submitBtn.disabled = false;
                    submitBtn.style.background = '';
                    successMsg.classList.remove('visible');
                    setTimeout(() => successMsg.style.display = 'none', 500);
                }, 4000);
            }, 1500);
        });
    }

    // 8. Auto-update Copyright Year
    const yearElement = document.querySelector('.copyright-year');
    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }

    // 9. Case Study Modal
    const caseStudyModal = document.getElementById('case-study-modal');
    const closeCaseStudy = document.getElementById('close-case-study');
    const viewCaseStudyBtns = document.querySelectorAll('.view-case-study');

    const projectData = {
        1: {
            title: 'Apex Industrial Park',
            location: 'Verna, Goa',
            year: '2023',
            image: 'construction.png',
            description: 'A state-of-the-art industrial complex spanning 50 acres, featuring high-tensile steel framework designed for maximum load-bearing efficiency. This project sets new standards in industrial safety with advanced seismic resistance technology and sustainable design principles.',
            tools: ['AutoCAD', 'Revit', 'SAP2000', 'BIM 360', 'Structural Analysis'],
            outcome: 'Successfully delivered 6 months ahead of schedule with zero safety incidents. The facility now houses 15+ manufacturing units and has become a benchmark for industrial infrastructure in Goa.'
        },
        2: {
            title: 'Skyline Tower',
            location: 'Panaji, Goa',
            year: '2022',
            image: 'hero.png',
            description: 'An award-winning sustainable glass-facade corporate complex that maximizes natural light while reducing thermal gain by 40%. This 18-story tower represents the pinnacle of eco-friendly corporate architecture with LEED Platinum certification.',
            tools: ['Revit Architecture', 'EnergyPlus', 'Green Building Studio', 'Navisworks'],
            outcome: 'Achieved 40% reduction in energy consumption compared to conventional buildings. Won the "Best Sustainable Building" award at the Goa Architecture Summit 2023.'
        },
        3: {
            title: 'Goa Smart City Strategy',
            location: 'Goa State',
            year: '2024',
            image: 'team.png',
            description: 'Comprehensive end-to-end feasibility and execution roadmap for the Goa Smart City initiative. Our consulting team developed integrated traffic management and utility systems that are now operational across the state.',
            tools: ['GIS Mapping', 'IoT Integration', 'Traffic Simulation', 'Urban Planning Software'],
            outcome: 'Reduced traffic congestion by 25% in pilot zones. Integrated utility systems now serve 500,000+ residents with 99.8% uptime.'
        }
    };

    viewCaseStudyBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const projectItem = btn.closest('.project-item');
            const projectId = projectItem.getAttribute('data-project');
            const project = projectData[projectId];

            if (project) {
                document.getElementById('modal-project-title').textContent = project.title;
                document.getElementById('modal-project-location').innerHTML = `<i class="fa-solid fa-location-dot"></i> ${project.location}`;
                document.getElementById('modal-project-year').innerHTML = `<i class="fa-solid fa-calendar"></i> ${project.year}`;
                document.getElementById('modal-project-image').src = project.image;
                document.getElementById('modal-project-description').textContent = project.description;
                document.getElementById('modal-project-outcome').textContent = project.outcome;

                const toolsList = document.getElementById('modal-project-tools');
                toolsList.innerHTML = project.tools.map(tool => `<span class="tool-tag">${tool}</span>`).join('');

                caseStudyModal.classList.add('active');
                document.body.style.overflow = 'hidden';
            }
        });
    });

    if (closeCaseStudy) {
        closeCaseStudy.addEventListener('click', () => {
            caseStudyModal.classList.remove('active');
            document.body.style.overflow = 'auto';
        });
    }

    // Close modal on background click
    if (caseStudyModal) {
        caseStudyModal.addEventListener('click', (e) => {
            if (e.target === caseStudyModal) {
                caseStudyModal.classList.remove('active');
                document.body.style.overflow = 'auto';
            }
        });
    }
});
