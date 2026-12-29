// The movie catalog and its search tools, served as an MCP server by server.mjs.

export const MOVIES = [
  { title: 'Inception', director: 'Christopher Nolan', year: 2010, genre: ['sci-fi', 'thriller'], mood: ['mind-bending', 'intense'], rating: 8.8, runtime: 148 },
  { title: 'The Grand Budapest Hotel', director: 'Wes Anderson', year: 2014, genre: ['comedy', 'drama'], mood: ['whimsical', 'charming'], rating: 8.1, runtime: 99 },
  { title: 'Parasite', director: 'Bong Joon-ho', year: 2019, genre: ['thriller', 'drama'], mood: ['intense', 'dark', 'thought-provoking'], rating: 8.5, runtime: 132 },
  { title: 'Spirited Away', director: 'Hayao Miyazaki', year: 2001, genre: ['animation', 'fantasy'], mood: ['dreamy', 'magical', 'heartwarming'], rating: 8.6, runtime: 125 },
  { title: 'The Shawshank Redemption', director: 'Frank Darabont', year: 1994, genre: ['drama'], mood: ['hopeful', 'inspiring'], rating: 9.3, runtime: 142 },
  { title: 'Amélie', director: 'Jean-Pierre Jeunet', year: 2001, genre: ['comedy', 'romance'], mood: ['whimsical', 'charming', 'heartwarming'], rating: 8.3, runtime: 122 },
  { title: 'Mad Max: Fury Road', director: 'George Miller', year: 2015, genre: ['action', 'sci-fi'], mood: ['intense', 'thrilling'], rating: 8.1, runtime: 120 },
  { title: 'Moonlight', director: 'Barry Jenkins', year: 2016, genre: ['drama'], mood: ['quiet', 'emotional', 'thought-provoking'], rating: 7.4, runtime: 111 },
  { title: 'The Lord of the Rings: The Fellowship of the Ring', director: 'Peter Jackson', year: 2001, genre: ['fantasy', 'adventure'], mood: ['epic', 'adventurous'], rating: 8.8, runtime: 178 },
  { title: 'Pulp Fiction', director: 'Quentin Tarantino', year: 1994, genre: ['crime', 'drama'], mood: ['dark', 'intense', 'witty'], rating: 8.9, runtime: 154 },
  { title: 'Your Name', director: 'Makoto Shinkai', year: 2016, genre: ['animation', 'romance', 'fantasy'], mood: ['emotional', 'magical', 'heartwarming'], rating: 8.4, runtime: 106 },
  { title: 'The Dark Knight', director: 'Christopher Nolan', year: 2008, genre: ['action', 'crime', 'drama'], mood: ['intense', 'dark', 'thrilling'], rating: 9.0, runtime: 152 },
  { title: 'Everything Everywhere All at Once', director: 'Daniel Kwan, Daniel Scheinert', year: 2022, genre: ['sci-fi', 'comedy', 'action'], mood: ['mind-bending', 'emotional', 'funny'], rating: 7.8, runtime: 139 },
  { title: 'Interstellar', director: 'Christopher Nolan', year: 2014, genre: ['sci-fi', 'drama'], mood: ['epic', 'emotional', 'mind-bending'], rating: 8.7, runtime: 169 },
  { title: 'The Godfather', director: 'Francis Ford Coppola', year: 1972, genre: ['crime', 'drama'], mood: ['intense', 'dark', 'epic'], rating: 9.2, runtime: 175 },
  { title: 'Coco', director: 'Lee Unkrich', year: 2017, genre: ['animation', 'family', 'fantasy'], mood: ['heartwarming', 'emotional', 'magical'], rating: 8.4, runtime: 105 },
  { title: 'Get Out', director: 'Jordan Peele', year: 2017, genre: ['horror', 'thriller'], mood: ['intense', 'dark', 'thought-provoking'], rating: 7.7, runtime: 104 },
  { title: 'La La Land', director: 'Damien Chazelle', year: 2016, genre: ['romance', 'musical', 'drama'], mood: ['dreamy', 'emotional', 'charming'], rating: 8.0, runtime: 128 },
  { title: 'The Matrix', director: 'Lana Wachowski, Lilly Wachowski', year: 1999, genre: ['sci-fi', 'action'], mood: ['mind-bending', 'thrilling', 'intense'], rating: 8.7, runtime: 136 },
  { title: 'Studio 666', director: 'B.J. McDonnell', year: 2022, genre: ['comedy', 'horror'], mood: ['funny', 'dark'], rating: 4.5, runtime: 106 },
  { title: 'My Neighbor Totoro', director: 'Hayao Miyazaki', year: 1988, genre: ['animation', 'family', 'fantasy'], mood: ['calm', 'heartwarming', 'magical'], rating: 8.1, runtime: 86 },
  { title: 'Whiplash', director: 'Damien Chazelle', year: 2014, genre: ['drama', 'music'], mood: ['intense', 'inspiring', 'thrilling'], rating: 8.5, runtime: 106 },
  { title: 'Jojo Rabbit', director: 'Taika Waititi', year: 2019, genre: ['comedy', 'drama', 'war'], mood: ['funny', 'heartwarming', 'emotional'], rating: 7.9, runtime: 108 },
  { title: 'Blade Runner 2049', director: 'Denis Villeneuve', year: 2017, genre: ['sci-fi', 'drama'], mood: ['dreamy', 'thought-provoking', 'epic'], rating: 8.0, runtime: 164 },
  { title: 'The Truman Show', director: 'Peter Weir', year: 1998, genre: ['comedy', 'drama', 'sci-fi'], mood: ['thought-provoking', 'charming', 'emotional'], rating: 8.2, runtime: 103 },
];

export const GENRES = [...new Set(MOVIES.flatMap((m) => m.genre))].sort();
export const MOODS = [...new Set(MOVIES.flatMap((m) => m.mood))].sort();
export const DIRECTORS = [...new Set(MOVIES.map((m) => m.director))].sort();

const LONGEST_MOVIE = Math.max(...MOVIES.map((m) => m.runtime));

export const SEARCH_MOVIES = 'search_movies';
export const GET_MOVIE = 'get_movie';

export const MOVIE_TOOLS = [
  {
    name: SEARCH_MOVIES,
    description: 'Search the catalog for movies by genre, mood, decade, maximum runtime or minimum rating. With no arguments it lists every movie.',
    inputSchema: {
      type: 'object',
      properties: {
        genre: { type: 'string', enum: GENRES, description: 'The genre to filter by. Leave it out for any genre.' },
        mood: { type: 'string', enum: MOODS, description: 'The mood the visitor asks for. Leave it out for any mood.' },
        decade: { type: 'string', enum: ['1970s', '1980s', '1990s', '2000s', '2010s', '2020s'], description: 'The decade the movie was released in. Leave it out for any decade.' },
        maxRuntime: {
          type: 'number',
          maximum: LONGEST_MOVIE,
          description: 'The most minutes a movie may run. Leave it out for any length.',
        },
        minRating: {
          type: 'number',
          minimum: 0,
          maximum: 10,
          description: 'The minimum IMDb rating. Leave it out for any rating.',
        },
      },
    },
    annotations: { readOnlyHint: true },
  },
  {
    name: GET_MOVIE,
    description: 'Get the full details of a movie by its exact title.',
    inputSchema: {
      type: 'object',
      properties: {
        title: { type: 'string', description: 'The exact title of the movie.' },
      },
      required: ['title'],
    },
    annotations: { readOnlyHint: true },
  },
];

function readNumber(value) {
  if (value === undefined || value === null) return { number: null };
  const n = typeof value === 'string' && value.trim() !== '' ? Number(value) : value;
  if (typeof n === 'number' && Number.isFinite(n)) return { number: n };
  return { error: `Expected a number but got ${JSON.stringify(value)}.` };
}

function decadeRange(decade) {
  if (!decade) return null;
  const match = decade.match(/^(\d{4})s$/);
  if (!match) return null;
  const start = Number(match[1]);
  return { start, end: start + 9 };
}

export function searchMovies(args) {
  const runtime = readNumber(args.maxRuntime);
  if (runtime.error) return { error: `maxRuntime: ${runtime.error}` };
  const rating = readNumber(args.minRating);
  if (rating.error) return { error: `minRating: ${rating.error}` };

  const genre = typeof args.genre === 'string' ? args.genre.toLowerCase() : null;
  const mood = typeof args.mood === 'string' ? args.mood.toLowerCase() : null;
  const decade = decadeRange(args.decade);

  return {
    movies: MOVIES.filter((m) =>
      (!genre || m.genre.includes(genre)) &&
      (!mood || m.mood.includes(mood)) &&
      (!decade || (m.year >= decade.start && m.year <= decade.end)) &&
      (runtime.number === null || m.runtime <= runtime.number) &&
      (rating.number === null || m.rating >= rating.number)
    ).map(({ title, director, year, genre: g, mood: mo, rating: r, runtime: rt }) => ({
      title, director, year, genre: g, mood: mo, rating: r, runtime: rt,
    })),
  };
}

export function getMovie(args) {
  const title = typeof args.title === 'string' ? args.title.trim() : '';
  if (!title) return { error: 'title is required.' };
  const movie = MOVIES.find((m) => m.title.toLowerCase() === title.toLowerCase());
  if (!movie) return { error: `No movie found with title "${title}". Use search_movies to find available titles.` };
  return { movie };
}
