import { test, expect } from '@playwright/test';

/**
 * Tests de seguridad básicos
 */
test.describe('Security Tests', () => {
  const API_URL = 'http://localhost:4000/api';

  test('should deny access to protected routes without token', async ({ request }) => {
    const response = await request.get(`${API_URL}/users`);

    expect(response.status()).toBe(401);
  });

  test('should deny access to admin routes for non-admin users', async ({ request }) => {
    // Login como usuario normal
    const loginResponse = await request.post(`${API_URL}/auth/login`, {
      data: {
        email: 'operador@example.local',
        password: 'user123',
      },
    });

    const loginBody = await loginResponse.json();
    const userToken = loginBody.data.accessToken;

    // Intentar acceder a ruta de admin
    const adminResponse = await request.post(`${API_URL}/users`, {
      headers: {
        Authorization: `Bearer ${userToken}`,
      },
      data: {
        username: 'newuser',
        email: 'new@example.com',
        password: 'pass123',
      },
    });

    expect(adminResponse.status()).toBe(403);
  });

  test('should enforce rate limiting on login endpoint', async ({ request }) => {
    const promises = [];

    // Intentar 150 peticiones (límite es 100 en 15 min)
    for (let i = 0; i < 150; i++) {
      promises.push(
        request.post(`${API_URL}/auth/login`, {
          data: {
            email: 'test@example.com',
            password: 'wrongpass',
          },
        })
      );
    }

    const responses = await Promise.all(promises);
    const rateLimitedResponses = responses.filter((r) => r.status() === 429);

    // Debería haber al menos algunas respuestas 429 (Too Many Requests)
    expect(rateLimitedResponses.length).toBeGreaterThan(0);
  });

  test('should reject SQL injection attempts', async ({ request }) => {
    const sqlInjectionPayload = "' OR '1'='1";

    const response = await request.post(`${API_URL}/auth/login`, {
      data: {
        email: sqlInjectionPayload,
        password: sqlInjectionPayload,
      },
    });

    // No debería causar error de servidor, sino un 401
    expect(response.status()).toBe(401);
  });
});
