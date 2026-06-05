import 'dotenv/config';
import { test, expect } from '@playwright/test';

const BASE = 'https://reqres.in/api';
const HEADERS = { 'x-api-key': process.env.REQRES_API_KEY };

test.describe('Reqres API Tests', () => {

  test('GET /api/users returns 200 with data', async ({ request }) => {
    const response = await request.get(`${BASE}/users?page=2`, { headers: HEADERS });
    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(body.data).toBeTruthy();
    expect(body.data.length).toBeGreaterThan(0);
  });

  test('GET single user returns correct data', async ({ request }) => {
    const response = await request.get(`${BASE}/users/2`, { headers: HEADERS });
    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(body.data.id).toBe(2);
  });

  test('GET non existent user returns 404', async ({ request }) => {
    const response = await request.get(`${BASE}/users/999`, { headers: HEADERS });
    expect(response.status()).toBe(404);
  });

  test('POST create user returns 201', async ({ request }) => {
    const response = await request.post(`${BASE}/users`, {
      headers: HEADERS,
      data: { name: 'QA Engineer', job: 'Automation' }
    });
    expect(response.status()).toBe(201);
    const body = await response.json();
    expect(body.id).toBeTruthy();
    expect(body.createdAt).toBeTruthy();
  });

  test('PUT update user returns 200', async ({ request }) => {
    const response = await request.put(`${BASE}/users/2`, {
      headers: HEADERS,
      data: { name: 'Updated Name', job: 'Senior QA' }
    });
    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(body.updatedAt).toBeTruthy();
  });

  test('DELETE user returns 204', async ({ request }) => {
    const response = await request.delete(`${BASE}/users/2`, { headers: HEADERS });
    expect(response.status()).toBe(204);
  });

  test('POST register with valid data returns token', async ({ request }) => {
    const response = await request.post(`${BASE}/register`, {
      headers: HEADERS,
      data: { email: 'eve.holt@reqres.in', password: 'pistol' }
    });
    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(body.token).toBeTruthy();
  });

  test('POST register missing password returns 400', async ({ request }) => {
    const response = await request.post(`${BASE}/register`, {
      headers: HEADERS,
      data: { email: 'eve.holt@reqres.in' }
    });
    expect(response.status()).toBe(400);
    const body = await response.json();
    expect(body.error).toBeTruthy();
  });

  test('POST login returns token', async ({ request }) => {
    const response = await request.post(`${BASE}/login`, {
      headers: HEADERS,
      data: { email: 'eve.holt@reqres.in', password: 'cityslicka' }
    });
    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(body.token).toBeTruthy();
  });

  test('POST login missing password returns 400', async ({ request }) => {
    const response = await request.post(`${BASE}/login`, {
      headers: HEADERS,
      data: { email: 'eve.holt@reqres.in' }
    });
    expect(response.status()).toBe(400);
  });

});