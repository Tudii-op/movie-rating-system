export let allMovies = [];
export let soonMovies = [];

export async function loadAllMovies() {
    try {
        console.log("Attempting to fetch all JSON sources...");
        const [res2010, res2020, resSoon] = await Promise.all([
            // Use absolute paths starting with /
            fetch('/assets/datas/movies-2010.json'),
            fetch('/assets/datas/movies-2020.json'),
            fetch('/assets/datas/movies-soon.json') 
        ]);

        if (!res2010.ok || !res2020.ok || !resSoon.ok) {
            // Log which one specifically failed to help debugging
            console.error("Fetch status:", { 
                2010: res2010.status, 
                2020: res2020.status, 
                soon: resSoon.status 
            });
            throw new Error("One or more fetch requests failed.");
        }

        const data2010 = await res2010.json();
        const data2020 = await res2020.json();
        const dataSoon = await resSoon.json();

        soonMovies = dataSoon;
        allMovies = [...data2010, ...data2020, ...dataSoon];

        console.log("Data loaded! Total Searchable:", allMovies.length);
        return allMovies;
    } catch (error) {
        console.error("CRITICAL ERROR in movies.js:", error);
    }
}
// Logic for your "Coming Soon" section
export function getSoonMovies(limit = 4) {
    // Sort by year ascending so 2026 comes before 2027
    return [...soonMovies]
        .sort((a, b) => parseInt(a.year) - parseInt(b.year))
        .slice(0, limit);
}

// Updated filterByRating to include everything
export function filterByRating(limit = 100) {
    return [...allMovies]
        .sort((a, b) => {
            const rA = a.vote_average || a.rating || 0;
            const rB = b.vote_average || b.rating || 0;
            return rB - rA; 
        })
        .slice(0, limit);
}
export function getMoviesByNewest(limit = 8) {
    const currentYear = 2025; // Set the cap to the current year
    
    return [...allMovies]
        .filter(m => parseInt(m.year) <= currentYear) // 👈 This is the magic line
        .sort((a, b) => b.year - a.year) 
        .slice(0, limit);
}