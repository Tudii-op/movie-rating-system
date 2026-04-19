const newsGrid = document.getElementById('news-grid');

const createNewsCard = (news) => `
    <div class="bg-gray-800 rounded-xl overflow-hidden border border-gray-700 hover:border-red-500 transition">
        <img src="${news.image}" class="w-full h-48 object-cover" alt="${news.title}">
        <div class="p-5">
            <div class="flex justify-between items-center mb-3">
                <span class="text-xs font-bold text-red-500 uppercase tracking-widest">${news.category}</span>
                <span class="text-xs text-gray-500">${news.date}</span>
            </div>
            <h3 class="text-xl font-bold mb-2 leading-tight">${news.title}</h3>
            <p class="text-gray-400 text-sm line-clamp-3">${news.content}</p>
            <button class="mt-4 text-red-500 text-sm font-bold hover:underline">Read Full Story →</button>
        </div>
    </div>
`;

async function loadNews() {
    const res = await fetch('/assets/datas/news.json');
    const data = await res.json();
    newsGrid.innerHTML = data.map(createNewsCard).join('');
}

loadNews();