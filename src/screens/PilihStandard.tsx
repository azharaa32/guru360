import { useState } from 'react';
import { barisStandard, DSKP_TAHUN1, PAUTAN_FOLDER_DSKP, subjekDskpUntuk } from '../data/dskp';

/** Pilih kod standard pembelajaran DSKP Tahun 1; kod dimasukkan ke hujung Objektif RPH. */
export function PilihStandard({ subjekRph, onMasuk }: { subjekRph: string; onMasuk: (baris: string) => void }) {
  const [buka, setBuka] = useState(false);
  const [id, setId] = useState(() => subjekDskpUntuk(subjekRph));
  const [dipilih, setDipilih] = useState<string[]>([]);
  const [lain, setLain] = useState('');
  const subjek = DSKP_TAHUN1.find((s) => s.id === id)!;

  const togol = (k: string) => setDipilih((d) => (d.includes(k) ? d.filter((x) => x !== k) : [...d, k]));
  const tukarSubjek = (baru: string) => {
    setId(baru);
    setDipilih([]);
  };
  const tambahan = lain
    .split(/[\s,;]+/)
    .map((k) => k.trim().toUpperCase())
    .filter((k) => /^[PKA]?\d{1,2}(\.\d{1,2}){1,2}$/.test(k));
  const semua = [...new Set([...dipilih, ...tambahan])];

  const masuk = () => {
    if (!semua.length) return;
    onMasuk(barisStandard(subjek, semua));
    setDipilih([]);
    setLain('');
    setBuka(false);
  };

  if (!buka) {
    return (
      <button type="button" className="butang butang-garis" onClick={() => setBuka(true)}>
        Pilih standard DSKP (Tahun 1)
      </button>
    );
  }
  return (
    <section className="kad borang-dalam" aria-labelledby="tajuk-dskp">
      <h2 id="tajuk-dskp" className="kad-tajuk">
        Standard DSKP Tahun 1
      </h2>
      <div className="medan">
        <label htmlFor="dskp-subjek">Subjek</label>
        <select id="dskp-subjek" value={id} onChange={(e) => tukarSubjek(e.target.value)}>
          {DSKP_TAHUN1.map((s) => (
            <option key={s.id} value={s.id}>
              {s.nama}
            </option>
          ))}
        </select>
      </div>
      {!subjek.lengkap && <p className="nota">Senarai kod subjek ini belum lengkap. Kod yang tiada boleh ditaip di ruang “Kod lain”.</p>}
      {subjek.bahagian.map((b) => (
        <div key={b.nama} className="kumpulan-kod">
          <h3 className="label-bahagian">{b.nama.toUpperCase()}</h3>
          <div className="deret-kod">
            {b.kod.map((k) => (
              <button key={k} type="button" className="chip-kod" aria-pressed={dipilih.includes(k)} onClick={() => togol(k)}>
                {k}
              </button>
            ))}
          </div>
        </div>
      ))}
      <div className="medan">
        <label htmlFor="dskp-lain">Kod lain</label>
        <input id="dskp-lain" type="text" value={lain} onChange={(e) => setLain(e.target.value)} placeholder="Contoh: 3.2.1, 3.2.2" autoCapitalize="characters" />
        <span className="bantuan">Pisahkan dengan koma. Hanya kod berbentuk nombor diterima.</span>
      </div>
      <div className="dua-butang">
        <button type="button" className="butang butang-garis" onClick={() => setBuka(false)}>
          Tutup
        </button>
        <button type="button" className="butang butang-utama" disabled={!semua.length} onClick={masuk}>
          Masukkan {semua.length ? `${semua.length} kod` : ''}
        </button>
      </div>
      <a href={PAUTAN_FOLDER_DSKP} target="_blank" rel="noopener noreferrer" className="pautan-kecil">
        Rujuk dokumen DSKP penuh (dibuka dalam tab baharu)
      </a>
    </section>
  );
}
