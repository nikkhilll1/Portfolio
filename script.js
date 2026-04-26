// script.js

document.addEventListener('DOMContentLoaded', () => {
    initSmoothScroll();
    initHeroAnimation();
    initWindowControls();
    initExperienceTabs();
    initContactForm();
    initBackToTop();
});

function initSmoothScroll() {
    document.querySelectorAll('nav a, .hero-actions a').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId && targetId.startsWith('#')) {
                e.preventDefault();
                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    targetElement.scrollIntoView({ behavior: 'smooth' });
                }
            }
        });
    });
}

function initHeroAnimation() {
    const promptElements = document.querySelectorAll('.prompt');
    promptElements.forEach((el, index) => {
        el.style.opacity = '0';
        setTimeout(() => {
            el.style.opacity = '1';
        }, 500 + (index * 800));
    });
}

function initWindowControls() {
    const windowControls = document.querySelectorAll('.control');
    windowControls.forEach(control => {
        control.addEventListener('click', function() {
            const win = this.closest('.window');
            if(this.classList.contains('close')) {
                win.style.opacity = '0.5';
                setTimeout(() => win.style.opacity = '1', 500);
            } else if (this.classList.contains('min')) {
                const body = win.querySelector('.window-body');
                if (body) {
                    body.style.display = body.style.display === 'none' ? 'block' : 'none';
                }
            }
        });
    });
}

function initExperienceTabs() {
    const expTabs = document.querySelectorAll('.exp-tab');
    const expPanels = document.querySelectorAll('.exp-panel');

    expTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            expTabs.forEach(t => t.classList.remove('active'));
            expPanels.forEach(p => {
                p.style.display = 'none';
                p.classList.remove('active');
            });

            tab.classList.add('active');
            const targetId = tab.getAttribute('data-target');
            const targetPanel = document.getElementById(targetId);
            
            if (targetPanel) {
                targetPanel.style.display = 'block';
                // Small delay to allow browser to register display:block before adding animation class
                setTimeout(() => {
                    targetPanel.classList.add('active');
                }, 10);
            }
        });
    });
}

function initContactForm() {
    const form = document.getElementById('contact-form');
    const statusMsg = document.getElementById('form-status');

    if (form) {
        form.addEventListener('submit', async (e) => {
            e.preventDefault();
            const data = new FormData(form);
            const btn = form.querySelector('button[type="submit"]');
            
            btn.textContent = '> SENDING...';
            btn.disabled = true;

            try {
                const response = await fetch(form.action, {
                    method: 'POST',
                    body: data,
                    headers: { 'Accept': 'application/json' }
                });

                if (response.ok) {
                    statusMsg.textContent = '> SUCCESS: Message received. I will get back to you shortly.';
                    statusMsg.style.color = 'var(--accent-color)';
                    statusMsg.style.display = 'block';
                    form.reset();
                } else {
                    statusMsg.textContent = '> ERROR: Could not send message. Please check formspree config.';
                    statusMsg.style.color = '#ef4444';
                    statusMsg.style.display = 'block';
                }
            } catch (error) {
                statusMsg.textContent = '> ERROR: Network issue. Please try again later.';
                statusMsg.style.color = '#ef4444';
                statusMsg.style.display = 'block';
            } finally {
                btn.textContent = '> SEND_MESSAGE';
                btn.disabled = false;
            }
        });
    }
}

function initBackToTop() {
    const btn = document.getElementById('back-to-top');
    if (btn) {
        btn.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }
}
