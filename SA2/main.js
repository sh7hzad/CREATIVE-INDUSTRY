/* PROJECT: Boxa Gym & Fitness - JavaScript */

document.addEventListener('DOMContentLoaded', () => {
    
    // --- 1. MOBILE MENU TOGGLE ---
    const mobileBtn = document.querySelector('.menu-toggle');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-menu a');

    if (mobileBtn && navMenu) {
        mobileBtn.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            mobileBtn.classList.toggle('open');
            
            if (navMenu.classList.contains('active')) {
                document.body.style.overflow = 'hidden';
            } else {
                document.body.style.overflow = 'initial';
            }
        });

        // Close menu when a link is clicked
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                mobileBtn.classList.remove('open');
                document.body.style.overflow = 'initial';
            });
        });
    }

    // --- 2. REVEAL ON SCROLL ---
    const observerOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                revealObserver.unobserve(entry.target); 
            }
        });
    }, observerOptions);

    document.querySelectorAll('.reveal').forEach(el => {
        revealObserver.observe(el);
    });

    // --- 3. MEMBERSHIP SELECTION LOGIC ---
    const signUpButtons = document.querySelectorAll('.signup-btn, .btn-join');

    signUpButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault(); 
            
            const card = e.target.closest('.tier-card, .price-card');
            const tierName = card ? card.querySelector('h2').innerText : "Membership";
            
            console.log(`Boxa Protocol: User initiated ${tierName} enrollment.`);
            
            const originalBorder = e.target.style.borderColor;
            e.target.style.background = '#d4af37'; // var(--gold-accent)
            e.target.style.color = '#000000';
            
            setTimeout(() => {
                e.target.style.background = 'transparent';
                e.target.style.color = '#d4af37';
                
                // Redirect to login or portal
                window.location.href = 'login.html';
            }, 400);
        });
    });

    // --- 4. SCROLLING FOR ANCHORS ---
    const smoothLinks = document.querySelectorAll('a[href^="#"]');
    smoothLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            if (targetId === "#") return; 

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                e.preventDefault();
                const headerOffset = 80;
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // --- 5. INITIALIZE AUTH ---
    initBoxaAuth();
});

const initBoxaAuth = () => {
    console.log("Boxa Shield: Authentication protocols active.");
};