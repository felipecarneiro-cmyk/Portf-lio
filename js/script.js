      // Acervo de Projetos Artísticos dos Alunos
      const projects = [
        {
          title: "HTML Semântico - Criando um portal de notícias ",
          author: "Felipe S. Carneiro",
          category: "Tecnologia/Nóticias",
          image: "https://i.ibb.co/KjBg3PgX/Captura-de-tela-2026-08-20-103838.png",
          description:
            "Um pequeno projeto, sendo um Portal de Nóticias sobre IAs nos ultimos anos. \n Acesso ao site: https://felipecarneiro-cmyk.github.io/Portal-de-Not-cia/",
        },
        {
          title: "Entrega Final - Projeto Web (HTML + CSS)",
          author: "Felipe S. Carneiro",
          category: "Educação",
          image: "https://i.ibb.co/tMw5N65b/Captura-de-tela-2026-08-20-111334.png",
          description:
            "Um projeto de um site de educação e auxilia para os alunos do SESI. Tendo uma parceria com a tal empresa 'inexorável'com o o proprio SESI. \n Acesso ao site: https://felipecarneiro-cmyk.github.io/Site-Trabalho-Final/",
        },
        {
          title: "Diagramação de Revista",
          author: "Felipe S. Carneiro",
          category: "Atendimetos",
          image: "https://i.ibb.co/0ywTNt4P/image.png",
          description:
            "U mcardápio com referencia a pokémon, feito para caso aja um restaurante de pokémon interessado em um design de cardápio.",
        },
        {
          title: "Tênis esportivo",
          author: "Felipe S. Carneiro",
          category: "Vendas",
          image: "https://i.ibb.co/tM7T7sr5/image.png",
          description:
            "Desenvolvimento de uma página de vendas para um loja virtual.",
        },
        {
          title: "HTML: Elemento DIV + Projeto Agência de Turismo",
          author: "Felipe S. Carneiro",
          category: "Projeto Site de Agência de Turismo",
          image: "https://i.ibb.co/35kR9SrS/image.png",
          description:
            "Um site voltado para pessoas que querem marcar viagem. Ainda não estava bem desenvolvido.",
        },
        {
          title: "Diagramação de Revista - Pokémon",
          author: "Felipe S. Carneiro",
          category: "Direção de Arte",
          image: "https://i.ibb.co/v4pft01d/image.png",
          description:
            "O projeto é uma diagramação de revista, mas com o tema de pokémon. Foi muito utilizado arte própria.",
        },
        {
          title: "Diagramação de Revista - Módelo",
          author: "Felipe S. Carneiro",
          category: "Beleza",
          image: "https://i.ibb.co/Z1w3B3Rz/image.png",
          description:
            "Um projeto de diagramação de revista de módelo, uma das sequências de atividades.",
        },
        {
          title: "Diagramação de Revista - Carro",
          author: "Pietro Lobo",
          category: "Pintura Matte",
          image: "https://i.ibb.co/XZkMxkF7/image.png",
          description:
            "Uma atividade de diagramação de revista que foi feito pelo Pietro. Em que o principal foco é a tentativa de venda de carros com a atratividade com descontos.",
        },
      ];

      // Seletores do DOM
      const galleryGrid = document.getElementById("gallery-grid");
      const lightbox = document.getElementById("lightbox");
      const lightboxImg = document.getElementById("lightbox-img");
      const lightboxTag = document.getElementById("lightbox-tag");
      const lightboxTitle = document.getElementById("lightbox-title");
      const lightboxAuthor = document.getElementById("lightbox-author");
      const lightboxDescription = document.getElementById(
        "lightbox-description",
      );
      const lightboxCounter = document.getElementById("lightbox-counter");

      const closeBtn = document.getElementById("close-btn");
      const prevBtn = document.getElementById("prev-btn");
      const nextBtn = document.getElementById("next-btn");

      let currentIndex = 0;

      // Renderização dos Quadros na Galeria
      function renderGallery() {
        galleryGrid.innerHTML = "";
        projects.forEach((proj, index) => {
          const card = document.createElement("div");
          card.className = "project-card";
          card.innerHTML = `
                    <div class="thumbnail-container">
                        <img src="${proj.image}" alt="${proj.title}" class="project-thumbnail" loading="lazy">
                    </div>
                    <div class="card-details">
                        <span class="card-tag">${proj.category}</span>
                        <h3 class="card-title">${proj.title}</h3>
                        <p class="card-author">Por ${proj.author}</p>
                    </div>
                `;
          card.addEventListener("click", () => openLightbox(index));
          galleryGrid.appendChild(card);
        });
      }

      // Atualização do Modal com dados da obra
      function updateLightboxContent(index) {
        const proj = projects[index];
        lightboxImg.src = proj.image;
        lightboxImg.alt = proj.title;
        lightboxTag.textContent = proj.category;
        lightboxTitle.textContent = proj.title;
        lightboxAuthor.textContent = `Obra concebida por ${proj.author}`;
        lightboxDescription.textContent = proj.description;

        // Contador formatado com dois dígitos no estilo curadoria de arte (ex: "03 / 08")
        const currentFormatted = String(index + 1).padStart(2, "0");
        const totalFormatted = String(projects.length).padStart(2, "0");
        lightboxCounter.textContent = `${currentFormatted} / ${totalFormatted}`;
      }

      function openLightbox(index) {
        currentIndex = index;
        updateLightboxContent(currentIndex);
        lightbox.classList.add("active");
        lightbox.setAttribute("aria-hidden", "false");
      }

      function closeLightbox() {
        lightbox.classList.remove("active");
        lightbox.setAttribute("aria-hidden", "true");
      }

      function navigate(direction) {
        currentIndex += direction;
        if (currentIndex >= projects.length) currentIndex = 0;
        if (currentIndex < 0) currentIndex = projects.length - 1;
        updateLightboxContent(currentIndex);
      }

      // Listeners de Interação
      closeBtn.addEventListener("click", closeLightbox);
      prevBtn.addEventListener("click", () => navigate(-1));
      nextBtn.addEventListener("click", () => navigate(1));

      lightbox.addEventListener("click", (e) => {
        if (e.target === lightbox) closeLightbox();
      });

      document.addEventListener("keydown", (e) => {
        if (!lightbox.classList.contains("active")) return;
        if (e.key === "Escape") closeLightbox();
        if (e.key === "ArrowRight") navigate(1);
        if (e.key === "ArrowLeft") navigate(-1);
      });

      // Inicializa a galeria
      renderGallery();