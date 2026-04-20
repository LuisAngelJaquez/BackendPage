import express from "express";
import cookieParser from "cookie-parser";
//Fix para __dirname
import path from "path";
import { fileURLToPath } from "url";
const __dirname = path.dirname(fileURLToPath(import.meta.url));
import { methods as authentication } from "./controllers/authentication.controller.js";



//server
const app = express();
app.set("port", 4000)
app.listen(app.get("port"));
console.log("servidor corriendo en el puerto",app.get("port"));

//Confi
app.use(express.static(__dirname + "/public"));
app.use(express.json());
app.use(cookieParser())

//Rutas
app.get("/", (req, res) => {res.sendFile(__dirname + "/pages/login.html")});
app.get("/register",(req, res) => {res.sendFile(__dirname + "/pages/register.html")});
app.get("/admin",(req, res) =>{res.sendFile(__dirname + "/pages/admin/admin.html")});
app.post("/api/register", authentication.register);
app.post("/api/login", authentication.login);