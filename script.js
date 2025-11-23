document.addEventListener('DOMContentLoaded', () => {
    const navbar = document.getElementById('main-nav');
    const burger = document.querySelector('.burger-menu');
    const navLinks = document.querySelector('.nav-links');
    
    // --- 1. Navigation Style Change on Scroll ---
    const scrollThreshold = 400; // Increased threshold for a delayed change

    function checkScroll() {
        if (window.scrollY >= scrollThreshold) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    }

    window.addEventListener('scroll', checkScroll);
    checkScroll();


    // --- 2. Smooth Scroll and Mobile Menu Toggle ---
    
    // Toggle mobile menu state
    burger.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        burger.classList.toggle('active'); // For burger 'X' animation
    });

    // Handle link clicks (Smooth Scroll + Close Menu)
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            
            // Get the target section ID from the data-anchor attribute
            const targetId = link.getAttribute('data-anchor');
            const targetElement = document.getElementById(targetId);

            if (targetElement) {
                // Smooth scroll to target
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
            }

            // Close mobile menu after clicking a link
            if (navLinks.classList.contains('active')) {
                navLinks.classList.remove('active');
                burger.classList.remove('active');
            }
        });
    });

});