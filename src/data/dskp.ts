// Senarai KOD standard pembelajaran Dokumen Kurikulum Persekolahan 2027, Tahun 1 (Bahagian Pembangunan Kurikulum, KPM).
// Hanya kod dan nama bahagian dimasukkan. Ayat standard tidak disalin kerana dokumen KPM berhak cipta;
// guru menulis ayat objektif sendiri dan merujuk dokumen asal melalui pautan folder DSKP.
// `lengkap: false` bermaksud senarai kod belum menyeluruh (dijana daripada teks PDF yang terpotong).

export const PAUTAN_FOLDER_DSKP = 'https://drive.google.com/drive/folders/1j9eTiLTrKgWX0-Oo4PnLQ1Zz1Rf02XKo';

export interface BahagianDskp {
  nama: string;
  kod: string[];
}
export interface SubjekDskp {
  id: string;
  nama: string;
  /** Kata yang dicari dalam nama subjek jadual waktu untuk memilih subjek ini secara automatik. */
  padan: string[];
  lengkap: boolean;
  bahagian: BahagianDskp[];
}

export const DSKP_TAHUN1: SubjekDskp[] = [
  {
    id: 'bm',
    nama: 'Bahasa Melayu',
    padan: ['MELAYU', 'BM'],
    lengkap: true,
    bahagian: [
      { nama: "Kemahiran Mendengar", kod: ["1.1.1", "1.1.2", "1.1.3", "1.2.1", "1.2.2", "1.2.3", "1.2.4"] },
      { nama: "Kemahiran Bertutur", kod: ["2.1.1", "2.1.2", "2.1.3", "2.2.1", "2.2.2", "2.3.1", "2.3.2", "2.3.3"] },
      { nama: "Kemahiran Membaca", kod: ["3.1.1", "3.1.2", "3.1.3", "3.2.1", "3.2.2", "3.2.3"] },
      { nama: "Kemahiran Menulis", kod: ["4.1.1", "4.1.2", "4.1.3", "4.2.1", "4.2.2"] },
    ],
  },
  {
    id: 'mt',
    nama: 'Matematik',
    padan: ['MATEMATIK', 'MT'],
    lengkap: false,
    bahagian: [
      { nama: "Nilai Nombor", kod: ["1.1.1", "1.1.2", "1.1.3", "1.1.4"] },
      { nama: "Ikatan Nombor", kod: ["1.2.1"] },
      { nama: "Tambah hingga 30", kod: ["2.1.1", "2.1.2", "2.1.3"] },
      { nama: "Tolak dalam lingkungan 30", kod: ["2.2.1", "2.2.2", "2.2.3"] },
      { nama: "Wang Kertas dan Duit Syiling", kod: ["3.1.1"] },
    ],
  },
  {
    id: 'am',
    nama: 'Alam dan Manusia',
    padan: ['ALAM', 'MANUSIA'],
    lengkap: true,
    bahagian: [
      { nama: "Diri Saya dan Keluarga", kod: ["1.1.1", "1.1.2", "1.1.3", "1.1.4", "1.1.5", "1.1.6", "1.1.7", "1.1.8", "1.1.9", "1.1.10", "1.1.11", "1.1.12", "1.1.13", "1.1.14", "1.1.15"] },
      { nama: "Segar dan Ceria", kod: ["2.1.1", "2.1.2", "2.1.3", "2.1.4", "2.1.5", "2.1.6", "2.1.7", "2.1.8", "2.1.9", "2.1.10", "2.1.11", "2.1.12", "2.1.13", "2.1.14"] },
      { nama: "Jaga Diri, Jaga Kita", kod: ["3.1.1", "3.1.2", "3.1.3", "3.1.4", "3.1.5", "3.1.6", "3.1.7", "3.1.8", "3.1.9", "3.1.10", "3.1.11", "3.1.12"] },
      { nama: "Inspirasi Alam", kod: ["4.1.1", "4.1.2", "4.1.3", "4.1.4", "4.1.5", "4.1.6", "4.1.7", "4.1.8", "4.1.9", "4.1.10", "4.1.11", "4.1.12", "4.1.13", "4.1.14", "4.1.15", "4.1.16", "4.1.17", "4.1.18"] },
      { nama: "Kraf Cahaya", kod: ["5.1.1", "5.1.2", "5.1.3", "5.1.4", "5.1.5", "5.1.6", "5.1.7", "5.1.8"] },
      { nama: "Mercu Tanda", kod: ["5.2.1", "5.2.2", "5.2.3", "5.2.4", "5.2.5", "5.2.6", "5.2.7", "5.2.8"] },
      { nama: "Pemikir Adiwira", kod: ["6.1.1", "6.1.2", "6.1.3", "6.1.4"] },
      { nama: "Pentas Adiwira", kod: ["6.2.1", "6.2.2", "6.2.3", "6.2.4"] },
    ],
  },
  {
    id: 'pj',
    nama: 'Pendidikan Jasmani',
    padan: ['JASMANI', 'PJ'],
    lengkap: false,
    bahagian: [
      { nama: "1.1 Konsep Pergerakan", kod: ["P1.1.1", "K1.1.1", "A1.1.1", "P1.1.2", "K1.1.2", "A1.1.2", "P1.1.3", "K1.1.3", "A1.1.3", "P1.1.4", "K1.1.4", "A1.1.4", "P1.1.5", "K1.1.5", "A1.1.5", "P1.1.6", "K1.1.6", "A1.1.6", "P1.1.7", "K1.1.7", "A1.1.7", "K1.1.8", "K1.1.9", "K1.1.10", "K1.1.11"] },
      { nama: "1.2 Kemahiran Lokomotor dan Bukan Lokomotor", kod: ["P1.2.1", "K1.2.1", "A1.2.1", "P1.2.2", "K1.2.2", "A1.2.2", "P1.2.3", "K1.2.3", "A1.2.3", "P1.2.4", "K1.2.4", "A1.2.4", "P1.2.5", "K1.2.5", "A1.2.5", "K1.2.6", "A1.2.6", "K1.2.7", "A1.2.7", "K1.2.8"] },
      { nama: "1.3 Pergerakan Berirama", kod: ["P1.3.1", "K1.3.1", "A1.3.1", "P1.3.2", "K1.3.2", "A1.3.2", "P1.3.3", "K1.3.3", "A1.3.3", "P1.3.4", "A1.3.4", "A1.3.5"] },
      { nama: "1.4 Gimnastik Asas", kod: ["P1.4.1", "K1.4.1", "A1.4.1", "P1.4.2", "K1.4.2", "A1.4.2", "P1.4.3", "K1.4.3", "A1.4.3", "P1.4.4", "K1.4.4", "A1.4.4", "P1.4.5", "K1.4.5", "A1.4.5", "P1.4.6", "K1.4.6", "A1.4.6", "P1.4.7", "A1.4.7", "P1.4.8"] },
      { nama: "2.1 Kemahiran Manipulasi", kod: ["P2.1.1", "K2.1.1", "A2.1.1", "P2.1.2", "K2.1.2", "A2.1.2", "P2.1.3", "K2.1.3", "A2.1.3", "P2.1.4", "K2.1.4", "A2.1.4", "P2.1.5", "K2.1.5", "A2.1.5", "P2.1.6", "K2.1.6", "A2.1.6", "P2.1.7", "K2.1.7", "A2.1.7", "P2.1.8", "K2.1.8", "A2.1.8", "P2.1.9", "A2.1.9"] },
      { nama: "3.1 Rekreasi dan Pendidikan Luar", kod: ["P3.1.1", "K3.1.1", "A3.1.1", "P3.1.2", "K3.1.2", "A3.1.2", "P3.1.3", "K3.1.3", "A3.1.3", "P3.1.4", "K3.1.4", "A3.1.4", "P3.1.5", "K3.1.5", "A3.1.5", "P3.1.6", "K3.1.6", "A3.1.6", "K3.1.7", "A3.1.7", "K3.1.8", "A3.1.8", "K3.1.9", "K3.1.10"] },
      { nama: "4.1 Konsep Kecergasan", kod: ["P4.1.1", "K4.1.1", "A4.1.1", "P4.1.2", "K4.1.2", "A4.1.2", "P4.1.3", "K4.1.3", "A4.1.3", "K4.1.4", "A4.1.4", "K4.1.5", "A4.1.5"] },
      { nama: "4.2 Komponen Kecergasan Fizikal", kod: ["P4.2.1", "K4.2.1", "A4.2.1", "P4.2.2", "K4.2.2", "A4.2.2", "P4.2.3", "K4.2.3", "A4.2.3", "P4.2.4", "K4.2.4", "A4.2.4", "P4.2.5", "K4.2.5", "A4.2.5", "P4.2.6", "K4.2.6", "A4.2.6", "P4.2.7", "K4.2.7", "A4.2.7", "K4.2.8", "A4.2.8", "K4.2.9", "A4.2.9", "K4.2.10"] },
    ],
  },
];

/** Cadangan subjek DSKP daripada nama subjek dalam jadual waktu. */
export function subjekDskpUntuk(subjek: string): string {
  const s = subjek.toUpperCase();
  const perkataan = s.split(/[^A-Z]+/);
  return DSKP_TAHUN1.find((d) => d.padan.some((p) => (p.length > 2 ? s.includes(p) : perkataan.includes(p))))?.id ?? DSKP_TAHUN1[0].id;
}

/** Baris yang disambung ke Objektif RPH, contohnya "STANDARD PEMBELAJARAN (MATEMATIK): 1.1.1, 1.1.2". */
export function barisStandard(subjek: SubjekDskp, kod: string[]): string {
  return `STANDARD PEMBELAJARAN (${subjek.nama.toUpperCase()}): ${kod.join(', ')}`;
}
