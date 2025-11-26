import request from 'supertest';
import app from '../app.js'; // Asegúrate de que la ruta al archivo principal de tu app sea correcta y que se exporte por defecto.
import { db } from '../src/config/db.js';

// Cerramos la conexión a la base de datos después de que todas las pruebas terminen
afterAll(async () => {
    await db.end();
});

describe('POST /api/users/register', () => {

    it('debería registrar un nuevo usuario exitosamente', async () => {
        const uniqueEmail = `admin_${Date.now()}@gmail.com`;
        const response = await request(app)
            .post('/api/users/register')
            .send({
                name: 'dario',
                email: uniqueEmail,
                password: 'Hola123.'
            });

        expect(response.statusCode).toBe(201); // Verifica que el código de estado sea 201 (Creado)
        expect(response.body.success).toBe(true); // Verifica parte del cuerpo de la respuesta
    });

    it('debería devolver 400 si faltan campos requeridos', async () => {
        const response = await request(app)
            .post('/api/users/register')
            .send({
                name: 'testuser'
            });

        expect(response.statusCode).toBe(400); // Verifica que el código de estado sea 400 (Bad Request)
        expect(response.body.errors).toBeDefined(); // Verifica que haya un array de errores
    });
});




