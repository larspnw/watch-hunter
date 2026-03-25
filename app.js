// Watch Hunter Dashboard JavaScript

let allListings = [];
let watchesData = [];

// Load data when page loads
document.addEventListener('DOMContentLoaded', () => {
    loadData();
});

async function loadData() {
    try {
        const response = await fetch('data.json');
        const data = await response.json();
        
        allListings = data.listings || [];
        watchesData = data.watches || [];
        
        updateStats(data);
        updateWatchesList();
        updateWatchFilter();
        renderListings();
        
        // Set up filter listeners
        document.getElementById('siteFilter').addEventListener('change', renderListings);
        document.getElementById('watchFilter').addEventListener('change', renderListings);
        document.getElementById('sortBy').addEventListener('change', renderListings);
        
    } catch (error) {
        console.error('Error loading data:', error);
        showEmptyState();
    }
}

function updateStats(data) {
    document.getElementById('totalListings').textContent = data.stats?.total_active || 0;
    document.getElementById('watchCount').textContent = data.watches?.length || 0;
    
    const lastUpdated = new Date(data.last_updated);
    document.getElementById('lastUpdated').textContent = formatRelativeTime(lastUpdated);
}

function updateWatchesList() {
    const container = document.getElementById('watchesList');
    container.innerHTML = watchesData
        .map(watch => `<div class="watch-badge">${watch}</div>`)
        .join('');
}

function updateWatchFilter() {
    const select = document.getElementById('watchFilter');
    watchesData.forEach(watch => {
        const option = document.createElement('option');
        option.value = watch;
        option.textContent = watch;
        select.appendChild(option);
    });
}

function renderListings() {
    const container = document.getElementById('listingsTable');
    
    // Get filter values
    const siteFilter = document.getElementById('siteFilter').value;
    const watchFilter = document.getElementById('watchFilter').value;
    const sortBy = document.getElementById('sortBy').value;
    
    // Filter listings
    let filtered = allListings.filter(listing => {
        if (siteFilter !== 'all' && listing.site !== siteFilter) return false;
        if (watchFilter !== 'all' && listing.watch_name !== watchFilter) return false;
        return true;
    });
    
    // Sort listings
    filtered.sort((a, b) => {
        switch (sortBy) {
            case 'newest':
                return new Date(b.first_seen) - new Date(a.first_seen);
            case 'price-low':
                return a.price - b.price;
            case 'price-high':
                return b.price - a.price;
            default:
                return 0;
        }
    });
    
    // Render table
    if (filtered.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <h3>No listings found</h3>
                <p>Try adjusting your filters or wait for the next scan</p>
            </div>
        `;
        return;
    }
    
    const html = `
        <table>
            <thead>
                <tr>
                    <th>Watch</th>
                    <th>Title</th>
                    <th>Site</th>
                    <th>Price</th>
                    <th>Age</th>
                    <th>Link</th>
                </tr>
            </thead>
            <tbody>
                ${filtered.map(listing => `
                    <tr>
                        <td><strong>${listing.watch_name}</strong></td>
                        <td>${truncate(listing.title, 60)}</td>
                        <td><span class="site-badge site-${listing.site}">${listing.site}</span></td>
                        <td class="price">$${listing.price.toFixed(2)}</td>
                        <td class="age">${formatRelativeTime(new Date(listing.first_seen))}</td>
                        <td><a href="${listing.url}" target="_blank" class="listing-link">View →</a></td>
                    </tr>
                `).join('')}
            </tbody>
        </table>
    `;
    
    container.innerHTML = html;
}

function showEmptyState() {
    const container = document.getElementById('listingsTable');
    container.innerHTML = `
        <div class="empty-state">
            <h3>⏳ Waiting for first scan</h3>
            <p>The Watch Hunter is initializing. Check back soon!</p>
        </div>
    `;
}

function truncate(str, maxLength) {
    if (str.length <= maxLength) return str;
    return str.substring(0, maxLength) + '...';
}

function formatRelativeTime(date) {
    const now = new Date();
    const diffMs = now - date;
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMins / 60);
    const diffDays = Math.floor(diffHours / 24);
    
    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    if (diffDays === 1) return 'Yesterday';
    if (diffDays < 7) return `${diffDays}d ago`;
    
    return date.toLocaleDateString();
}

// Auto-refresh every 5 minutes
setInterval(loadData, 5 * 60 * 1000);
