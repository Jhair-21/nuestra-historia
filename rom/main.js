document.addEventListener('DOMContentLoaded', () => {

    /* 1. SEGUIMIENTO DEL CURSOR */
    const cursor = document.getElementById('cursor');
    document.addEventListener('mousemove', (e) => {
        cursor.style.left = e.clientX + 'px';
        cursor.style.top = e.clientY + 'px';
    });

    /* 2. REVELADO AL HACER SCROLL */
    const reveals = document.querySelectorAll('.reveal');
    const revealOnScroll = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, { threshold: 0.1 });
    
    reveals.forEach(el => revealOnScroll.observe(el));
    
    setTimeout(() => {
        document.querySelectorAll('.reveal').forEach(el => {
            const rect = el.getBoundingClientRect();
            if(rect.top < window.innerHeight) el.classList.add('active');
        });
    }, 100);

    /* 3. LÓGICA DEL SOBRE Y EFECTO MÁQUINA DE ESCRIBIR EXTREMO */
    const envelope = document.getElementById('envelope');
    const typeText = document.getElementById('typewriter-text');
    
    // El texto largo y rellenado
    const mensaje = "Quería aprovechar esta pequeña carta digital para decirte todo lo que a veces las palabras rápidas no alcanzan a expresar. Este primer mes ha sido un viaje increíble. Me encanta cómo tu terquedad siempre termina haciéndome reír, cómo tus mensajes iluminan mis mañanas desde que despierto, y cómo, poco a poco, te has ganado un espacio gigante e irremplazable en mi vida. No sé exactamente a dónde nos lleve todo esto en el futuro, pero estoy cien por ciento seguro de que me encanta el camino si lo recorro contigo. Gracias por ser tú, sin filtros, directa y con esa sonrisa que me desarma la rodilla, todo KIWBHDUKJBHJWKDHKI, te quiero sonsita y que vengan muchísimos más descubrimientos juntos.";
    
    let isOpened = false;

    envelope.addEventListener('click', () => {
        if (!isOpened) {
            envelope.classList.add('open');
            isOpened = true;
            
            setTimeout(() => {
                let i = 0;
                typeText.innerHTML = "";
                // Velocidad más rápida (25ms) porque hay mucho texto
                const typing = setInterval(() => {
                    if (i < mensaje.length) {
                        typeText.innerHTML += mensaje.charAt(i);
                        i++;
                        // Hace autoscroll si el texto es muy largo
                        typeText.parentElement.scrollTop = typeText.parentElement.scrollHeight;
                    } else {
                        clearInterval(typing);
                    }
                }, 25); 
            }, 1200); 
        }
    });

    /* 4. MODO CLARO / OSCURO */
    const themeToggle = document.getElementById('theme-toggle');
    themeToggle.addEventListener('click', () => {
        document.body.classList.toggle('light-mode');
        const icon = themeToggle.querySelector('i');
        if(document.body.classList.contains('light-mode')) {
            icon.classList.replace('fa-lightbulb', 'fa-moon');
        } else {
            icon.classList.replace('fa-moon', 'fa-lightbulb');
        }
    });

    /* 5. SISTEMA DE PARTÍCULAS INTERACTIVAS (CANVAS) */
    const canvas = document.getElementById('bg-canvas');
    const ctx = canvas.getContext('2d');
    let width, height, particles = [];

    const initCanvas = () => {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', initCanvas);
    initCanvas();

    class Particle {
        constructor() {
            this.x = Math.random() * width;
            this.y = Math.random() * height;
            this.size = Math.random() * 2.5 + 0.5;
            this.speedX = Math.random() * 1 - 0.5;
            this.speedY = Math.random() * 1 - 0.5;
        }
        update() {
            this.x += this.speedX;
            this.y += this.speedY;
            if (this.x > width) this.x = 0;
            if (this.x < 0) this.x = width;
            if (this.y > height) this.y = 0;
            if (this.y < 0) this.y = height;
        }
        draw() {
            ctx.fillStyle = 'rgba(255, 71, 87, 0.25)';
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fill();
        }
    }

    for (let i = 0; i < 100; i++) particles.push(new Particle());

    function animateParticles() {
        ctx.clearRect(0, 0, width, height);
        particles.forEach(p => {
            p.update();
            p.draw();
        });
        requestAnimationFrame(animateParticles);
    }
    animateParticles();

    /* 6. EFECTO CONFETI FINAL */
    const btnConfetti = document.getElementById('btn-confetti');
    btnConfetti.addEventListener('click', () => {
        for (let i = 0; i < 120; i++) {
            createConfetti(btnConfetti.getBoundingClientRect());
        }
        btnConfetti.innerText = "¡Gracias por tanto!";
        btnConfetti.style.background = "var(--primary)";
        btnConfetti.style.color = "#fff";
    });

    function createConfetti(rect) {
        const confetti = document.createElement('div');
        confetti.style.position = 'fixed';
        confetti.style.width = (Math.random() * 8 + 5) + 'px';
        confetti.style.height = (Math.random() * 8 + 5) + 'px';
        confetti.style.backgroundColor = ['#ff4757', '#2ed573', '#1e90ff', '#ffa502', '#ff6b81'][Math.floor(Math.random() * 5)];
        confetti.style.left = rect.left + (rect.width / 2) + 'px';
        confetti.style.top = rect.top + 'px';
        confetti.style.borderRadius = Math.random() > 0.5 ? '50%' : '2px';
        confetti.style.pointerEvents = 'none';
        confetti.style.zIndex = '9999';
        document.body.appendChild(confetti);

        const angle = Math.random() * Math.PI * 2;
        const velocity = 10 + Math.random() * 20;
        let dx = Math.cos(angle) * velocity;
        let dy = Math.sin(angle) * velocity - 15;
        let opacity = 1;
        let rot = 0;

        const fall = setInterval(() => {
            dx *= 0.95; 
            dy += 0.6;  
            rot += 5;
            
            let currentLeft = parseFloat(confetti.style.left);
            let currentTop = parseFloat(confetti.style.top);
            
            confetti.style.left = currentLeft + dx + 'px';
            confetti.style.top = currentTop + dy + 'px';
            confetti.style.transform = `rotate(${rot}deg)`;
            
            opacity -= 0.015;
            confetti.style.opacity = opacity;

            if (opacity <= 0 || currentTop > window.innerHeight) {
                clearInterval(fall);
                confetti.remove();
            }
        }, 20);
    }
});