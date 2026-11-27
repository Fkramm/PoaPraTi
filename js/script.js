
/* Lugares e eventos cadastrados */
const items = [
    {
        id: "orla",
        title: "Orla do Guaíba",
        meta: "Passeio ao ar livre • Gratuito",
        category: "Parques",
        image: "https://images.pexels.com/photos/38075637/pexels-photo-38075637.jpeg",
        alt: "Orla iluminada de Porto Alegre ao entardecer",
        description: "Caminhe à beira do Guaíba, aproveite a vista e descubra um dos passeios mais queridos de Porto Alegre.",
        features: [
            "Passeio ao ar livre",
            "Ciclovia em trechos da orla",
            "Consultar acessibilidade por trecho",
            "Estacionamento nas proximidades"
        ],
        mapUrl: "https://www.google.com/maps/search/?api=1&query=Orla+do+Guaiba+Porto+Alegre",
        instagramUrl: "https://www.instagram.com/explore/tags/orladoguaiba/"
    },
    {
        id: "festival",
        title: "Festival de Inverno",
        meta: "12 a 27/07 • Parque da Redenção",
        category: "Shows",
        image: "https://images.pexels.com/photos/31864751/pexels-photo-31864751.jpeg",
        alt: "Árvores e gramado em um parque de Porto Alegre",
        description: "Um convite para curtir a programação de inverno no Parque da Redenção. Confira as informações do evento antes de visitar.",
        features: [
            "Evento cultural",
            "Consultar programação e ingressos",
            "Verificar acessibilidade com a organização"
        ],
        mapUrl: "https://www.google.com/maps/search/?api=1&query=Parque+Farroupilha+Porto+Alegre",
        instagramUrl: "https://www.instagram.com/explore/tags/parquedaredencao/"
    },
    {
        id: "gasometro",
        title: "Usina do Gasômetro",
        meta: "Cultura e paisagem • Orla",
        category: "Parques",
        image: "https://images.pexels.com/photos/38075636/pexels-photo-38075636.jpeg",
        alt: "Usina do Gasômetro refletida na água à noite",
        description: "Um ponto conhecido para contemplar a paisagem e passear pela região da orla.",
        features: [
            "Espaço cultural",
            "Acesso e estrutura devem ser confirmados",
            "Transporte público nas proximidades"
        ],
        mapUrl: "https://www.google.com/maps/search/?api=1&query=Usina+do+Gasometro+Porto+Alegre",
        instagramUrl: "https://www.instagram.com/explore/tags/usinadogasometro/"
    },
    {
        id: "redencao",
        title: "Parque da Redenção",
        meta: "Natureza e lazer • Gratuito",
        category: "Esportes",
        image: "https://images.pexels.com/photos/31864751/pexels-photo-31864751.jpeg",
        alt: "Área verde arborizada em Porto Alegre",
        description: "Espaço verde para caminhar, descansar e aproveitar o dia ao ar livre.",
        features: [
            "Parque público",
            "Áreas para caminhada e lazer",
            "Consultar acessibilidade dos diferentes acessos"
        ],
        mapUrl: "https://www.google.com/maps/search/?api=1&query=Parque+Farroupilha+Porto+Alegre",
        instagramUrl: "https://www.instagram.com/explore/tags/parquedaredencao/"
    },
    {
        id: "gastronomia",
        title: "Sabores da cidade",
        meta: "Gastronomia • Porto Alegre",
        category: "Comida",
        image: "https://images.pexels.com/photos/32635586/pexels-photo-32635586.jpeg",
        alt: "Vista da cidade de Porto Alegre à beira d'água",
        description: "Explore opções gastronômicas e combine um passeio pela cidade com uma boa refeição.",
        features: [
            "Consultar faixa de preço",
            "Verificar opções vegetarianas",
            "Consultar acessibilidade e estacionamento"
        ],
        mapUrl: "https://www.google.com/maps/search/?api=1&query=restaurantes+Porto+Alegre",
        instagramUrl: "https://www.instagram.com/explore/tags/comidapoa/"
    }
];

/* Configurações iniciais */
let records = JSON.parse(localStorage.getItem("poa-favorites") || "[]");
let currentSlide = 0;
const featuredSlides = ["orla", "gasometro", "redencao", "gastronomia"];
let currentDetail = null;
let map = null;
let activeCategory = "";

const $ = id => document.getElementById(id);


/* Ícones e notificações */
function icons() {
    lucide.createIcons();
}

function notify(msg) {
    $("status").textContent = msg;
    $("detail-status").textContent = msg;
}


/* Sistema de favoritos */
function saved(id) {
    return records.includes(id);
}

function refreshHearts() {
    document.querySelectorAll("[data-favorite]").forEach(b => {
        let on = saved(b.dataset.favorite);

        b.classList.toggle("saved", on);

        b.setAttribute(
            "aria-label",
            (on ? "Remover dos favoritos: " : "Salvar nos favoritos: ") +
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

function toggleFavorite(id, button) {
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

    el.className = "result-card canva-card";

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

    const isFree =
        item.meta.toLowerCase().includes("gratuito") ||
        item.features.some(f => f.toLowerCase() === "gratuito");

    const hasAccessibility =
        item.accessibility === true ||
        item.features.some(f =>
            f.toLowerCase() === "acesso facilitado"
        );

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

                ${isFree ? `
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
    free: false,
    accessible: false
};

function filterResults() {
    let filtered = resultsSource.filter(item => {

        const category = item.category;

        const isOutdoor =
            category === "Parques" ||
            category === "Esportes";

        const isCulture = category === "Shows";

        const isFood = category === "Comida";

        const categoryMatch =
            resultsFilters.category === "Todas" ||
            (resultsFilters.category === "Ao ar livre" && isOutdoor) ||
            (resultsFilters.category === "Cultura" && isCulture) ||
            (resultsFilters.category === "Gastronomia" && isFood);

        const isFree =
            item.meta.toLowerCase().includes("gratuito") ||
            item.features.some(f => f.toLowerCase() === "gratuito");

        const isAccessible =
            item.accessibility === true ||
            item.features.some(f =>
                f.toLowerCase() === "acesso facilitado"
            );

        return categoryMatch &&
            (!resultsFilters.free || isFree) &&
            (!resultsFilters.accessible || isAccessible);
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

    resultsFilters.category = "Todas";
    resultsFilters.free = false;
    resultsFilters.accessible = false;

    document.querySelectorAll("[data-filter-category]").forEach(b => {
        b.classList.toggle(
            "active",
            b.dataset.filterCategory === "Todas"
        );
    });

    $("filter-free").classList.remove("active");
    $("filter-accessible").classList.remove("active");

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

/* Filtro de gratuitos */
$("filter-free").onclick = () => {
    resultsFilters.free = !resultsFilters.free;

    $("filter-free").classList.toggle("active", resultsFilters.free);

    filterResults();
    icons();
};

/* Filtro de acessibilidade */
$("filter-accessible").onclick = () => {
    resultsFilters.accessible = !resultsFilters.accessible;

    $("filter-accessible").classList.toggle(
        "active",
        resultsFilters.accessible
    );

    filterResults();
    icons();
};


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
        button.className = "canva-button";

        button.style.cssText = `
            border: 0;
            background: #004E78;
            color: white;
            border-radius: 6px;
            padding: 7px;
            font-weight: 800;
            cursor: pointer;
        `;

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
        activeCategory = b.dataset.category;

        document.querySelectorAll(".category").forEach(c => {
            c.classList.toggle("active", c === b);
        });

        showResults(
            activeCategory,
            items.filter(x => x.category === activeCategory)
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
$("search").addEventListener("input", e => {
    let q = e.target.value.trim().toLocaleLowerCase("pt-BR");

    if (q) {
        showResults(
            "Resultados da busca",
            items.filter(x =>
                (x.title + " " + x.meta + " " + x.category)
                    .toLocaleLowerCase("pt-BR")
                    .includes(q)
            )
        );
    } else {
        go("home");
    }
});

$("search").addEventListener("keydown", e => {
    if (e.key === "Enter") {
        e.preventDefault();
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
        toggleFavorite(b.dataset.favorite, b);
    }
});

$("detail-favorite").onclick = () => {
    if (currentDetail) {
        toggleFavorite(currentDetail, $("detail-favorite"));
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
