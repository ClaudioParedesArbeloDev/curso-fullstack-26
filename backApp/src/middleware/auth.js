import jwt from 'jsonwebtoken';

export function verificarToken( req, res, next) {
    
    const header = req.headers.authorization;

    if(!header || !header.startsWith('Bearer ')) {
        return res.status(401).json({error: 'Token requerido'})
    }

    const token = header.split(' ')[1];

    try{
        const datos = jwt.verify(token, process.env.JWT_SECRET);
        req.user = datos;
        next();
    } catch (error) {
        const mensaje = error.name === 'TokenExpiredError'
            ? 'Token expirado' : 'Token invalido';
            res.status(401).json({error: mensaje})
    }
}