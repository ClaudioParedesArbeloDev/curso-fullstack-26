import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';

import { initDatabase } from './database/db.js';

import productosRoutes from './routes/productos.routes.js';
import usuariosRoutes from './routes/usuarios.routes.js';
import authRoutes from './routes/auth.routes.js'

dotenv.config();

const app = express();

const PORT = process.env.PORT || 8000

const ORIGIN = process.env.ORIGIN

app.use(cors({origin: ORIGIN}))

app.use(express.json());

const JWT_SECRET = process.env.JWT_SECRET


app.use('/api/products', productosRoutes)
app.use('/api/users', usuariosRoutes)
app.use('/', authRoutes)

try {
    await initDatabase();
    app.listen(PORT, () => {
        console.log(`Servidor en http://localhost:${PORT}`)
    })
} catch (error) {
    console.error('No se pudo inicializar la base de datos:', error.message);
    process.exit(1);
}
