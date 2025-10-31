import { test, expect } from '@playwright/test';

/**
 * Test de ejemplo para endpoints de autenticación
 */
test.describe('Auth API', () => {
  const API_URL = 'http://localhost:4000/api';

  test('should register a new user', async ({ request }) => {
    const response = await request.post(`${API_URL}/auth/register`, {
      data: {
        username: `testuser_${Date.now()}`,
        email: `test_${Date.now()}@example.com`,
        password: 'testpass123',
        fullName: 'Test User',
      },
    });

    expect(response.status()).toBe(201);
    const body = await response.json();
    expect(body.success).toBe(true);
    expect(body.data).toHaveProperty('accessToken');
    expect(body.data).toHaveProperty('refreshToken');
    expect(body.data.user).toHaveProperty('email');
  });

  test('should login with valid credentials', async ({ request }) => {
    const response = await request.post(`${API_URL}/auth/login`, {
      data: {
        email: 'admin@example.local',
        password: 'admin123',
      },
    });

    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(body.success).toBe(true);
    expect(body.data).toHaveProperty('accessToken');
    expect(body.data.user.email).toBe('admin@example.local');
  });

  test('should fail login with invalid credentials', async ({ request }) => {
    const response = await request.post(`${API_URL}/auth/login`, {
      data: {
        email: 'admin@example.local',
        password: 'wrongpassword',
      },
    });

    expect(response.status()).toBe(401);
    const body = await response.json();
    expect(body.success).toBe(false);
  });

  test('should refresh access token', async ({ request }) => {
    // Primero hacer login
    const loginResponse = await request.post(`${API_URL}/auth/login`, {
      data: {
        email: 'admin@example.local',
        password: 'admin123',
      },
    });

    const loginBody = await loginResponse.json();
    const refreshToken = loginBody.data.refreshToken;

    // Luego renovar el token
    const refreshResponse = await request.post(`${API_URL}/auth/refresh`, {
      data: {
        refreshToken,
      },
    });

    expect(refreshResponse.status()).toBe(200);
    const refreshBody = await refreshResponse.json();
    expect(refreshBody.success).toBe(true);
    expect(refreshBody.data).toHaveProperty('accessToken');
  });
});
