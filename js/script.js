// ===============================
// DADOS DOS JOGOS
// ===============================

const games = [
  {
    id: 1,
    title: "Cyberpunk 2077",
    category: "RPG",
    platform: "PC • PS5 • Xbox",
    price: 149.9,
    oldPrice: 249.9,
    discount: 40,
    rating: 4.9,
    image:
      "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=700&q=80",
    description:
      "Explore uma cidade futurista cheia de possibilidades, missões e personagens em uma experiência RPG de mundo aberto.",
  },

  {
    id: 2,
    title: "The Last Adventure",
    category: "Aventura",
    platform: "PS5 • Xbox",
    price: 199.9,
    oldPrice: 299.9,
    discount: 33,
    rating: 4.8,
    image:
      "https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=700&q=80",
    description:
      "Uma aventura cinematográfica repleta de desafios, exploração e descobertas em um mundo incrível.",
  },

  {
    id: 3,
    title: "Speed Legends",
    category: "Corrida",
    platform: "PC • PS5 • Xbox",
    price: 119.9,
    oldPrice: 179.9,
    discount: 33,
    rating: 4.7,
    image:
      "https://images.unsplash.com/photo-1511882150382-421056c89033?auto=format&fit=crop&w=700&q=80",
    description:
      "Dispute corridas eletrizantes em pistas incríveis e desbloqueie carros cada vez mais rápidos.",
  },

  {
    id: 4,
    title: "Football Champions",
    category: "Esportes",
    platform: "PC • PS5 • Xbox",
    price: 229.9,
    oldPrice: 299.9,
    discount: 23,
    rating: 4.8,
    image:
      "https://images.unsplash.com/photo-1553778263-73a83bab9b0c?auto=format&fit=crop&w=700&q=80",
    description:
      "Monte seu time, dispute campeonatos e leve sua equipe ao topo do futebol mundial.",
  },

  {
    id: 5,
    title: "Shadow Warrior",
    category: "Ação",
    platform: "PC • PS5",
    price: 99.9,
    oldPrice: 159.9,
    discount: 38,
    rating: 4.6,
    image:
      "https://images.unsplash.com/photo-1538481199705-c710c4e965fc?auto=format&fit=crop&w=700&q=80",
    description:
      "Enfrente inimigos poderosos em batalhas intensas utilizando habilidades e equipamentos especiais.",
  },

  {
    id: 6,
    title: "Dragon Kingdom",
    category: "RPG",
    platform: "PC • PS5 • Xbox",
    price: 179.9,
    oldPrice: 249.9,
    discount: 28,
    rating: 4.9,
    image:
      "https://images.unsplash.com/photo-1579373903781-fd5c0c30c4cd?auto=format&fit=crop&w=700&q=80",
    description:
      "Entre em um reino fantástico dominado por dragões e descubra uma história épica.",
  },

  {
    id: 7,
    title: "Street Fighter",
    category: "Ação",
    platform: "PC • PS5 • Xbox",
    price: 159.9,
    oldPrice: 219.9,
    discount: 27,
    rating: 4.7,
    image:
      "https://images.unsplash.com/photo-1560419015-7c427e8ae5ba?auto=format&fit=crop&w=700&q=80",
    description:
      "Escolha seu lutador favorito e enfrente jogadores em batalhas rápidas e competitivas.",
  },

  {
    id: 8,
    title: "Racing Horizon",
    category: "Corrida",
    platform: "PC • PS5 • Xbox",
    price: 139.9,
    oldPrice: 199.9,
    discount: 30,
    rating: 4.6,
    image:
      "https://images.unsplash.com/photo-1503736334956-4c8f8e92946d?auto=format&fit=crop&w=700&q=80",
    description:
      "Explore grandes cidades, personalize seus carros e participe de corridas emocionantes.",
  },
];

// ===============================
// ELEMENTOS
// ===============================

const gamesGrid = document.getElementById("gamesGrid");
const emptyState = document.getElementById("emptyState");

const cartSidebar = document.getElementById("cartSidebar");
const cartItems = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");

const overlay = document.getElementById("overlay");

const cartCount = document.querySelector(".cart-count");
const favoriteCount = document.querySelector(".favorite-count");

const searchPanel = document.getElementById("searchPanel");
const searchInput = document.getElementById("searchInput");

const menuBtn = document.getElementById("menuBtn");
const nav = document.getElementById("nav");

const gameModal = document.getElementById("gameModal");

const toast = document.getElementById("toast");
const toastMessage = document.getElementById("toastMessage");

// ===============================
// ESTADO
// ===============================

let cart = JSON.parse(localStorage.getItem("gamezone-cart")) || [];

let favorites = JSON.parse(localStorage.getItem("gamezone-favorites")) || [];

let currentFilter = "Todos";

let selectedGame = null;

// ===============================
// FORMATAÇÃO
// ===============================

function formatPrice(value) {
  return value.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
}

// ===============================
// RENDER JOGOS
// ===============================

function renderGames(list = games) {
  gamesGrid.innerHTML = "";

  if (list.length === 0) {
    emptyState.classList.add("show");

    return;
  }

  emptyState.classList.remove("show");

  list.forEach((game) => {
    const isFavorite = favorites.includes(game.id);

    const card = document.createElement("article");

    card.className = "game-card";

    card.innerHTML = `

            <div class="game-image">

                <img
                    src="${game.image}"
                    alt="${game.title}"
                    loading="lazy"
                >

                <span class="game-discount">
                    -${game.discount}%
                </span>

                <button
                    class="game-favorite ${isFavorite ? "liked" : ""}"
                    data-favorite="${game.id}"
                    aria-label="Favoritar ${game.title}"
                >
                    <i class="${isFavorite ? "fa-solid" : "fa-regular"} fa-heart"></i>
                </button>

            </div>

            <div class="game-info">

                <span class="game-platform">
                    ${game.platform}
                </span>

                <h3 class="game-title">
                    ${game.title}
                </h3>

                <div class="game-rating">

                    <i class="fa-solid fa-star"></i>

                    ${game.rating}

                    <span>
                        • ${game.category}
                    </span>

                </div>

                <div class="game-price">

                    <div class="price">

                        <span class="old-price">
                            ${formatPrice(game.oldPrice)}
                        </span>

                        <strong class="current-price">
                            ${formatPrice(game.price)}
                        </strong>

                    </div>

                    <button
                        class="add-cart"
                        data-cart="${game.id}"
                        aria-label="Adicionar ${game.title}"
                    >
                        <i class="fa-solid fa-cart-plus"></i>
                    </button>

                </div>

            </div>
        `;

    gamesGrid.appendChild(card);
  });
}

// ===============================
// FILTROS
// ===============================

function filterGames() {
  const searchTerm = searchInput.value.toLowerCase().trim();

  const filtered = games.filter((game) => {
    const matchesCategory =
      currentFilter === "Todos" || game.category === currentFilter;

    const matchesSearch =
      game.title.toLowerCase().includes(searchTerm) ||
      game.category.toLowerCase().includes(searchTerm) ||
      game.platform.toLowerCase().includes(searchTerm);

    return matchesCategory && matchesSearch;
  });

  renderGames(filtered);
}

document.querySelectorAll(".filter").forEach((button) => {
  button.addEventListener("click", () => {
    document
      .querySelectorAll(".filter")
      .forEach((btn) => btn.classList.remove("active"));

    button.classList.add("active");

    currentFilter = button.dataset.filter;

    filterGames();
  });
});

// ===============================
// CATEGORIAS
// ===============================

document.querySelectorAll(".category-card").forEach((button) => {
  button.addEventListener("click", () => {
    currentFilter = button.dataset.category;

    document.querySelectorAll(".filter").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.filter === currentFilter);
    });

    document.getElementById("jogos").scrollIntoView({
      behavior: "smooth",
    });

    filterGames();
  });
});

// ===============================
// FAVORITOS
// ===============================

function toggleFavorite(id) {
  if (favorites.includes(id)) {
    favorites = favorites.filter((gameId) => gameId !== id);

    showToast("Removido dos favoritos.");
  } else {
    favorites.push(id);

    showToast("Adicionado aos favoritos.");
  }

  localStorage.setItem("gamezone-favorites", JSON.stringify(favorites));

  updateFavoriteCount();

  filterGames();
}

function updateFavoriteCount() {
  favoriteCount.textContent = favorites.length;
}

// ===============================
// CARRINHO
// ===============================

function addToCart(id) {
  const existing = cart.find((item) => item.id === id);

  if (existing) {
    existing.quantity++;
  } else {
    cart.push({
      id,
      quantity: 1,
    });
  }

  saveCart();

  updateCart();

  showToast("Jogo adicionado ao carrinho.");
}

function removeFromCart(id) {
  cart = cart.filter((item) => item.id !== id);

  saveCart();

  updateCart();
}

function changeQuantity(id, amount) {
  const item = cart.find((item) => item.id === id);

  if (!item) return;

  item.quantity += amount;

  if (item.quantity <= 0) {
    removeFromCart(id);

    return;
  }

  saveCart();

  updateCart();
}

function saveCart() {
  localStorage.setItem("gamezone-cart", JSON.stringify(cart));
}

function updateCart() {
  cartItems.innerHTML = "";

  if (cart.length === 0) {
    cartItems.innerHTML = `

            <div class="cart-empty">

                <i class="fa-solid fa-cart-shopping"></i>

                <h3>Seu carrinho está vazio</h3>

                <p>
                    Adicione alguns jogos para começar.
                </p>

            </div>
        `;

    cartTotal.textContent = formatPrice(0);

    cartCount.textContent = 0;

    return;
  }

  let total = 0;
  let quantityTotal = 0;

  cart.forEach((item) => {
    const game = games.find((game) => game.id === item.id);

    if (!game) return;

    const itemTotal = game.price * item.quantity;

    total += itemTotal;

    quantityTotal += item.quantity;

    const element = document.createElement("div");

    element.className = "cart-item";

    element.innerHTML = `

            <div class="cart-item-image">

                <img
                    src="${game.image}"
                    alt="${game.title}"
                >

            </div>

            <div>

                <h4>${game.title}</h4>

                <span class="cart-item-price">
                    ${formatPrice(game.price)}
                </span>

                <div class="quantity">

                    <button
                        data-minus="${game.id}"
                    >
                        <i class="fa-solid fa-minus"></i>
                    </button>

                    <span>
                        ${item.quantity}
                    </span>

                    <button
                        data-plus="${game.id}"
                    >
                        <i class="fa-solid fa-plus"></i>
                    </button>

                </div>

            </div>

            <button
                class="remove-item"
                data-remove="${game.id}"
                aria-label="Remover ${game.title}"
            >
                <i class="fa-solid fa-trash"></i>
            </button>
        `;

    cartItems.appendChild(element);
  });

  cartTotal.textContent = formatPrice(total);

  cartCount.textContent = quantityTotal;
}

// ===============================
// EVENTOS DO CARRINHO
// ===============================

gamesGrid.addEventListener("click", (event) => {
  const cartButton = event.target.closest("[data-cart]");

  const favoriteButton = event.target.closest("[data-favorite]");

  if (cartButton) {
    const id = Number(cartButton.dataset.cart);

    addToCart(id);
  }

  if (favoriteButton) {
    const id = Number(favoriteButton.dataset.favorite);

    toggleFavorite(id);
  }
});

cartItems.addEventListener("click", (event) => {
  const plus = event.target.closest("[data-plus]");

  const minus = event.target.closest("[data-minus]");

  const remove = event.target.closest("[data-remove]");

  if (plus) {
    changeQuantity(Number(plus.dataset.plus), 1);
  }

  if (minus) {
    changeQuantity(Number(minus.dataset.minus), -1);
  }

  if (remove) {
    removeFromCart(Number(remove.dataset.remove));

    showToast("Produto removido.");
  }
});

// ===============================
// ABRIR CARRINHO
// ===============================

document.querySelector(".cart-btn").addEventListener("click", openCart);

document.getElementById("closeCart").addEventListener("click", closeCart);

overlay.addEventListener("click", closeCart);

function openCart() {
  cartSidebar.classList.add("open");

  overlay.classList.add("show");

  document.body.classList.add("no-scroll");
}

function closeCart() {
  cartSidebar.classList.remove("open");

  overlay.classList.remove("show");

  document.body.classList.remove("no-scroll");
}

// ===============================
// PESQUISA
// ===============================

document.querySelector(".search-btn").addEventListener("click", () => {
  searchPanel.classList.add("show");

  setTimeout(() => {
    searchInput.focus();
  }, 100);
});

document.getElementById("closeSearch").addEventListener("click", () => {
  searchPanel.classList.remove("show");

  searchInput.value = "";

  filterGames();
});

searchInput.addEventListener("input", filterGames);

// ===============================
// MENU MOBILE
// ===============================

menuBtn.addEventListener("click", () => {
  nav.classList.toggle("open");
});

nav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
  });
});

// ===============================
// MODAL DE JOGO
// ===============================

gamesGrid.addEventListener("dblclick", (event) => {
  const card = event.target.closest(".game-card");

  if (!card) return;

  const title = card.querySelector(".game-title").textContent.trim();

  const game = games.find((item) => item.title === title);

  if (game) {
    openGameModal(game);
  }
});

function openGameModal(game) {
  selectedGame = game;

  document.getElementById("modalImage").src = game.image;

  document.getElementById("modalImage").alt = game.title;

  document.getElementById("modalTitle").textContent = game.title;

  document.getElementById("modalCategory").textContent = game.category;

  document.getElementById("modalRating").textContent = game.rating;

  document.getElementById("modalDescription").textContent = game.description;

  document.getElementById("modalPrice").textContent = formatPrice(game.price);

  gameModal.classList.add("show");

  document.body.classList.add("no-scroll");
}

document.getElementById("closeModal").addEventListener("click", closeGameModal);

gameModal.addEventListener("click", (event) => {
  if (event.target === gameModal) {
    closeGameModal();
  }
});

function closeGameModal() {
  gameModal.classList.remove("show");

  document.body.classList.remove("no-scroll");
}

document.getElementById("modalCartBtn").addEventListener("click", () => {
  if (!selectedGame) return;

  addToCart(selectedGame.id);

  closeGameModal();

  openCart();
});

// ===============================
// NEWSLETTER
// ===============================

document.querySelector(".newsletter").addEventListener("submit", (event) => {
  event.preventDefault();

  showToast("E-mail cadastrado com sucesso!");

  event.target.reset();
});

// ===============================
// CHECKOUT
// ===============================

document.getElementById("checkoutBtn").addEventListener("click", () => {
  if (cart.length === 0) {
    showToast("Seu carrinho está vazio.");

    return;
  }

  showToast("Checkout demonstrativo iniciado.");
});

// ===============================
// TOAST
// ===============================

let toastTimeout;

function showToast(message) {
  toastMessage.textContent = message;

  toast.classList.add("show");

  clearTimeout(toastTimeout);

  toastTimeout = setTimeout(() => {
    toast.classList.remove("show");
  }, 2500);
}

// ===============================
// TECLADO
// ===============================

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeCart();

    closeGameModal();

    searchPanel.classList.remove("show");

    nav.classList.remove("open");
  }
});

// ===============================
// INICIALIZAÇÃO
// ===============================

renderGames();

updateCart();

updateFavoriteCount();
