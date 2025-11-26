document.addEventListener('DOMContentLoaded', () => {
    // Navbar Scroll Effect
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // VR Palace Preview (Canvas Animation)
    initVRPreview();

    // Progress Tracker Simulation
    initProgressTracker();
});

function initVRPreview() {
    const canvas = document.getElementById('vr-hero-canvas');
    const ctx = canvas.getContext('2d');
    
    let width, height;
    
    function resize() {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
    }
    
    window.addEventListener('resize', resize);
    resize();

    // Simple 3D-like perspective lines to simulate a "Palace" corridor
    const lines = [];
    const numLines = 20;
    
    for (let i = 0; i < numLines; i++) {
        lines.push({
            z: i * (1000 / numLines),
            speed: 2
        });
    }

    function draw() {
        // Clear with a slight fade for trail effect? No, clean clear for VR look.
        ctx.fillStyle = '#000';
        ctx.fillRect(0, 0, width, height);

        // Draw "Palace" Grid
        const cx = width / 2;
        const cy = height / 2;
        
        ctx.strokeStyle = 'rgba(255, 215, 0, 0.3)'; // Gold lines
        ctx.lineWidth = 2;

        lines.forEach(line => {
            line.z -= line.speed;
            if (line.z <= 0) line.z = 1000;

            const scale = 500 / (500 + line.z); // Perspective scale
            const x = (width * 2) * scale; // Wide grid
            const y = (height * 2) * scale;
            
            // Draw a rectangle frame (simulating a hallway section)
            const w = width * scale;
            const h = height * scale;
            
            ctx.beginPath();
            ctx.rect(cx - w/2, cy - h/2, w, h);
            ctx.stroke();
        });

        // Draw radial lines from center
        ctx.beginPath();
        ctx.moveTo(0, 0); ctx.lineTo(cx, cy);
        ctx.moveTo(width, 0); ctx.lineTo(cx, cy);
        ctx.moveTo(0, height); ctx.lineTo(cx, cy);
        ctx.moveTo(width, height); ctx.lineTo(cx, cy);
        ctx.stroke();

        requestAnimationFrame(draw);
    }

    draw();
}

function initProgressTracker() {
    const palaceCountEl = document.getElementById('palace-count');
    const palaceBarEl = document.getElementById('palace-bar');
    const itemCountEl = document.getElementById('item-count');
    const itemBarEl = document.getElementById('item-bar');
    const totalMasteryEl = document.getElementById('total-mastery');
    const simulateBtn = document.getElementById('simulate-progress-btn');
    
    // Canvas for visualizer
    const canvas = document.getElementById('tracker-canvas');
    const ctx = canvas.getContext('2d');
    let particles = [];

    function resizeTracker() {
        // Get actual display size
        const rect = canvas.parentElement.getBoundingClientRect();
        canvas.width = rect.width;
        canvas.height = rect.height;
    }
    window.addEventListener('resize', resizeTracker);
    resizeTracker();

    let palaces = 3;
    let items = 42;
    let mastery = 15;

    function updateStats() {
        palaceCountEl.textContent = palaces;
        palaceBarEl.style.width = `${(palaces / 10) * 100}%`; // Goal: 10 palaces
        
        itemCountEl.textContent = items;
        itemBarEl.style.width = `${(items / 100) * 100}%`; // Goal: 100 items

        mastery = Math.min(100, Math.floor((palaces * 5) + (items * 0.5)));
        totalMasteryEl.textContent = `${mastery}%`;
        
        // Add particles
        for(let i=0; i<5; i++) {
            particles.push({
                x: canvas.width / 2,
                y: canvas.height / 2,
                vx: (Math.random() - 0.5) * 4,
                vy: (Math.random() - 0.5) * 4,
                life: 1,
                color: Math.random() > 0.5 ? '#FFD700' : '#7B1FA2'
            });
        }
    }

    // Animation loop for tracker visualizer
    function animateTracker() {
        ctx.fillStyle = 'rgba(245, 245, 245, 0.2)'; // Trail effect
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        particles.forEach((p, index) => {
            p.x += p.vx;
            p.y += p.vy;
            p.life -= 0.02;

            ctx.beginPath();
            ctx.arc(p.x, p.y, 4, 0, Math.PI * 2);
            ctx.fillStyle = p.color;
            ctx.globalAlpha = p.life;
            ctx.fill();
            ctx.globalAlpha = 1;

            if (p.life <= 0) particles.splice(index, 1);
        });

        // Draw central "Brain/Palace" node
        const cx = canvas.width / 2;
        const cy = canvas.height / 2;
        
        ctx.beginPath();
        ctx.arc(cx, cy, 20 + (mastery / 2), 0, Math.PI * 2);
        ctx.fillStyle = '#1976D2';
        ctx.fill();
        
        // Pulse effect
        ctx.beginPath();
        ctx.arc(cx, cy, 30 + (mastery / 2) + (Math.sin(Date.now() / 200) * 5), 0, Math.PI * 2);
        ctx.strokeStyle = '#1976D2';
        ctx.stroke();

        requestAnimationFrame(animateTracker);
    }

    animateTracker();
    updateStats(); // Initial state

    simulateBtn.addEventListener('click', () => {
        palaces += 1;
        items += Math.floor(Math.random() * 10) + 5;
        updateStats();
    });
}
