import { test as setup } from '../fixtures/fixtures';

const AUTH_FILE = '.auth/user.json';

setup('authenticate', async ({ loginPage, page }) => {
  await loginPage.goto();
  await loginPage.login(
    process.env.USERNAME ?? '',
    process.env.PASSWORD ?? ''
  );
  // Verify login succeeded before saving state
  await loginPage.navBar.newArticleLink.waitFor({ state: 'visible' });
  await page.context().storageState({ path: AUTH_FILE });
});
