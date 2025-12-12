// -------------------------
// تكبير الصور
// -------------------------
document.addEventListener("DOMContentLoaded", function () {

    const images = document.querySelectorAll(".product-img");

    images.forEach(img => {
        img.addEventListener("mouseenter", () => {
            img.style.transform = "scale(1.1)";
            img.style.transition = "0.3s";
        });

        img.addEventListener("mouseleave", () => {
            img.style.transform = "scale(1)";
        });
    });
});

// -------------------------
// الوضع الليلي + حفظه
// -------------------------
document.addEventListener("DOMContentLoaded", function () {

    const darkBtn = document.getElementById("darkModeBtn");

    // تطبيق الوضع الليلي المحفوظ
    if (localStorage.getItem("theme") === "dark") {
        document.body.classList.add("dark-mode");
        darkBtn.textContent = "☀️";
    }

    // عند الضغط على زر الوضع الليلي
    darkBtn.addEventListener("click", () => {

        document.body.classList.toggle("dark-mode");

        if (document.body.classList.contains("dark-mode")) {
            localStorage.setItem("theme", "dark");
            darkBtn.textContent = "☀️";
        } else {
            localStorage.setItem("theme", "light");
            darkBtn.textContent = "🌙";
        }
    });

});