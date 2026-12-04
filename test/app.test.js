
const request = require('supertest');
const app = require('../app');

describe('Prueba de la aplicacion Hola Mundo', () => {
    test('Debe mostrar el mensaje Hola Mundo', async () => {
        const response = await request(app).get('/');

        expect(response.statusCode).toBe(200);
        expect(response.text).toBe(
            'Hola Mundo! Mi primera aplicacion con DevOps y CI/CD Practica Final de Electiva 2'
        );
    });
});
