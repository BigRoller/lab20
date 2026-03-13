const express = require("express");
const fs = require("fs");
const bodyParser = require("body-parser");
const exphbs = require("express-handlebars");

const app = express();

app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static("public"));

app.engine("hbs", exphbs.engine({
    extname: "hbs",
    defaultLayout: "main"
}));

app.engine("hbs", exphbs.engine({
    extname: "hbs",
    defaultLayout: "main",
    helpers: {
        cancelButton: function () {
            return '<a href="/" class="cancel-btn">Отказаться</a>';
        }
    }
}));

app.set("view engine", "hbs");

const FILE = "./phonebook.json";

function readData() {
    return JSON.parse(fs.readFileSync(FILE));
}

function writeData(data) {
    fs.writeFileSync(FILE, JSON.stringify(data, null, 2));
}

app.get("/", (req, res) => {
    const data = readData();
    res.render("index", { data });
});

app.get("/Add", (req, res) => {
    const data = readData();
    res.render("add", { data });
});

app.post("/Add", (req, res) => {
    const data = readData();

    data.push({
        name: req.body.name,
        phone: req.body.phone
    });

    writeData(data);
    res.redirect("/");
});

app.get("/Update/:id", (req, res) => {
    const data = readData();
    res.render("update", {
        data,
        id: req.params.id,
        item: data[req.params.id]
    });
});

app.post("/Update/:id", (req, res) => {
    const data = readData();

    data[req.params.id] = {
        name: req.body.name,
        phone: req.body.phone
    };

    writeData(data);
    res.redirect("/");
});

app.post("/Delete/:id", (req, res) => {
    const data = readData();
    data.splice(req.params.id, 1);

    writeData(data);
    res.redirect("/");
});

app.get('/debug-json', (req, res) => {
    const data = fs.readFileSync(FILE, 'utf8');
    res.header("Content-Type", "application/json");
    res.send(data);
});

const port = process.env.PORT || 3000;

app.listen(port, () => {
    console.log("Server started on port 3000");
});