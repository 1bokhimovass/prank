document.addEventListener("DOMContentLoaded", () => {
  // Rasmda ko'ringan mahsulotlar
  const techProducts = [
    {
      id: 1,
      name: "iPhone 15 Pro",
      price: "13 500 000",
      img: "https://images.unsplash.com/photo-1591337676887-a217a6970a8a?q=80&w=500",
    },
    {
      id: 2,
      name: "MacBook Air M2",
      price: "11 200 000",
      img: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?q=80&w=500",
    },
    {
      id: 3,
      name: "iPad Pro M2",
      price: "10 500 000",
      img: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?q=80&w=500",
    },
  ];

  const clothingProducts = [
    {
      id: 4,
      name: "Nike Sportswear",
      price: "950 000",
      img: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?q=80&w=500",
    },
    {
      id: 5,
      name: "Klassik Kostyum",
      price: "2 100 000",
      img: "https://images.unsplash.com/photo-1594932224456-bb98d839f042?q=80&w=500",
    },
  ];

  const techContainer = document.getElementById("tech-container");
  const clothContainer = document.getElementById("clothing-container");
  const cartCountLabel = document.getElementById("cart-count");
  let count = 0;

  function render(data, target) {
    target.innerHTML = data
      .map(
        (p) => `
            <div class="col-6 col-md-4 col-lg-4">
                <div class="product-card shadow-sm border-0 h-100">
                    <div class="img-container">
                        <span class="heart-btn"><i class="fa-solid fa-heart"></i></span>
                        <img src="${p.img}" alt="${p.name}">
                    </div>
                    <div class="text-center mt-3">
                        <h6 class="fw-bold mb-1">${p.name}</h6>
                        <p class="text-muted small mb-0">${p.price} so'm</p>
                        <button class="btn-add" onclick="startPrank(this)">+ Savatga</button>
                    </div>
                </div>
            </div>
        `
      )
      .join("");
  }

  // PRANKNI ISHLATISH
  window.startPrank = function (btn) {
    // Savat sonini oshirish
    count++;
    cartCountLabel.innerText = count;

    // Tugma holatini o'zgartirish
    btn.innerHTML = "Qo'shildi ✓";
    btn.style.backgroundColor = "#28a745";

    // 0.5 soniyadan keyin Prank Modalini chiqarish
    setTimeout(() => {
      const prankModal = new bootstrap.Modal(
        document.getElementById("prankModal")
      );
      prankModal.show();

      // Tugmani asl holiga qaytarish (modal yopilgandan keyin yoki birozdan so'ng)
      setTimeout(() => {
        btn.innerHTML = "+ Savatga";
        btn.style.backgroundColor = "#1a1a1a";
      }, 2000);
    }, 500);
  };

  render(techProducts, techContainer);
  render(clothingProducts, clothContainer);
});
