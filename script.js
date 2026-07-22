// Dynamic Navbar Scroll Effect
const navbar = document.querySelector('.navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Dynamic Year in Footer
document.getElementById('year').textContent = new Date().getFullYear();

// Mouse Move Parallax Effect for Background Blobs (Optimized)
let animationFrameId = null;
let currentX = 0;
let currentY = 0;

document.addEventListener('mousemove', (e) => {
    currentX = e.clientX;
    currentY = e.clientY;
    
    if (!animationFrameId) {
        animationFrameId = requestAnimationFrame(() => {
            const wraps = document.querySelectorAll('.parallax-wrap');
            const centerX = window.innerWidth / 2;
            const centerY = window.innerHeight / 2;
            
            wraps.forEach((wrap) => {
                const speed = parseFloat(wrap.getAttribute('data-speed'));
                const xOffset = (centerX - currentX) / speed;
                const yOffset = (centerY - currentY) / speed;
                
                wrap.style.transform = `translate(${xOffset}px, ${yOffset}px)`;
            });
            animationFrameId = null;
        });
    }
});

// Reveal Animation on Scroll
const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
};

const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

document.querySelectorAll('.glass-panel, .section-title, .hero-content').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'all 0.8s ease-out';
    observer.observe(el);
});

// Terminal Typing Effect
const terminalBody = document.getElementById('terminal-body');
if (terminalBody) {
    const lines = [
        { text: "> init --profile zealotch", isCommand: true },
        { text: "Loading system files...", delay: 600 },
        { text: "[OK] Core: Computer Science Student", delay: 900 },
        { text: "[OK] Modules: Python, Windows API, Automation", delay: 1400 },
        { text: "[OK] Current Task: Building cool utilities", delay: 1900 },
        { text: "> _", isCommand: true, delay: 2400 }
    ];

    let currentLine = 0;
    
    function renderTerminal() {
        terminalBody.innerHTML = '';
        for (let i = 0; i <= currentLine; i++) {
            const lineHtml = lines[i].isCommand 
                ? `<div class="terminal-line"><span class="terminal-command">${lines[i].text.replace('_', '<span class="cursor"></span>')}</span></div>`
                : `<div class="terminal-line"><span class="terminal-response">${lines[i].text}</span></div>`;
            terminalBody.innerHTML += lineHtml;
        }
        
        if (currentLine < lines.length - 1) {
            setTimeout(() => {
                currentLine++;
                renderTerminal();
            }, lines[currentLine + 1].delay - (lines[currentLine].delay || 0));
        }
    }
    
    setTimeout(renderTerminal, 600);
}

// Live Status Clock
const timeElement = document.getElementById('local-time');
if (timeElement) {
    setInterval(() => {
        const now = new Date();
        timeElement.textContent = now.toLocaleTimeString('en-US', { 
            hour12: false, 
            hour: '2-digit', 
            minute:'2-digit', 
            second:'2-digit' 
        }) + ' WIB';
    }, 1000);
}

// Scroll to Top Button
const scrollTopBtn = document.getElementById('scrollTopBtn');
window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
        scrollTopBtn.classList.add('show');
    } else {
        scrollTopBtn.classList.remove('show');
    }
});
scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

// Active Nav Link (Scroll Spy)
const sections = document.querySelectorAll('section');
const navItems = document.querySelectorAll('.nav-item');

window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        if (window.scrollY >= (sectionTop - 300)) {
            current = section.getAttribute('id');
        }
    });

    // Jika pengguna sudah scroll mentok sampai bawah
    if ((window.innerHeight + window.scrollY) >= document.body.offsetHeight - 50) {
        current = 'contact';
    }

    navItems.forEach(item => {
        item.classList.remove('active');
        if (item.getAttribute('href') === `#${current}`) {
            item.classList.add('active');
        }
    });
});

// Copy to Clipboard (Toast Notification)
const copyBtns = document.querySelectorAll('.copy-btn');
const toast = document.getElementById('toast');

copyBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
        const textToCopy = btn.getAttribute('data-copy');
        if (textToCopy) {
            navigator.clipboard.writeText(textToCopy).then(() => {
                toast.classList.add('show');
                setTimeout(() => {
                    toast.classList.remove('show');
                }, 3000);
            });
        }
    });
});
