const publicHost = 'blog.zukun-lab.dev';
const originHost = 'zukunfcs.github.io';
const originPath = '/fcs-blog';

export default {
  async fetch(request) {
    const publicUrl = new URL(request.url);
    if (publicUrl.hostname !== publicHost) {
      return new Response('Not found', { status: 404 });
    }
    if (publicUrl.protocol === 'http:') {
      publicUrl.protocol = 'https:';
      return Response.redirect(publicUrl, 308);
    }
    if (request.method !== 'GET' && request.method !== 'HEAD') {
      return new Response('Method not allowed', {
        status: 405,
        headers: { Allow: 'GET, HEAD' },
      });
    }

    const originUrl = new URL(`https://${originHost}`);
    originUrl.pathname = originPath + publicUrl.pathname;
    originUrl.search = publicUrl.search;

    try {
      const response = await fetch(originUrl, {
        method: request.method,
        redirect: 'manual',
      });
      const location = response.headers.get('Location');
      if (response.status >= 300 && response.status < 400 && location) {
        const target = new URL(location, originUrl);
        if (target.origin === originUrl.origin && target.pathname.startsWith(originPath + '/')) {
          publicUrl.pathname = target.pathname.slice(originPath.length);
          publicUrl.search = target.search;
          return Response.redirect(publicUrl, response.status);
        }
        return new Response('Unexpected redirect from GitHub Pages', { status: 502 });
      }
      return response;
    } catch {
      return new Response('GitHub Pages is temporarily unavailable', { status: 502 });
    }
  },
};
