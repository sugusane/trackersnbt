"use client";

import { useEffect, useState } from "react";

/* ================= STATUS ================= */

type StatusKey = "belum" | "kurang" | "sudah";

const STATUS: Record<StatusKey, { label: string; className: string }> = {
  belum: {
    label: "Belum Paham",
    className: "bg-red-100 text-red-700 border border-red-300",
  },
  kurang: {
    label: "Kurang Paham",
    className: "bg-yellow-100 text-yellow-800 border border-yellow-300",
  },
  sudah: {
    label: "Sudah Paham",
    className: "bg-green-100 text-green-800 border border-green-300",
  },
};

/* ================= DATA ================= */

const MAPEL = [
  {
    id: "PU",
    title: "PU — Penalaran Umum",
    table: [
      {
        material: "Logika Dasar dan Pemahaman Argumen",
        rows: [
          {
            bab: "Hubungan Sebab-Akibat & Logika Kausal",
            subbab: ["Hubungan Sebab-Akibat"],
          },
          {
            bab: "Bentuk Argumen & Penalaran Deduktif",
            subbab: [
              "Logika: Ponens, Tollens, dan Negasi",
              "Logika: Ekuivalensi, Silogisme, dan Bimplikasi",
            ],
          },
        ],
      },
      {
        material: "Analisis Hubungan dan Validitas Argumen",
        rows: [
          {
            bab: "Kebenaran Pernyataan & Logika Proposisional",
            subbab: [
              "Pernyataan Pasti Benar & Mungkin Benar",
              "Tabel Kebenaran",
            ],
          },
          {
            bab: "Evaluasi Argumen",
            subbab: [
              "Memperkuat & Memperlemah",
              "Kualitas Simpulan",
              "Perbandingan Argumen",
            ],
          },
        ],
      },
    ],
  },
  {
    id: "PPU",
    title: "PPU — Pengetahuan & Pemahaman Umum",
    table: [
      {
        material: "Ejaan yang Disempurnakan",
        rows: [
          {
            bab: "Penulisan Huruf Kapital",
            subbab: [
              "Mengenal Huruf Kapital",
              "Penggunaan Huruf Kapital",
              "Nama Diri vs Nama Jenis",
            ],
          },
          {
            bab: "Penulisan Huruf Miring dan Tebal",
            subbab: [
              "Mengenal Huruf Miring dan Huruf Tebal",
              "Penggunaan Huruf Miring dan Huruf Tebal",
            ],
          },
          {
            bab: "Tanda Baca Koma",
            subbab: ["Mengenal Tanda Koma", "Penggunaan Tanda Koma"],
          },
        ],
      },
      {
        material: "Morfologi",
        rows: [
          {
            bab: "Afiksasi dan Hukum KTSP",
            subbab: [
              "Pengertian Afiksasi",
              "Jenis-Jenis Afiksasi",
              "Fungsi Afiksasi",
              "Mengenal Pemaknaan Kata Imbuhan",
              "Mengenal Hukum KTSP",
            ],
          },
          {
            bab: "Reduplikasi dan Majemuk (Berpasangan Tetap)",
            subbab: [
              "Pengertian Reduplikasi",
              "Macam-Macam Reduplikasi",
              "Pengertian Kata Majemuk",
              "Ciri-Ciri Kata Majemuk",
              "Jenis Kata Majemuk",
              "Gabungan Kata Lain",
            ],
          },
        ],
      },
      {
        material: "Kelas Kata Tugas",
        rows: [
          {
            bab: "Konjungsi",
            subbab: [
              "Pengertian Konjungsi",
              "Peran Konjungsi",
              "Jenis-Jenis Konjungsi",
            ],
          },
          {
            bab: "Preposisi",
            subbab: [
              "Pengertian Preposisi",
              "Fungsi dan Aturan Preposisi",
              "Macam-Macam Preposisi",
            ],
          },
        ],
      },
      {
        material: "Semantik",
        rows: [
          {
            bab: "Leksikal, Gramatikal, dan Sinonim",
            subbab: [
              "Pengertian Makna Leksikal",
              "Contoh dan Penggunaan Makna Leksikal",
              "Pengertian Makna Gramatikal",
              "Contoh dan Penggunaan Makna Gramatikal",
              "Pengertian Sinonim",
              "Contoh dan Penggunaan Sinonim",
              "Sinonim vs Antonim",
            ],
          },
        ],
      },
      {
        material: "Sintaksis",
        rows: [
          {
            bab: "Pola Penyusun Kalimat",
            subbab: [
              "Mengenal Fungsi Sintaksis dalam Kalimat",
              "Penjabaran Unsur Penyusun Kalimat (Subjek, Predikat, Objek, Pelengkap, Keterangan)",
            ],
          },
          {
            bab: "Inti Kalimat",
            subbab: [
              "Pengertian Inti Kalimat",
              "Pola Inti Kalimat",
              "Unsur Wajib dan Takwajib",
            ],
          },
        ],
      },
    ],
  },
  {
    id: "PBM",
    title: "PBM — Pemahaman Bacaan & Menulis",
    table: [
      {
        material: "Teks Bacaan",
        rows: [
          {
            bab: "Pemahaman Jenis Teks Bacaan 01",
            subbab: [
              "Pengertian dan Memahami Teks Bacaan",
              "Langkah-Langkah Membaca yang Benar",
              "Jenis-Jenis Teks Bacaan",
            ],
          },
          {
            bab: "Pemahaman Jenis Teks Bacaan 02",
            subbab: ["Ragam Jenis Teks (Saintek dan Soshum)"],
          },
          {
            bab: "Pernyataan Sesuai & Tidak Sesuai Teks Bacaan 01",
            subbab: [
              "Pengertian Pernyataan Sesuai & Tidak Sesuai Teks Bacaan",
              "Memahami 5W + 1H",
            ],
          },
          {
            bab: "Pernyataan Sesuai & Tidak Sesuai Teks Bacaan 02",
            subbab: [
              "Metode Scanning & Skimming",
              "Praktik Pemahaman dalam Soal",
            ],
          },
        ],
      },
      {
        material: "Semantik",
        rows: [
          {
            bab: "Makna Kata, Frasa, dan Ungkapan dalam Teks Bacaan",
            subbab: [
              "Penekanan Kembali Terkait “Apa Itu Semantik?”",
              "Bagaimana Kata dan Susunannya Dapat Memiliki Makna?",
              "Praktik Pemahaman dalam Soal",
            ],
          },
          {
            bab: "Majas",
            subbab: [
              "Pengertian Majas",
              "Kenapa Majas Ada? Apa Tujuannya Majas?",
              "Jenis-Jenis Majas",
              "Praktik Pemahaman dalam Soal",
            ],
          },
        ],
      },
      {
        material: "Inferensi & Penalaran Argumentatif",
        rows: [
          {
            bab: "Fakta vs. Opini",
            subbab: [
              "Apa itu Fakta vs. Opini?",
              "Implementasi Fakta & Opini dalam Teks Bacaan",
            ],
          },
        ],
      },
    ],
  },
  {
    id: "PK",
    title: "PK — Pengetahuan Kuantitatif",
    table: [
      {
        material: "Persamaan Aljabar",
        rows: [
          {
            bab: "Persamaan Aljabar",
            subbab: ["Persamaan dan Sistem Persamaan", "Persamaan Kuadrat"],
          },
        ],
      },
      {
        material: "Fungsi Aljabar",
        rows: [
          {
            bab: "Fungsi",
            subbab: [
              "Fungsi Linear",
              "Fungsi Sepotong",
              "Fungsi Kuadrat",
              "Fungsi Komposisi dan Invers",
              "Fungsi Khusus",
            ],
          },
        ],
      },
      {
        material: "Geometri 2 Dimensi",
        rows: [
          {
            bab: "Geometri",
            subbab: [
              "Garis dan Sudut",
              "Konsep Luas dan Keliling",
              "Kesebangunan Berbasis Koordinat",
            ],
          },
        ],
      },
      {
        material: "Trigonometri",
        rows: [
          {
            bab: "Trigonometri",
            subbab: ["Definisi Trigonometri", "Sudut Berelasi"],
          },
        ],
      },
      {
        material: "Statistika",
        rows: [
          {
            bab: "Statistika",
            subbab: ["Statistika Deskriptif"],
          },
        ],
      },
      {
        material: "Barisan dan Deret",
        rows: [
          {
            bab: "Barisan dan Deret",
            subbab: [
              "Barisan dan Deret Aritmetika",
              "Barisan dan Deret Geometri",
            ],
          },
        ],
      },
    ],
  },
  {
    id: "PM",
    title: "PM — Penalaran Matematika",
    table: [
      {
        material: "Geometri Dua Dimensi",
        rows: [
          {
            bab: "Geometri 2D",
            subbab: [
              "Sudut dan Hubungan Antarsudut",
              "Bangun Datar dan Propertinya",
              "Keliling dan Luas",
              "Teorema Pythagoras",
              "Trigonometri pada Segitiga",
              "Aturan Sinus dan Aturan Cosinus",
              "Kesebangunan",
            ],
          },
        ],
      },
      {
        material: "Geometri Tiga Dimensi",
        rows: [
          {
            bab: "Geometri 3D",
            subbab: [
              "Bangun Ruang dan Propertinya",
              "Volume dan Luas",
              "Jarak Titik ke Titik",
              "Jarak Titik ke Garis",
              "Jarak Titik ke Bidang",
            ],
          },
        ],
      },
      {
        material: "Fungsi",
        rows: [
          {
            bab: "Fungsi",
            subbab: [
              "Konsep Fungsi",
              "Menentukan Fungsi untuk Memodelkan Masalah Geometris",
            ],
          },
        ],
      },
      {
        material: "Statistika",
        rows: [
          {
            bab: "Statistika",
            subbab: [
              "Ukuran Pemusatan Data",
              "Ukuran Penyebaran Data",
              "Diagram Batang dan Diagram Garis",
              "Diagram Lingkaran",
            ],
          },
        ],
      },
      {
        material: "Kaidah Pencacahan dan Peluang",
        rows: [
          {
            bab: "Peluang",
            subbab: [
              "Metode Filling Slot",
              "Permutasi",
              "Permutasi Siklis dan Permutasi Unsur yang Sama",
              "Kombinasi",
              "Menghitung Peluang dengan Kaidah Pencacahan",
            ],
          },
        ],
      },
      {
        material: "Barisan dan Deret",
        rows: [
          {
            bab: "Barisan",
            subbab: [
              "Barisan dan Deret Aritmetika",
              "Barisan dan Deret Aritmetika Bertingkat",
              "Bunga Tunggal",
              "Barisan Geometri",
              "Menentukan Masalah dengan Barisan",
            ],
          },
        ],
      },
    ],
  },
  {
    id: "LBI",
    title: "Literasi Bahasa Indonesia",
    table: [
      {
        material: "Pemahaman Jenis Teks Bacaan",
        rows: [
          {
            bab: "Teks Bacaan 01",
            subbab: [
              "Pengertian dan Memahami Teks Bacaan",
              "Langkah-Langkah Membaca yang Benar",
              "Jenis-Jenis Teks Bacaan",
            ],
          },
          {
            bab: "Teks Bacaan 02",
            subbab: ["Ragam Jenis Teks (Saintek dan Soshum)"],
          },
        ],
      },
      {
        material: "Pemahaman Pernyataan dalam Teks",
        rows: [
          {
            bab: "Pernyataan Sesuai & Tidak Sesuai",
            subbab: [
              "Pengertian Pernyataan Sesuai & Tidak Sesuai Teks Bacaan",
              "Memahami 5W + 1H",
              "Metode Scanning & Skimming",
              "Praktik Pemahaman dalam Soal",
            ],
          },
        ],
      },
      {
        material: "Semantik",
        rows: [
          {
            bab: "Makna Kata, Frasa, dan Ungkapan",
            subbab: [
              "Penekanan Kembali Terkait “Apa Itu Semantik?”",
              "Bagaimana Kata dan Susunannya Dapat Memiliki Makna?",
              "Praktik Pemahaman dalam Soal",
            ],
          },
          {
            bab: "Majas",
            subbab: [
              "Pengertian Majas",
              "Kenapa Majas Ada? Apa Tujuannya Majas?",
              "Jenis-Jenis Majas",
              "Praktik Pemahaman dalam Soal",
            ],
          },
        ],
      },
      {
        material: "Inferensi & Penalaran Argumentatif",
        rows: [
          {
            bab: "Fakta vs. Opini",
            subbab: [
              "Apa itu Fakta vs. Opini?",
              "Implementasi Fakta & Opini dalam Teks Bacaan",
            ],
          },
        ],
      },
    ],
  },
  {
    id: "LBE",
    title: "Literasi Bahasa Inggris",
    table: [
      {
        material: "Reading Comprehension",
        rows: [
          {
            bab: "Text's Structure",
            subbab: ["Theme", "Topic", "Title"],
          },
          {
            bab: "Main Idea",
            subbab: ["Stated Idea", "Implied Idea"],
          },
          {
            bab: "Organization Ideas",
            subbab: [
              "Paraphrasing",
              "Predicting Ideas",
              "Summarizing Ideas",
              "Organizing Ideas",
            ],
          },
          {
            bab: "Conclusion",
            subbab: ["Stated Conclusion", "Implied Conclusion"],
          },
          {
            bab: "Relation Between Texts",
            subbab: [
              "Comparison",
              "Support",
              "Cause and Effect",
              "Elaboration",
              "Contrast",
            ],
          },
          {
            bab: "Author's Related Question",
            subbab: ["Author's Tone", "Author's Purpose", "Author's Opinion"],
          },
          {
            bab: "Statements",
            subbab: [
              "True Statement",
              "False Statement",
              "Opinion Statement",
              "Factual Statement",
            ],
          },
          {
            bab: "Words and Meaning",
            subbab: ["Equal Meaning", "Inequal Meaning"],
          },
          {
            bab: "Reference",
            subbab: ["Advanced Pronoun"],
          },
          {
            bab: "Finding Detailed Information",
            subbab: [
              "Finding Why",
              "Finding Who",
              "Finding What",
              "Finding When",
              "Finding How",
            ],
          },
        ],
      },
    ],
  },
];

/* ================= APP ================= */

type TopicState = { status: StatusKey; note: string };

export default function Page() {
  const [topics, setTopics] = useState<Record<string, TopicState>>({});
  const [open, setOpen] = useState<Record<string, boolean>>({});

  /* INIT */
  useEffect(() => {
    const saved = localStorage.getItem("tracker-snbt");
    if (saved) setTopics(JSON.parse(saved));
  }, []);

  /* SAVE */
  useEffect(() => {
    localStorage.setItem("tracker-snbt", JSON.stringify(topics));
  }, [topics]);

  const cycleStatus = (key: string) => {
    setTopics((prev) => {
      const cur = prev[key] ?? { status: "belum", note: "" };
      const order: StatusKey[] = ["belum", "kurang", "sudah"];
      const next = order[(order.indexOf(cur.status) + 1) % 3];
      return { ...prev, [key]: { ...cur, status: next } };
    });
  };

  return (
    <main className="min-h-screen w-screen bg-neutral-100 p-6">
      <h1 className="text-2xl font-bold mb-6 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
        SNBP / SNBT Study Tracker
      </h1>

      {MAPEL.map((mapel) => (
        <section key={mapel.id} className="mb-6">
          {/* BAR / ACCORDION HEADER */}
          <button
            onClick={() => setOpen((p) => ({ ...p, [mapel.id]: !p[mapel.id] }))}
            className="w-full flex justify-between items-center px-4 py-3 bg-neutral-800 text-white font-semibold rounded"
          >
            {mapel.title}
            <span>{open[mapel.id] ? "−" : "+"}</span>
          </button>

          {/* CONTENT */}
          {open[mapel.id] && mapel.table.length > 0 && (
            <div className="overflow-x-auto bg-white border mt-2 rounded">
              <table className="w-full border-collapse text-sm">
                <thead>
                  <tr className="bg-yellow-400 text-black">
                    <th className="border px-3 py-2">Material</th>
                    <th className="border px-3 py-2">Bab</th>
                    <th className="border px-3 py-2">Subbab</th>
                    <th className="border px-3 py-2 w-36">Status</th>
                    <th className="border px-3 py-2">Evaluasi</th>
                  </tr>
                </thead>
                <tbody>
                  {mapel.table.map((mat) =>
                    mat.rows.map((row, r) =>
                      row.subbab.map((sub, s) => {
                        const state = topics[sub] ?? {
                          status: "belum",
                          note: "",
                        };

                        return (
                          <tr key={sub} className="align-top">
                            {r === 0 && s === 0 && (
                              <td
                                rowSpan={mat.rows.reduce(
                                  (a, b) => a + b.subbab.length,
                                  0
                                )}
                                className="border px-3 py-2 font-semibold text-neutral-900 bg-neutral-50"
                              >
                                {mat.material}
                              </td>
                            )}
                            {s === 0 && (
                              <td
                                rowSpan={row.subbab.length}
                                className="border px-3 py-2 text-neutral-800 bg-neutral-50"
                              >
                                {row.bab}
                              </td>
                            )}
                            <td className="border px-3 py-2 text-neutral-900">
                              {sub}
                            </td>
                            <td className="border px-3 py-2 text-center">
                              <button
                                onClick={() => cycleStatus(sub)}
                                className={`px-2 py-1 text-xs rounded ${
                                  STATUS[state.status].className
                                }`}
                              >
                                {STATUS[state.status].label}
                              </button>
                            </td>
                            <td className="border px-3 py-2">
                              <textarea
                                className="w-full min-h-[48px] border rounded px-2 py-1 text-xs resize-y text-neutral-900"
                                value={state.note}
                                onChange={(e) =>
                                  setTopics((p) => ({
                                    ...p,
                                    [sub]: { ...state, note: e.target.value },
                                  }))
                                }
                              />
                            </td>
                          </tr>
                        );
                      })
                    )
                  )}
                </tbody>
              </table>
            </div>
          )}

          {open[mapel.id] && mapel.table.length === 0 && (
            <div className="bg-white border px-4 py-3 text-sm text-neutral-500">
              (Belum diisi)
            </div>
          )}
        </section>
      ))}
    </main>
  );
}
