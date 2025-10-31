import { test, expect } from '@playwright/test';

/**
 * Tests de experiencia de usuario
 */
test.describe('UX Tests', () => {
  test('user can navigate through main pages', async ({ page }) => {
    // Login
    await page.goto('/login');
    await page.fill('input[name="email"]', 'operador@example.local');
    await page.fill('input[name="password"]', 'user123');
    await page.click('button[type="submit"]');

    // Verificar dashboard
    await expect(page).toHaveURL('/');
    await expect(page.locator('h2:has-text("Panel de Control")')).toBeVisible();

    // Navegar a profesionales
    await page.click('text=Profesionales');
    await expect(page).toHaveURL('/professionals');

    // Navegar a trabajos
    await page.goto('/jobs');
    await expect(page).toHaveURL('/jobs');

    // Logout
    await page.click('text=Cerrar Sesión');
    await expect(page).toHaveURL('/login');
  });

  test('form validation should show errors', async ({ page }) => {
    await page.goto('/login');

    // Intentar submit sin llenar campos
    await page.click('button[type="submit"]');

    // El navegador debería prevenir el submit por campos required
    // O la aplicación debería mostrar errores
    await expect(page.locator('input[name="email"]:invalid')).toBeVisible();
  });

  test('admin can access admin panel', async ({ page }) => {
    await page.goto('/login');
    await page.fill('input[name="email"]', 'admin@example.local');
    await page.fill('input[name="password"]', 'admin123');
    await page.click('button[type="submit"]');

    await page.goto('/admin/users');
    await expect(page).toHaveURL('/admin/users');
    await expect(page.locator('text=Gestión de Usuarios')).toBeVisible();
  });

  test('non-admin cannot access admin panel', async ({ page }) => {
    await page.goto('/login');
    await page.fill('input[name="email"]', 'operador@example.local');
    await page.fill('input[name="password"]', 'user123');
    await page.click('button[type="submit"]');

    await page.goto('/admin/users');
    // Debería redirigir al dashboard
    await expect(page).toHaveURL('/');
  });
});
