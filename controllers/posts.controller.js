const db = require('../db/db');

const getPosts = async (req, res) => {

    const [rows] = await db.query(`
        SELECT
            p.*,
            a.nombre,
            a.email,
            a.imagen
        FROM posts p
        JOIN autores a
        ON p.autor_id = a.id
    `);

    res.json(rows);
};

const createPost = async (req, res) => {

    const {
        titulo,
        descripcion,
        categoria,
        autor_id
    } = req.body;

    const [result] = await db.query(
        `INSERT INTO posts
        (titulo,descripcion,categoria,autor_id)
        VALUES(?,?,?,?)`,
        [
            titulo,
            descripcion,
            categoria,
            autor_id
        ]
    );

    res.json(result);
};

module.exports = {
    getPosts,
    createPost
};