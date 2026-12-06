/** @type {import('next').NextConfig} */
export default {
  // Old Vercel address: send people to the new address (pages only; /api stays for system links).
  async redirects() {
    return [{ source: '/:path((?!api/).*)', has: [{ type: 'host', value: 'move-hr-app.vercel.app' }], destination: 'https://hr.mit-move.app/:path', permanent: false }];
  },
  async rewrites() { return [{ source: '/', destination: '/index.html' }]; },
  async headers() {
    return [{ source: '/:path*', headers: [
      { key: 'X-Frame-Options', value: 'DENY' },
      { key: 'X-Content-Type-Options', value: 'nosniff' },
      { key: 'Referrer-Policy', value: 'same-origin' }
    ]}];
  }
};
