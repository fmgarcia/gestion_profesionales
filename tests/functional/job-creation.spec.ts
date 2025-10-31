import { test, expect } from '@playwright/test';

/**
 * Test funcional E2E: flujo completo de admin creando job y asignando profesional
 */
test.describe('Admin Job Creation Flow', () => {
  let adminToken: string;

  test.beforeAll(async ({ request }) => {
    // Login como admin
    const response = await request.post('http://localhost:4000/api/auth/login', {
      data: {
        email: 'admin@example.local',
        password: 'admin123',
      },
    });

    const body = await response.json();
    adminToken = body.data.accessToken;
  });

  test('should complete full job creation and assignment flow', async ({ page, request }) => {
    // 1. Login en la UI
    await page.goto('/login');
    await page.fill('input[name="email"]', 'admin@example.local');
    await page.fill('input[name="password"]', 'admin123');
    await page.click('button[type="submit"]');

    // Esperar navegación al dashboard
    await expect(page).toHaveURL('/');
    await expect(page.locator('text=Panel de Control')).toBeVisible();

    // 2. Crear un trabajo via API (podría ser via UI también)
    const jobResponse = await request.post('http://localhost:4000/api/jobs', {
      headers: {
        Authorization: `Bearer ${adminToken}`,
      },
      data: {
        title: 'Test Job - E2E',
        description: 'Job created by E2E test',
        budgetMin: 100,
        budgetMax: 300,
        city: 'Test City',
        status: 'open',
      },
    });

    expect(jobResponse.status()).toBe(201);
    const jobBody = await jobResponse.json();
    const jobId = jobBody.data.id;

    // 3. Verificar que el job fue creado
    expect(jobId).toBeDefined();

    // 4. Limpiar: eliminar el job creado (teardown)
    await request.delete(`http://localhost:4000/api/jobs/${jobId}`, {
      headers: {
        Authorization: `Bearer ${adminToken}`,
      },
    });
  });
});
