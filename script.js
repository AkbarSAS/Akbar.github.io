/* -------------------------------------------------
   STARFIELD CANVAS (USED ON BOTH PAGES)
------------------------------------------------- */
const canvas = document.getElementById('star-canvas');
const ctx = canvas.getContext('2d');
let stars = [];

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
resizeCanvas();

window.addEventListener('resize', () => {
    resizeCanvas();
    initStars();
});

function initStars() {
    stars = [];
    const count = Math.floor((canvas.width * canvas.height) / 3500);

    for (let i = 0; i < count; i++) {
        stars.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            r: Math.random() * 1.5 + 0.3,
            alpha: Math.random(),
            speed: Math.random() * 0.008 + 0.002,
            dir: Math.random() > 0.5 ? 1 : -1
        });
    }
}
initStars();

function drawStars() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    for (const s of stars) {
        s.alpha += s.speed * s.dir;

        if (s.alpha >= 1 || s.alpha <= 0) {
            s.dir *= -1;
        }

        ctx.globalAlpha = Math.max(0, Math.min(1, s.alpha));
        ctx.fillStyle = "#ffffff";
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
    }

    requestAnimationFrame(drawStars);
}
drawStars();

/* -------------------------------------------------
   DRAG‑TO‑SCROLL (USED ON BOTH PAGES)
------------------------------------------------- */
const scrollWrap = document.querySelector('.hscroll-track-wrap');

if (scrollWrap) {
    let isDown = false;
    let startX = 0;
    let scrollLeft = 0;

    scrollWrap.style.cursor = "grab";

    scrollWrap.addEventListener('mousedown', e => {
        isDown = true;
        scrollWrap.style.cursor = "grabbing";
        startX = e.pageX;
        scrollLeft = scrollWrap.scrollLeft;
    });

    scrollWrap.addEventListener('mouseleave', () => {
        isDown = false;
        scrollWrap.style.cursor = "grab";
    });

    scrollWrap.addEventListener('mouseup', () => {
        isDown = false;
        scrollWrap.style.cursor = "grab";
    });

    scrollWrap.addEventListener('mousemove', e => {
        if (!isDown) return;
        e.preventDefault();
        const walk = (e.pageX - startX) * 1.4;
        scrollWrap.scrollLeft = scrollLeft - walk;
    });

    /* Keyboard accessibility */
    scrollWrap.addEventListener('keydown', e => {
        if (e.key === "ArrowRight") scrollWrap.scrollLeft += 80;
        if (e.key === "ArrowLeft") scrollWrap.scrollLeft -= 80;
    });
}
