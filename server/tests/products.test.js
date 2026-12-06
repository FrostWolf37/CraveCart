import { describe, it, expect, afterAll } from 'vitest';
import request from 'supertest';
import app from '../app.js';

const newProduct = {
  name: 'Integration Test Oranges',
  category: 'Dairy',
  quantity: 5,
  price: 3,
};

let createdId;

afterAll(async () => {
  // Remove the product the tests created so the real database stays clean
  if (createdId !== undefined) {
    await request(app).delete(`/api/products/${createdId}`);
  }
});

describe('Products API', () => {
  it('POST /api/products creates a product and GET returns it', async () => {
    const created = await request(app).post('/api/products').send(newProduct);

    expect(created.status).toBe(201);
    expect(typeof created.body.id).toBe('number');
    expect(created.body).toMatchObject(newProduct);
    createdId = created.body.id;

    const fetched = await request(app).get(`/api/products/${createdId}`);

    expect(fetched.status).toBe(200);
    expect(fetched.body).toMatchObject({ id: createdId, ...newProduct });
  });

  it('GET /api/products returns 200 and an array', async () => {
    const res = await request(app).get('/api/products');

    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });

  it('POST /api/products with a blank name returns 400 VALIDATION_FAILED', async () => {
    const res = await request(app)
      .post('/api/products')
      .send({ ...newProduct, name: '' });

    expect(res.status).toBe(400);
    expect(res.body.error.code).toBe('VALIDATION_FAILED');
    expect(Array.isArray(res.body.error.details)).toBe(true);
  });

  it('GET /api/products/:id for a missing product returns 404 NOT_FOUND', async () => {
    const res = await request(app).get('/api/products/999999');

    expect(res.status).toBe(404);
    expect(res.body.error.code).toBe('NOT_FOUND');
  });
});