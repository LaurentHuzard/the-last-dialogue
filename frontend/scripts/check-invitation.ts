// Exercise the packaged WebView entry at its actual origin, with all outside requests blocked.
import assert from 'node:assert/strict';
import path from 'node:path';
import { chromium } from 'playwright';

async function checkInvitation() {
  const root = path.resolve(process.argv[2] || 'out');
  const origin = 'https://appassets.androidplatform.net';
  const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH });
  try {
    const context = await browser.newContext({ viewport: { width: 390, height: 844 } });
    const page = await context.newPage();
    const errors: string[] = [];
    page.setDefaultTimeout(5000);
    page.on('pageerror', error => errors.push(error.message));
    await context.route('**/*', async route => {
      const url = new URL(route.request().url());
      const file = path.resolve(root, '.' + decodeURIComponent(url.pathname));
      if (url.origin !== origin || !file.startsWith(root + path.sep)) {
        errors.push(url.href);
        return route.abort();
      }
      await route.fulfill({ path: file });
    });
    await page.clock.install();
    await page.goto(origin + '/index.html');
    const enter = page.getByRole('link', { name: 'Entrer à l’Assemblée' });
    const replay = page.getByRole('button', { name: 'Voir l’invitation' });
    const leaf = page.getByRole('heading', { name: /grenouilles/ });
    const council = page.getByRole('heading', { name: /ce bruit-là/ });
    const ada = page.getByRole('heading', { name: /qu’entendiez-vous/ });
    const skip = page.getByRole('button', { name: 'Passer l’introduction' });

    await leaf.waitFor();
    await page.locator('.invitation-art').evaluate((image: HTMLImageElement) => image.decode());
    await page.getByRole('button', { name: 'Mettre en pause' }).click();
    await page.clock.fastForward(30000);
    assert.ok(await leaf.isVisible());
    await page.getByRole('button', { name: 'Reprendre la lecture' }).click();
    await page.clock.fastForward(6300);
    await council.waitFor();
    await page.clock.fastForward(6100);
    await ada.waitFor();
    await page.clock.fastForward(6700);
    await enter.waitFor();
    assert.ok(await enter.evaluate(el => el === document.activeElement));
    assert.equal(await page.evaluate(() => localStorage.getItem('tld-council-v2')), null);

    await page.reload();
    await enter.waitFor();
    await replay.click();
    await skip.waitFor();
    await page.mouse.click(100, 160);
    await enter.waitFor();
    await replay.click();
    await skip.waitFor();
    await page.keyboard.press('Escape');
    await enter.waitFor();

    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.evaluate(() => localStorage.removeItem('tld-invitation-seen-v1'));
    await page.reload();
    await enter.waitFor();
    await replay.click();
    await leaf.waitFor();
    assert.equal(await page.locator('.invitation-art').evaluate(el => getComputedStyle(el).animationName), 'none');
    await page.clock.fastForward(30000);
    assert.ok(await leaf.isVisible());
    await page.getByRole('button', { name: 'Plan suivant' }).click();
    await council.waitFor();
    await page.getByRole('button', { name: 'Plan suivant' }).click();
    await ada.waitFor();
    await page.getByRole('button', { name: 'Ouvrir l’accueil' }).click();
    await enter.click();
    await page.getByRole('button', { name: 'Prendre place au conseil' }).click();
    await page.getByRole('heading', { name: 'Le câble et la lisière' }).waitFor();

    await page.evaluate(() => localStorage.removeItem('tld-invitation-seen-v1'));
    await page.emulateMedia({ reducedMotion: 'no-preference' });
    await page.goto(origin + '/index.html');
    const resume = page.getByRole('link', { name: 'Reprendre ma partie' });
    await resume.waitFor();
    const saved = await page.evaluate(() => localStorage.getItem('tld-council-v2'));
    assert.ok(saved);
    await replay.click();
    await skip.waitFor();
    await page.keyboard.press('Enter');
    await resume.waitFor();
    assert.equal(await page.evaluate(() => localStorage.getItem('tld-council-v2')), saved);
    assert.deepEqual(errors, []);
    console.log('Invitation vérifiée hors ligne. Lecture, pause, passage, relecture, mouvement réduit et reprise.');
  } finally {
    await browser.close();
  }
}

checkInvitation().catch(error => { console.error(error); process.exitCode = 1; });
