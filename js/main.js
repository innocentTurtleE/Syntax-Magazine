import { getArticles } from "./api.js"; 
import { renderArticles, initAdaptiveHeader } from "./UiRender.js";

//for search and filter(READ LATER):

let allArticles = [];
let activeCategory = "all";
let searchQuery = "";

const searchInput = document.querySelector(".searchInput input");
const navButtons = document.querySelectorAll(".navBtns button");

const heroSection = document.querySelector("#hero");
const editorsSection = document.querySelector("#editorsChoice");
const trendingGrid = document.querySelector("#trendingGrid");
const trendingTitle = document.querySelector("#trending h2");
const defaultTrendingTitle = trendingTitle ? trendingTitle.textContent : "";




async function init(){
    allArticles = await getArticles()
    renderHomeLayout();
    initFilters();
    initAdaptiveHeader();
}

init();


//search(Read Later)
function renderHomeLayout() {
    const heroCenter = allArticles.filter(a => a.placement === "hero-center");
    const heroSides = allArticles.filter(a => a.placement === "hero-side");
    const trending = allArticles.filter(a => a.placement === "trending");
const editorsChoice = allArticles.filter(a => a.placement === 'editorsChoice')

    renderArticles(document.querySelector("#heroCenter"), heroCenter, true);
    renderArticles(document.querySelector("#heroLeft"), heroSides.slice(0, 2));
    renderArticles(document.querySelector("#heroRight"), heroSides.slice(2, 4));
    renderArticles(trendingGrid, trending);
    renderArticles(document.querySelector("#editorsGrid"), editorsChoice);
}

function applyFilters() {
    const isDefaultView = activeCategory === "all" && searchQuery === "";

    // Case A: Nothing filtered -> restore the full editorial homepage
    if (isDefaultView) {
        heroSection.style.display = "";
        editorsSection.style.display = "";
        if (trendingTitle) trendingTitle.textContent = defaultTrendingTitle;
        renderHomeLayout();
        window.dispatchEvent(new Event("scroll"));
        return;
    }

    // Case B: Filter or search is active -> hide hero & dark band, show results
    heroSection.style.display = "none";
    editorsSection.style.display = "none";

    const filtered = allArticles.filter(article => {
        const matchesCategory =
            activeCategory === "all" || article.category === activeCategory;

        const matchesSearch =
            article.title.toLowerCase().includes(searchQuery) ||
            article.excerpt.toLowerCase().includes(searchQuery) ||
            article.author.toLowerCase().includes(searchQuery);

        return matchesCategory && matchesSearch;
    });

    if (trendingTitle) {
        trendingTitle.textContent = `Showing ${filtered.length} result${filtered.length === 1 ? "" : "s"}`;
    }

    renderArticles(trendingGrid, filtered);
    window.dispatchEvent(new Event("scroll"));
}

function initFilters() {
    // 1. Category pill clicks
    navButtons.forEach(btn => {
        btn.addEventListener("click", () => {
            navButtons.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");

            activeCategory = btn.dataset.category;
            applyFilters();
        });
    });

    // 2. Live search typing
    if (searchInput) {
        searchInput.addEventListener("input", event => {
            searchQuery = event.target.value.trim().toLowerCase();
            applyFilters();
        });
    }
}