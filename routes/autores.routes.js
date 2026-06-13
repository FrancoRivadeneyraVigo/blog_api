const router = require('express').Router();

const {
    getAutores,
    createAutor,
    getPostsByAutor
} = require('../controllers/autores.controller');

router.get('/', getAutores);

router.post('/', createAutor);

router.get('/:id/posts', getPostsByAutor);

module.exports = router;