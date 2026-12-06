import type { ReactNode } from 'react';
import type { Laluan } from '../lib/hooks';
import { Ikon, type NamaIkon } from './Ikon';

type IdTab = 'kelas' | 'tugas' | 'utama' | 'dokumen' | 'pautan' | 'profil';
const tabGuru: { id: IdTab; label: string; href: string; ikon: NamaIkon }[] = [
  { id: 'kelas', label: 'Jadual', href: '#/kelas', ikon: 'jadual' },
  { id: 'tugas', label: 'Tugas', href: '#/tugas', ikon: 'jobskop' },
  { id: 'utama', label: 'Utama', href: '#/', ikon: 'utama' },
  { id: 'dokumen', label: 'Dokumen', href: '#/dokumen', ikon: 'dokumen' },
  { id: 'pautan', label: 'OSC', href: '#/pautan', ikon: 'osc' },
];
const tabUrus: { id: IdTab; label: string; href: string; ikon: NamaIkon }[] = [
  { id: 'utama', label: 'Pengurusan', href: '#/', ikon: 'utama' },
  { id: 'profil', label: 'Profil', href: '#/profil', ikon: 'profil' },
];

/** Tab mana yang menyala bagi setiap laluan. */
function tabUntuk(l: Laluan): IdTab | null {
  if (l === 'kelas' || l === 'jadual' || l === 'rph' || l === 'hariini') return 'kelas';
  if (l === 'tugas' || l === 'jobskop') return 'tugas';
  if (l === 'dokumen' || l === 'kertas' || l === 'surat' || l === 'minit' || l === 'opr') return 'dokumen';
  if (l === 'pautan') return 'pautan';
  if (l === 'profil' || l === 'panduan' || l === 'templat') return 'profil';
  return 'utama';
}

export function NavBawah({ aktif: laluan, pengurusan = false }: { aktif: Laluan; pengurusan?: boolean }) {
  const aktif = pengurusan ? (laluan === 'profil' ? 'profil' : 'utama') : tabUntuk(laluan);
  return (
    <nav className={`nav-bawah${pengurusan ? '' : ' nav-lima'}`} aria-label="Navigasi utama">
      {(pengurusan ? tabUrus : tabGuru).map((t) => (
        <a key={t.id} href={t.href} className="nav-tab" aria-current={t.id === aktif ? 'page' : undefined}>
          <Ikon nama={t.ikon} />
          {t.label}
        </a>
      ))}
    </nav>
  );
}

/** Butang bulat berlogo profil di penjuru kanan kepala setiap tab guru. */
export function ButangProfil() {
  return (
    <a href="#/profil" className="avatar" aria-label="Buka profil">
      <Ikon nama="profil" saiz={24} />
    </a>
  );
}

export function Kepala({ kecil, tajuk, sub, kanan }: { kecil?: string; tajuk: string; sub?: string; kanan?: ReactNode }) {
  return (
    <header className="kepala">
      <div className="kepala-teks">
        {kecil && <span className="kepala-kecil">{kecil}</span>}
        <h1>{tajuk}</h1>
        {sub && <span className="kepala-kecil">{sub}</span>}
      </div>
      {kanan}
    </header>
  );
}

export function Kosong({ ikon, tajuk, children }: { ikon: 'takwim' | 'profil'; tajuk: string; children: ReactNode }) {
  return (
    <section className="kad kosong">
      <span className="kosong-ikon">
        <Ikon nama={ikon} saiz={28} />
      </span>
      <h2>{tajuk}</h2>
      <p>{children}</p>
    </section>
  );
}

export function KepalaKembali({ ke, labelKembali, tajuk, sub }: { ke: string; labelKembali: string; tajuk: string; sub?: string }) {
  return (
    <header className="kepala kepala-kembali">
      <a href={ke} className="butang-kembali" aria-label={labelKembali}>
        <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M15 18l-6-6 6-6" />
        </svg>
      </a>
      <div className="kepala-teks">
        <h1>{tajuk}</h1>
        {sub && <span className="kepala-kecil">{sub}</span>}
      </div>
    </header>
  );
}
