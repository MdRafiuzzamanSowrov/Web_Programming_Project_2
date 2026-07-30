let cartCount = 0;

const toggleSpinner = (isLoading) => {
    const spinner = document.getElementById('loading-spinner');
    if (isLoading) {
        spinner.classList.remove('display-none');
    } else {
        spinner.classList.add('display-none');
    }
};

const loadGadgets = async (searchText = 'smart') => {
    toggleSpinner(true);
    try {
        const url = `https://openapi.programming-hero.com/api/phones?search=${searchText}`;
        const res = await fetch(url);
        const data = await res.json();
        displayGadgets(data.data);
    } catch (error) {
        console.error("Fetch Error:", error);
        document.getElementById('products-container').innerHTML = `<p style="grid-column: 1/-1; text-align: center; color: #ef4444;">Failed to load data. Please check your connection.</p>`;
    } finally {
        toggleSpinner(false);
    }
};

const displayGadgets = (gadgets) => {
    const container = document.getElementById('products-container');
    container.innerHTML = '';

    if (!gadgets || gadgets.length === 0) {
        container.innerHTML = `<p style="grid-column: 1/-1; text-align: center; color: var(--text-muted);">No gadgets found matching your search!</p>`;
        return;
    }

    gadgets.slice(0, 6).forEach(gadget => {
        const card = document.createElement('div');
        card.classList.add('card');
        card.innerHTML = `
            <div class="card-img-container">
                <img src="${gadget.image}" alt="${gadget.phone_name}" class="card-img">
            </div>
            <h3 class="card-title">${gadget.phone_name}</h3>
            <p class="card-desc">High-performance smart device engineered for modern connectivity.</p>
            <div class="card-footer">
                <span class="card-price">$299</span>
                <button class="btn-primary buy-btn" onclick="addToCart()">Add to Cart</button>
            </div>
        `;
        container.appendChild(card);
    });
};

const addToCart = () => {
    cartCount++;
    document.getElementById('cart-count').innerText = cartCount;
};

const handleSearch = () => {
    const query = document.getElementById('search-input').value.trim();
    if (query) {
        loadGadgets(query);
    }
};

document.getElementById('search-btn').addEventListener('click', handleSearch);
document.getElementById('search-input').addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleSearch();
});

// Initial Load
loadGadgets('watch');
