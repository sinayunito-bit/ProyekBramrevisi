// 1. Inisialisasi AOS (Animate On Scroll)
AOS.init({
  duration: 1000, // durasi animasi dalam ms
  easing: "ease-in-out", // jenis easing
  once: true, // animasi hanya sekali saat scroll ke view
  mirror: false, // apakah animasi mundur saat scroll ke atas
});

// 2. GSAP Register ScrollTrigger plugin
gsap.registerPlugin(ScrollTrigger);
gsap.registerPlugin(ScrollToPlugin); // Pastikan ScrollToPlugin sudah dimuat di HTML

// 3. Navbar Responsif (Hamburger Menu)
const hamburger = document.querySelector(".hamburger-menu");
const mobileNav = document.querySelector(".mobile-nav");
const mobileNavLinks = document.querySelectorAll(".mobile-nav-links a");

hamburger.addEventListener("click", () => {
  mobileNav.classList.toggle("active");
  hamburger.classList.toggle("active"); // Opsional: animasi hamburger
});

// Tutup mobile nav saat link diklik
mobileNavLinks.forEach((link) => {
  link.addEventListener("click", () => {
    mobileNav.classList.remove("active");
    hamburger.classList.remove("active");
  });
});

// 4. Navbar Berubah Warna Saat Scroll (Desktop)
const header = document.getElementById("header");
window.addEventListener("scroll", () => {
  if (window.scrollY > 50) {
    header.classList.add("scrolled");
  } else {
    header.classList.remove("scrolled");
  }
});

// 5. Animasi Progress Bar Skill menggunakan GSAP ScrollTrigger
document.querySelectorAll(".skill-item").forEach((skillItem) => {
  const progressBar = skillItem.querySelector(".progress-bar");
  const progressValue = progressBar.dataset.progress;

  gsap.to(progressBar, {
    width: `${progressValue}%`,
    scrollTrigger: {
      trigger: skillItem,
      start: "top 80%",
      end: "bottom top",
      toggleActions: "play none none none",
      onEnter: () => {
        progressBar.querySelector("span").style.opacity = "1";
      },
    },
    duration: 1.5,
    ease: "power2.out",
    delay: 0.5,
  });
});

// 6. Filter Portfolio (versi: reset sempurna ketika kembali ke tab All)
const categoryBtns = document.querySelectorAll(".category-btn");
const portfolioItems = document.querySelectorAll(".portfolio-item");

// Pengaturan per kategori / proyek
const imageSizes = {
  all: { height: 250, scale: 1, objectFit: "cover" },
  iot: { height: 500, scale: 1, objectFit: "contain" },
  web: { height: 660, scale: 1, objectFit: "contain" },
  "landscape photography": { height: 450, scale: 1, objectFit: "contain" },
  "world photography": { height: 450, scale: 1, objectFit: "cover" },
  photography: { height: 0, scale: 1, objectFit: "contain" },
};

// ✅ Fungsi Reset ke Tampilan Awal (tab All)
function resetAllImages() {
  portfolioItems.forEach((item) => {
    const img = item.querySelector("img");
    if (img) {
      img.removeAttribute("style"); // hapus semua inline style
      img.style.width = "100%";
      img.style.height = "250px";
      img.style.objectFit = "cover";
      img.style.objectPosition = "center";
      img.style.borderRadius = "10px";
      img.style.transition = "all 0.3s ease";
      img.style.transform = "scale(1)";
    }
  });
}

categoryBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    categoryBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    const category = btn.dataset.category;

    // 🟦 Jika klik "All" → reset penuh
    if (category === "all") {
      portfolioItems.forEach((item) => (item.style.display = "block"));
      resetAllImages();
      AOS.refreshHard();
      return; // keluar dari fungsi agar tidak lanjut ke pengaturan lain
    }

    // 🔹 Untuk kategori lain
    portfolioItems.forEach((item) => {
      const img = item.querySelector("img");
      const title = item.querySelector("h3")?.textContent.toLowerCase() || "";

      if (category === "all" || item.dataset.category === category) {
        item.style.display = "block";

        if (img) {
          const config =
            imageSizes[title] || imageSizes[category] || imageSizes.all;
          img.style.height = `${config.height}px`;
          img.style.objectFit = config.objectFit;
          img.style.objectPosition = "center";
          img.style.transform = `scale(${config.scale})`;
          img.style.transition = "all 0.3s ease";
          img.style.width = "100%";
          img.style.borderRadius = "10px";
        }
      } else {
        item.style.display = "none";
      }
    });

    AOS.refreshHard();
  });
});

// 7. Smooth Scroll ke Section (GSAP)
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    const targetId = this.getAttribute("href");
    const targetElement = document.querySelector(targetId);

    // Pastikan elemen target ditemukan dan bukan hanya "#"
    if (targetId.length > 1 && targetElement) {
      e.preventDefault();
      gsap.to(window, {
        duration: 1.2,
        scrollTo: {
          y: targetElement.offsetTop - (header.offsetHeight + 10),
          autoKill: false,
        },
        ease: "power2.inOut",
      });
    }
  });
});

// 8. Klik area biru (overlay) → pindah ke kategori sesuai proyek
document.querySelectorAll(".portfolio-item .overlay").forEach((overlay) => {
  overlay.addEventListener("click", (e) => {
    e.preventDefault();

    const item = overlay.closest(".portfolio-item");
    const projectTitle =
      overlay.querySelector("h3")?.textContent.toLowerCase() || "";
    const portfolioSection = document.querySelector("#portfolio");
    let targetCategory = null;

    // Tentukan kategori berdasarkan judul proyek
    if (projectTitle.includes("skciot")) {
      targetCategory = "iot";
    } else if (projectTitle.includes("web portfolio")) {
      targetCategory = "web";
    } else if (
      projectTitle.includes("landscape photography") ||
      projectTitle.includes("world photography")
    ) {
      targetCategory = "photography";
    }

    if (targetCategory) {
      const targetBtn = document.querySelector(
        `.category-btn[data-category="${targetCategory}"]`
      );
      if (targetBtn && portfolioSection) {
        // Klik tombol kategori sesuai
        targetBtn.click();

        // Scroll halus ke atas section portfolio setelah filter aktif
        setTimeout(() => {
          gsap.to(window, {
            duration: 1.2,
            scrollTo: {
              y: portfolioSection.offsetTop - 60,
              autoKill: false,
            },
            ease: "power2.inOut",
          });
        }, 400);
      }
    }
  });
});
