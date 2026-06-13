const db = require('../db/db');

const getAutores = async (req, res) => {
    try {
    const [result] = await db.query(
        'SELECT * FROM autores'
    );
    res.json(result);
} catch (error) {
    res.status(500).json({ error: error.message });
}
};

const createAutor = async (req, res) => {

    const {
        nombre,
        email,
        imagen
    } = req.body;

    const [result] = await db.query(
        `INSERT INTO autores
        (nombre,email,imagen)
        VALUES(?,?,?)`,
        [nombre,email,imagen]
    );

    res.json(result);
};

const getPostsByAutor = async (req, res) => {

    const { id } = req.params;

    const [rows] = await db.query(
        `SELECT *
        FROM posts
        WHERE autor_id = ?`,
        [id]
    );

    res.json(rows);
};

module.exports = {
    getAutores,
    createAutor,
    getPostsByAutor
};
