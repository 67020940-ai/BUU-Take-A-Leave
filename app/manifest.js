export default function manifest() {
  return {
    name: 'BUU Take A Leave',
    short_name: 'BUU Leave',
    description: 'ระบบบริหารจัดการการลาเรียนออนไลน์ มหาวิทยาลัยบูรพา',
    start_url: '/',
    scope: '/',
    display: 'standalone',
    orientation: 'portrait',
    background_color: '#090d16',
    theme_color: '#090d16',
    icons: [
      {
        src: '/icons/icon-192.png',
        sizes: '192x192',
        type: 'image/png',
        purpose: 'any maskable',
      },
      {
        src: '/icons/icon-512.png',
        sizes: '512x512',
        type: 'image/png',
        purpose: 'any maskable',
      },
    ],
  };
}
