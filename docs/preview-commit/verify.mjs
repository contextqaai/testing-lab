import { readFile } from 'node:fs/promises';

const [fixturePath, expectedRevision] = process.argv.slice(2);
const html = await readFile(fixturePath, 'utf8');
const servedRevision = html.match(/<meta name="build-revision" content="([a-f0-9]+)">/)?.[1] ?? null;
const smokePassed = /<h1>Dashboard<\/h1>/.test(html);
const result = servedRevision !== expectedRevision ? 'blocked' : smokePassed ? 'passed' : 'failed';

console.log(JSON.stringify({ expectedRevision, servedRevision, smokePassed, result }));
process.exitCode = result === 'passed' ? 0 : 1;
