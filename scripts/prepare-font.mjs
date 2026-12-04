import { createHash } from 'node:crypto';
import { mkdir, readFile, writeFile } from 'node:fs/promises';

const directory = new URL('../public/fonts/', import.meta.url);
const file = new URL('switzer-variable.woff2', directory);
const source = 'https://cdn.fontshare.com/wf/HJHZ26OECMTXRH7JXPFC7EVIHDSLT2RA/LJRNLR7WCPF3PY3SZ7B2LHNUTQMFNCHL/4MCJYGQDIOOXHWSIIB2OYNDBEALJSOGN.woff2';
const expected = 'd1bf801ffb1a6096def70a7c532255722ad87d948b13a8a586e342f7091f8ee4';
const checksum = (data) => createHash('sha256').update(data).digest('hex');

try {
  const local = await readFile(file);
  if (checksum(local) !== expected) throw new Error('The local Switzer WOFF2 has an unexpected checksum.');
} catch (error) {
  if (error.code !== 'ENOENT') throw error;
  const response = await fetch(source, { signal: AbortSignal.timeout(20000) });
  if (!response.ok) throw new Error(`Fontshare returned HTTP ${response.status} for Switzer.`);
  const data = Buffer.from(await response.arrayBuffer());
  if (checksum(data) !== expected) throw new Error('The Switzer download has an unexpected checksum.');
  await mkdir(directory, { recursive: true });
  await writeFile(file, data);
}
