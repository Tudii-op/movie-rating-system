import { loadAllMovies, getMoviesByNewest, filterByRating, getSoonMovies } from './assets/js/movies.js';
const createCard = (movie) => {
    // Matching your JSON keys: 'thumbnail', 'title', 'year'
    const image = movie.thumbnail || 'https://via.placeholder.com/300x450?text=No+Image';
    const rating = (Math.random() * (9.5 - 7.0) + 7.0).toFixed(1); // Mock rating for now

    return `
        <div class="bg-gray-800 rounded-lg overflow-hidden shadow-lg hover:scale-105 transition">
            <img src="${image}" class="w-full h-64 object-cover" alt="${movie.title}">
            <div class="p-3">
                <h3 class="font-bold text-lg truncate">${movie.title}</h3>
                <p class="text-gray-400 text-sm">${movie.year} • Movie</p>
                <div class="flex items-center mt-2">
                    <span class="text-yellow-400 text-lg">★</span>
                    <span class="ml-1">${rating}</span>
                </div>
            </div>
        </div>
    `;
};
async function init() {
    await loadAllMovies();
    
    const topRatedGrid = document.getElementById('top-rated');
    const recentGrid = document.getElementById('recent');
    const soonGrid = document.getElementById('soon');

    // 1. Render Recently Released (Newest Years first)
    if (recentGrid) {
        recentGrid.innerHTML = getMoviesByNewest(8).map(createCard).join('');
    }

    // 2. Render Top Rated (Sorted by Rating)
    if (topRatedGrid) {
        topRatedGrid.innerHTML = filterByRating(4).map(createCard).join('');
    }

    // 3. Render Coming Soon (From your dedicated JSON)
    if (soonGrid) {
        soonGrid.innerHTML = getSoonMovies(4).map(createCard).join('');
    }

    // 4. Connect the Search Bar
    const searchInput = document.querySelector('input[placeholder="Search movies..."]');
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            const term = e.target.value.toLowerCase();
            
            // If searching, show results in the main grid
            if (term.trim() !== "") {
                import('./assets/js/movies.js').then(m => {
                    const results = m.search(term);
                    topRatedGrid.innerHTML = results.slice(0, 12).map(createCard).join('');
                    
                    // Hide other sections to keep it clean
                    if (recentGrid) recentGrid.parentElement.style.display = 'none';
                    if (soonGrid) soonGrid.parentElement.style.display = 'none';
                });
            } else {
                // If search is cleared, reset the UI
                init(); 
                if (recentGrid) recentGrid.parentElement.style.display = 'block';
                if (soonGrid) soonGrid.parentElement.style.display = 'block';
            }
        });
    }
}
init()