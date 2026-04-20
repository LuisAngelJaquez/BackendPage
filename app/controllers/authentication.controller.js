import bcryptjs from "bcryptjs";
import  JsonWebToken  from "jsonwebtoken";
import dotenv from "dotenv";

dotenv.config();

const usuarios = [{
    user: "Luis",
    email: "luis@gmail.com",
    password: "$2b$05$xNRNeDmauy7fVM9.TI2enOXCn3fTh.ZFbbgWfpdPWYRYpTVU8OkXe"
},
{
    user:"pepe",
    email: "pepe@gmail.com",
    password: "123456"
},    
]

async function login(req, res){
    console.log(req.body);
    const user = req.body.user;
    const password = req.body.password;
    if (!user || !password){
        return res.status(404).send({status: "Error", message:"Los campos están incompletos."})
    }
    const ususarioARevisar = usuarios.find(usuario => usuario.user === user);
    if(!ususarioARevisar){
        return res.status(400).send({status: "Error", message:"Este usuario ya existe"})
    }
    const loginCorrecto = await bcryptjs.compare(password,ususarioARevisar.password);
    if(!loginCorrecto){
        return res.status(400).send({status:"Error", message:"Error durante el inicio de sesión"})
    }
    const token = JsonWebToken.sign(
        {user: ususarioARevisar.user},
        process.env.JWT_SECRET,
        {expiresIn:process.env.JWT_EXPIRATION});

        const cookieOption = {
            expires: new Date(Date.now() + process.env.JWT_COOKIE_EXPIRES * 24 * 60 * 60 * 1000),
            path: "/"
        }
        res.cookie("jwt",token,cookieOption);
        res.send({status: "ok", message: "Usuario Loggeado", redirect: "/admin"});
}

async function register(req, res){
    
    const user = req.body.user;
    const password = req.body.password;
    const email = req.body.email;
    if (!user || !password || !email){
        return res.status(400).send({status: "Error", message:"Los campos están incompletos."})
    }
    const ususarioARevisar = usuarios.find(usuario => usuario.user === user);
    if(ususarioARevisar){
        return res.status(400).send({status: "Error", message:"Este usuario ya existe!"})
    } 
    const salt = await bcryptjs.genSalt(5);
    const hashPassword = await bcryptjs.hash(password, salt);
    const nuevoUsuario = {
        user, email, password: hashPassword
    }
    
    usuarios.push(nuevoUsuario);
    console.log(usuarios);
    return res.status(201).send({status: "Ok", message: `Usuario ${nuevoUsuario.user} agregado`, redirect: "/"})
}

export const methods = {
    login,
    register
}