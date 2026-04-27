const express = require("express");
const app = express();
const port = 3000;
const bodyParser = require('body-parser')

app.set("view engine", "ejs");
app.use(bodyParser.urlencoded({extended:true}))
app.use(express.json());

const movies = [
  {
    Title: "Harry Potter and the Deathly Hallows: Part 2",
    Year: "2011",
    imdbID: "tt1201607",
    Type: "movie",
    Poster:
      "https://m.media-amazon.com/images/M/MV5BOTA1Mzc2N2ItZWRiNS00MjQzLTlmZDQtMjU0NmY1YWRkMGQ4XkEyXkFqcGc@._V1_SX300.jpg",
  },
  {
    Title: "Harry Potter and the Sorcerer's Stone",
    Year: "2001",
    imdbID: "tt0241527",
    Type: "movie",
    Poster:
      "https://m.media-amazon.com/images/M/MV5BNTU1MzgyMDMtMzBlZS00YzczLThmYWEtMjU3YmFlOWEyMjE1XkEyXkFqcGc@._V1_SX300.jpg",
  },
  {
    Title: "Harry Potter and the Prisoner of Azkaban",
    Year: "2004",
    imdbID: "tt0304141",
    Type: "movie",
    Poster:
      "https://m.media-amazon.com/images/M/MV5BMTY4NTIwODg0N15BMl5BanBnXkFtZTcwOTc0MjEzMw@@._V1_SX300.jpg",
  },
  {
    Title: "Harry Potter and the Chamber of Secrets",
    Year: "2002",
    imdbID: "tt0295297",
    Type: "movie",
    Poster:
      "https://m.media-amazon.com/images/M/MV5BNGJhM2M2MWYtZjIzMC00MDZmLThkY2EtOWViMDhhYjRhMzk4XkEyXkFqcGc@._V1_SX300.jpg",
  },
  {
    Title: "Harry Potter and the Goblet of Fire",
    Year: "2005",
    imdbID: "tt0330373",
    Type: "movie",
    Poster:
      "https://m.media-amazon.com/images/M/MV5BMTIzNzUzOTk2NV5BMl5BanBnXkFtZTYwNTI4MDg2._V1_SX300.jpg",
  },
  {
    Title: "Harry Potter and the Order of the Phoenix",
    Year: "2007",
    imdbID: "tt0373889",
    Type: "movie",
    Poster:
      "https://m.media-amazon.com/images/M/MV5BYWJmM2M1YzItMjY1Ni00YzRmLTg5YWYtNDFmNTJjNzQ0ODkyXkEyXkFqcGc@._V1_SX300.jpg",
  },
  {
    Title: "Harry Potter and the Deathly Hallows: Part 1",
    Year: "2010",
    imdbID: "tt0926084",
    Type: "movie",
    Poster:
      "https://m.media-amazon.com/images/M/MV5BMTQ2OTE1Mjk0N15BMl5BanBnXkFtZTcwODE3MDAwNA@@._V1_SX300.jpg",
  },
  {
    Title: "Harry Potter and the Half-Blood Prince",
    Year: "2009",
    imdbID: "tt0417741",
    Type: "movie",
    Poster:
      "https://m.media-amazon.com/images/M/MV5BNzU3NDg4NTAyNV5BMl5BanBnXkFtZTcwOTg2ODg1Mg@@._V1_SX300.jpg",
  },
  {
    Title: "When Harry Met Sally...",
    Year: "1989",
    imdbID: "tt0098635",
    Type: "movie",
    Poster:
      "https://m.media-amazon.com/images/M/MV5BMjE0ODEwNjM2NF5BMl5BanBnXkFtZTcwMjU2Mzg3NA@@._V1_SX300.jpg",
  },
  {
    Title: "Dirty Harry",
    Year: "1971",
    imdbID: "tt0066999",
    Type: "movie",
    Poster:
      "https://m.media-amazon.com/images/M/MV5BYzNmOWVjN2ItMTQzOS00MTI4LTgxZDItMmZjNTVlMjY5Mjc1XkEyXkFqcGc@._V1_SX300.jpg",
  },
];

app.get("/", (req, res) => {
    res.render("index", { movies });
});

app.get("/movie/:id", (req, res) => {
 let movie = movies[req.params.id] 
 res.render("movies", { movie });
 });
 
app.get('/form', (req, res) => {
res.render("DataForm", { success: req.query.success === 'true' });
});

app.post('/', (req, res) => {
console.log(req.body);
res.redirect('/form?success=true');
});

app.get('/search/:year', (req, res) => {
let searchResult = movies.filter(movie => movie.Year === req.params.year);
res.render("Search", { searchResult });
});

app.get('/search', (req, res) => {
res.render("Search");
});

app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});
