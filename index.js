// ----------------------
// 🔥 الوضع الليلي النهائي
// ----------------------

document.addEventListener("DOMContentLoaded", function () {

    const darkBtn = document.getElementById("darkModeBtn");

    // تشغيل الوضع المحفوظ عند فتح الصفحة
    if (localStorage.getItem("theme") === "dark") {
        document.body.classList.add("dark-mode");
        darkBtn.textContent = "☀️"; // لو الوضع الليلي شغال
    }

    // عند الضغط على زر الوضع الليلي
    darkBtn.addEventListener("click", () => {

        document.body.classList.toggle("dark-mode");

        if (document.body.classList.contains("dark-mode")) {
            localStorage.setItem("theme", "dark");
            darkBtn.textContent = "☀️"; // شمس يعني نوره
        } else {
            localStorage.setItem("theme", "light");
            darkBtn.textContent = "🌙"; // قمر الوضع الطبيعي
        }
    });
});