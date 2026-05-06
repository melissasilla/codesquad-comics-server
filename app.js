//Required dependencies

const express = require("express");
const app = express();
const PORT = 8080;
const morgan = require("morgan");
const helmet = require("helmet");
const cors = require("cors");
const path = require("node:path");
const router = express.Router();


app.use(helmet());
app.use(morgan("dev"));
app.use(cors());


//Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true}));
app.use(express.static(path.join(__dirname ,  "/public")));

//Routes

router.get("/" , (request, response, next) => {
    response.status(200).json({
        success: "This route points to the Home page."
    });
});

router.get("/api/books" , (request, response, next) => {
    response.status(200).json({
        success: "This will send all of the book data."
    });
});

router.get("/api/books/:id" , (request, response, next) => {
    response.status(200).json({
        success: "This will send a single book by its id."
    });
});

router.get("/api/books/create/new" , (request, response, next) => {
    response.status(200).json({
        success: "This will create a new book."
    });
});

router.get("/api/books/update/:id" , (request, response, next) => {
    response.status(200).json({
        success: "This will update a book by its id."
    });
});

router.get("/api/books/delete/:id" , (request, response, next) => {
    response.status(200).json({
        success: "This will delete a book by its id."
    });
});


app.use("/" , router);

app.listen(PORT, () => {
    console.log(`The server is listening on port ${PORT}`);
    console.log(`http://localhost:8080/)`);
})