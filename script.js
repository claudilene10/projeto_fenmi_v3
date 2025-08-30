
    // function buscarServicos() {
    //   const termo = document.getElementById("searchInput").value.toLowerCase();
    //   const categorias = document.querySelectorAll(".category");

    //   categorias.forEach(cat => {
    //     if (cat.textContent.toLowerCase().includes(termo)) {
    //       cat.style.display = "block";
    //     } else {
    //       cat.style.display = "none";
    //     }

        
    //   });
    // }
  
   
  const prevBtn = document.querySelector('.carousel-btn.prev');
  const nextBtn = document.querySelector('.carousel-btn.next');
  const serviceGrid = document.querySelector('.service-grid');

  // Define quanto vai deslizar por vez
  const cardWidth = 220; // largura do card + gap (ajusta se mudar no CSS)

  nextBtn.addEventListener('click', () => {
    serviceGrid.scrollBy({ left: cardWidth, behavior: 'smooth' });
  });

  prevBtn.addEventListener('click', () => {
    serviceGrid.scrollBy({ left: -cardWidth, behavior: 'smooth' });
  });

  // 🔄 Auto slide opcional (ativa se quiser)
  // setInterval(() => {
  //   serviceGrid.scrollBy({ left: cardWidth, behavior: 'smooth' });
  // }, 3000);
