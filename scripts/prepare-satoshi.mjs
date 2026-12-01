import { createHash } from 'node:crypto';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { URL } from 'node:url';

const directory = new URL('../src/assets/fonts/satoshi/', import.meta.url);
const cdn = 'https://cdn.fontshare.com/wf/';
const fonts = [
  {
    filename: 'Satoshi-Variable.woff2',
    style: 'normal',
    source:
      'NWBQYJIM7GCZ5XWD7D26ARB3VDY55ZRT/K63EV2KZIGKLE7RANQ2U42S6SVHU5RJ7/X6XYTKIVDUW7GZTZPZNN4EUM5KH54KHF.woff2',
    sha256: 'e739aff9b4d02c264341d6d4872edcda28e79373aeda936f659566a1cd3eb47f',
  },
  {
    filename: 'Satoshi-VariableItalic.woff2',
    style: 'italic',
    source:
      '3JZIFUW7KLFSPLVCIUI2DLGNIER6IFCX/MMP4RUF5LYGUAZS3DCJC3GJ6F6SAGKSN/E3NEPGEAHYCHR37DSBXHV33XCYYRE2CY.woff2',
    sha256: 'e7b4e0ec5fbb156df444371d62c3506fe6256db6ffb55c4982dddbb44e2de351',
  },
];

function sha256(bytes) {
  return createHash('sha256').update(bytes).digest('hex');
}

async function prepareFont({ filename, source, sha256: expectedHash }) {
  const destination = new URL(filename, directory);
  const cached = await readFile(destination).catch((error) => {
    if (error.code !== 'ENOENT') throw error;
    return undefined;
  });

  if (cached && sha256(cached) === expectedHash) return;

  const response = await globalThis.fetch(new URL(source, cdn), {
    signal: globalThis.AbortSignal.timeout(30_000),
  });
  if (!response.ok) {
    throw new Error(`Could not download ${filename} (HTTP ${response.status})`);
  }

  const bytes = new Uint8Array(await response.arrayBuffer());
  if (sha256(bytes) !== expectedHash) {
    throw new Error(`Unexpected checksum for ${filename}`);
  }

  await writeFile(destination, bytes);
}

await mkdir(directory, { recursive: true });
await Promise.all(fonts.map(prepareFont));
await writeFile(
  new URL('fonts.css', directory),
  fonts
    .map(
      ({ filename, style }) => `@font-face {
  font-family: 'Satoshi';
  src: url('./${filename}') format('woff2');
  font-weight: 300 900;
  font-style: ${style};
  font-display: swap;
}
`,
    )
    .join('\n'),
);
