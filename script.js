// TODO: light-dark mode toggle, search function, maybe a custom cursor that looks like a tape and custom animation that also has the same aesthetic, add home page and make the current page movies page, also add paging for the movie items
const moviesDB = [
    { id: 1, title: "Abyss Walker", year: "1989", genre: "Sci-Fi", poster: "https://images.unsplash.com/photo-1518066000714-58c45f1a2c0a?auto=format&fit=crop&w=600&q=80", summary: "A deep-sea mining crew uncovers a mysterious signal.", link: "#" },
    { id: 2, title: "Neon Tides", year: "1994", genre: "Cyberpunk", poster: "https://images.unsplash.com/photo-1535905557558-afc4877a26fc?auto=format&fit=crop&w=600&q=80", summary: "In a flooded future Tokyo, a hacker attempts to erase her footprint.", link: "#" },
    { id: 3, title: "The Leviathan Code", year: "2001", genre: "Thriller", poster: "https://images.unsplash.com/photo-1626264132473-614e7a25e68b?auto=format&fit=crop&w=600&q=80", summary: "Whale songs contain a binary code warning humanity.", link: "#" },
    { id: 4, title: "Echoes of Atlantis", year: "1978", genre: "Adventure", poster: "https://images.unsplash.com/photo-1582967788606-a171f1080cae?auto=format&fit=crop&w=600&q=80", summary: "An eccentric billionaire funds an expedition to the lost city.", link: "#" },
    { id: 5, title: "Sub-Zero", year: "1999", genre: "Action", poster: "https://images.unsplash.com/photo-1548625361-9872e423fdb1?auto=format&fit=crop&w=600&q=80", summary: "Ice pirates battle for control of the last shipping lanes.", link: "#" },
    { id: 6, title: "Digital Ocean", year: "1985", genre: "Docu", poster: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=80", summary: "First attempts to map the ocean floor using primitive modeling.", link: "#" }
];

const movieGrid = document.getElementById('movie-grid');
const homeView = document.getElementById('home-view');
const detailView = document.getElementById('detail-view');
const movingBg = document.getElementById('moving-bg');
const loaderOverlay = document.getElementById('loader-overlay');

window.addEventListener('load', () => {
    let percent = 0;
    const percentSpan = document.getElementById('load-percent');

    const interval = setInterval(() => {
        percent += Math.floor(Math.random() * 15);
        if (percent >= 100) {
            percent = 100;
            clearInterval(interval);

            const fadeOut = loaderOverlay.animate(
                [{ opacity: 1 }, { opacity: 0 }],
                { duration: 500, fill: 'forwards' }
            );

            fadeOut.onfinish = () => {
                loaderOverlay.style.display = 'none';
                renderMovies();
            };
        }
        percentSpan.innerText = percent + "%";
    }, 100);
});

document.addEventListener('mousemove', (e) => {
    const x = (window.innerWidth - e.pageX * 2) / 50;
    const y = (window.innerHeight - e.pageY * 2) / 50;

    movingBg.style.transform = `translateX(${x}px) translateY(${y}px)`;
});

function renderMovies() {
    movieGrid.innerHTML = '';
    moviesDB.forEach(movie => {
        const card = document.createElement('div');
        card.classList.add('movie-card');
        card.onclick = () => showDetails(movie.id);
        card.innerHTML = `
            <img src="${movie.poster}" alt="${movie.title}" class="card-img">
            <h3 class="card-title">${movie.title}</h3>
            <small>${movie.year}</small>
        `;
        movieGrid.appendChild(card);
    });
}

function showDetails(id) {
    const movie = moviesDB.find(m => m.id === id);
    if (!movie) return;

    document.getElementById('detail-title').innerText = movie.title;
    document.getElementById('detail-img').src = movie.poster;
    document.getElementById('detail-desc').innerText = movie.summary;
    document.getElementById('detail-link').href = movie.link;
    document.getElementById('detail-meta').innerHTML = `<span>${movie.year}</span> <span>${movie.genre}</span>`;

    const homeAnim = homeView.animate(
        [
            { opacity: 1, transform: 'scale(1) translateY(0)' },
            { opacity: 0, transform: 'scale(0.95) translateY(-20px)' }
        ],
        { duration: 300, easing: 'ease-in' }
    );

    homeAnim.onfinish = () => {
        homeView.classList.add('hidden');
        homeView.classList.remove('active');

        detailView.classList.remove('hidden');
        detailView.classList.add('active');

        window.scrollTo(0, 0);

        detailView.animate(
            [
                { opacity: 0, transform: 'translateY(30px)' },
                { opacity: 1, transform: 'translateY(0)' }
            ],
            { duration: 400, easing: 'ease-out', fill: 'forwards' }
        );
    };
}

function goHome() {
    const detailAnim = detailView.animate(
        [
            { opacity: 1, transform: 'translateY(0)' },
            { opacity: 0, transform: 'translateY(30px)' }
        ],
        { duration: 300, easing: 'ease-in' }
    );

    detailAnim.onfinish = () => {
        detailView.classList.add('hidden');
        detailView.classList.remove('active');

        homeView.classList.remove('hidden');
        homeView.classList.add('active');

        homeView.animate(
            [
                { opacity: 0, transform: 'scale(0.95) translateY(-20px)' },
                { opacity: 1, transform: 'scale(1) translateY(0)' }
            ],
            { duration: 400, easing: 'ease-out', fill: 'forwards' }
        );
    };
}

function toggleGlitch() {
    document.querySelector('.movie-detail-container').classList.toggle('glitch-active');
}
