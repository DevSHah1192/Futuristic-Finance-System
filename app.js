document.addEventListener("DOMContentLoaded", () => {

    // Smooth Intro
    gsap.from(".card", {
        y: 50,
        opacity: 0,
        duration: 1,
        stagger: 0.2,
        ease: "power3.out"
    });

    gsap.from(".title", {
        scale: 0.8,
        opacity: 0,
        duration: 1
    });

    // Counter animation
    document.querySelectorAll(".counter").forEach(el => {
        const value = parseInt(el.innerText.replace("₹","")) || 0;

        gsap.fromTo(el, 
            { innerText: 0 },
            {
                innerText: value,
                duration: 2,
                snap: { innerText: 1 },
                onUpdate: function () {
                    el.innerText = "₹ " + Math.floor(el.innerText);
                }
            }
        );
    });

    // Analyze Button Glow
    const analyzeBtn = document.getElementById("analyzeBtn");

    analyzeBtn.addEventListener("mouseenter", () => {
        gsap.to(analyzeBtn, { scale: 1.1, duration: 0.3 });
    });

    analyzeBtn.addEventListener("mouseleave", () => {
        gsap.to(analyzeBtn, { scale: 1, duration: 0.3 });
    });

    analyzeBtn.addEventListener("click", () => {
        createCharts();
    });

});


function createCharts() {

    const labels = Object.keys(categoryData);
    const values = Object.values(categoryData);

    if (labels.length === 0) return;

    new Chart(document.getElementById("barChart"), {
        type: "bar",
        data: { labels: labels, datasets: [{ label: "Expenses", data: values }] }
    });

    new Chart(document.getElementById("lineChart"), {
        type: "line",
        data: { labels: labels, datasets: [{ label: "Trend", data: values }] }
    });

    new Chart(document.getElementById("pieChart"), {
        type: "pie",
        data: { labels: labels, datasets: [{ data: values }] }
    });

    gsap.from("canvas", {
        scale: 0.8,
        opacity: 0,
        duration: 1,
        stagger: 0.2
    });
}
