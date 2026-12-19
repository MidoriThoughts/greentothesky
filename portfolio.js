const projects = [
    {
        title: "Joseph Brand Identity",
        category: "professional",
        tags: ["BR", "GD"],
        date: "2026-11-01",
        image: "assets/images/brand/joseph/mockups/JosephMockupBusinessCard.png",
        link: "projects/project-joseph.html"
    }
    // Add more projects here
];

let currentTab = "professional";
let searchQuery = "";
let selectedDiscipline = "ALL";

const grid = document.getElementById("projectsGrid");
const countDisplay = document.getElementById("projectCount");
const searchInput = document.getElementById("searchInput");
const tabButtons = document.querySelectorAll(".figma-tab");

// Custom Dropdown Elements
const dropdown = document.getElementById("filterDropdown");
const dropdownTrigger = document.getElementById("dropdownTrigger");
const dropdownLabel = document.getElementById("dropdownLabel");
const dropdownItems = document.querySelectorAll(".dropdown-item");

// Custom Scrollbar Elements
const scrollContainer = document.getElementById("scrollContainer");
const scrollTrack = document.getElementById("scrollTrack");
const scrollThumb = document.getElementById("scrollThumb");

function renderProjects() {
    const tabProjects = projects.filter(p => p.category === currentTab);

    let filtered = tabProjects.filter(p => {
        const q = searchQuery.toLowerCase();
        const matchesSearch = p.title.toLowerCase().includes(q) || p.tags.some(t => t.toLowerCase().includes(q));
        const matchesDiscipline = selectedDiscipline === "ALL" || p.tags.includes(selectedDiscipline);
        return matchesSearch && matchesDiscipline;
    });

    countDisplay.textContent = `${filtered.length} / ${tabProjects.length}`;

        let cardsHTML = filtered.map(project => `
        <a href="${project.link}" class="figma-card" title="${project.title}">
            <div class="figma-card-thumb">
                <div class="figma-badges">
                    ${project.tags.map(tag => `
                        <img src="assets/icons/stamps/${tag.toLowerCase()}.svg" class="figma-badge-img" alt="${tag}">
                    `).join("")}
                </div>
                <img src="${project.image}" alt="${project.title}">
                <div class="figma-card-gleam"></div>
            </div>
            <div class="figma-card-title">
                <span>${project.title}</span>
            </div>
        </a>
    `).join("");


    const minSlots = 12;
    const emptyCount = Math.max(0, minSlots - filtered.length);
    for (let i = 0; i < emptyCount; i++) {
        cardsHTML += `<div class="figma-card empty-slot"></div>`;
    }

    grid.innerHTML = cardsHTML;
    updateScrollbar();
}

// --- Custom Dropdown Logic ---
dropdownTrigger.addEventListener("click", (e) => {
    e.stopPropagation();
    const isOpen = dropdown.classList.toggle("open");
    dropdownTrigger.setAttribute("aria-expanded", isOpen);
});

dropdownItems.forEach(item => {
    item.addEventListener("click", () => {
        dropdownItems.forEach(i => i.classList.remove("active"));
        item.classList.add("active");
        selectedDiscipline = item.dataset.value;
        dropdownLabel.textContent = selectedDiscipline === "ALL" ? "Filter: All" : item.textContent;
        dropdown.classList.remove("open");
        dropdownTrigger.setAttribute("aria-expanded", "false");
        renderProjects();
    });
});

document.addEventListener("click", () => {
    dropdown.classList.remove("open");
    dropdownTrigger.setAttribute("aria-expanded", "false");
});

// --- Fixed-Size Custom Scrollbar Logic ---
function updateScrollbar() {
    const scrollableDistance = scrollContainer.scrollHeight - scrollContainer.clientHeight;
    const trackDistance = scrollTrack.clientHeight - scrollThumb.clientHeight;

    if (scrollableDistance <= 0) {
        scrollThumb.style.top = "0px";
        return;
    }

    const scrollRatio = scrollContainer.scrollTop / scrollableDistance;
    scrollThumb.style.top = `${scrollRatio * trackDistance}px`;
}

scrollContainer.addEventListener("scroll", updateScrollbar);
window.addEventListener("resize", updateScrollbar);

// Dragging the green thumb
let isDragging = false;
let startY = 0;
let startTop = 0;

scrollThumb.addEventListener("mousedown", (e) => {
    isDragging = true;
    startY = e.clientY;
    startTop = parseFloat(scrollThumb.style.top) || 0;
    document.body.style.userSelect = "none";
});

document.addEventListener("mousemove", (e) => {
    if (!isDragging) return;
    const trackDistance = scrollTrack.clientHeight - scrollThumb.clientHeight;
    const scrollableDistance = scrollContainer.scrollHeight - scrollContainer.clientHeight;
    const newTop = Math.min(Math.max(0, startTop + (e.clientY - startY)), trackDistance);

    scrollThumb.style.top = `${newTop}px`;
    if (trackDistance > 0) {
        scrollContainer.scrollTop = (newTop / trackDistance) * scrollableDistance;
    }
});

document.addEventListener("mouseup", () => {
    isDragging = false;
    document.body.style.userSelect = "";
});

// Folder Tabs & Search
tabButtons.forEach(btn => {
    btn.addEventListener("click", () => {
        tabButtons.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        currentTab = btn.dataset.tab;
        renderProjects();
    });
});

searchInput.addEventListener("input", e => {
    searchQuery = e.target.value;
    renderProjects();
});

renderProjects();
