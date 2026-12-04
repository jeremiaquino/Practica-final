const express = require('express');

const app = express();

app.get('/', (req, res) => {
    res.send('Hola Mundo! Mi primera aplicacion con DevOps y CI/CD Practica Final de Electiva 2');
});

module.exports = app;