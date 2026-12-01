import { Router } from "express";
import { pool } from "../database/db.js";



const router = Router();
//llama a todos los usuarios
router.get('/', async (req, res) => {
    try {
        const [rows] = await pool.query('SELECT * FROM users');
        res.json(rows);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

//llama a un usuario
router.get('/:id', async (req, res) => {
    try {
        const [rows] = await pool.query('SELECT * FROM users WHERE id = ?', [req.params.id]);
        if (rows.length === 0) {
            return res.status(404).json({ error: 'Usuario no encontrado' });
        }
        res.json(rows[0]);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

//Crear un usuario

router.post('/', async (req, res) => {
    try {
        const { nombre, email, password } = req.body;
        
        
        const [result] = await pool.query(
            "INSERT INTO users(nombre, email, password) VALUES( ?, ?, ?)",
            [nombre, email, password],
        );
        const [rows] = await pool.query('SELECT id, nombre, email, created_at FROM users WHERE id = ?', [result.insertId]);
        res.status(201).json(rows[0]);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});


router.put('/:id', async (req, res) => {
    try {
        const { nombre, email, password } = req.body;
        const {id} = req.params

        const [result] = await pool.query(
            `UPDATE users SET
                nombre = ?,
                 email = ?, 
                 password = ?
             WHERE id = ?`,
            [nombre, email, password, id]
        );
        if (result.affectedRows === 0) {
            return res.status(404).json({ error: 'Usuario no encontrado' });
        }
        const [rows] = await pool.query('SELECT * FROM users WHERE id = ?', [id]);
        res.json(rows[0]);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

router.delete('/:id', async (req, res) => {
    try {
        const [result] = await pool.query('DELETE FROM users WHERE id = ?', [req.params.id]);
        if (result.affectedRows === 0) {
            return res.status(404).json({ error: 'Usuario no encontrado' });
        }
        res.sendStatus(204);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});


export default router