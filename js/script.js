
/* Lugares e eventos cadastrados */
const items = [
   {
        id: "orla",
        title: "Orla do Guaíba",
        meta: "Parque • Gratuito",
        category: "Parques",
        zone: "Zona Sul",
        price: "Gratuito",
        accessibility: ["Cadeirante", "Banheiro acessível", "Piso tátil"],
        image: "https://images.pexels.com/photos/38075637/pexels-photo-38075637.jpeg",
        alt: "Imagem ilustrativa da Orla do Guaíba",
        description: "Caminhe à beira do Guaíba, aproveite a vista e descubra um dos passeios mais queridos de Porto Alegre.",
        features: [
            "Passeio ao ar livre",
            "Ciclovia em trechos da orla",
            "Cadeirante",
            "Banheiro acessível",
            "Piso tátil",
            "Estacionamento nas proximidades"
        ],
        mapUrl: "https://www.google.com/maps/search/?api=1&query=Orla+do+Guaiba+Porto+Alegre",
        instagramUrl: "https://www.instagram.com/explore/tags/orladoguaiba/"
    },
    {
        id: "redencao",
        title: "Parque da Redenção",
        meta: "Parque • Gratuito",
        category: "Parques",
        zone: "Centro",
        price: "Gratuito",
        accessibility: ["Cadeirante", "Banheiro acessível"],
        image: "https://images.pexels.com/photos/31864751/pexels-photo-31864751.jpeg",
        alt: "Imagem ilustrativa de um parque arborizado",
        description: "Um dos parques mais tradicionais de Porto Alegre, ideal para caminhar, descansar e aproveitar atividades ao ar livre.",
        features: [
            "Áreas para caminhada e lazer",
            "Cadeirante",
            "Banheiro acessível"
        ],
        mapUrl: "https://www.google.com/maps/search/?api=1&query=Parque+da+Redencao+Porto+Alegre",
        instagramUrl: "https://www.instagram.com/explore/tags/parquedaredencao/"
    },
    {
        id: "gasometro",
        title: "Usina do Gasômetro",
        meta: "Cultura • Gratuito",
        category: "Cultura",
        zone: "Centro",
        price: "Gratuito",
        accessibility: ["Cadeirante", "Banheiro acessível"],
        image: "https://images.pexels.com/photos/38075636/pexels-photo-38075636.jpeg",
        alt: "Imagem ilustrativa da Usina do Gasômetro",
        description: "Um dos cartões-postais de Porto Alegre, conhecido pela paisagem do Guaíba e por sua programação cultural.",
        features: [
            "Espaço cultural",
            "Cadeirante",
            "Banheiro acessível"
        ],
        mapUrl: "https://www.google.com/maps/search/?api=1&query=Usina+do+Gasometro+Porto+Alegre",
        instagramUrl: "https://www.instagram.com/explore/tags/usinadogasometro/"
    },
    {
        id: "mercado",
        title: "Mercado Público",
        meta: "Gastronomia • Gratuito",
        category: "Gastronomia",
        zone: "Centro",
        price: "Gratuito",
        accessibility: ["Cadeirante", "Banheiro acessível"],
        image: "https://images.pexels.com/photos/32635586/pexels-photo-32635586.jpeg",
        alt: "Imagem ilustrativa de gastronomia",
        description: "Um dos pontos históricos mais conhecidos da cidade, com bancas, restaurantes e produtos tradicionais.",
        features: ["Cadeirante", "Banheiro acessível", "Comércio e gastronomia"],
        mapUrl: "https://www.google.com/maps/search/?api=1&query=Mercado+Publico+Porto+Alegre",
        instagramUrl: "https://www.instagram.com/explore/tags/mercadopublicodeportoalegre/"
    },
    {
        id: "casa-cultura",
        title: "Casa de Cultura Mario Quintana",
        meta: "Cultura • Gratuito",
        category: "Cultura",
        zone: "Centro",
        price: "Gratuito",
        accessibility: ["Cadeirante", "Elevador", "Libras"],
        image: "https://images.pexels.com/photos/38075636/pexels-photo-38075636.jpeg",
        alt: "Imagem ilustrativa de um espaço cultural",
        description: "Um centro cultural instalado no antigo Hotel Majestic, com exposições, cinema, teatro, música e oficinas.",
        features: ["Cadeirante", "Elevador", "Libras", "Exposições e atividades culturais"],
        mapUrl: "https://www.google.com/maps/search/?api=1&query=Casa+de+Cultura+Mario+Quintana+Porto+Alegre",
        instagramUrl: "https://www.instagram.com/ccmarioquintana/"
    },
    {
        id: "ibere-museu",
        title: "Museu Iberê Camargo",
        meta: "Cultura • Pago",
        category: "Cultura",
        zone: "Zona Sul",
        price: "Pago",
        accessibility: ["Cadeirante", "Elevador", "Banheiro acessível"],
        image: "https://images.pexels.com/photos/38075636/pexels-photo-38075636.jpeg",
        alt: "Imagem ilustrativa de um museu",
        description: "Um espaço dedicado à arte e à obra de Iberê Camargo, com exposições em um edifício de arquitetura marcante.",
        features: ["Cadeirante", "Elevador", "Banheiro acessível", "Exposições de arte"],
        mapUrl: "https://www.google.com/maps/search/?api=1&query=Museu+Ibere+Camargo+Porto+Alegre",
        instagramUrl: "https://www.instagram.com/explore/tags/fundacaoiberecamargo/"
    },
    {
        id: "germania",
        title: "Parque Germânia",
        meta: "Parque • Gratuito",
        category: "Parques",
        zone: "Zona Norte",
        price: "Gratuito",
        accessibility: ["Cadeirante", "Banheiro acessível"],
        image: "https://images.pexels.com/photos/31864751/pexels-photo-31864751.jpeg",
        alt: "Imagem ilustrativa de um parque",
        description: "Uma área verde para caminhadas, descanso e atividades ao ar livre na Zona Norte da cidade.",
        features: ["Cadeirante", "Banheiro acessível", "Áreas de lazer"],
        mapUrl: "https://www.google.com/maps/search/?api=1&query=Parque+Germania+Porto+Alegre",
        instagramUrl: "https://www.instagram.com/explore/tags/parquegermania/"
    },
    {
        id: "orla-gasometro",
        title: "Orla do Gasômetro",
        meta: "Parque • Gratuito",
        category: "Parques",
        zone: "Centro",
        price: "Gratuito",
        accessibility: ["Cadeirante", "Piso tátil"],
        image: "https://images.pexels.com/photos/38075637/pexels-photo-38075637.jpeg",
        alt: "Imagem ilustrativa da orla de Porto Alegre",
        description: "Trecho da orla próximo à Usina do Gasômetro, conhecido pela vista do Guaíba e pelo pôr do sol.",
        features: ["Cadeirante", "Piso tátil", "Passeio ao ar livre"],
        mapUrl: "https://www.google.com/maps/search/?api=1&query=Orla+do+Gasometro+Porto+Alegre",
        instagramUrl: "https://www.instagram.com/explore/tags/orladogasometro/"
    },
    {
        id: "arena",
        title: "Arena do Grêmio",
        meta: "Esporte • Pago",
        category: "Esportes",
        zone: "Zona Norte",
        price: "Pago",
        accessibility: ["Cadeirante", "Elevador", "Banheiro acessível"],
        image: "https://images.pexels.com/photos/38075636/pexels-photo-38075636.jpeg",
        alt: "Imagem ilustrativa de um estádio",
        description: "Estádio localizado na Zona Norte de Porto Alegre, palco de partidas e eventos esportivos.",
        features: ["Cadeirante", "Elevador", "Banheiro acessível", "Eventos esportivos"],
        mapUrl: "https://www.google.com/maps/search/?api=1&query=Arena+do+Gremio+Porto+Alegre",
        instagramUrl: "https://www.instagram.com/explore/tags/arenadogremio/"
    },
    {
        id: "beira-rio",
        title: "Estádio Beira-Rio",
        meta: "Esporte • Pago",
        category: "Esportes",
        zone: "Zona Sul",
        price: "Pago",
        accessibility: ["Cadeirante", "Elevador", "Banheiro acessível"],
        image: "https://images.pexels.com/photos/38075636/pexels-photo-38075636.jpeg",
        alt: "Imagem ilustrativa de um estádio",
        description: "Um dos principais estádios da cidade, conhecido por receber jogos e eventos esportivos.",
        features: ["Cadeirante", "Elevador", "Banheiro acessível", "Eventos esportivos"],
        mapUrl: "https://www.google.com/maps/search/?api=1&query=Estadio+Beira+Rio+Porto+Alegre",
        instagramUrl: "https://www.instagram.com/explore/tags/estadiobeirario/"
    },
    {
        id: "feira-bom-fim",
        title: "Feira do Bom Fim",
        meta: "Gastronomia • Gratuito",
        category: "Gastronomia",
        zone: "Centro",
        price: "Gratuito",
        accessibility: ["Cadeirante"],
        image: "https://images.pexels.com/photos/32635586/pexels-photo-32635586.jpeg",
        alt: "Imagem ilustrativa de uma feira",
        description: "Uma opção para passear e conhecer produtos, comidas e o movimento da região do Bom Fim.",
        features: ["Cadeirante", "Feira ao ar livre", "Gastronomia"],
        mapUrl: "https://www.google.com/maps/search/?api=1&query=Feira+Bom+Fim+Porto+Alegre",
        instagramUrl: "https://www.instagram.com/explore/tags/feiradobomfim/"
    },
    {
        id: "jardim-botanico",
        title: "Jardim Botânico",
        meta: "Parque • Pago",
        category: "Parques",
        zone: "Zona Leste",
        price: "Pago",
        accessibility: ["Cadeirante", "Banheiro acessível"],
        image: "https://images.pexels.com/photos/31864751/pexels-photo-31864751.jpeg",
        alt: "Imagem ilustrativa de um jardim",
        description: "Um espaço de preservação da natureza, com coleções de plantas e áreas verdes para conhecer.",
        features: ["Cadeirante", "Banheiro acessível", "Contato com a natureza"],
        mapUrl: "https://www.google.com/maps/search/?api=1&query=Jardim+Botanico+Porto+Alegre",
        instagramUrl: "https://www.instagram.com/explore/tags/jardimbotanicopoa/"
    },
    {
        id: "marinha",
        title: "Parque Marinha do Brasil",
        meta: "Esporte • Gratuito",
        category: "Esportes",
        zone: "Zona Sul",
        price: "Gratuito",
        accessibility: ["Cadeirante", "Banheiro acessível"],
        image: "https://images.pexels.com/photos/31864751/pexels-photo-31864751.jpeg",
        alt: "Imagem ilustrativa de uma área verde",
        description: "Parque com espaços para caminhadas, esportes e lazer ao ar livre, próximo à região da orla.",
        features: ["Cadeirante", "Banheiro acessível", "Áreas para esportes"],
        mapUrl: "https://www.google.com/maps/search/?api=1&query=Parque+Marinha+do+Brasil+Porto+Alegre",
        instagramUrl: "https://www.instagram.com/explore/tags/parquemarinhadobrasil/"
    },
    {
        id: "cais",
        title: "Cais Embarcadero",
        meta: "Gastronomia • Gratuito",
        category: "Gastronomia",
        zone: "Centro",
        price: "Gratuito",
        accessibility: ["Cadeirante", "Banheiro acessível"],
        image: "https://images.pexels.com/photos/32635586/pexels-photo-32635586.jpeg",
        alt: "Imagem ilustrativa de um espaço gastronômico",
        description: "Complexo à beira do Guaíba que reúne gastronomia, lazer e opções de entretenimento.",
        features: ["Cadeirante", "Banheiro acessível", "Restaurantes e lazer"],
        mapUrl: "https://www.google.com/maps/search/?api=1&query=Cais+Embarcadero+Porto+Alegre",
        instagramUrl: "https://www.instagram.com/explore/tags/caisembarcadero/"
    },
    {
        id: "fundacao-ibere",
        title: "Fundação Iberê / Pôr do Sol",
        meta: "Cultura • Gratuito",
        category: "Cultura",
        zone: "Zona Sul",
        price: "Gratuito",
        accessibility: ["Cadeirante"],
        image: "https://images.pexels.com/photos/38075637/pexels-photo-38075637.jpeg",
        alt: "Imagem ilustrativa do pôr do sol no Guaíba",
        description: "Uma opção para apreciar a paisagem do Guaíba na região da Fundação Iberê Camargo.",
        features: ["Cadeirante", "Passeio ao ar livre", "Vista para o Guaíba"],
        mapUrl: "https://www.google.com/maps/search/?api=1&query=Fundacao+Ibere+Camargo+Porto+Alegre",
        instagramUrl: "https://www.instagram.com/explore/tags/fundacaoiberecamargo/"
    }
];

/* Configurações iniciais */
let records;

try {
    records = JSON.parse(localStorage.getItem("poa-favorites") || "[]");

    if (!Array.isArray(records)) {
        records = [];
    }
} catch {
    records = [];
}

let currentSlide = 0;
const featuredSlides = ["orla", "gasometro", "redencao", "gastronomia"];
let currentDetail = null;
let map = null;

const $ = id => document.getElementById(id);


/* Ícones e notificações */
function icons() {
    lucide.createIcons();
}

function notify(msg) {
    $("status").textContent = msg;
    $("detail-status").textContent = msg;
}

function isFree(item) {
    return item.meta.toLowerCase().includes("gratuito") ||
        item.features.some(feature => feature.toLowerCase() === "gratuito");
}

function isAccessible(item) {
    return item.accessibility === true ||
        (Array.isArray(item.accessibility) && item.accessibility.length > 0) ||
        item.features.some(feature =>
            feature.toLowerCase() === "acesso facilitado"
        );
}


/* Sistema de favoritos */
function saved(id) {
    return records.includes(id);
}

function refreshHearts() {
    document.querySelectorAll("[data-favorite]").forEach(b => {
        const isSaved = saved(b.dataset.favorite);

        b.classList.toggle("saved", isSaved);

        b.setAttribute(
            "aria-label",
            (isSaved ? "Remover dos favoritos: " : "Salvar nos favoritos: ") +
            (items.find(x => x.id === b.dataset.favorite)?.title || "item")
        );
    });

    if (currentDetail) {
        $("detail-favorite").classList.toggle("saved", saved(currentDetail));

        $("detail-favorite").setAttribute(
            "aria-label",
            (saved(currentDetail) ? "Remover dos favoritos: " : "Salvar nos favoritos: ") +
            items.find(x => x.id === currentDetail).title
        );
    }
}

function toggleFavorite(id) {
    const exists = records.includes(id);

    records = exists
        ? records.filter(x => x !== id)
        : [...records, id];

    localStorage.setItem("poa-favorites", JSON.stringify(records));

    notify(exists ? "Removido dos favoritos." : "Salvo nos favoritos.");

    refreshHearts();
    renderFavorites();
}


/* Criação dos cards */
function card(item) {
    let el = document.createElement("article");

    el.className = "result-card";

    const categoryNames = {
        "Parques": "Ao ar livre",
        "Esportes": "Ao ar livre",
        "Shows": "Cultura",
        "Comida": "Gastronomia"
    };

    const categoryIcons = {
        "Parques": "trees",
        "Esportes": "bike",
        "Shows": "landmark",
        "Comida": "utensils"
    };

    const free = isFree(item);
    const hasAccessibility = isAccessible(item);

    const accessibilityText = hasAccessibility
        ? "Acesso facilitado"
        : "Acessibilidade a confirmar";

    el.innerHTML = `
        <div class="result-image">
            <img
                src="${item.image}"
                alt="${item.alt}"
                loading="lazy"
            >

            <span class="result-category">
                <i data-lucide="${categoryIcons[item.category] || "map-pin"}"></i>
                ${categoryNames[item.category] || item.category}
            </span>
        </div>

        <div class="result-content">

            <h3>${item.title}</h3>

            <p class="result-description">
                ${item.description}
            </p>

            <div class="result-info">
                <span>
                    <i data-lucide="${categoryIcons[item.category] || "info"}"></i>
                    ${item.meta}
                </span>

                ${free ? `
                    <span>
                        <i data-lucide="ticket"></i>
                        Gratuito
                    </span>
                ` : ""}
            </div>

            <div class="result-bottom">
                <span class="accessibility-info ${hasAccessibility ? "confirmed" : ""}">
                    <i data-lucide="accessibility"></i>
                    ${accessibilityText}
                </span>

                <button
                    class="result-details"
                    aria-label="Ver detalhes de ${item.title}"
                >
                    Ver detalhes
                    <i data-lucide="arrow-right"></i>
                </button>
            </div>

        </div>
    `;

    el.querySelector(".result-details").onclick = () => {
        openDetail(item.id);
    };

    return el;
}

function renderList(container, list) {
    container.replaceChildren();

    if (!list.length) {
        container.innerHTML = `
            <p class="empty">
                Nenhum resultado por aqui. Experimente outra busca ou categoria.
            </p>
        `;

        return;
    }

    list.forEach(x => container.appendChild(card(x)));

    icons();
}

function renderFavorites() {
    let list = items.filter(x => saved(x.id));

    $("favorites-list").replaceChildren();

    if (!list.length) {
        $("favorites-list").innerHTML = `
            <p class="empty">
                Ainda não há favoritos. Toque no coração de um lugar para salvá-lo aqui.
            </p>
        `;

        return;
    }

    renderList($("favorites-list"), list);
}


/* Navegação entre páginas */
function go(view) {
    document.querySelectorAll(".view").forEach(v => {
        v.classList.toggle("active", v.id === view + "-view");
    });

    document.querySelectorAll(".navitem").forEach(b => {
        b.classList.toggle("active", b.dataset.go === view);
    });

    $("menu").classList.remove("open");
    $("menu-button").setAttribute("aria-expanded", "false");
    $("detail-overlay").classList.remove("open");

    if (view === "map") {
        initMap();
        setTimeout(() => map.invalidateSize(), 80);
    }

    if (view === "favorites") {
        renderFavorites();
    }

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

/* Sistema de filtros */
let resultsSource = [];

let resultsFilters = {
    category: "Todas",
    zone: "Todas",
    price: "Todos",
    accessibility: "Todas"
};

function filterResults() {
    let filtered = resultsSource.filter(item => {
        const categoryMatch =
            resultsFilters.category === "Todas" ||
            item.category === resultsFilters.category;

        const zoneMatch =
            resultsFilters.zone === "Todas" ||
            item.zone === resultsFilters.zone;

        const priceMatch =
            resultsFilters.price === "Todos" ||
            item.price === resultsFilters.price;

        const accessibilityMatch =
            resultsFilters.accessibility === "Todas" ||
            (Array.isArray(item.accessibility) &&
                item.accessibility.includes(resultsFilters.accessibility));

        return categoryMatch && zoneMatch && priceMatch && accessibilityMatch;
    });

    renderList($("results-list"), filtered);

    $("results-count").textContent =
        filtered.length + (filtered.length === 1
            ? " opção para explorar"
            : " opções para explorar");

    $("results-intro").textContent =
        filtered.length + (filtered.length === 1
            ? " opção encontrada."
            : " opções encontradas.");
}

/* Abrir resultados */
function showResults(title, list) {
    $("results-title").textContent = title;

    resultsSource = list;

    resultsFilters = {
        category: "Todas",
        zone: "Todas",
        price: "Todos",
        accessibility: "Todas"
    };

    document.querySelectorAll("[data-filter-category]").forEach(b => {
        b.classList.toggle(
            "active",
            b.dataset.filterCategory === "Todas"
        );
    });

    $("filter-zone").value = "Todas";
    $("filter-accessibility").value = "Todas";

    document.querySelectorAll("[data-filter-price]").forEach(b => {
        b.classList.toggle("active", b.dataset.filterPrice === "Todos");
    });

    filterResults();

    icons();
    go("results");
}

/* Botões de categoria */
document.querySelectorAll("[data-filter-category]").forEach(button => {
    button.onclick = () => {
        resultsFilters.category = button.dataset.filterCategory;

        document.querySelectorAll("[data-filter-category]").forEach(b => {
            b.classList.toggle("active", b === button);
        });

        filterResults();
        icons();
    };
});

/* Botões de preço */
document.querySelectorAll("[data-filter-price]").forEach(button => {
    button.onclick = () => {
        resultsFilters.price = button.dataset.filterPrice;

        document.querySelectorAll("[data-filter-price]").forEach(b => {
            b.classList.toggle("active", b === button);
        });

        filterResults();
    };
});

/* Filtros de região e acessibilidade */
$("filter-zone").addEventListener("change", event => {
    resultsFilters.zone = event.target.value;
    filterResults();
});

$("filter-accessibility").addEventListener("change", event => {
    resultsFilters.accessibility = event.target.value;
    filterResults();
});


/* Detalhes dos lugares */
function openDetail(id) {
    const item = items.find(x => x.id === id);

    if (!item) return;

    currentDetail = id;

    $("detail-image").src = item.image;
    $("detail-image").alt = item.alt;

    $("detail-title").textContent = item.title;
    $("detail-meta").textContent = item.meta;
    $("detail-category").textContent = item.category;
    $("detail-description").textContent = item.description;

    const features = $("detail-features");

    features.replaceChildren();

    (item.features || ["Consulte o estabelecimento para confirmar os detalhes."])
        .forEach(label => {
            const tag = document.createElement("span");

            tag.className = "feature-chip";
            tag.textContent = label;

            features.appendChild(tag);
        });

    $("detail-map-link").href =
        item.mapUrl || "https://www.google.com/maps/";

    $("detail-instagram-link").href =
        item.instagramUrl || "https://www.instagram.com/";

    $("detail-status").textContent = "";

    refreshHearts();
    icons();

    $("detail-overlay").classList.add("open");
    $("close-detail").focus();
}


/* Carrossel de sugestões */
function slide(n, direction) {
    const nextSlide = (n + featuredSlides.length) % featuredSlides.length;

    if (nextSlide === currentSlide) return;

    const previousSlide = currentSlide;
    currentSlide = nextSlide;

    let item = items.find(x => x.id === featuredSlides[nextSlide]);

    $("orla-image").src = item.image;
    $("orla-image").alt = item.alt;

    $("featured-title").textContent = item.title;
    $("featured-subtitle").textContent = item.meta;

    $("featured-open").onclick = () => openDetail(item.id);

    document.querySelector("#featured-card .heart").dataset.favorite = item.id;

    const featuredCard = $("featured-card");
    const slideDirection = direction || (nextSlide > previousSlide ? "next" : "previous");

    featuredCard.classList.remove("is-sliding-next", "is-sliding-previous");
    void featuredCard.offsetWidth;
    featuredCard.classList.add(`is-sliding-${slideDirection}`);

    document.querySelectorAll(".dot").forEach((d, i) => {
        d.classList.toggle("active", i === nextSlide);
    });

    refreshHearts();
}


/* Mapa com Leaflet e OpenStreetMap */
function initMap() {
    if (map) return;

    map = L.map("map", {
        scrollWheelZoom: false
    }).setView([-30.04, -51.22], 12);

    map.attributionControl.setPrefix(false);

    L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
        maxZoom: 19,
        attribution:
            '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap</a> contributors'
    }).addTo(map);

    [
        [-30.0345, -51.2364, "Orla do Guaíba", "orla"],
        [-30.0369, -51.2185, "Parque da Redenção", "redencao"],
        [-30.0319, -51.2358, "Usina do Gasômetro", "gasometro"]
    ].forEach(([lat, lng, name, id]) => {
        let marker = L.marker([lat, lng]).addTo(map);

        let popup = document.createElement("div");
        let button = document.createElement("button");

        button.textContent = "Ver " + name;
        button.className = "map-popup-button";

        button.onclick = () => openDetail(id);

        popup.appendChild(button);

        marker.bindPopup(popup);
    });
}


/* Botões de navegação */
document.querySelectorAll("[data-go]").forEach(b => {
    b.onclick = () => go(b.dataset.go);
});

$("brand").onclick = () => go("home");

$("menu-button").onclick = () => {
    let open = $("menu").classList.toggle("open");

    $("menu-button").setAttribute("aria-expanded", String(open));
};


/* Alternância de tema */
$("theme-button").onclick = () => {
    const isNight = $("app").classList.toggle("night");

    document.body.classList.toggle("night", isNight);
    localStorage.setItem("poa-theme", isNight ? "night" : "light");

    $("theme-button").innerHTML = `
        <i data-lucide="${
            isNight ? "sun" : "moon"
        }"></i>
    `;

    icons();
};


/* Categorias e filtros */
document.querySelectorAll(".category").forEach(b => {
    b.onclick = () => {
        const category = b.dataset.category;

        document.querySelectorAll(".category").forEach(c => {
            c.classList.toggle("active", c === b);
        });

        showResults(
            category,
            items.filter(x => x.category === category)
        );
    };
});

$("all-categories").onclick = () => {
    showResults("Todas as categorias", items);
};

$("all-places").onclick = () => {
    showResults(
        "Você pode gostar",
        items.filter(x => x.id !== "festival")
    );
};

$("all-events").onclick = () => {
    showResults(
        "Eventos da semana",
        items.filter(x => x.id === "festival")
    );
};


/* Barra de pesquisa */
function normalizeSearchText(value) {
    return (value || "")
        .toLocaleLowerCase("pt-BR")
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "");
}

function performSearch() {
    const query = normalizeSearchText($("search").value.trim());

    if (!query) {
        go("home");
        return;
    }

    const matches = items.filter(item => {
        const features = Array.isArray(item.features) ? item.features : [];
        const accessibility = Array.isArray(item.accessibility)
            ? item.accessibility
            : [];

        const searchableText = [
            item.title,
            item.meta,
            item.category,
            item.zone,
            item.description,
            item.price,
            ...features,
            ...accessibility
        ].join(" ");

        return normalizeSearchText(searchableText).includes(query);
    });

    showResults("Resultados da busca", matches);
}

let suggestionIndex = -1;
let visibleSuggestions = [];

function closeSearchSuggestions() {
    $("search-suggestions").classList.remove("open");
    $("search-suggestions").replaceChildren();
    $("search").removeAttribute("aria-expanded");
    $("search").removeAttribute("aria-activedescendant");
    suggestionIndex = -1;
    visibleSuggestions = [];
}

function renderSearchSuggestions() {
    const query = normalizeSearchText($("search").value.trim());
    const container = $("search-suggestions");

    if (!query) {
        closeSearchSuggestions();
        return;
    }

    visibleSuggestions = items
        .filter(item => normalizeSearchText(item.title).includes(query))
        .sort((a, b) => {
            const aTitle = normalizeSearchText(a.title);
            const bTitle = normalizeSearchText(b.title);
            const aStarts = aTitle.startsWith(query) ? 0 : 1;
            const bStarts = bTitle.startsWith(query) ? 0 : 1;
            return aStarts - bStarts || aTitle.localeCompare(bTitle, "pt-BR");
        })
        .slice(0, 6);

    container.replaceChildren();
    suggestionIndex = -1;

    if (!visibleSuggestions.length) {
        closeSearchSuggestions();
        return;
    }

    visibleSuggestions.forEach((item, index) => {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "search-suggestion";
        button.id = `search-suggestion-${index}`;
        button.setAttribute("role", "option");
        button.innerHTML = `
            <span>
                <strong>${item.title}</strong>
                <small>${item.category} • ${item.zone}</small>
            </span>
            <i data-lucide="chevron-right" aria-hidden="true"></i>
        `;
        button.onclick = () => {
            $("search").value = item.title;
            closeSearchSuggestions();
            openDetail(item.id);
        };
        container.appendChild(button);
    });

    container.classList.add("open");
    $("search").setAttribute("aria-expanded", "true");
    icons();
}

function updateSuggestionSelection() {
    const buttons = Array.from($("search-suggestions").querySelectorAll(".search-suggestion"));

    buttons.forEach((button, index) => {
        button.classList.toggle("selected", index === suggestionIndex);
    });

    if (suggestionIndex >= 0) {
        $("search").setAttribute("aria-activedescendant", buttons[suggestionIndex].id);
    } else {
        $("search").removeAttribute("aria-activedescendant");
    }
}

$("search-form").addEventListener("submit", event => {
    event.preventDefault();
    closeSearchSuggestions();
    performSearch();
});

$("search").addEventListener("input", () => {
    renderSearchSuggestions();
});

$("search").addEventListener("keydown", event => {
    if (!visibleSuggestions.length) return;

    if (event.key === "ArrowDown") {
        event.preventDefault();
        suggestionIndex = (suggestionIndex + 1) % visibleSuggestions.length;
        updateSuggestionSelection();
    } else if (event.key === "ArrowUp") {
        event.preventDefault();
        suggestionIndex = suggestionIndex <= 0
            ? visibleSuggestions.length - 1
            : suggestionIndex - 1;
        updateSuggestionSelection();
    } else if (event.key === "Enter" && suggestionIndex >= 0) {
        event.preventDefault();
        const item = visibleSuggestions[suggestionIndex];
        $("search").value = item.title;
        closeSearchSuggestions();
        openDetail(item.id);
    } else if (event.key === "Escape") {
        closeSearchSuggestions();
    }
});

document.addEventListener("click", event => {
    if (!event.target.closest(".search-wrap")) {
        closeSearchSuggestions();
    }
});


/* Eventos e favoritos */
$("event-open").onclick = () => openDetail("festival");

$("featured-open").onclick = () => openDetail("orla");

document.querySelectorAll(".dot").forEach(b => {
    b.onclick = () => slide(Number(b.dataset.slide));
});

document.addEventListener("click", e => {
    let b = e.target.closest("[data-favorite]");

    if (b) {
        toggleFavorite(b.dataset.favorite);
    }
});

$("detail-favorite").onclick = () => {
    if (currentDetail) {
        toggleFavorite(currentDetail);
    }
};


/* Fechar janela de detalhes */
$("close-detail").onclick = () => {
    $("detail-overlay").classList.remove("open");
};

$("detail-overlay").onclick = e => {
    if (e.target === $("detail-overlay")) {
        $("detail-overlay").classList.remove("open");
    }
};

document.addEventListener("keydown", e => {
    if (e.key === "Escape") {
        $("detail-overlay").classList.remove("open");
    }
});


/* Inicialização */
if (localStorage.getItem("poa-theme") === "night") {
    $("app").classList.add("night");
    document.body.classList.add("night");
    $("theme-button").innerHTML = '<i data-lucide="sun"></i>';
}

icons();
renderFavorites();


/* Carrossel automático: pausa quando o usuário interage */
let carouselPaused = false;
let carouselDragging = false;

const featured = document.getElementById("featured-card");
let pointerStart = null;
let lastDragAt = 0;

featured.addEventListener("pointerdown", event => {
    if (!event.isPrimary || event.button !== 0 || event.target.closest("button")) return;

    pointerStart = {
        id: event.pointerId,
        x: event.clientX,
        y: event.clientY,
        dragged: false
    };
    carouselDragging = true;
    featured.setPointerCapture(event.pointerId);
});

featured.addEventListener("pointermove", event => {
    if (!pointerStart || event.pointerId !== pointerStart.id) return;

    const deltaX = event.clientX - pointerStart.x;
    const deltaY = event.clientY - pointerStart.y;

    if (Math.abs(deltaX) > 8 && Math.abs(deltaX) > Math.abs(deltaY)) {
        pointerStart.dragged = true;
        featured.classList.add("is-dragging");
    }
});

function finishCarouselPointer(event, cancelled = false) {
    if (!pointerStart || event.pointerId !== pointerStart.id) return;

    const deltaX = event.clientX - pointerStart.x;

    if (!cancelled && pointerStart.dragged) {
        lastDragAt = Date.now();

        if (Math.abs(deltaX) >= 40) {
            const direction = deltaX < 0 ? "next" : "previous";
            slide(currentSlide + (direction === "next" ? 1 : -1), direction);
        }
    }

    pointerStart = null;
    carouselDragging = false;
    featured.classList.remove("is-dragging");
}

featured.addEventListener("pointerup", event => finishCarouselPointer(event));
featured.addEventListener("pointercancel", event => finishCarouselPointer(event, true));

featured.addEventListener("click", event => {
    if (!event.target.closest("button") && event.detail !== 0 && Date.now() - lastDragAt < 500) {
        event.preventDefault();
        event.stopPropagation();
    }
}, true);

featured.addEventListener("dragstart", event => event.preventDefault());

featured.addEventListener("mouseenter", () => carouselPaused = true);
featured.addEventListener("mouseleave", () => carouselPaused = false);

featured.addEventListener("focusin", () => carouselPaused = true);
featured.addEventListener("focusout", () => carouselPaused = false);

if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    setInterval(() => {
        if (!carouselPaused && !carouselDragging) {
            slide((currentSlide + 1) % featuredSlides.length, "next");
        }
    }, 5000);
}
