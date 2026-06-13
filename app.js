const express = require('express');

const app = express();

app.use(express.json());

app.use(
    '/api/autores',
    require('./routes/autores.routes')
);

app.use(
    '/api/posts',
    require('./routes/posts.routes')
);

app.listen(3000, () => {
    console.log('Servidor iniciado');
});
