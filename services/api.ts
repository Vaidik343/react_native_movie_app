

export const TMDB_CONFIG = {
    BASE_URL: 'https://api.themoviedb.org/3',
    API_KEY: process.env.EXPO_PUBLIC_MOVIE_API_KEY,
    headers: {
        accept: 'application/json',
        Authorization: `Bearer ${process.env.EXPO_PUBLIC_MOVIE_API_KEY}`,
    }
}
console.log("🚀 ~ TMDB_CONFIG:", TMDB_CONFIG)

export const fetchMovies = async ( {query} : {query: string } ) => {
    const endpoint = query ?
    `${TMDB_CONFIG.BASE_URL}/search/movie?query=${encodeURIComponent(query)}`
    : `${TMDB_CONFIG.BASE_URL}/discover/movie?sort_by=popularity.desc`;

    console.log("🚀 ~ fetchMovies ~ endpoint:", endpoint);
    console.log("🚀 ~ fetchMovies ~ headers:", TMDB_CONFIG.headers);

    const response = await fetch(endpoint, {
        method: 'GET',
        headers: TMDB_CONFIG.headers,
    })

    if(!response.ok) {
        console.log("🚀 ~ fetchMovies ~ response status:", response.status, response.statusText);
        throw new Error(`Failed to fetch movies: ${response.status} ${response.statusText}`)
    }


    const data = await response.json();
    console.log("🚀 ~ fetchMovies ~ data:", data)

    return data.results;
}
console.log("🚀 ~ fetchMovies ~ fetchMovies:", fetchMovies)

// const url = 'https://api.themoviedb.org/3/discover/movie?include_adult=false&include_video=false&language=en-US&page=1&sort_by=popularity.desc';
// const options = {
//   method: 'GET',
//   headers: {
//     accept: 'application/json',
//     Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJlYWU2MWUyZjRiYzlhZTExZDQ5MDEzM2ZmMWI4YTk4MiIsIm5iZiI6MTc1NTg1MjM3MC45NzYsInN1YiI6IjY4YTgyZTUyYjRmMTU0Njc2NWYwNzZjYiIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.j_RW-QE6_79yGWVdvCIiudguMxBuIdhTucsL0ZM44Ns'
//   }
// };

// fetch(url, options)
//   .then(res => res.json())
//   .then(json => console.log(json))
//   .catch(err => console.error(err));