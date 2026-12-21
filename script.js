const API_KEY = "30c6a35f";

const form = document.querySelector("#search-form");
const input = document.querySelector("#search-input");
const results = document.querySelector("#results");
const message = document.querySelector("#message");
const details = document.querySelector("#details");

form.addEventListener("submit", async function(event) {
    event.preventDefault();

    const title = input.value.trim();

    if (title === "") {
        return;
    }

    await searchMovies(title);
});

async function searchMovies(title) {
    results.innerHTML = "";
    details.innerHTML = "";
    message.textContent = "завантаження...";

    try {
        const response = await fetch(
            `https://www.omdbapi.com/?apikey=${API_KEY}&s=${encodeURIComponent(title)}`
        );

        if (!response.ok) {
            throw new Error(`HTTP ${response.status}`);
        }

        const data = await response.json();

        if (data.Response === "False") {
            throw new Error("фільми не знайдено");
        }

        message.textContent = "";

        data.Search.forEach(movie => {
            const poster = movie.Poster === "N/A"
                ? "https://placehold.co/300x450?text=No+poster"
                : movie.Poster;

            results.innerHTML += `
                <div class="col-md-4 col-lg-3">
                    <div class="card">

                        <img src="${poster}" class="card-img-top" alt="постер">

                        <div class="card-body">
                            <h5 class="card-title">${movie.Title}</h5>

                            <p class="card-text">
                                рік: ${movie.Year}
                            </p>

                            <button
                                class="btn btn-primary details-btn"
                                data-id="${movie.imdbID}">
                                детальніше
                            </button>
                        </div>

                    </div>
                </div>
            `;
        });

        document.querySelectorAll(".details-btn").forEach(button => {
            button.addEventListener("click", function() {
                getMovieDetails(button.dataset.id);
            });
        });

    } catch (error) {
        message.textContent = error.message;
    }
}

async function getMovieDetails(id) {
    details.innerHTML = "завантаження...";

    try {
        const response = await axios.get(
            `https://www.omdbapi.com/?apikey=${API_KEY}&i=${id}`
        );

        const movie = response.data;

        if (movie.Response === "False") {
            throw new Error("інформацію не знайдено");
        }

        const poster = movie.Poster === "N/A"
            ? "https://placehold.co/300x450?text=No+poster"
            : movie.Poster;

        details.innerHTML = `
            <div class="card p-4">

                <h2 class="mb-4">${movie.Title}</h2>

                <div class="details-content">

                    <img src="${poster}" alt="постер">

                    <div>
                        <p><strong>рік:</strong> ${movie.Year}</p>

                        <p><strong>жанр:</strong> ${movie.Genre}</p>

                        <p><strong>рейтинг:</strong> ${movie.imdbRating}</p>

                        <p><strong>режисер:</strong> ${movie.Director}</p>

                        <p><strong>опис:</strong> ${movie.Plot}</p>
                    </div>

                </div>

            </div>
        `;

        details.scrollIntoView({ behavior: "smooth" });

    } catch (error) {
        details.textContent = "помилка завантаження інформації";
        console.error(error);
    }
}