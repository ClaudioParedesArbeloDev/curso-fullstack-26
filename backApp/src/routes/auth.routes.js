import { Router } from 'express';
import jwt from "jsonwebtoken";
import { pool } from '../database/db.js';
import bcrypt from 'bcryptjs';

const router = Router();


router.post('/register', async (req, res) => {
    try{
        const { nombre, email, password } = req.body;
        if(!nombre || !email || !password) {
            return res.status(400).json({error: 'Faltan datos'});
        }

        const hash = await bcrypt.hash(password, 10);

        const[result] = await pool.query(
            'INSERT INTO users(nombre, email, password) VALUES(?, ?, ?)',
            [nombre, email, hash]
        );
        res.status(201).json({id: result.insertId, nombre, email});
    }catch (error) {
        res.status(500).json({ error: error.message})
    }
})

router.post('/login', async (req, res) => {
    try{
        const { email, password } = req.body;

        const [rows] = await pool.query(' SELECT * FROM users WHERE email = ?', [email]);
        const user = rows[0];

        if( !user || !(await bcrypt.compare(password, user.password))) {
            return res.status(401).json({error: 'Credenciales invalidas'});
        }

        const token = jwt.sign(
            {id: user.id, nombre: user.nombre },
            process.env.JWT_SECRET,
            {expiresIn: '10m'}
        );

        res.json({token, user: {id: user.id, nombre: user.nombre, email: user.email}});
    } catch (error) {
        res.status(500).json({error: error.message})
    }
});


export default router;