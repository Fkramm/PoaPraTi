/* Lugares e eventos cadastrados */
const items = [
   {
        id: "orla",
        title: "Orla do Guaíba",
        meta: "Parque • Gratuito",
        category: "Parques",
        zone: "Zona Sul",
        price: "Gratuito",
        lat: -30.0345,
        lng: -51.2364,
        accessibility: ["Cadeirante", "Banheiro acessível", "Piso tátil"],
        image: "./images/orla-guaiba.jpg",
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
        lat: -30.0369,
        lng: -51.2185,
        accessibility: ["Cadeirante", "Banheiro acessível"],
        image: "./images/redencao.jpg",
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
        lat: -30.0377,
        lng: -51.2410,
        accessibility: ["Cadeirante", "Banheiro acessível"],
        image: "./images/usina-gasometro.jpg",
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
        lat: -30.0275,
        lng: -51.2284,
        accessibility: ["Cadeirante", "Banheiro acessível"],
        image: "./images/mercado-publico.jpg",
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
        lat: -30.0311,
        lng: -51.229,
        accessibility: ["Cadeirante", "Elevador", "Libras"],
        image: "./images/mario-quintana.jpg",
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
        lat: -30.0877,
        lng: -51.2419,
        accessibility: ["Cadeirante", "Elevador", "Banheiro acessível"],
        image: "./images/camargo.jpg",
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
        lat: -30.044,
        lng: -51.171,
        accessibility: ["Cadeirante", "Banheiro acessível"],
        image: "./images/germania.jpg",
        alt: "Imagem ilustrativa de um parque",
        description: "Uma área verde para caminhadas, descanso e atividades ao ar livre na Zona Norte da cidade.",
        features: ["Cadeirante", "Banheiro acessível", "Áreas de lazer"],
        mapUrl: "https://www.google.com/maps/search/?api=1&query=Parque+Germania+Porto+Alegre",
        instagramUrl: "https://www.instagram.com/explore/tags/parquegermania/"
    },
    {
        id: "arena",
        title: "Arena do Grêmio",
        meta: "Esporte • Pago",
        category: "Esportes",
        zone: "Zona Norte",
        price: "Pago",
        lat: -29.9749,
        lng: -51.195,
        accessibility: ["Cadeirante", "Elevador", "Banheiro acessível"],
        image: "./images/arena-gremio.jpg",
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
        lat: -30.0645,
        lng: -51.2363,
        accessibility: ["Cadeirante", "Elevador", "Banheiro acessível"],
        image: "./images/beira-rio.jpg",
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
        lat: -30.0368,
        lng: -51.2098,
        accessibility: ["Cadeirante"],
        image: "./images/feira-bomfim.jpg",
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
        lat: -30.052,
        lng: -51.177,
        accessibility: ["Cadeirante", "Banheiro acessível"],
        image: "./images/jardim.jpg",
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
        lat: -30.0450,
        lng: -51.2315,
        accessibility: ["Cadeirante", "Banheiro acessível"],
        image: "./images/marinha.jpg",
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
        lat: -30.0276,
        lng: -51.2298,
        accessibility: ["Cadeirante", "Banheiro acessível"],
        image: "./images/embarcadero.jpg",
        alt: "Imagem ilustrativa de um espaço gastronômico",
        description: "Complexo à beira do Guaíba que reúne gastronomia, lazer e opções de entretenimento.",
        features: ["Cadeirante", "Banheiro acessível", "Restaurantes e lazer"],
        mapUrl: "https://www.google.com/maps/search/?api=1&query=Cais+Embarcadero+Porto+Alegre",
        instagramUrl: "https://www.instagram.com/explore/tags/caisembarcadero/"
    },

    /* SHOWS */

    {
        id: "churrasquinho",
        title: "Churrasquinho Menos É Mais",
        meta: "Show • 05/12/2026 às 14h",
        category: "Shows",
        zone: "Centro",
        price: "Pago",
        date: "2026-12-05",
        lat: -30.0396,
        lng: -51.2407,
        accessibility: ["cadeirante", "piso tátil", "banheiro acessível"],
        image: "./images/churrasquinho.jpg",
        alt: "Imagem ilustrativa de um show musical",
        description: "O grupo Menos É Mais chega a Porto Alegre com o Churrasquinho, reunindo pagode e música ao vivo no Parque Harmonia.",
        features: [
            "Show musical",
            "Data: 5 de dezembro de 2026",
            "Horário: 14h",
            "Local: Parque Harmonia",
            "Consultar classificação e informações do evento"
        ],
        mapUrl: "https://www.google.com/maps/search/?api=1&query=Parque+Mauricio+Sirotsky+Sobrinho+Porto+Alegre",
        instagramUrl: "https://www.instagram.com/grupoonda/",
        ticketUrl: "https://embedstore.ingresse.com/tickets/www.ingresse.com/event/104675?passkey=pensanoevento"
    },

    {
        id: "universo-alegria",
        title: "Universo Alegria 2026",
        meta: "Festival musical • 19/12/2026",
        category: "Shows",
        zone: "Zona Norte",
        price: "Pago",
        date: "2026-12-19",
        lat: -29.9749,
        lng: -51.195,
        accessibility: ["cadeirante", "elevador", "banheiro acessível"],
        image: "./images/universo-alegria.jpg",
        alt: "Imagem ilustrativa de um festival musical",
        description: "Festival de música que acontece na Arena do Grêmio, em Porto Alegre, com diferentes setores e experiências para o público.",
        features: [
            "Festival musical",
            "Data: 19 de dezembro de 2026",
            "Local: Arena do Grêmio",
            "Diferentes setores e modalidades de ingresso",
            "Consultar informações sobre acessibilidade"
        ],
        mapUrl: "https://www.google.com/maps/search/?api=1&query=Arena+do+Gremio+Porto+Alegre",
        instagramUrl: "https://www.instagram.com/explore/tags/universoalegria/",
        ticketUrl: "https://www.universoalegria.com.br/portoalegre"
    },

    /* EVENTOS */

    {
        id: "poa-encantada",
        title: "Porto Alegre Encantada",
        meta: "Evento de Natal • 03 a 23/12/2026",
        category: "Eventos",
        zone: "Centro",
        price: ["Gratuito", "Pago"],
        date: "2026-12-03",
        lat: -30.041,
        lng: -51.217,
        accessibility: ["cadeirante", "piso tátil"],
        image: "./images/poa-encantada.jpg",
        alt: "Imagem ilustrativa de decoração natalina",
        description: "Uma programação especial de Natal no Parque Harmonia, com atrações gratuitas e pagas, incluindo o espetáculo Meu Pedido de Natal.",
        features: [
            "Programação de Natal",
            "De 3 a 23 de dezembro de 2026",
            "Atrações gratuitas e pagas",
            "Espetáculo Meu Pedido de Natal",
            "Consultar horários e programação"
        ],
        mapUrl: "https://www.google.com/maps/search/?api=1&query=Parque+Harmonia+Porto+Alegre",
        instagramUrl: "https://www.instagram.com/explore/tags/portoalegreencantada/"
    },

    {
        id: "reveillon-poa",
        title: "Réveillon de Porto Alegre",
        meta: "Virada do ano • 31/12/2026",
        category: "Eventos",
        zone: "Centro",
        price: ["Gratuito", "Pago"],
        date: "2026-12-31",
        lat: -30.0276,
        lng: -51.2298,
        accessibility: ["cadeirante"],
        image: "./images/poa-reveillon.jpg",
        alt: "Imagem ilustrativa de fogos de artifício",
        description: "Celebração de Ano-Novo em Porto Alegre, com programação prevista das 16h30 do dia 31 de dezembro até as 3h do dia 1º de janeiro. Também haverá transmissão pelo canal oficial da Prefeitura no YouTube.",
        features: [
            "Evento de Ano-Novo",
            "Início: 31/12/2026 às 16h30",
            "Término: 01/01/2027 às 3h",
            "Transmissão pelo YouTube da Prefeitura",
            "Local e programação presencial a confirmar"
        ],
        mapUrl: "https://www.google.com/maps/search/?api=1&query=Reveillon+Porto+Alegre+2026",
        instagramUrl: "https://www.instagram.com/explore/tags/reveillonpoa/",
        ticketUrl: "https://prefeitura.poa.br/reveillonpoa"
    },

    {
        id: "festival-viva-rs",
        title: "Festival Viva o RS",
        meta: "Evento gratuito • 28/11/2026",
        category: "Eventos",
        zone: "Centro",
        price: "Gratuito",
        date: "2026-11-28",
        lat: -30.0276,
        lng: -51.2298,
        accessibility: ["cadeirante", "banheiro acessível"],
        image: "./images/festival-viva-rs.jpg",
        alt: "Festival Viva o RS",
        description: "Festival gratuito realizado no Cais Embarcadero, em Porto Alegre.",
        features: [
            "Entrada gratuita",
            "Local: Cais Embarcadero",
            "Endereço: Av. Mauá, 1050 – Centro Histórico",
            "Data: 28 de novembro de 2026"
        ],
        mapUrl: "https://www.google.com/maps/search/?api=1&query=Cais+Embarcadero+Porto+Alegre",
        instagramUrl: "https://www.instagram.com/"
    },

    {
        id: "aniversario-hiphop",
        title: "Aniversário do Museu Hip Hop RS",
        meta: "Evento cultural • 05/12/2026",
        category: "Shows",
        zone: "Zona Norte",
        price: "Gratuito",
        date: "2026-12-05",
        lat: -30.001,
        lng: -51.185,
        accessibility: ["cadeirante", "banheiro acessível"],
        image: "./images/hiphop.jpg",
        alt: "Imagem ilustrativa de uma apresentação musical",
        description: "Comemoração dos três anos do Museu da Cultura Hip Hop RS, com apresentação musical gratuita.",
        features: [
            "Evento cultural",
            "Data: 5 de dezembro de 2026",
            "Show gratuito",
            "Horário e programação a confirmar"
        ],
        mapUrl: "https://www.google.com/maps/search/?api=1&query=Museu+da+Cultura+Hip+Hop+RS+Porto+Alegre",
        instagramUrl: "https://www.instagram.com/explore/tags/museudohiphoprs/"
    },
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
const featuredSlides = ["orla", "gasometro", "redencao", "mercado"];
let currentDetail = null;
let map = null;

function getMapStyle(isNight) {
    return isNight
        ? "https://tiles.openfreemap.org/styles/dark"
        : "https://tiles.openfreemap.org/styles/bright";
}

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
    const prices = Array.isArray(item.price) ? item.price : [item.price];

    return prices.some(price =>
        typeof price === "string" &&
        normalizeSearchText(price) === "gratuito"
    ) ||
        item.meta.toLowerCase().includes("gratuito") ||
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

    document.querySelectorAll("[data-favorite-indicator]").forEach(indicator => {
        indicator.classList.toggle(
            "visible",
            saved(indicator.dataset.favoriteIndicator)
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

    try {
        localStorage.setItem("poa-favorites", JSON.stringify(records));
    } catch {
        records = exists
            ? [...records, id]
            : records.filter(x => x !== id);
        notify("Não foi possível salvar nos favoritos neste navegador.");
        return;
    }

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
        "Gastronomia": "Gastronomia",
        "Cultura": "Cultura",
        "Eventos": "Eventos"
    };

    const categoryIcons = {
        "Parques": "trees",
        "Esportes": "bike",
        "Shows": "landmark",
        "Gastronomia": "utensils",
        "Cultura": "landmark",
        "Eventos": "calendar-days"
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

            <h3 class="result-title">
                <span>${item.title}</span>
                <span
                    class="favorite-indicator ${saved(item.id) ? "visible" : ""}"
                    data-favorite-indicator="${item.id}"
                    aria-label="Favorito"
                >
                    <i data-lucide="heart" aria-hidden="true"></i>
                </span>
            </h3>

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
        setTimeout(() => map.resize(), 80);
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

        const itemPrices = Array.isArray(item.price)
            ? item.price
            : [item.price];

        const priceMatch =
            resultsFilters.price === "Todos" ||
            itemPrices.includes(resultsFilters.price);

        const accessibilityMatch =
            resultsFilters.accessibility === "Todas" ||
            (Array.isArray(item.accessibility) &&
                item.accessibility.some(value =>
                    normalizeSearchText(value) ===
                    normalizeSearchText(resultsFilters.accessibility)
                ));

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


/* Mapa interativo */
function initMap() {
    if (map) return;

    map = new maplibregl.Map({
        container: "map",
        style: getMapStyle($("app").classList.contains("night")),
        center: [-51.22, -30.04],
        zoom: 12,
        scrollZoom: false
    });
    map.addControl(new maplibregl.NavigationControl({ showCompass: false }), "top-left");

    const locations = new Map();

    items
        .filter(item => Number.isFinite(item.lat) && Number.isFinite(item.lng))
        .forEach(item => {
            const key = `${item.lat},${item.lng}`;

            if (!locations.has(key)) {
                locations.set(key, {
                    lat: item.lat,
                    lng: item.lng,
                    items: []
                });
            }

            locations.get(key).items.push(item);
        });

    const markerLocations = Array.from(locations.values());

    markerLocations.forEach(location => {
        let popup = document.createElement("div");
        popup.className = "map-popup-actions";

        location.items.forEach(item => {
            let button = document.createElement("button");
            button.textContent = "Ver " + item.title;
            button.className = "map-popup-button";
            button.onclick = () => openDetail(item.id);
            popup.appendChild(button);
        });

        const marker = new maplibregl.Marker({
            anchor: "bottom",
            // Evita o deslocamento padrão do pino em relação à coordenada.
            offset: [0, 0]
        })
            .setLngLat([location.lng, location.lat])
            .setPopup(new maplibregl.Popup({ offset: 25 }).setDOMContent(popup))
            .addTo(map);
        marker.getElement().setAttribute(
            "aria-label",
            location.items.map(item => item.title).join(", ")
        );
    });

    if (markerLocations.length) {
        const bounds = new maplibregl.LngLatBounds();
        markerLocations.forEach(location => {
            bounds.extend([location.lng, location.lat]);
        });
        map.fitBounds(bounds, { padding: 30, maxZoom: 14 });
    }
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

function updateThemeLogo(isNight) {
    $("logo").src = isNight
        ? "./images/logo-escuro.png"
        : "./images/logo.png";
}

function updateMapTheme(isNight) {
    if (map) {
        map.setStyle(getMapStyle(isNight));
    }
}


/* Alternância de tema */
$("theme-button").onclick = () => {
    const isNight = $("app").classList.toggle("night");

    document.body.classList.toggle("night", isNight);
    localStorage.setItem("poa-theme", isNight ? "night" : "light");
    updateThemeLogo(isNight);
    updateMapTheme(isNight);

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
        items.filter(x => x.category !== "Eventos")
    );
};

$("all-events").onclick = () => {
    showResults(
        "Eventos da semana",
        items.filter(x => x.id === "festival-viva-rs")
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
$("event-open").onclick = () => openDetail("festival-viva-rs");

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
    updateThemeLogo(true);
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
