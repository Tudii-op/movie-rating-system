// 1. Setup global variables and selections
const container = document.getElementById('posts-container');
const searchInput = document.getElementById('post-search');
let allPosts = [];

// Mock user mapping (since humans made these!)
const userNames = {
    1: "tudii",
    2: "Arkhon",
    3: "Zack_Dev",
    4: "Mirel_Writes",
    5: "Sisia_99"
};

// 2. Fetch the posts
async function loadPosts() {
    try {
        const response = await fetch('/assets/datas/posts.json');
        if (!response.ok) throw new Error("Could not find posts.json");
        
        allPosts = await response.json();
        
        // Sort by newest date first
        allPosts.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
        
        renderPosts(allPosts);
    } catch (err) {
        console.error("Critical Error loading posts:", err);
        if (container) container.innerHTML = `<p class="text-red-500">Failed to load community feed.</p>`;
    }
}

// 3. The Render Component
const createPostHTML = (post) => {
    const author = userNames[post.userId] || "Anonymous";
    
    return `
        <div class="bg-gray-800 border border-gray-700 p-6 rounded-2xl shadow-sm hover:border-blue-500 transition-colors">
            <div class="flex justify-between items-start mb-4">
                <div class="flex items-center gap-3">
                    <div class="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center font-bold text-white">
                        ${author[0].toUpperCase()}
                    </div>
                    <div>
                        <h4 class="font-bold text-blue-400">${author}</h4>
                        <p class="text-xs text-gray-500">${post.createdAt}</p>
                    </div>
                </div>
                <div class="bg-gray-900 px-3 py-1 rounded-lg border border-gray-700">
                    <span class="text-yellow-400 font-bold">★ ${post.rating}</span>
                </div>
            </div>

            <p class="text-gray-200 leading-relaxed text-lg mb-6">
                "${post.content}"
            </p>

            <div class="flex items-center gap-6 pt-4 border-t border-gray-700">
                <button class="flex items-center gap-2 text-gray-400 hover:text-red-500 transition">
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                    </svg>
                    <span class="text-sm">${post.likes} Likes</span>
                </button>
                
                <button class="text-gray-500 hover:text-white text-sm">
                    Reply
                </button>
            </div>
        </div>
    `;
};

// 4. Render Function
function renderPosts(data) {
    if (!container) return;
    
    if (data.length === 0) {
        container.innerHTML = `<p class="text-gray-500 text-center py-10">No discussions found.</p>`;
        return;
    }

    container.innerHTML = data.map(createPostHTML).join('');
}

// 5. Search Logic
searchInput?.addEventListener('input', (e) => {
    const term = e.target.value.toLowerCase();
    const filtered = allPosts.filter(p => 
        p.content.toLowerCase().includes(term) || 
        (userNames[p.userId] && userNames[p.userId].toLowerCase().includes(term))
    );
    renderPosts(filtered);
});

// Start the script
loadPosts();