import { Router } from 'express';
import { userModel } from '../models/User.js';
import { createHash, isValidPassword } from '../utils.js';
import jwt from 'jsonwebtoken';
import passport from 'passport';

const router = Router();

// 1. REGISTRO (Indispensable para que el CRUD funcione)
router.post('/register', async (req, res) => {
    try {
        const { first_name, last_name, email, age, password } = req.body;
        
        // Verificamos si ya existe
        const exists = await userModel.findOne({ email });
        if (exists) return res.status(400).send({ status: "error", error: "El usuario ya existe" });

        const newUser = {
            first_name,
            last_name,
            email,
            age,
            password: createHash(password) // Encriptamos la clave con Bcrypt
        };

        await userModel.create(newUser);
        res.status(201).send({ status: "success", message: "Usuario registrado con éxito" });
    } catch (error) {
        res.status(500).send({ status: "error", error: "Error en el registro" });
    }
});

// 2. LOGIN
router.post('/login', async (req, res) => {
    const { email, password } = req.body;
    const user = await userModel.findOne({ email });

    // Validamos existencia y contraseña hasheada
    if (!user || !isValidPassword(user, password)) {
        return res.status(401).send({ status: "error", error: "Credenciales inválidas" });
    }

    // Generamos el Token con la clave 'coderSecret' (igual que en passport.config)
    const token = jwt.sign(
        { first_name: user.first_name, last_name: user.last_name, email: user.email, role: user.role }, 
        'coderSecret', 
        { expiresIn: '24h' }
    );

    // Guardamos en la cookie 'coderCookieToken'
    res.cookie('coderCookieToken', token, { httpOnly: true }).send({ status: "success", message: "Logged in" });
});

// 3. CURRENT (Autorización)
router.get('/current', passport.authenticate('jwt', { session: false }), (req, res) => {
    // Si el token es válido, req.user contiene los datos
    res.send({ status: "success", payload: req.user });
});

export default router;