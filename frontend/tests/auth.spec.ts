import { test, expect, type Page } from '@playwright/test';
import { randomBytes } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
const databaseUrl = process.env.TEST_DATABASE_URL;
if (!databaseUrl)
  throw new Error(
    'Set TEST_DATABASE_URL to the same dedicated local test database used by the API',
  );
const database = new URL(databaseUrl);
if (
  !['127.0.0.1', 'localhost'].includes(database.hostname) ||
  !database.pathname.endsWith('_test')
)
  throw new Error('Browser tests require an isolated local _test database');
test('register, login, restore session, profile, USER restriction and logout', async ({
  page,
}) => {
  const email = `browser-${Date.now()}@example.test`;
  const password = randomBytes(24).toString('hex');
  await page.goto('/');
  await page
    .getByRole('button', { name: 'New here? Create an account' })
    .click();
  await page.getByLabel('Full name').fill('Browser Learner');
  await page.getByLabel('Email address').fill(email);
  await page.getByLabel('Password', { exact: true }).fill(password);
  await page
    .getByRole('button', { name: 'Create account', exact: false })
    .click();
  await expect(page.getByRole('status')).toHaveText(
    'Account created. Sign in to continue.',
  );
  await page.getByLabel('Email address').fill(email);
  await page.getByLabel('Password', { exact: true }).fill(password);
  await page
    .getByRole('button', { name: 'Sign in', exact: false })
    .first()
    .click();
  await expect(
    page.getByRole('heading', { name: 'Welcome, Browser Learner' }),
  ).toBeVisible();
  await expect(
    page.getByRole('button', { name: 'Administration', exact: true }),
  ).toHaveCount(0);
  const storage = await page.evaluate(() => ({
    local: localStorage.length,
    session: sessionStorage.length,
  }));
  expect(storage).toEqual({ local: 0, session: 0 });
  await page.reload();
  await expect(
    page.getByRole('heading', { name: 'Welcome, Browser Learner' }),
  ).toBeVisible();
  await page.getByRole('button', { name: 'Profile', exact: true }).click();
  await expect(
    page.getByRole('heading', { name: 'Your profile' }),
  ).toBeVisible();
  await expect(page.getByText(email, { exact: true })).toBeVisible();
  await page.getByRole('button', { name: 'Sign out', exact: true }).click();
  await expect(
    page.getByRole('heading', { name: 'Welcome back' }),
  ).toBeVisible();
  await page.reload();
  await expect(
    page.getByRole('heading', { name: 'Welcome back' }),
  ).toBeVisible();
});

test('development-provisioned administrator can list accounts', async ({
  page,
}) => {
  const email = `admin-${Date.now()}@example.test`;
  const password = randomBytes(24).toString('hex');
  execFileSync(process.execPath, ['../backend/dist/provision-admin.js'], {
    env: {
      ...process.env,
      NODE_ENV: 'development',
      DATABASE_URL: databaseUrl,
      JWT_SECRET: randomBytes(64).toString('hex'),
      ADMIN_EMAIL: email,
      ADMIN_PASSWORD: password,
    },
    stdio: 'pipe',
  });
  await page.goto('/');
  await page.getByLabel('Email address').fill(email);
  await page.getByLabel('Password', { exact: true }).fill(password);
  await page
    .getByRole('button', { name: 'Sign in', exact: false })
    .first()
    .click();
  await page
    .getByRole('button', { name: 'Administration', exact: true })
    .click();
  await expect(
    page.getByRole('heading', { name: 'Administration' }),
  ).toBeVisible();
  await expect(page.getByRole('table')).toContainText(email);
  await page.getByRole('button', { name: 'Sign out', exact: true }).click();
  await expect(
    page.getByRole('heading', { name: 'Welcome back' }),
  ).toBeVisible();
});

async function reviewAccount(page: Page, baseURL: string) {
  const email = `qa-${Date.now()}-${randomBytes(4).toString('hex')}@example.test`;
  const password = randomBytes(24).toString('hex');
  const headers = {
    Origin: new URL(baseURL).origin,
    'X-Requested-With': 'arrowstack-web',
  };
  expect(
    (
      await page.request.post(baseURL + '/api/v1/auth/register', {
        headers,
        data: { email, password, name: 'QA Learner' },
      })
    ).status(),
  ).toBe(201);
  expect(
    (
      await page.request.post(baseURL + '/api/v1/auth/login', {
        headers,
        data: { email, password },
      })
    ).status(),
  ).toBe(200);
  await page.goto(baseURL);
  await expect(
    page.getByRole('heading', { name: 'Welcome, QA Learner' }),
  ).toBeVisible();
  return email;
}

test('unrecoverable session expiry clears account UI and returns to login', async ({
  page,
  baseURL,
}) => {
  const email = await reviewAccount(page, baseURL!);
  await page.route('**/api/v1/users/me', (route) =>
    route.fulfill({
      status: 401,
      json: { error: { message: 'Authentication required' } },
    }),
  );
  await page.route('**/api/v1/auth/refresh', (route) =>
    route.fulfill({
      status: 401,
      json: { error: { message: 'Session expired' } },
    }),
  );
  await page.getByRole('button', { name: 'Profile', exact: true }).click();
  await expect(
    page.getByRole('heading', { name: 'Welcome back' }),
  ).toBeVisible();
  await expect(
    page.getByRole('button', { name: 'Sign out', exact: true }),
  ).toHaveCount(0);
  await expect(page.getByText(email, { exact: true })).toHaveCount(0);
});

test('initial offline state is explained and profile requests recover after an outage', async ({
  page,
  baseURL,
}) => {
  await page.route('**/api/v1/users/me', (route) => route.abort('failed'));
  await page.goto('/');
  await expect(page.getByRole('alert')).toContainText(
    'Unable to reach the server',
  );
  await page.unroute('**/api/v1/users/me');
  await reviewAccount(page, baseURL!);
  await page.route('**/api/v1/users/me', (route) => route.abort('failed'));
  await page.getByRole('button', { name: 'Profile', exact: true }).click();
  await expect(page.getByRole('alert')).toContainText(
    'Unable to reach the server',
  );
  await expect(
    page.getByRole('button', { name: 'Sign out', exact: true }),
  ).toBeVisible();
  await page.unroute('**/api/v1/users/me');
  await page.getByRole('button', { name: 'Profile', exact: true }).click();
  await expect(
    page.getByRole('heading', { name: 'Your profile' }),
  ).toBeVisible();
});

test('transient refresh failure preserves cookie and permits retry', async ({
  page,
  baseURL,
}) => {
  await reviewAccount(page, baseURL!);
  const before = (await page.context().cookies()).find(
    (cookie) => cookie.name === 'refresh',
  )!.value;
  await page.route('**/api/v1/users/me', (route) =>
    route.fulfill({
      status: 401,
      json: { error: { message: 'Authentication required' } },
    }),
  );
  await page.route('**/api/v1/auth/refresh', (route) =>
    route.fulfill({
      status: 500,
      json: { error: { message: 'Temporarily unavailable' } },
    }),
  );
  await page.getByRole('button', { name: 'Profile', exact: true }).click();
  await expect(page.getByRole('alert')).toHaveText('Temporarily unavailable');
  expect(
    (await page.context().cookies()).find(
      (cookie) => cookie.name === 'refresh',
    )!.value,
  ).toBe(before);
  await page.unroute('**/api/v1/users/me');
  await page.unroute('**/api/v1/auth/refresh');
  await page.getByRole('button', { name: 'Profile', exact: true }).click();
  await expect(
    page.getByRole('heading', { name: 'Your profile' }),
  ).toBeVisible();
});

test('responsive account views and keyboard form controls remain usable', async ({
  page,
  baseURL,
}) => {
  await page.goto('/');
  await page.getByLabel('Email address').focus();
  await page.keyboard.press('Tab');
  await expect(page.getByLabel('Password', { exact: true })).toBeFocused();
  await page.keyboard.press('Tab');
  await expect(
    page.getByRole('button', { name: 'Sign in', exact: false }).first(),
  ).toBeFocused();
  await reviewAccount(page, baseURL!);
  for (const width of [320, 390, 768, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    ).toBe(true);
    expect(
      await page
        .getByRole('button', { name: 'Overview', exact: true })
        .getAttribute('aria-current'),
    ).toBe('page');
    const heights = await page
      .locator('nav button')
      .evaluateAll((nodes) =>
        nodes.map((node) => node.getBoundingClientRect().height),
      );
    expect(heights.every((height) => height >= 44)).toBe(true);
    if (width === 390 || width === 1440) {
      await page.screenshot({
        path: fileURLToPath(
          new URL(
            `../../docs/evidence/auth-overview-${width === 390 ? 'mobile' : 'desktop'}.png`,
            import.meta.url,
          ),
        ),
        fullPage: true,
      });
    }
  }
  await page.getByRole('button', { name: 'View your profile' }).click();
  await expect(page.getByText('Account ID', { exact: true })).toBeVisible();
  await expect(
    page.getByRole('button', { name: 'Profile', exact: true }),
  ).toHaveAttribute('aria-current', 'page');
});

test('two tabs restore a shared cookie without refresh replay logout', async ({
  page,
  context,
  baseURL,
}) => {
  await reviewAccount(page, baseURL!);
  const second = await context.newPage();
  try {
    await Promise.all([page.reload(), second.goto(baseURL!)]);
    await expect(
      page.getByRole('heading', { name: 'Welcome, QA Learner' }),
    ).toBeVisible();
    await expect(
      second.getByRole('heading', { name: 'Welcome, QA Learner' }),
    ).toBeVisible();
    await Promise.all([
      page.getByRole('button', { name: 'Profile', exact: true }).click(),
      second.getByRole('button', { name: 'Profile', exact: true }).click(),
    ]);
    await expect(
      page.getByRole('heading', { name: 'Your profile' }),
    ).toBeVisible();
    await expect(
      second.getByRole('heading', { name: 'Your profile' }),
    ).toBeVisible();
  } finally {
    await second.close();
  }
});
