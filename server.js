const express = require("express");
const fs = require("fs");
const cors = require("cors");


const app = express();
app.use(cors());
app.use(express.json());


const DATA_FILE = "./data.json";


if (!fs.existsSync(DATA_FILE)) {
fs.writeFileSync(DATA_FILE, JSON.stringify([]));
}


app.post("/submit", (req, res) => {
const data = JSON.parse(fs.readFileSync(DATA_FILE));
data.push({ id: Date.now(), ...req.body });
fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
res.json({ success: true });
});


app.get("/responses", (req, res) => {
const data = JSON.parse(fs.readFileSync(DATA_FILE));
res.json(data);
});


app.delete("/responses/:id", (req, res) => {
let data = JSON.parse(fs.readFileSync(DATA_FILE));
data = data.filter(item => item.id != req.params.id);
fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
res.json({ success: true });
});


const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log("Server running"));