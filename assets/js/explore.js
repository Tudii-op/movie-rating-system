import { loadAllMovies, allMovies } from './movies.js';

// 1. Move these to the TOP of the file
const grid = document.getElementById('explore-grid');
const countLabel = document.getElementById('results-count'); // This was causing the error
const searchInput = document.getElementById('search-input');
const genreFilter = document.getElementById('genre-filter');

const genres = [
    "Action", "Adventure", "Animated", "Biography", "Comedy", "Crime", 
    "Dance", "Disaster", "Documentary", "Drama", "Erotic", "Family", 
    "Fantasy", "Found Footage", "Historical", "Horror", "Independent", 
    "Legal", "Live Action", "Martial Arts", "Musical", "Mystery", 
    "Noir", "Performance", "Political", "Romance", "Satire", 
    "Science Fiction", "Short", "Silent", "Slasher", "Sports", 
    "Spy", "Superhero", "Supernatural", "Suspense", "Teen", 
    "Thriller", "War", "Western"
];

const createCard = (movie) => {
    const image = movie.thumbnail || 'https://via.placeholder.com/300x450?text=No+Image';
    return `
        <div class="bg-gray-800 rounded-lg overflow-hidden shadow-lg hover:scale-105 transition">
            <img src="${image}" class="w-full h-72 object-cover" alt="${movie.title}">
            <div class="p-3">
                <h3 class="font-bold text-sm truncate">${movie.title}</h3>
                <p class="text-gray-400 text-xs">${movie.year}</p>
            </div>
        </div>
    `;
};

// 2. The render function can now "see" countLabel and grid
function render(movies) {
    if (countLabel) {
        countLabel.innerText = `Showing ${movies.length} movies`;
    }
    if (grid) {
        grid.innerHTML = movies.slice(0, 40).map(createCard).join('');
    }
}

function setupGenreDropdown() {
    if (!genreFilter) return;
    genres.forEach(genre => {
        const option = document.createElement('option');
        option.value = genre;
        option.textContent = genre;
        genreFilter.appendChild(option);
    });
}

function applyFilters() {
    const searchTerm = searchInput.value.toLowerCase();
    const selectedGenre = genreFilter.value;

    const filtered = allMovies.filter(movie => {
        const matchesSearch = movie.title.toLowerCase().includes(searchTerm);
        const matchesGenre = selectedGenre === 'all' || 
            (movie.genres && movie.genres.includes(selectedGenre));
        return matchesSearch && matchesGenre;
    });

    render(filtered);
}

// 3. Initialize everything
loadAllMovies().then(() => {
    setupGenreDropdown();
    render(allMovies);
    
    searchInput?.addEventListener('input', applyFilters);
    genreFilter?.addEventListener('change', applyFilters);
});