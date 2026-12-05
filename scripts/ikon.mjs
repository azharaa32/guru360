// Jana ikon PWA daripada logo rasmi (scripts/logo.png, latar lut sinar). Jalankan bila logo berubah: node scripts/ikon.mjs
// Memerlukan pakej "sharp" (hasilnya sudah disimpan dalam public/icons).
import sharp from 'sharp';

const logo = await sharp('scripts/logo.png').trim().toBuffer();

// saiz: sisi ikon; jejari: bucu bulat (0 = penuh); isi: nisbah logo dalam petak
const buat = async (nama, saiz, jejari, isi) => {
  const sisi = Math.round(saiz * isi);
  const dalam = await sharp(logo).resize(sisi, sisi, { fit: 'inside' }).toBuffer();
  const asas = Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${saiz}" height="${saiz}"><rect width="${saiz}" height="${saiz}" rx="${jejari}" fill="#ffffff"/></svg>`
  );
  await sharp(asas).composite([{ input: dalam, gravity: 'center' }]).png().toFile(`public/icons/${nama}`);
};

await buat('icon-192.png', 192, 42, 0.78);
await buat('icon-512.png', 512, 112, 0.78);
await buat('icon-maskable-512.png', 512, 0, 0.6); // zon selamat maskable
await buat('apple-touch-icon.png', 180, 0, 0.74);
console.log('Ikon siap');
