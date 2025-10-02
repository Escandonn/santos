document.addEventListener("DOMContentLoaded", function () {
    const logo = document.querySelector('.santos-logo');
    const title = document.querySelector('.santos-title');
    title.textContent = ""; // Clear initial text

    // Hide elements initially
    logo.style.opacity = 0;
    logo.style.transform = "translateX(-100px)";
    title.style.opacity = 0;

    // Animate logo in from left
    setTimeout(() => {
        logo.style.transition = "all 1s cubic-bezier(.77,0,.18,1)";
        logo.style.opacity = 1;
        logo.style.transform = "translateX(0)";
    }, 300);

    // Animate title with typewriter effect after logo
    setTimeout(() => {
        title.style.opacity = 1;
        const text = "Santos FC";
        let i = 0;
        function typeWriter() {
            if (i < text.length) {
                title.textContent += text.charAt(i);
                i++;
                setTimeout(typeWriter, 120);
            }
        }
        typeWriter();
    }, 1400);

    // Efecto de brillo pulsante
    setInterval(() => {
        title.style.textShadow =
            "0 0 32px #fff700, 0 0 48px #ffe066, 2px 2px 0 #000, 0 0 12px #fff";
        title.style.color = "#fff700";
        setTimeout(() => {
            title.style.textShadow =
                "0 0 12px #fff700, 0 0 24px #ffe066, 2px 2px 0 #000, 0 0 8px #fff";
            title.style.color = "#ffe066";
        }, 500);
    }, 1200);
});