// Blackout Client Website JavaScript

document.addEventListener('DOMContentLoaded', () => {
    initParticles();
    initCustomSelect();
    initEditionSelect();
    initDownloadButton();
    initSmoothScroll();
    initNavbarScroll();
});

// Particle Animation
function initParticles() {
    const particlesContainer = document.getElementById('particles');
    const particleCount = 50;

    for (let i = 0; i < particleCount; i++) {
        createParticle(particlesContainer);
    }
}

function createParticle(container) {
    const particle = document.createElement('div');
    particle.className = 'particle';

    particle.style.left = Math.random() * 100 + '%';
    particle.style.top = Math.random() * 100 + '%';
    particle.style.animationDelay = Math.random() * 15 + 's';
    particle.style.animationDuration = (Math.random() * 10 + 10) + 's';

    container.appendChild(particle);
}

// Custom Select Dropdown
function initCustomSelect() {
    const customSelect = document.getElementById('versionSelect');
    const trigger = customSelect.querySelector('.select-trigger');
    const options = customSelect.querySelectorAll('.option');
    const triggerText = trigger.querySelector('span');

    trigger.addEventListener('click', () => {
        customSelect.classList.toggle('open');
    });

    options.forEach(option => {
        option.addEventListener('click', () => {
            options.forEach(opt => opt.classList.remove('selected'));
            option.classList.add('selected');
            triggerText.textContent = option.textContent;
            customSelect.classList.remove('open');
            updateDownloadInfo();
        });
    });

    // Close dropdown when clicking outside
    document.addEventListener('click', (e) => {
        if (!customSelect.contains(e.target)) {
            customSelect.classList.remove('open');
        }
    });
}

// Edition Selection
function initEditionSelect() {
    const editionBtns = document.querySelectorAll('.edition-btn');

    editionBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            editionBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            updateDownloadInfo();
        });
    });

    // Client Type selection
    const typeOptions = document.querySelectorAll('input[name="clientType"]');
    typeOptions.forEach(option => {
        option.addEventListener('change', updateDownloadInfo);
    });
}

// Update Download Info
function updateDownloadInfo() {
    const selectedVersion = document.querySelector('.option.selected');
    const selectedEdition = document.querySelector('.edition-btn.active');
    const selectedType = document.querySelector('input[name="clientType"]:checked');

    const fileSize = document.getElementById('fileSize');
    const buildNumber = document.getElementById('buildNumber');

    // Update file size based on type
    if (selectedType && selectedType.value === 'lite') {
        fileSize.textContent = '~8.2 MB';
    } else {
        fileSize.textContent = '~12.4 MB';
    }

    // Random build number for effect
    buildNumber.textContent = '#' + (4500 + Math.floor(Math.random() * 100));
}

// Download Button
function initDownloadButton() {
    const downloadBtn = document.getElementById('downloadBtn');
    const modal = document.getElementById('downloadModal');
    const modalClose = document.getElementById('modalClose');
    const progressFill = document.getElementById('progressFill');
    const progressText = document.getElementById('progressText');
    const modalFileName = document.getElementById('modalFileName');
    const modalVersion = document.getElementById('modalVersion');
    const modalEdition = document.getElementById('modalEdition');

    downloadBtn.addEventListener('click', () => {
        const selectedVersion = document.querySelector('.option.selected');
        const selectedEdition = document.querySelector('.edition-btn.active');

        if (!selectedVersion) {
            alert('Please select a Minecraft version');
            return;
        }

        // Update modal info
        modalFileName.textContent = 'Blackout-v4.2.1.zip';
        modalVersion.textContent = selectedVersion.textContent;
        modalEdition.textContent = selectedEdition.textContent.trim();

        // Show modal
        modal.classList.add('active');

        // Simulate download progress
        let progress = 0;
        const progressSteps = [
            { progress: 10, text: 'Connecting to server...' },
            { progress: 25, text: 'Verifying license...' },
            { progress: 45, text: 'Preparing files...' },
            { progress: 70, text: 'Downloading...' },
            { progress: 90, text: 'Finalizing...' },
            { progress: 100, text: 'Download complete!' }
        ];

        let stepIndex = 0;

        const interval = setInterval(() => {
            if (stepIndex < progressSteps.length) {
                const step = progressSteps[stepIndex];
                progressFill.style.width = step.progress + '%';
                progressText.textContent = step.text;
                stepIndex++;
            } else {
                clearInterval(interval);

                // Trigger actual download after animation
                setTimeout(() => {
                    triggerDownload();
                    modal.classList.remove('active');
                    resetProgress();
                }, 500);
            }
        }, 600);
    });

    // Close modal
    modalClose.addEventListener('click', () => {
        modal.classList.add('active');
        resetProgress();
    });

    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.classList.remove('active');
            resetProgress();
        }
    });

    function resetProgress() {
        progressFill.style.width = '0%';
        progressText.textContent = 'Initializing...';
    }
}

// Trigger the actual file download
// All versions download the same file: Blackout.zip
function triggerDownload() {
    const link = document.createElement('a');
    link.href = 'Blackout.zip'; // Same file for all versions
    link.download = 'Blackout.zip';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}

// Smooth Scroll
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Get Started button
    const ctaBtn = document.querySelector('.nav-cta');
    if (ctaBtn) {
        ctaBtn.addEventListener('click', () => {
            document.querySelector('#download').scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        });
    }
}

// Navbar scroll effect
function initNavbarScroll() {
    const navbar = document.querySelector('.navbar');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.background = 'rgba(10, 10, 15, 0.95)';
            navbar.style.boxShadow = '0 4px 30px rgba(0, 0, 0, 0.3)';
        } else {
            navbar.style.background = 'rgba(10, 10, 15, 0.8)';
            navbar.style.boxShadow = 'none';
        }
    });
}

// Module hover animation in preview
document.querySelectorAll('.module').forEach(module => {
    module.addEventListener('mouseenter', () => {
        if (!module.classList.contains('active')) {
            module.style.borderColor = 'rgba(139, 92, 246, 0.5)';
        }
    });

    module.addEventListener('mouseleave', () => {
        if (!module.classList.contains('active')) {
            module.style.borderColor = '';
        }
    });
});
