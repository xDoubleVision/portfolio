document.addEventListener('DOMContentLoaded', function() {
    const bubbles = document.querySelectorAll('.bubble');
    
    bubbles.forEach(bubble => {
        bubble.addEventListener('click', function() {
            const target = this.getAttribute('data-target');
            const targetElement = document.querySelector(target);
            
            // add popping animation
            this.classList.add('popping');
            
            // create pop sound effect (visual feedback)
            createPopEffect(this);
            
            // nav after pop animation
            setTimeout(() => {
                if (targetElement) {
                    targetElement.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
                
                //regen the bubble after a delay
                setTimeout(() => {
                    this.classList.remove('popping');
                    this.classList.add('regenerating');
                    
                    // remove regenerating class after animation
                    setTimeout(() => {
                        this.classList.remove('regenerating');
                    }, 800);
                }, 1000);
                
            }, 300);
        });
        
        // add random movement
        addRandomMovement(bubble);
    });
    
    //function to create pop effect
    function createPopEffect(bubble) {
        const rect = bubble.getBoundingClientRect();
        const popEffect = document.createElement('div');
        popEffect.style.cssText = `
            position: fixed;
            left: ${rect.left + rect.width/2}px;
            top: ${rect.top + rect.height/2}px;
            width: 4px;
            height: 4px;
            background: #ff1461;
            border-radius: 50%;
            pointer-events: none;
            z-index: 9999;
            animation: popParticle 0.8s ease-out forwards;
        `;
        
        document.body.appendChild(popEffect);
        
        //create multiple pop particles
        for (let i = 0; i < 8; i++) {
            const particle = popEffect.cloneNode();
            const angle = (i / 8) * Math.PI * 2;
            const distance = 30 + Math.random() * 20;
            const x = Math.cos(angle) * distance;
            const y = Math.sin(angle) * distance;
            
            particle.style.animation = `popParticle 0.8s ease-out forwards`;
            particle.style.transform = `translate(${x}px, ${y}px)`;
            particle.style.animationDelay = `${i * 0.05}s`;
            document.body.appendChild(particle);
            
            setTimeout(() => particle.remove(), 1000);
        }
        
        setTimeout(() => popEffect.remove(), 1000);
    }
    
    // to add subtle random movement
    function addRandomMovement(bubble) {
        setInterval(() => {
            if (!bubble.classList.contains('popping')) {
                const currentTop = parseFloat(bubble.style.top) || parseFloat(getComputedStyle(bubble).top);
                const currentLeft = parseFloat(bubble.style.left) || parseFloat(getComputedStyle(bubble).left);
                
                const newTop = currentTop + (Math.random() - 0.5) * 20;
                const newLeft = currentLeft + (Math.random() - 0.5) * 20;
                
                // Keep within bounds
                const maxTop = window.innerHeight - 80;
                const maxLeft = window.innerWidth - 80;
                
                bubble.style.top = Math.max(0, Math.min(newTop, maxTop)) + 'px';
                bubble.style.left = Math.max(0, Math.min(newLeft, maxLeft)) + 'px';
            }
        }, 3000 + Math.random() * 2000); // Random interval between 3-5 seconds
    }
    
    // add CSS for pop particles
    const style = document.createElement('style');
    style.textContent = `
        @keyframes popParticle {
            0% {
                opacity: 1;
                transform: scale(1) translate(0, 0);
            }
            100% {
                opacity: 0;
                transform: scale(0.5) translate(var(--x, 0), var(--y, 0));
            }
        }
    `;
    document.head.appendChild(style);
});
// mobile menu toggle
document.addEventListener('DOMContentLoaded', function() {
    const mobileMenu = document.getElementById('mobile-menu');
    const navMenu = document.querySelector('.nav-menu');

    mobileMenu.addEventListener('click', function() {
        navMenu.classList.toggle('active');
    });

    // close mobile menu when clicking on a link
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', function() {
            navMenu.classList.remove('active');
        });
    });

    // smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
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
});