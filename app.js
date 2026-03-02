import express from 'express';
import mongoose from 'mongoose';
import cookieParser from 'cookie-parser';
import passport from 'passport';
import initializePassport from './config/passport.config.js';
import sessionRouter from './routes/sessions.router.js';

const app = express();

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// Conexión a MongoDB (Reemplaza con tu link de Mongo Atlas)
mongoose.connect('TU_LINK_DE_MONGO_ATLAS_ACA')
    .then(() => console.log("Conectado a la DB"))
    .catch(error => console.error("Error en DB", error));

// Passport
initializePassport();
app.use(passport.initialize());

// Rutas
app.use('/api/sessions', sessionRouter);

app.listen(8080, () => console.log("Servidor en puerto 8080"));