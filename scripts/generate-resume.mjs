import { log } from 'node:console';
import { writeFile } from 'node:fs/promises';
import { URL } from 'node:url';
import { chromium } from '@playwright/test';

const source = new URL('../docs/resume/index.html', import.meta.url);
const output = new URL(
  '../public/resume/matthew-marberry-resume.pdf',
  import.meta.url,
);

const browser = await chromium.launch();
try {
  const page = await browser.newPage();
  await page.goto(source.href);
  await page.locator('.identity img').evaluate((logo) => logo.decode());

  const session = await page.context().newCDPSession(page);
  await session.send('DOM.enable');
  await session.send('CSS.enable');
  const { root } = await session.send('DOM.getDocument');
  const { nodeId } = await session.send('DOM.querySelector', {
    nodeId: root.nodeId,
    selector: 'h1',
  });
  const { fonts } = await session.send('CSS.getPlatformFontsForNode', {
    nodeId,
  });
  if (!fonts.some(({ familyName }) => familyName === 'DejaVu Sans')) {
    throw new Error('Install DejaVu Sans before generating the résumé.');
  }

  const pdf = await page.pdf({
    preferCSSPageSize: true,
    displayHeaderFooter: false,
    printBackground: true,
    tagged: true,
    outline: true,
  });
  // Chromium writes a page dictionary for each page in its PDF output.
  if (pdf.toString('latin1').match(/\/Type\s*\/Page\b/g)?.length !== 1) {
    throw new Error('The résumé must fit on one US Letter page.');
  }

  await writeFile(output, pdf);
  log('Generated public/resume/matthew-marberry-resume.pdf');
} finally {
  await browser.close();
}
