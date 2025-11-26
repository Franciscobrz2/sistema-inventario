import request from 'supertest';
import app from '../app.js';
import { db } from '../src/config/db.js';

afterAll(async () => {
    await db.end();
});

describe('POST /api/clients', () => {

    it('should create a new client successfully', async () => {
        const uniqueEmail = `client_${Date.now()}@gmail.com`;
        const response = await request(app)
            .post('/api/clients')
            .send({
                name: 'Test Client',
                email: uniqueEmail,
                phone: '1234567890'
            });

        expect(response.statusCode).toBe(200); // Assuming 200 OK, or 201 Created. The controller usually sets this.
        // If the controller doesn't set status, it defaults to 200.
        // Let's check the body if possible, but status is a good start.
    });
});
