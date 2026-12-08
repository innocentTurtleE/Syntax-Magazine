function createCard(article, isFeatured = false) {
    const titleTag = isFeatured ? 'h1' : 'h3';
    const featuredClass = isFeatured ? 'cardFeatured' : '';
    const bioHTML = isFeatured ? `<p class="cardBio">${article.excerpt}</p>` : '';
    const imgHTML = article.image
        ? `<img src="${article.image}" alt="${article.title}" loading="lazy">`
        : '';

    return `
        <article class="card ${featuredClass}">
            <a href="article.html?id=${article.id}" class="cardLink">
                <div class="imgPlaceholder">${imgHTML}</div>
                <span class="tag">${article.categoryLabel}</span>
                <${titleTag} class="cardTitle">${article.title}</${titleTag}>
                ${bioHTML}
                <div class="cardMeta">By ${article.author} - ${article.readTime}</div>
            </a>
        </article>
    `;
}

export function renderArticles(container, articles, isFeatured = false) {
    if (!container) return;
    if (articles.length === 0) {
        container.innerHTML = `<p class="emptyState">No articles found matching your search.</p>`;
        return;
    }
    container.innerHTML = articles.map(article => createCard(article, isFeatured)).join('');
}

export function initAdaptiveHeader() {
    const header = document.querySelector("header");
    const darkBands = document.querySelectorAll(".darkBand");
    if (!header || darkBands.length === 0) return;

    function checkOverlap() {
        const headerRect = header.getBoundingClientRect();
        const headerMid = headerRect.top + headerRect.height / 2;

        const isOverDark = [...darkBands].some(band => {
            const rect = band.getBoundingClientRect();
            return rect.height > 0 && rect.top <= headerMid && rect.bottom >= headerMid;
        });

        header.classList.toggle("onDark", isOverDark);
    }

    window.addEventListener("scroll", checkOverlap, { passive: true });
    window.addEventListener("resize", checkOverlap);
    checkOverlap();
}