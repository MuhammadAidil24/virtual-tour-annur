<script setup>
const tim = [
  { nama: "Hendi Syaputra", bagian: "Beranda", foto: "/anggota/HENDI.jpeg" },
  {
    nama: "Muhammad Mifhahul Hakim",
    bagian: "Profil Masjid",
    foto: "/anggota/HAKIM.jpeg",
  },
  { nama: "Rike Risma Olvina S", bagian: "Galeri", foto: "/anggota/RIKE.jpg" },
  {
    nama: "Muhammad Aidil",
    bagian: "Virtual Tour dan Tentang Kami",
    foto: "/anggota/AIDIL.jpg",
  },
];
const info = [
  ["Mata kuliah", "Praktikum Teknologi Imersif"],
  ["Dosen", "OCTADINO HARYADI,S.Kom., M.IP., M.Kom"],
  ["Kampus", "Universitas Islam Riau", "Teknik Informatika"],
  ["Virtual tour", "Foto 360 derajat, disusun dengan 3DVista"],
  ["Web", "Vue dan Tailwind CSS"],
];

const langkah = [
  [
    "Memotret",
    "Kami datang ke masjid dan mengambil foto 360 derajat di setiap area.",
  ],
  [
    "Menyusun tour",
    "Foto disambungkan di 3DVista, lalu diberi penanda untuk berpindah tempat.",
  ],
  [
    "Membangun web",
    "Kelima halaman dibuat dengan Vue dan Tailwind CSS, dikerjakan bersama lewat GitHub.",
  ],
  ["Menguji", "Tour dan web dicoba sampai semuanya lancar."],
];

const sumber = [
  {
    judul:
      "Sejarah dan Arsitektur Masjid Raya An-Nur di Kota Pekanbaru Tahun 1968-2007",
    asal: "Ayu Novia Riskia Nasution, skripsi Universitas Negeri Medan, 2023",
    url: "https://digilib.unimed.ac.id/56669/",
  },
  {
    judul: "Masjid Raya An-Nur Riau, Arsitektur Bermakna Spiritual Taj Mahal",
    asal: "detikSumut, 9 September 2023",
    url: "https://www.detik.com/sumut/wisata/d-6922759/masjid-raya-an-nur-riau-arsitektur-bermakna-spiritual-taj-mahal",
  },
  {
    judul: "Menyusuri Jejak Masjid An-Nur Pekanbaru, Taj Mahal-nya Indonesia",
    asal: "detikNews, 4 April 2022",
    url: "https://news.detik.com/berita/d-6015648/menyusuri-jejak-masjid-an-nur-pekanbaru-taj-mahal-nya-indonesia",
  },
  {
    judul: "Masjid Besar Annur",
    asal: "indonesia.travel",
    url: "https://www.indonesia.travel/gb/en/muslim-friendly-travel/attraction/masjid-besar-annur",
  },
];
</script>

<template>
  <main>
    <section class="wadah pt-8 pb-16">
      <div class="mb-12 grid items-end gap-7 md:grid-cols-[2fr_1fr]">
        <h1>Empat orang, satu masjid</h1>
        <p class="text-redup">
          Web ini kami buat supaya siapa pun bisa melihat Masjid Raya An-Nur,
          walau belum sempat datang ke Pekanbaru.
        </p>
      </div>
      <div class="grid grid-cols-2 gap-x-4 gap-y-7 md:grid-cols-4 md:gap-7">
        <div v-for="(a, i) in tim" :key="a.bagian" v-reveal="i">
          <img
            v-if="a.foto"
            :src="a.foto"
            :alt="`Foto ${a.nama}`"
            class="mb-4 aspect-4/5 w-full object-cover object-top"
          />
          <div
            v-else
            class="mb-4 grid aspect-4/5 place-items-center bg-toska/10 text-base text-redup"
          >
            Foto anggota
          </div>
          <h3 class="text-xl md:text-[27px]">{{ a.nama }}</h3>
          <p class="text-base text-redup">Halaman {{ a.bagian }}</p>
        </div>
      </div>
    </section>

    <section class="wadah pb-16 md:pb-24">
      <h2 v-reveal class="mb-12">Tahap Pengembangan Project</h2>
      <ol class="grid gap-7 md:grid-cols-4">
        <li
          v-for="([judul, isi], i) in langkah"
          :key="judul"
          v-reveal="i"
          class="border-t-3 border-toska pt-4"
        >
          <h3>{{ i + 1 }}. {{ judul }}</h3>
          <p class="mt-2 text-base text-redup">{{ isi }}</p>
        </li>
      </ol>
    </section>

    <div class="motif" />
    <section class="bg-gading bagian">
      <div class="wadah grid gap-12 md:grid-cols-[2fr_3fr]">
        <div>
          <h2>Tentang proyek ini</h2>
          <p class="mt-4 text-redup">
            Foto 360 kami ambil bersama. Setiap anggota lalu menyusun tour-nya
            sendiri di 3DVista, dan webnya kami kerjakan bersama.
          </p>
        </div>
        <dl class="text-base">
          <div
            v-for="[k, v] in info"
            :key="k"
            class="grid grid-cols-[1fr_2fr] gap-4 border-t border-toska/25 py-4"
          >
            <dt class="font-semibold">{{ k }}</dt>
            <dd>{{ v }}</dd>
          </div>
        </dl>
      </div>
    </section>
    <section class="wadah bagian grid gap-12 md:grid-cols-[2fr_3fr]">
      <div v-reveal>
        <h2>Terima kasih</h2>
        <p class="mt-4 text-redup">
          Kepada pengurus Masjid Raya An-Nur yang mengizinkan kami memotret.
        </p>
      </div>
      <div v-reveal="1">
        <h2>Sumber</h2>
        <ul class="mt-4 text-base">
          <li
            v-for="s in sumber"
            :key="s.url"
            class="border-t border-toska/25 py-4"
          >
            <a
              :href="s.url"
              target="_blank"
              rel="noopener"
              class="font-semibold text-toska underline underline-offset-4 hover:text-granit"
              >{{ s.judul }}</a
            >
            <p class="mt-1 text-redup">{{ s.asal }}</p>
          </li>
        </ul>
      </div>
    </section>
  </main>
</template>
