import { test, expect } from '@playwright/test';

test.describe('Login Feature', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/login');
  });

  test('berhasil login dengan kredensial admin yang valid', async ({ page }) => {
    const username = process.env.ADMIN_USERNAME;
    const password = process.env.PASSWORD_ADMIN;

    if (!username || !password) {
      throw new Error('ADMIN_USERNAME dan PASSWORD_ADMIN harus diisi di file .env');
    }

    // Step 1: Masukkan email atau username
    await page.getByLabel('Email atau username').fill(username);
    await page.getByRole('button', { name: 'Lanjutkan', exact: true }).click();

    // Step 2: Masukkan kata sandi pada form staff/admin
    const passwordInput = page.getByLabel('Kata sandi');
    await expect(passwordInput).toBeVisible();
    await passwordInput.fill(password);
    await page.getByRole('button', { name: 'Lanjutkan', exact: true }).click();

    // Verifikasi berhasil keluar dari halaman /login
    await expect(page).not.toHaveURL(/\/login/);
  });

  test('gagal login dengan kata sandi yang salah', async ({ page }) => {
    const username = process.env.ADMIN_USERNAME;

    if (!username) {
      throw new Error('ADMIN_USERNAME harus diisi di file .env');
    }

    // Step 1: Masukkan email atau username
    await page.getByLabel('Email atau username').fill(username);
    await page.getByRole('button', { name: 'Lanjutkan', exact: true }).click();

    // Step 2: Masukkan kata sandi salah
    const passwordInput = page.getByLabel('Kata sandi');
    await expect(passwordInput).toBeVisible();
    await passwordInput.fill('password_salah_123');
    await page.getByRole('button', { name: 'Lanjutkan', exact: true }).click();

    // Verifikasi tetap berada di halaman /login
    await expect(page).toHaveURL(/\/login/);
  });
});
