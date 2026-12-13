/**
 * Add immutable caching to successful video and poster responses.
 * Adapter-node still handles streaming, conditional requests and byte ranges.
 * @param {import('node:http').IncomingMessage} request
 * @param {import('node:http').ServerResponse} response
 */
export function applyVideoCache(request, response) {
  const pathname = request.url?.split('?', 1)[0] ?? '';
  if (!pathname.startsWith('/videos/')) return;

  const writeHead = response.writeHead;
  response.writeHead = function (statusCode, ...headers) {
    if (statusCode === 200 || statusCode === 206 || statusCode === 304) {
      this.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
    }
    return writeHead.call(this, statusCode, ...headers);
  };
}
