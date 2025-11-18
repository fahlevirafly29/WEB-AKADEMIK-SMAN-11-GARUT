// LOGIN FUNCTION (MULTI-ROLE)
const loginForm = document.getElementById("formLogin");

if (loginForm) {

    loginForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const email = document.getElementById("emailLogin").value.trim();
        const password = document.getElementById("passwordLogin").value.trim();

        // Contoh Akun Login
        const users = [
            { email: "admin@sman11garut.sch.id", pass: "admin123", role: "admin" },
            { email: "guru@sman11garut.sch.id", pass: "guru123", role: "guru" },
            { email: "siswa@sman11garut.sch.id", pass: "siswa123", role: "siswa" },
            { email: "ortu@sman11garut.sch.id", pass: "ortu123", role: "ortu" }
        ];

        const foundUser = users.find(user => user.email === email && user.pass === password);

        if (!foundUser) {
            alert("Email atau password salah!");
            return;
        }

        alert("Login berhasil sebagai: " + foundUser.role.toUpperCase());

        localStorage.setItem("loggedInUser", foundUser.email);
        localStorage.setItem("role", foundUser.role);

        window.location.href = "dashboard.html";
    });
}

// REGISTER 
const registerForm = document.getElementById("formRegister");

if (registerForm) {
    registerForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const nama = document.getElementById("namaLengkap").value.trim();
        const email = document.getElementById("emailRegister").value.trim();
        const pass = document.getElementById("passwordRegister").value.trim();
        const confirm = document.getElementById("konfirmasiSandi").value.trim();

        if (nama === "" || email === "" || pass === "" || confirm === "") {
            alert("Semua data wajib diisi!");
            return;
        }

        if (pass !== confirm) {
            alert("Konfirmasi password tidak sesuai!");
            return;
        }

        alert("Registrasi berhasil! Silakan login.");
        window.location.href = "login.html";
    });
}

const allLinks = document.querySelectorAll('a[href^="#"]');

allLinks.forEach(link => {
    link.addEventListener("click", function (event) {
        const target = document.querySelector(this.getAttribute("href"));
        if (target) {
            event.preventDefault();
            target.scrollIntoView({ behavior: "smooth" });
        }
    });
});

const fadeElements = document.querySelectorAll(".fade-in");

function handleScrollAnimation() {
    fadeElements.forEach(el => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight - 80) {
            el.style.opacity = "1";
            el.style.transform = "translateY(0)";
        }
    });
}

window.addEventListener("scroll", handleScrollAnimation);
handleScrollAnimation();

// ROLE DASHBOARD
if (window.location.pathname.includes("dashboard.html")) {

    const role = localStorage.getItem("role");
    const nama = localStorage.getItem("loggedInUser");

    const welcomeText = document.getElementById("welcomeText");
    const menuList = document.getElementById("menuList");
    const roleContent = document.getElementById("roleContent");

    if (!role) {
        window.location.href = "login.html";
    }

    welcomeText.textContent = "Selamat Datang, "  + " " + role.toUpperCase() + "";

    // MENU ROLE
    const menus = {
        admin: ["Kelola Data Siswa", "Kelola Data Guru", "Kelola Kelas", "Laporan Sistem"],
        guru: ["Input Nilai", "Input Absensi", "Upload Materi", "Jadwal Mengajar"],
        siswa: ["Lihat Nilai", "Lihat Absensi", "Materi & Tugas", "Pengumuman"],
        ortu: ["Nilai Anak", "Absensi Anak", "Laporan Perkembangan", "Kontak Wali Kelas"]
    };

    menuList.innerHTML = menus[role]
    .map(item => `
        <li><a class="hover:text-red-600 cursor-pointer">${item}</a></li>
    `)
    .join("");


    // CARD KONTEN
    roleContent.innerHTML = menus[role]
        .map(item => `
            <div class="card bg-white p-6 rounded-lg shadow transition cursor-pointer">
                <h3 class="font-semibold text-gray-800 mb-2">${item}</h3>
                <p class="text-gray-600">Akses menu: ${item}</p>
            </div>
        `)
        .join("");

    // SIDEBAR 
    const sidebar = document.getElementById("sidebar");
    const overlay = document.getElementById("overlay");
    const toggleSidebar = document.getElementById("toggleSidebar");

    toggleSidebar.addEventListener("click", () => {
        sidebar.classList.add("active");
        overlay.classList.add("active");
    });

    overlay.addEventListener("click", () => {
        sidebar.classList.remove("active");
        overlay.classList.remove("active");
    });

    const cards = document.querySelectorAll(".card");
    cards.forEach(card => {
        card.addEventListener("mouseover", () => card.classList.add("card-hover"));
        card.addEventListener("mouseout", () => card.classList.remove("card-hover"));
        card.addEventListener("click", () => card.classList.toggle("card-active"));
    });

    // LOGOUT
    const logoutBtn = document.getElementById("logoutBtn");
    logoutBtn.addEventListener("click", () => {
        localStorage.clear();
        window.location.href = "login.html";
    });
}