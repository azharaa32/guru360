import { useMemo } from 'react';
import { Ikon, type NamaIkon } from '../components/Ikon';
import { ButangProfil, Kepala } from '../components/Rangka';
import type { Dokumen, JenisDokumen } from '../lib/dokumen';
import { padanJawatan, type JawatanDitetapkan } from '../lib/jawatan';
import type { Waktu } from '../lib/jadual';
import { bilTugas, isiJobskop, namaPenuh } from '../lib/jobskop';
import type { Kalendar } from '../lib/kalendar';
import type { Rph } from '../lib/rph';
import { KadHariIni, KadRphMinggu } from './Utama';

type Warna = 'hijau' | 'biru' | 'emas' | 'merah';

function Jubin({ nama, ikon, warna, ke, status }: { nama: string; ikon: NamaIkon; warna: Warna; ke: string; status: string }) {
  return (
    <li>
      <a href={ke} className="jubin jubin-aktif">
        <span className={`jubin-ikon warna-${warna}`}>
          <Ikon nama={ikon} />
        </span>
        <span className="jubin-nama">{nama}</span>
        <span className="jubin-status">{status}</span>
      </a>
    </li>
  );
}

// ---------------------------------------------------------------- Tab Jadual

export function HubJadual({ kal, waktu, rph, sedia }: { kal: Kalendar; waktu: Waktu[]; rph: Rph[]; sedia: boolean }) {
  return (
    <>
      <Kepala tajuk="Jadual" sub="Jadual waktu dan RPH" kanan={<ButangProfil />} />
      <main className="isi">
        {waktu.length > 0 && <KadHariIni kal={kal} waktu={waktu} rph={rph} />}
        <KadRphMinggu kal={kal} waktu={waktu} rph={rph} />
        {sedia && waktu.length === 0 && (
          <section className="kad kad-pasang" aria-labelledby="tajuk-jadual-kosong">
            <h2 id="tajuk-jadual-kosong">Mula dengan jadual waktu</h2>
            <p>Isi jadual seminggu sekali. Selepas itu, kelas hari ini dan templat RPH disediakan secara automatik.</p>
            <a href="#/jadual" className="butang butang-utama">
              Isi jadual waktu
            </a>
          </section>
        )}
        <section className="bahagian" aria-labelledby="tajuk-modul-jadual">
          <h2 id="tajuk-modul-jadual" className="label-bahagian">
            MODUL
          </h2>
          <ul className="grid-modul grid-hub">
            <Jubin nama="Jadual Waktu" ikon="jadual" warna="hijau" ke="#/jadual" status={waktu.length ? `${waktu.length} waktu` : 'Isi sekarang'} />
            <Jubin nama="RPH" ikon="rph" warna="hijau" ke="#/rph" status="Minggu ini" />
          </ul>
        </section>
      </main>
    </>
  );
}

// ---------------------------------------------------------------- Tab Dokumen

const MODUL_DOKUMEN: { nama: string; ikon: NamaIkon; warna: Warna; ke: string; jenis: JenisDokumen[] }[] = [
  { nama: 'Kertas Kerja', ikon: 'kertas', warna: 'biru', ke: '#/kertas', jenis: ['kertas_kerja'] },
  { nama: 'Minit', ikon: 'minit', warna: 'biru', ke: '#/minit', jenis: ['minit'] },
  { nama: 'Memo', ikon: 'memo', warna: 'emas', ke: '#/surat', jenis: ['memo'] },
  { nama: 'Surat', ikon: 'surat', warna: 'emas', ke: '#/surat', jenis: ['surat'] },
  { nama: 'OPR', ikon: 'opr', warna: 'merah', ke: '#/opr', jenis: ['opr'] },
];

export function HubDokumen({ dokumen }: { dokumen: Dokumen[] }) {
  const bil = (jenis: JenisDokumen[]) => dokumen.filter((d) => jenis.includes(d.jenis)).length;
  return (
    <>
      <Kepala tajuk="Dokumen" sub="Kertas kerja, minit, memo, surat dan OPR" kanan={<ButangProfil />} />
      <main className="isi">
        <ul className="grid-modul grid-hub">
          {MODUL_DOKUMEN.map((m) => {
            const n = bil(m.jenis);
            return <Jubin key={m.nama} nama={m.nama} ikon={m.ikon} warna={m.warna} ke={m.ke} status={n ? `${n} dokumen` : 'Buka'} />;
          })}
        </ul>
        <p className="nota">Memo dan surat berkongsi satu modul: pilih templat memo atau surat di dalamnya.</p>
      </main>
    </>
  );
}

// ---------------------------------------------------------------- Tab Tugas

export function Tugas({ dokumen, sedia, ditetapkan = [] }: { dokumen: Dokumen[]; sedia: boolean; ditetapkan?: JawatanDitetapkan[] }) {
  const dok = dokumen.find((d) => d.jenis === 'jobskop');
  const isi = useMemo(() => isiJobskop(dok), [dok]);
  const tahunIni = ditetapkan.filter((d) => d.tahun === isi.tahun);
  const belumMasuk = tahunIni.filter((d) => d.status !== 'ditolak' && !isi.jawatan.some((j) => padanJawatan(d, j))).length;
  const jumlah = isi.jawatan.reduce((n, j) => n + bilTugas(j.kumpulan), 0);

  return (
    <>
      <Kepala tajuk="Tugas" sub={isi.jawatan.length ? `${isi.tahun} · ${isi.jawatan.length} jawatan · ${jumlah} tugas` : 'Senarai tugas ikut jawatan anda'} kanan={<ButangProfil />} />
      <main className="isi">
        {belumMasuk > 0 && (
          <a href="#/jobskop" className="kad kad-pautan kad-garis-emas">
            <span className="kad-pautan-teks">
              <strong>{belumMasuk} jawatan ditetapkan admin</strong>
              <span>Belum dimasukkan ke senarai tugas anda</span>
            </span>
            <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 6l6 6-6 6" />
            </svg>
          </a>
        )}
        {!sedia && !dok ? (
          <p className="nota">Memuat…</p>
        ) : isi.jawatan.length === 0 ? (
          <section className="kad kad-garis-merah">
            <h2 className="kad-tajuk">Belum ada jawatan</h2>
            <p>Pilih jawatan yang anda pegang tahun ini. Senarai tugasnya diambil daripada MySG KPM dan dipaparkan di sini.</p>
            <a href="#/jobskop/pilih" className="butang butang-utama">
              Tambah dari MySG
            </a>
          </section>
        ) : (
          isi.jawatan.map((j) => {
            const sah = tahunIni.some((d) => d.status !== 'ditolak' && padanJawatan(d, j));
            return (
              <section key={j.id} className="kad senarai-tugas" aria-labelledby={`tugas-${j.id}`}>
                <div className="baris-ahli">
                  <span className="acara-teks">
                    <h2 id={`tugas-${j.id}`} className="kad-tajuk">
                      {namaPenuh(j)}
                    </h2>
                    {j.kod && <span>{j.kod}</span>}
                  </span>
                  {sah && <span className="pil pil-siap">✓ Disahkan</span>}
                </div>
                {j.kumpulan.length === 0 ? (
                  <p className="nota">Tiada tugas disenaraikan.</p>
                ) : (
                  j.kumpulan.map((k, i) => (
                    <div key={i} className="kumpulan-tugas">
                      {k.tajuk && <h3 className="label-bahagian">{k.tajuk}</h3>}
                      <ol>
                        {k.tugas.map((t, n) => (
                          <li key={n}>{t}</li>
                        ))}
                      </ol>
                    </div>
                  ))
                )}
              </section>
            );
          })
        )}
        <a href="#/jobskop" className="butang butang-garis">
          Urus jawatan dan jana PDF Jobskop
        </a>
      </main>
    </>
  );
}
