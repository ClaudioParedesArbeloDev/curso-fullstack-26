import { Router } from "express";
import { pool } from "../database/db.js";

const router = Router();

//convierte un texto vacio en null y saca espacios de los costados
const textoOpcional = (valor) => {
    if (valor === undefined || valor === null) return null;
    const limpio = String(valor).trim();
    return limpio === "" ? null : limpio;
};

//valida y normaliza el body de un producto, lo usan el POST y el PUT
//devuelve { producto } si esta todo bien o { error } si falta algo
function validarProducto(body) {
    const titulo = textoOpcional(body?.titulo);
    const imagen = textoOpcional(body?.imagen);
    const categoria = textoOpcional(body?.categoria);
    const marca = textoOpcional(body?.marca);
    const proveedor = textoOpcional(body?.proveedor);
    const precio = Number(body?.precio);
    const stock = body?.stock === undefined || body?.stock === "" ? 0 : Number(body.stock);

    const errores = [];
    if (!titulo) errores.push("titulo es obligatorio");
    else if (titulo.length > 100) errores.push("titulo no puede superar 100 caracteres");
    if (body?.precio === undefined || body?.precio === "" || !Number.isFinite(precio) || precio < 0)
        errores.push("precio debe ser un número mayor o igual a 0");
    if (!imagen) errores.push("imagen es obligatoria");
    else if (imagen.length > 500) errores.push("imagen no puede superar 500 caracteres");
    if (!Number.isInteger(stock) || stock < 0) errores.push("stock debe ser un entero mayor o igual a 0");
    if (!categoria) errores.push("categoria es obligatoria");
    else if (categoria.length > 100) errores.push("categoria no puede superar 100 caracteres");
    if (marca && marca.length > 100) errores.push("marca no puede superar 100 caracteres");
    if (proveedor && proveedor.length > 100) errores.push("proveedor no puede superar 100 caracteres");

    if (errores.length > 0) return { error: errores.join(", ") };

    return { producto: { titulo, precio, imagen, stock, categoria, marca, proveedor } };
}


//llama a todos
router.get('/', async (req, res) => {
    try {
        const [rows] = await pool.query('SELECT * FROM productos ORDER BY id DESC');
        res.json(rows);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});


//llamar a un producto en especifico
router.get('/:id', async (req, res) => {
    try {
        const [rows] = await pool.query('SELECT * FROM productos WHERE id = ?', [req.params.id]);
        if (rows.length === 0) {
            return res.status(404).json({ error: 'Producto no encontrado' });
        }
        res.json(rows[0]);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

//crear un producto
router.post('/', async (req, res) => {
    try {
        const { producto, error } = validarProducto(req.body);
        if (error) return res.status(400).json({ error });

        const { titulo, precio, imagen, stock, categoria, marca, proveedor } = producto;
        const [result] = await pool.query(
            "INSERT INTO productos(titulo, precio, imagen, stock, categoria, marca, proveedor) VALUES(?, ?, ?, ?, ?, ?, ?)",
            [titulo, precio, imagen, stock, categoria, marca, proveedor],
        );
        const [rows] = await pool.query('SELECT * FROM productos WHERE id = ?', [result.insertId]);
        res.status(201).json(rows[0]);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

//modificar un producto: se manda el producto completo y se reemplazan todos los campos
//(asi se puede borrar la marca o el proveedor dejandolos vacios)
router.put('/:id', async (req, res) => {
    try {
        const { producto, error } = validarProducto(req.body);
        if (error) return res.status(400).json({ error });

        const { titulo, precio, imagen, stock, categoria, marca, proveedor } = producto;
        const [result] = await pool.query(
            `UPDATE productos SET
                titulo = ?, precio = ?, imagen = ?, stock = ?,
                categoria = ?, marca = ?, proveedor = ?
             WHERE id = ?`,
            [titulo, precio, imagen, stock, categoria, marca, proveedor, req.params.id]
        );
        if (result.affectedRows === 0) {
            return res.status(404).json({ error: 'Producto no encontrado' });
        }
        const [rows] = await pool.query('SELECT * FROM productos WHERE id = ?', [req.params.id]);
        res.json(rows[0]);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

//eliminar un producto
router.delete('/:id', async (req, res) => {
    try {
        const [result] = await pool.query('DELETE FROM productos WHERE id = ?', [req.params.id]);
        if (result.affectedRows === 0) {
            return res.status(404).json({ error: 'Producto no encontrado' });
        }
        res.sendStatus(204);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

export default router;
