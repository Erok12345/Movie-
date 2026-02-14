import movies from "./movies.js";

let cards = document.querySelector(".cards");
let searchInput = document.querySelector(".search");
let sortSelect = document.querySelector(".sort");
let searchBtn = document.querySelector(".search-btn");
let genre = document.querySelector(".genre");

function generator(list) {
    cards.innerHTML = "";

    list.forEach(m => {
        let div = document.createElement("div");
        div.className = "card";

        div.innerHTML = `
            <img src="1200x675mf.jpg.png" alt="">
            <h3>${m.Title}</h3>
            <p>⭐ ${m.imdb_rating} • ${m.movie_year}</p>
            <p>${m.Categories}</p>
            <button>More info</button>
        `;

        cards.append(div);
    });
}

function applyFilters() {
    let result = [...movies];

    searchInput.addEventListener("input", applyFilters);
    let search = searchInput.value.trim().toLowerCase();

    if (search !== "") {
        result = result.filter(m => m.Title.toLowerCase().includes(search));
    }

    let genreValue = genre.value;
    if (genreValue !== "all") {
        result = result.filter(m => m.Categories.toLowerCase().includes(genreValue));
    }

    let sortValue = sortSelect.value;
    if (sortValue === "rating") {
        result.sort((a, b) => b.imdb_rating - a.imdb_rating);
    } else if (sortValue === "year") {
        result.sort((a, b) => b.movie_year - a.movie_year);
    } else if (sortValue === "az") {
        result.sort((a, b) => a.Title.localeCompare(b.Title));
    }
    generator(result);
}

    // let search = searchInput.value.trim().toLowerCase();

    // let result = movies.filter(m =>
        // m.Title.toLowerCase().includes(search)
    // );

    // generator(result);
// };

searchInput.addEventListener("input", () => {
      if (genre.value !== "all") {
            result = result.filter(m =>
                m.Categories.toLowerCase().includes(genre.value)
            );
        }
        if (sortSelect.value === "rating") {
            result.sort((a, b) => b.imdb_rating - a.imdb_rating);
        }
        if (sortSelect.value === "year") {
            result.sort((a, b) => b.movie_year - a.movie_year);
        }
        if (sortSelect.value === "az") {
            result.sort((a, b) =>
                a.Title.localeCompare(b.Title)
            );
        }
        if (sortSelect.value === "za") {
            result.sort((a, b) =>
                b.Title.localeCompare(a.Title)
            );
        }

        generator(result);
    });

    searchInput.addEventListener("input", applyFilters);
    sortSelect.addEventListener("change", applyFilters);
    genre.addEventListener("change", applyFilters);
    searchBtn.addEventListener("click", applyFilters);

    generator(movies);
