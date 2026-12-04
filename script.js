document.addEventListener("DOMContentLoaded", () => {
  // 1. Kategori Filtreleme
  const buttons = document.querySelectorAll(".cat-btn");
  const cards = document.querySelectorAll(".card");

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const category = btn.dataset.filter;

      buttons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      cards.forEach((card) => {
        const matches = category === "all" || card.dataset.cat === category;
        card.style.display = matches ? "flex" : "none";
      });
    });
  });

  // 2. Harita Lightbox Özelliği
  const mapImage = document.getElementById("mapImage");
  const lightbox = document.getElementById("mapLightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const closeBtn = document.getElementById("closeLightbox");

  if (mapImage && lightbox && lightboxImg) {
    // Görsele tıklayınca aç
    mapImage.addEventListener("click", () => {
      lightboxImg.src = mapImage.src;
      lightboxImg.alt = mapImage.alt;
      lightbox.classList.add("open");
      lightbox.setAttribute("aria-hidden", "false");
    });

    const closeModal = () => {
      lightbox.classList.remove("open");
      lightbox.setAttribute("aria-hidden", "true");
    };

    // Kapat butonuna veya karanlık arka plana tıklayınca kapat
    closeBtn.addEventListener("click", closeModal);
    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) {
        closeModal();
      }
    });

    // ESC tuşuna basınca kapat
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && lightbox.classList.contains("open")) {
        closeModal();
      }
    });
  }
});