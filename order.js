// ------------------------------------------------
// حساب السعر تلقائياً (مع سعر ثابت)
// ------------------------------------------------
const quantity = document.getElementById("quantity");
const totalBox = document.getElementById("totalBox");

function updateTotal() {
    const q = Number(quantity.value);
    const unit = 5; // السعر

    if (q > 0) {
        totalBox.textContent = "إجمالي السعر: " + (q * unit) + " د.ل";
    } else {
        totalBox.textContent = "";
    }
}

quantity.addEventListener("input", updateTotal);


// ------------------------------------------------
// الوضع الليلي (نسخة نهائية جاهــزة)
// ------------------------------------------------
document.addEventListener("DOMContentLoaded", function () {

    const btn = document.getElementById("darkModeBtn");

    // تشغيل الوضع المحفوظ
    if (localStorage.getItem("theme") === "dark") {
        document.body.classList.add("dark-mode");
        if (btn) btn.textContent = "☀️";
    }

    // عند الضغط على الزر
    if (btn) {
        btn.addEventListener("click", () => {
            document.body.classList.toggle("dark-mode");

            if (document.body.classList.contains("dark-mode")) {
                localStorage.setItem("theme", "dark");
                btn.textContent = "☀️"; // شمس = وضع ليلي فعال
            } else {
                localStorage.setItem("theme", "light");
                btn.textContent = "🌙"; // قمر = وضع عادي
            }
        });
    }
});