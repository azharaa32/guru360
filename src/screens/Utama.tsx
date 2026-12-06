import type { ReactNode } from 'react';
import { useMemo } from 'react';
import { Ikon } from '../components/Ikon';
import type { Profil } from '../lib/akaun';
import { jenisPeranti, usePasang } from '../lib/hooks';
import { label, masa12, type Waktu } from '../lib/jadual';
import { hariIni, tambahHari, tarikhMesra, type Kalendar } from '../lib/kalendar';
import { hariDalamMinggu, keadaan, kunciMasa, mulaMinggu, type Rph } from '../lib/rph';
import { hariSekolahSeterusnya, susunHari, useMasaKini } from './HariIni';

export function KadPasang() {
  const { bolehPasang, dipasang, pasang } = usePasang();
  if (dipasang) return null;
  const ios = jenisPeranti() === 'ios';
  return (
    <section className="kad kad-pasang" aria-labelledby="tajuk-pasang">
      <h2 id="tajuk-pasang">Pasang Guru360 di telefon</h2>
      {bolehPasang ? (
        <>
          <p>Tambah ke skrin utama supaya Guru360 dibuka seperti aplikasi biasa, walaupun tanpa internet.</p>
          <button type="button" className="butang butang-utama" onClick={pasang}>
            <Ikon nama="pasang" saiz={20} />
            Pasang aplikasi
          </button>
        </>
      ) : ios ? (
        <ol className="langkah">
          <li>Buka halaman ini dalam Safari.</li>
          <li>Tekan butang Kongsi di bar bawah.</li>
          <li>Pilih “Add to Home Screen”, kemudian tekan Add.</li>
        </ol>
      ) : (
        <ol className="langkah">
          <li>Buka menu pelayar (⋮) di penjuru atas.</li>
          <li>Pilih “Pasang aplikasi” atau “Tambah ke skrin utama”.</li>
          <li>Sahkan dengan menekan Pasang.</li>
        </ol>
      )}
    </section>
  );
}

interface Props {
  profil: Profil | null;
  sedia: boolean;
  kal: Kalendar;
  waktu: Waktu[];
  rph: Rph[];
  /** Bilangan makluman untuk kad di bahagian atas; perhatian = belum dibaca atau tindakan belum siap. */
  makluman?: { jumlah: number; belumBaca: number; belumSiap: number; perhatian: number };
  /** Peringatan RPH daripada admin sekolah yang belum ditanda faham; `minggu` ialah hari pertama setiap minggu. */
  peringatan?: { minggu: string[]; tandaBaca: () => void; dalamTalian: boolean };
  /** Ajakan menghidupkan notifikasi telefon. */
  notis?: ReactNode;
}

/** Ringkasan minggu persekolahan semasa: RPH siap, draf, belum. */
function useRingkasanMinggu(kal: Kalendar, waktu: Waktu[], rph: Rph[]) {
  const kini = hariIni();
  return useMemo(() => {
    const minggu = hariDalamMinggu(kal, waktu, mulaMinggu(kini, kal.negeri));
    let siap = 0;
    let draf = 0;
    let belum = 0;
    const perluDiisi: { tarikh: string; w: Waktu }[] = [];
    for (const h of minggu) {
      for (const w of h.perluRph) {
        const k = keadaan(rph.find((r) => r.tarikh === h.tarikh && r.mula === w.mula));
        if (k === 'siap') siap++;
        else if (k === 'draf') draf++;
        else belum++;
        if (k !== 'siap' && h.tarikh >= kini) perluDiisi.push({ tarikh: h.tarikh, w });
      }
    }
    return { jumlah: siap + draf + belum, siap, draf, belum, perluDiisi: perluDiisi.slice(0, 3) };
  }, [kal, waktu, rph, kini]);
}

export function KadHariIni({ kal, waktu, rph }: Pick<Props, 'kal' | 'waktu' | 'rph'>) {
  const kini = useMasaKini();
  const tarikh = hariIni();
  const baris = useMemo(() => susunHari(kal, waktu, rph, tarikh, kini), [kal, waktu, rph, tarikh, kini]);
  const kelas = baris.filter((b) => b.jenis === 'waktu' && b.w.perlu_rph);
  const fokus = baris.find((b) => b.jenis === 'waktu' && b.fasa === 'sekarang') ?? baris.find((b) => b.jenis === 'waktu' && b.fasa === 'akan' && b.w.perlu_rph);
  const status = kal.status(tarikh);
  const seterusnya = useMemo(() => (kelas.length ? null : hariSekolahSeterusnya(kal, waktu, tarikh)), [kelas.length, kal, waktu, tarikh]);

  let isi;
  if (fokus && fokus.jenis === 'waktu') {
    const k = keadaan(fokus.r);
    isi = (
      <a href={`#/rph/e/${tarikh}/${kunciMasa(fokus.w.mula)}`} className="fokus-kelas">
        <span className="mono masa-dua">
          {masa12(fokus.w.mula)}
          <br />
          {masa12(fokus.w.tamat)}
        </span>
        <span className="nama-waktu">
          <span className="label-sekarang">{fokus.fasa === 'sekarang' ? 'SEKARANG' : 'SETERUSNYA'}</span>
          {label(fokus.w)}
          <span className="butir-kecil">{k === 'kosong' ? 'RPH belum diisi' : k === 'draf' ? 'RPH dalam draf' : 'RPH siap'}</span>
        </span>
        <span className={`pil pil-${k === 'kosong' ? 'belum' : k}`}>{k === 'kosong' ? '● Belum' : k === 'draf' ? '● Draf' : '● Siap'}</span>
      </a>
    );
  } else if (kelas.length) {
    isi = <p>Semua kelas hari ini sudah selesai. Jangan lupa refleksi.</p>;
  } else {
    isi = (
      <p>
        {status.jenis === 'cuti' ? `Cuti: ${status.sebab.map((s) => s.nama).join(' · ')}.` : status.jenis === 'hujung-minggu' ? 'Hujung minggu.' : waktu.length ? 'Tiada kelas hari ini.' : 'Jadual waktu belum diisi.'}
        {seterusnya ? ` Sekolah semula ${tarikhMesra(seterusnya)}.` : ''}
      </p>
    );
  }

  return (
    <section className="kad kad-garis-hijau" aria-labelledby="tajuk-hari-ini">
      <div className="baris-tajuk">
        <h2 id="tajuk-hari-ini">Hari ini</h2>
        <a href="#/hariini" className="pautan-kecil">
          Jadual hari ini
        </a>
      </div>
      {isi}
    </section>
  );
}

/** Kad ringkasan RPH minggu semasa: siap, draf, belum dan tiga yang perlu diisi. */
export function KadRphMinggu({ kal, waktu, rph }: Pick<Props, 'kal' | 'waktu' | 'rph'>) {
  const ringkasan = useRingkasanMinggu(kal, waktu, rph);
  if (!waktu.length || !ringkasan.jumlah) return null;
  return (
    <section className="kad" aria-labelledby="tajuk-minggu">
      <div className="baris-tajuk">
        <h2 id="tajuk-minggu">RPH minggu ini</h2>
        <a href="#/rph" className="pautan-kecil">
          Semua RPH
        </a>
      </div>
      <div className="grid-statistik">
        <div className="statistik statistik-hijau">
          <span>SIAP</span>
          <strong className="mono">
            {ringkasan.siap}/{ringkasan.jumlah}
          </strong>
        </div>
        <div className="statistik statistik-emas">
          <span>DRAF</span>
          <strong className="mono">{ringkasan.draf}</strong>
        </div>
        <div className="statistik statistik-merah">
          <span>BELUM</span>
          <strong className="mono">{ringkasan.belum}</strong>
        </div>
      </div>
      {ringkasan.perluDiisi.length > 0 && (
        <ul className="senarai-ringkas">
          {ringkasan.perluDiisi.map(({ tarikh, w }) => (
            <li key={tarikh + w.mula}>
              <a href={`#/rph/e/${tarikh}/${kunciMasa(w.mula)}`}>
                <span>{label(w)}</span>
                <span className="mono">{tarikhMesra(tarikh)}</span>
              </a>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

/** Kad yang perlu perhatian guru, dipaparkan di atas takwim pada tab Utama. */
export function KadUtama({ profil, sedia, makluman, peringatan, notis }: Pick<Props, 'profil' | 'sedia' | 'makluman' | 'peringatan' | 'notis'>) {
  const nama = profil?.nama ?? '';
  return (
    <>
      {peringatan && peringatan.minggu.length > 0 && (
        <section className="kad kad-makluman kad-garis-emas" aria-labelledby="tajuk-peringatan">
          <strong id="tajuk-peringatan">Peringatan daripada admin sekolah</strong>
          <p className="nota">
            Sila lengkapkan RPH {peringatan.minggu.length > 1 ? 'bagi minggu-minggu ini' : 'minggu'}: {peringatan.minggu.map((m) => tarikhMesra(m, tambahHari(m, 6))).join('; ')}.
          </p>
          <div className="dua-butang">
            <button type="button" className="butang butang-garis butang-kecil" disabled={!peringatan.dalamTalian} onClick={peringatan.tandaBaca}>
              Baik, faham
            </button>
            <a href={`#/rph/m/${peringatan.minggu[0]}`} className="butang butang-utama butang-kecil">
              Buka RPH
            </a>
          </div>
        </section>
      )}
      {makluman && makluman.jumlah > 0 && (
        <a href="#/makluman" className={`kad kad-pautan${makluman.perhatian > 0 ? ' kad-garis-emas' : ''}`}>
          <span className="kad-pautan-teks">
            <strong>Makluman & tindakan</strong>
            <span>
              {makluman.belumSiap > 0
                ? `${makluman.belumSiap} tindakan belum siap${makluman.belumBaca > 0 ? ` · ${makluman.belumBaca} belum dibaca` : ''}`
                : makluman.belumBaca > 0
                  ? `${makluman.belumBaca} belum dibaca`
                  : 'Semua sudah dibaca dan siap'}
            </span>
          </span>
          {makluman.perhatian > 0 && <span className="lencana-kira">{makluman.perhatian > 99 ? '99+' : makluman.perhatian}</span>}
          <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M9 6l6 6-6 6" />
          </svg>
        </a>
      )}
      {notis}
      {sedia && !nama && (
        <section className="kad kad-pasang" aria-labelledby="tajuk-lengkap">
          <h2 id="tajuk-lengkap">Lengkapkan profil anda</h2>
          <p>Nama dan sekolah anda akan dicetak pada RPH, surat dan dokumen lain.</p>
          <a href="#/profil" className="butang butang-utama">
            Isi profil
          </a>
        </section>
      )}
      <KadPasang />
    </>
  );
}
