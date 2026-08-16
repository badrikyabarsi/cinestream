/**
 * CineStream - Interactive Movie Discovery Platform
 */

// Movie Database
const MOVIES = [
  {
    id: 1,
    title: "Dune: Part Two",
    year: 2024,
    rating: 8.6,
    duration: "2h 46m",
    quality: "4K ULTRA HD",
    genres: ["Sci-Fi", "Adventure", "Drama"],
    director: "Denis Villeneuve",
    cast: ["Timothée Chalamet", "Zendaya", "Rebecca Ferguson", "Javier Bardem"],
    poster: "https://images.unsplash.com/photo-1534447677768-be436bb09401?w=600&auto=format&fit=crop&q=80",
    backdrop: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?w=1600&auto=format&fit=crop&q=80",
    synopsis: "Paul Atreides unites with Chani and the Fremen while seeking revenge against the conspirators who destroyed his family. Facing a choice between the love of his life and the fate of the known universe, he endeavors to prevent a terrible future only he can foresee.",
    trailerId: "Way9Dexny3w",
    featured: true,
    trending: true
  },
  {
    id: 2,
    title: "Interstellar",
    year: 2014,
    rating: 8.7,
    duration: "2h 49m",
    quality: "4K ULTRA HD",
    genres: ["Sci-Fi", "Drama", "Adventure"],
    director: "Christopher Nolan",
    cast: ["Matthew McConaughey", "Anne Hathaway", "Jessica Chastain", "Michael Caine"],
    poster: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=600&auto=format&fit=crop&q=80",
    backdrop: "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=1600&auto=format&fit=crop&q=80",
    synopsis: "When Earth becomes uninhabitable in the future, a farmer and ex-NASA pilot, Joseph Cooper, is tasked to pilot a spacecraft, along with a team of researchers, to find a new planet for humans.",
    trailerId: "zSWdZVtXT7E",
    trending: true
  },
  {
    id: 3,
    title: "Oppenheimer",
    year: 2023,
    rating: 8.9,
    duration: "3h 00m",
    quality: "4K IMAX",
    genres: ["Drama", "History", "Thriller"],
    director: "Christopher Nolan",
    cast: ["Cillian Murphy", "Emily Blunt", "Matt Damon", "Robert Downey Jr."],
    poster: "https://images.unsplash.com/photo-1579202673506-ca3ce28943ef?w=600&auto=format&fit=crop&q=80",
    backdrop: "https://images.unsplash.com/photo-1506703719100-a0f3a48c0f86?w=1600&auto=format&fit=crop&q=80",
    synopsis: "The story of American scientist J. Robert Oppenheimer and his role in the development of the atomic bomb during World War II.",
    trailerId: "uYPbbksJxIg",
    trending: true
  },
  {
    id: 4,
    title: "Spider-Man: Across the Spider-Verse",
    year: 2023,
    rating: 8.7,
    duration: "2h 20m",
    quality: "4K ULTRA HD",
    genres: ["Animation", "Action", "Adventure"],
    director: "Joaquim Dos Santos, Kemp Powers",
    cast: ["Shameik Moore", "Hailee Steinfeld", "Oscar Isaac", "Daniel Kaluuya"],
    poster: "https://images.unsplash.com/photo-1635805737707-575885ab0820?w=600&auto=format&fit=crop&q=80",
    backdrop: "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=1600&auto=format&fit=crop&q=80",
    synopsis: "Miles Morales catapults across the Multiverse, where he encounters a team of Spider-People charged with protecting its very existence. When the heroes clash on how to handle a new threat, Miles must redefine what it means to be a hero.",
    trailerId: "cqGjhVJWtEg",
    trending: true
  },
  {
    id: 5,
    title: "The Dark Knight",
    year: 2008,
    rating: 9.0,
    duration: "2h 32m",
    quality: "4K REMASTER",
    genres: ["Action", "Crime", "Drama"],
    director: "Christopher Nolan",
    cast: ["Christian Bale", "Heath Ledger", "Aaron Eckhart", "Michael Caine"],
    poster: "https://images.unsplash.com/photo-1509281373149-e957c6296406?w=600&auto=format&fit=crop&q=80",
    backdrop: "https://images.unsplash.com/photo-1514306191717-452ec28c7814?w=1600&auto=format&fit=crop&q=80",
    synopsis: "When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological and physical tests of his ability to fight injustice.",
    trailerId: "EXeTwQWrcwY",
    trending: false
  },
  {
    id: 6,
    title: "Inception",
    year: 2010,
    rating: 8.8,
    duration: "2h 28m",
    quality: "4K ULTRA HD",
    genres: ["Action", "Sci-Fi", "Thriller"],
    director: "Christopher Nolan",
    cast: ["Leonardo DiCaprio", "Joseph Gordon-Levitt", "Elliot Page", "Tom Hardy"],
    poster: "https://images.unsplash.com/photo-1478760329108-5c3ed9d495a0?w=600&auto=format&fit=crop&q=80",
    backdrop: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1600&auto=format&fit=crop&q=80",
    synopsis: "A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O., but his tragic past may doom the project.",
    trailerId: "YoHD9XEInc0",
    trending: false
  },
  {
    id: 7,
    title: "Blade Runner 2049",
    year: 2017,
    rating: 8.0,
    duration: "2h 44m",
    quality: "4K HDR",
    genres: ["Sci-Fi", "Mystery", "Thriller"],
    director: "Denis Villeneuve",
    cast: ["Ryan Gosling", "Harrison Ford", "Ana de Armas", "Sylvia Hoeks"],
    poster: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=600&auto=format&fit=crop&q=80",
    backdrop: "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=1600&auto=format&fit=crop&q=80",
    synopsis: "Young Blade Runner K's discovery of a long-buried secret leads him to track down former Blade Runner Rick Deckard, who's been missing for thirty years.",
    trailerId: "gCcx85zbxz4",
    trending: false
  },
  {
    id: 8,
    title: "Parasite",
    year: 2019,
    rating: 8.5,
    duration: "2h 12m",
    quality: "4K ULTRA HD",
    genres: ["Drama", "Thriller", "Crime"],
    director: "Bong Joon-ho",
    cast: ["Song Kang-ho", "Lee Sun-kyun", "Cho Yeo-jeong", "Choi Woo-shik"],
    poster: "https://images.unsplash.com/photo-1485846234645-a62644f84728?w=600&auto=format&fit=crop&q=80",
    backdrop: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1600&auto=format&fit=crop&q=80",
    synopsis: "Greed and class discrimination threaten the newly formed symbiotic relationship between the wealthy Park family and the destitute Kim clan.",
    trailerId: "5xH0R_fx5Gs",
    trending: false
  },
  {
    id: 9,
    title: "Spirited Away",
    year: 2001,
    rating: 8.6,
    duration: "2h 05m",
    quality: "1080p HD",
    genres: ["Animation", "Adventure", "Drama"],
    director: "Hayao Miyazaki",
    cast: ["Rumi Hiiragi", "Miyu Irino", "Mari Natsuki", "Takashi Naito"],
    poster: "https://images.unsplash.com/photo-1578632767115-351597cf2477?w=600&auto=format&fit=crop&q=80",
    backdrop: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1600&auto=format&fit=crop&q=80",
    synopsis: "During her family's move to the suburbs, a sullen 10-year-old girl wanders into a world ruled by gods, witches, and spirits, a world where humans are changed into beasts.",
    trailerId: "ByXuk9QqQkk",
    trending: false
  },
  {
    id: 10,
    title: "The Matrix",
    year: 1999,
    rating: 8.7,
    duration: "2h 16m",
    quality: "4K REMASTER",
    genres: ["Action", "Sci-Fi"],
    director: "Lana Wachowski, Lilly Wachowski",
    cast: ["Keanu Reeves", "Laurence Fishburne", "Carrie-Anne Moss", "Hugo Weaving"],
    poster: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=600&auto=format&fit=crop&q=80",
    backdrop: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=1600&auto=format&fit=crop&q=80",
    synopsis: "When a beautiful stranger leads computer hacker Neo to a forbidding underworld, he discovers the shocking truth--the life he knows is the elaborate deception of an evil cyber-intelligence.",
    trailerId: "vKQi3bBA1y8",
    trending: false
  },
  {
    id: 11,
    title: "Gladiator II",
    year: 2024,
    rating: 7.8,
    duration: "2h 28m",
    quality: "4K ULTRA HD",
    genres: ["Action", "Adventure", "Drama"],
    director: "Ridley Scott",
    cast: ["Paul Mescal", "Pedro Pascal", "Denzel Washington", "Connie Nielsen"],
    poster: "https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?w=600&auto=format&fit=crop&q=80",
    backdrop: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=1600&auto=format&fit=crop&q=80",
    synopsis: "Years after witnessing the death of the revered hero Maximus at the hands of his uncle, Lucius must enter the Colosseum after his home is conquered by the tyrannical Emperors who now lead Rome with an iron fist.",
    trailerId: "4rgYUipGJNo",
    trending: true
  },
  {
    id: 12,
    title: "Avengers: Endgame",
    year: 2019,
    rating: 8.4,
    duration: "3h 01m",
    quality: "4K IMAX",
    genres: ["Action", "Adventure", "Sci-Fi"],
    director: "Anthony Russo, Joe Russo",
    cast: ["Robert Downey Jr.", "Chris Evans", "Mark Ruffalo", "Chris Hemsworth"],
    poster: "https://images.unsplash.com/photo-1608889476561-6242cfdbf622?w=600&auto=format&fit=crop&q=80",
    backdrop: "https://images.unsplash.com/photo-1534447677768-be436bb09401?w=1600&auto=format&fit=crop&q=80",
    synopsis: "After the devastating events of Infinity War, the universe is in ruins. With the help of remaining allies, the Avengers assemble once more in order to reverse Thanos' actions and restore balance to the universe.",
    trailerId: "TcMBFSGVi1c",
    trending: true
  }
];

// App State
let state = {
  currentGenre: "all",
  searchQuery: "",
  sortBy: "popularity",
  watchlist: JSON.parse(localStorage.getItem("cinestream_watchlist") || "[]")
};

// DOM Elements
const moviesGrid = document.getElementById("movies-grid");
const resultsCount = document.getElementById("results-count");
const emptyState = document.getElementById("empty-state");
const genrePills = document.querySelectorAll(".genre-pill");
const navLinks = document.querySelectorAll(".nav-link");
const searchInput = document.getElementById("movie-search-input");
const clearSearchBtn = document.getElementById("clear-search-btn");
const sortSelect = document.getElementById("sort-select");
const catalogTitle = document.getElementById("catalog-title");

// Modal Elements
const movieModal = document.getElementById("movie-modal");
const modalCloseBtn = document.getElementById("modal-close-btn");
const modalContent = document.getElementById("modal-content");

// Watchlist Drawer Elements
const watchlistDrawer = document.getElementById("watchlist-drawer");
const watchlistToggleBtn = document.getElementById("watchlist-toggle-btn");
const drawerCloseBtn = document.getElementById("drawer-close-btn");
const watchlistBadge = document.getElementById("watchlist-badge");
const drawerCount = document.getElementById("drawer-count");
const watchlistItemsContainer = document.getElementById("watchlist-items-container");
const clearWatchlistBtn = document.getElementById("clear-watchlist-btn");
const toastContainer = document.getElementById("toast-container");

// Hero Elements
const heroBackdrop = document.getElementById("hero-backdrop");
const heroTitle = document.getElementById("hero-title");
const heroDesc = document.getElementById("hero-description");
const heroWatchTrailerBtn = document.getElementById("hero-watch-trailer-btn");
const heroAddWatchlistBtn = document.getElementById("hero-add-watchlist-btn");
const heroDetailsBtn = document.getElementById("hero-details-btn");

// Initialize Spotlight
function initHero() {
  const featured = MOVIES.find(m => m.featured) || MOVIES[0];
  heroBackdrop.style.backgroundImage = `url('${featured.backdrop}')`;
  heroTitle.textContent = featured.title;
  heroDesc.textContent = featured.synopsis;
  
  heroWatchTrailerBtn.onclick = () => openMovieModal(featured.id, true);
  heroDetailsBtn.onclick = () => openMovieModal(featured.id, false);
  
  updateHeroWatchlistBtn(featured.id);
  heroAddWatchlistBtn.onclick = () => {
    toggleWatchlist(featured.id);
    updateHeroWatchlistBtn(featured.id);
  };
}

function updateHeroWatchlistBtn(id) {
  const isSaved = state.watchlist.includes(id);
  if (isSaved) {
    heroAddWatchlistBtn.innerHTML = `
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path>
      </svg>
      In Watchlist
    `;
    heroAddWatchlistBtn.style.borderColor = "var(--primary)";
    heroAddWatchlistBtn.style.color = "#a5b4fc";
  } else {
    heroAddWatchlistBtn.innerHTML = `
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <path d="M12 5v14M5 12h14"/>
      </svg>
      Add to Watchlist
    `;
    heroAddWatchlistBtn.style.borderColor = "";
    heroAddWatchlistBtn.style.color = "";
  }
}

// Filter and Sort Movies
function getFilteredMovies() {
  let list = [...MOVIES];

  // Search filter
  if (state.searchQuery.trim() !== "") {
    const q = state.searchQuery.toLowerCase();
    list = list.filter(m => 
      m.title.toLowerCase().includes(q) ||
      m.director.toLowerCase().includes(q) ||
      m.genres.some(g => g.toLowerCase().includes(q)) ||
      m.cast.some(c => c.toLowerCase().includes(q))
    );
  }

  // Genre / Nav filter
  if (state.currentGenre === "trending") {
    list = list.filter(m => m.trending);
  } else if (state.currentGenre === "top_rated") {
    list = list.filter(m => m.rating >= 8.6);
  } else if (state.currentGenre !== "all") {
    list = list.filter(m => m.genres.includes(state.currentGenre));
  }

  // Sort
  if (state.sortBy === "rating-desc") {
    list.sort((a, b) => b.rating - a.rating);
  } else if (state.sortBy === "year-desc") {
    list.sort((a, b) => b.year - a.year);
  } else if (state.sortBy === "title-asc") {
    list.sort((a, b) => a.title.localeCompare(b.title));
  } else {
    // Default popularity
    list.sort((a, b) => b.rating * (b.trending ? 1.2 : 1) - a.rating * (a.trending ? 1.2 : 1));
  }

  return list;
}

// Render Movie Cards
function renderMovies() {
  const filtered = getFilteredMovies();
  resultsCount.textContent = `${filtered.length} titles`;

  if (filtered.length === 0) {
    moviesGrid.innerHTML = "";
    emptyState.classList.remove("hidden");
    return;
  }

  emptyState.classList.add("hidden");

  moviesGrid.innerHTML = filtered.map(movie => {
    const isSaved = state.watchlist.includes(movie.id);
    return `
      <article class="movie-card" data-id="${movie.id}">
        <div class="poster-wrapper">
          <img src="${movie.poster}" alt="${movie.title} Poster" class="movie-poster" loading="lazy">
          <div class="card-rating-badge">
            <span>★</span> ${movie.rating.toFixed(1)}
          </div>
          <button class="card-fav-btn ${isSaved ? 'active' : ''}" data-fav-id="${movie.id}" title="${isSaved ? 'Remove from Watchlist' : 'Add to Watchlist'}">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="${isSaved ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2">
              <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path>
            </svg>
          </button>
          <div class="card-overlay">
            <button class="card-quick-btn" data-modal-id="${movie.id}">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <polygon points="5 3 19 12 5 21 5 3"></polygon>
              </svg>
              View Details
            </button>
          </div>
        </div>
        <div class="card-info">
          <h3 class="card-title" title="${movie.title}">${movie.title}</h3>
          <div class="card-meta-row">
            <span>${movie.year}</span>
            <span>${movie.duration}</span>
          </div>
          <div class="card-genre-tags">
            ${movie.genres.slice(0, 2).map(g => `<span class="tag-pill">${g}</span>`).join('')}
          </div>
        </div>
      </article>
    `;
  }).join('');

  // Attach card event listeners
  document.querySelectorAll(".movie-card").forEach(card => {
    card.addEventListener("click", (e) => {
      if (e.target.closest(".card-fav-btn")) {
        const id = parseInt(e.target.closest(".card-fav-btn").dataset.favId);
        toggleWatchlist(id);
        return;
      }
      const id = parseInt(card.dataset.id);
      openMovieModal(id, false);
    });
  });
}

// Watchlist Functionality
function toggleWatchlist(movieId) {
  const movie = MOVIES.find(m => m.id === movieId);
  if (!movie) return;

  const idx = state.watchlist.indexOf(movieId);
  if (idx > -1) {
    state.watchlist.splice(idx, 1);
    showToast(`Removed "${movie.title}" from Watchlist`);
  } else {
    state.watchlist.push(movieId);
    showToast(`Added "${movie.title}" to Watchlist! ✨`);
  }

  localStorage.setItem("cinestream_watchlist", JSON.stringify(state.watchlist));
  updateWatchlistBadges();
  renderMovies();
  renderWatchlistDrawer();
  initHero();
}

function updateWatchlistBadges() {
  const count = state.watchlist.length;
  watchlistBadge.textContent = count;
  drawerCount.textContent = count;
}

function renderWatchlistDrawer() {
  const savedMovies = MOVIES.filter(m => state.watchlist.includes(m.id));

  if (savedMovies.length === 0) {
    watchlistItemsContainer.innerHTML = `
      <div class="drawer-empty-msg">
        <p style="font-size: 2.5rem; margin-bottom: 10px;">🍿</p>
        <h4>Your Watchlist is empty</h4>
        <p style="font-size: 0.85rem; margin-top: 6px;">Browse movies and click the bookmark button to save them here for later.</p>
      </div>
    `;
    clearWatchlistBtn.style.display = "none";
    return;
  }

  clearWatchlistBtn.style.display = "block";
  watchlistItemsContainer.innerHTML = savedMovies.map(movie => `
    <div class="watchlist-item">
      <img src="${movie.poster}" alt="${movie.title}" class="watchlist-thumb">
      <div class="watchlist-info">
        <h4 class="watchlist-item-title" onclick="openMovieModal(${movie.id}, false)">${movie.title}</h4>
        <div class="watchlist-item-meta">⭐ ${movie.rating} • ${movie.year} • ${movie.duration}</div>
      </div>
      <button class="watchlist-item-remove" onclick="toggleWatchlist(${movie.id})" title="Remove from watchlist">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <polyline points="3 6 5 6 21 6"></polyline>
          <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
        </svg>
      </button>
    </div>
  `).join('');
}

// Modal View
function openMovieModal(movieId, autoplayTrailer = false) {
  const movie = MOVIES.find(m => m.id === movieId);
  if (!movie) return;

  const isSaved = state.watchlist.includes(movie.id);

  modalContent.innerHTML = `
    <div class="modal-trailer-wrapper">
      <iframe 
        src="https://www.youtube-nocookie.com/embed/${movie.trailerId}?autoplay=${autoplayTrailer ? 1 : 0}&rel=0&modestbranding=1" 
        title="${movie.title} Trailer" 
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
        allowfullscreen>
      </iframe>
    </div>
    <div class="modal-body">
      <div class="modal-header-row">
        <div>
          <h2 class="modal-title">${movie.title}</h2>
          <div class="modal-meta-bar">
            <span class="badge quality">${movie.quality}</span>
            <span class="badge rating"><span class="star">★</span> ${movie.rating} / 10</span>
            <span>${movie.year}</span>
            <span>•</span>
            <span>${movie.duration}</span>
          </div>
        </div>
      </div>

      <div class="modal-genres">
        ${movie.genres.map(g => `<span class="modal-genre-tag">${g}</span>`).join('')}
      </div>

      <p class="modal-synopsis">${movie.synopsis}</p>

      <div class="modal-info-grid">
        <div class="info-item">
          <div class="info-label">Director</div>
          <div class="info-value">${movie.director}</div>
        </div>
        <div class="info-item">
          <div class="info-label">Starring Cast</div>
          <div class="info-value">${movie.cast.join(', ')}</div>
        </div>
      </div>

      <div class="modal-actions">
        <button class="btn btn-primary" id="modal-fav-toggle-btn">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="${isSaved ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2">
            <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path>
          </svg>
          ${isSaved ? 'In Watchlist' : 'Add to Watchlist'}
        </button>
      </div>
    </div>
  `;

  // Attach modal action listener
  document.getElementById("modal-fav-toggle-btn").onclick = () => {
    toggleWatchlist(movie.id);
    openMovieModal(movie.id, false); // Refresh modal view
  };

  movieModal.classList.add("open");
  movieModal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeMovieModal() {
  movieModal.classList.remove("open");
  movieModal.setAttribute("aria-hidden", "true");
  modalContent.innerHTML = ""; // Stop trailer audio
  document.body.style.overflow = "";
}

// Toast Notifications
function showToast(message) {
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.innerHTML = `
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
      <polyline points="22 4 12 14.01 9 11.01"></polyline>
    </svg>
    <span>${message}</span>
  `;
  toastContainer.appendChild(toast);
  setTimeout(() => {
    toast.remove();
  }, 3000);
}

// Event Listeners Setup
function initEvents() {
  // Genre Filter Pills
  genrePills.forEach(pill => {
    pill.addEventListener("click", () => {
      genrePills.forEach(p => p.classList.remove("active"));
      pill.classList.add("active");
      state.currentGenre = pill.dataset.genre;
      catalogTitle.textContent = state.currentGenre === "all" ? "Explore All Movies" : `${state.currentGenre} Movies`;
      renderMovies();
    });
  });

  // Top Nav Links
  navLinks.forEach(link => {
    link.addEventListener("click", () => {
      navLinks.forEach(l => l.classList.remove("active"));
      link.classList.add("active");
      const filter = link.dataset.filter;
      state.currentGenre = filter;
      
      // Sync pill active state if matching
      genrePills.forEach(p => {
        if (p.dataset.genre === filter) p.classList.add("active");
        else p.classList.remove("active");
      });

      catalogTitle.textContent = link.textContent === "Home" ? "Explore All Movies" : `${link.textContent} Movies`;
      renderMovies();
    });
  });

  // Search Input
  searchInput.addEventListener("input", (e) => {
    state.searchQuery = e.target.value;
    if (state.searchQuery) {
      clearSearchBtn.classList.remove("hidden");
    } else {
      clearSearchBtn.classList.add("hidden");
    }
    renderMovies();
  });

  clearSearchBtn.addEventListener("click", () => {
    searchInput.value = "";
    state.searchQuery = "";
    clearSearchBtn.classList.add("hidden");
    renderMovies();
  });

  // Sort dropdown
  sortSelect.addEventListener("change", (e) => {
    state.sortBy = e.target.value;
    renderMovies();
  });

  // Reset filter button
  document.getElementById("reset-filter-btn").addEventListener("click", () => {
    state.currentGenre = "all";
    state.searchQuery = "";
    searchInput.value = "";
    clearSearchBtn.classList.add("hidden");
    genrePills.forEach(p => p.classList.toggle("active", p.dataset.genre === "all"));
    navLinks.forEach(l => l.classList.toggle("active", l.dataset.filter === "all"));
    renderMovies();
  });

  // Modal close handlers
  modalCloseBtn.addEventListener("click", closeMovieModal);
  movieModal.addEventListener("click", (e) => {
    if (e.target === movieModal) closeMovieModal();
  });

  // Drawer handlers
  watchlistToggleBtn.addEventListener("click", () => {
    watchlistDrawer.classList.add("open");
    watchlistDrawer.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    renderWatchlistDrawer();
  });

  drawerCloseBtn.addEventListener("click", () => {
    watchlistDrawer.classList.remove("open");
    watchlistDrawer.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  });

  watchlistDrawer.addEventListener("click", (e) => {
    if (e.target === watchlistDrawer) {
      watchlistDrawer.classList.remove("open");
      watchlistDrawer.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
    }
  });

  clearWatchlistBtn.addEventListener("click", () => {
    if (confirm("Are you sure you want to clear your entire watchlist?")) {
      state.watchlist = [];
      localStorage.removeItem("cinestream_watchlist");
      updateWatchlistBadges();
      renderMovies();
      renderWatchlistDrawer();
      showToast("Watchlist cleared");
    }
  });

  // Keyboard Escape shortcut
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (movieModal.classList.contains("open")) closeMovieModal();
      if (watchlistDrawer.classList.contains("open")) {
        watchlistDrawer.classList.remove("open");
        document.body.style.overflow = "";
      }
    }
  });
}

// Initial Run
document.addEventListener("DOMContentLoaded", () => {
  initHero();
  updateWatchlistBadges();
  renderMovies();
  initEvents();
});
