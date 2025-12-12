// -------------------------
// وظائف النسخ
// -------------------------

function copyPhone() {
    const phone = "+218 9xx xxx xxx";
    navigator.clipboard.writeText(phone);
    alert("تم نسخ رقم الهاتف ✔️");
}

function copyEmail() { 
    navigator.clipboard.writeText("info@chocovelvet.com"); 
    alert("تم نسخ البريد الإلكتروني ✔️"); 
}

// -------------------------
// الوضع الليلي + حفظه
// -------------------------

window.addEventListener("DOMContentLoaded", function () {

    const darkBtn = document.getElementById("darkModeBtn");

    // تطبيق الوضع المحفوظ
    if (localStorage.getItem("theme") === "dark") {
        document.body.classList.add("dark-mode");
        darkBtn.textContent = "☀️";
    }

    // عند الضغط على الزر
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