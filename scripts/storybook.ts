// Serves the built Storybook (`storybook-static/`) on a free loopback port, for the scripts that open its stories in a
// browser.
import { readFile } from 'node:fs/promises';
import { createServer, type Server } from 'node:http';
import { extname, join, normalize } from 'node:path';

export const ROOT = join(import.meta.dirname, '..', 'storybook-static');

const TYPES: Record<string, string> = {
	'.html': 'text/html',
	'.js': 'text/javascript',
	'.mjs': 'text/javascript',
	'.css': 'text/css',
	'.json': 'application/json',
	'.svg': 'image/svg+xml',
	'.woff': 'font/woff',
	'.woff2': 'font/woff2',
	'.png': 'image/png',
};

export async function serve(): Promise<{ server: Server; base: string }> {
	const server = createServer(async (request, response) => {
		const path = normalize(decodeURIComponent(new URL(request.url ?? '/', 'http://x').pathname));
		try {
			const body = await readFile(join(ROOT, path === '/' ? 'index.html' : path));
			response.writeHead(200, {
				'content-type': TYPES[extname(path)] ?? 'application/octet-stream',
			});
			response.end(body);
		} catch {
			response.writeHead(404).end();
		}
	});
	await new Promise<void>((done) => server.listen(0, '127.0.0.1', done));
	const address = server.address();
	if (address === null || typeof address === 'string')
		throw new TypeError('the server has no port');
	return { server, base: `http://127.0.0.1:${address.port}` };
}
