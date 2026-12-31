<script setup>
const waktu = [['1963', 'Gagasan membangun masjid ini muncul.'], ['1966', 'Pembangunan dimulai pada masa Gubernur Kaharuddin Nasution.'], ['1968', 'Diresmikan pada 19 Oktober oleh Gubernur Arifin Achmad. Arsiteknya Ir. Roseno.'], ['1970', 'Kaligrafi dikerjakan oleh Azhari Nur.'], ['2007', 'Dibuka kembali setelah renovasi besar.'], ['2015', 'Namanya resmi menjadi Masjid Raya.']]
const arti = [['kubah', 'Lima kubah', 'Melambangkan lima rukun Islam. Bentuknya seperti gasing terbalik, permainan tradisional Melayu.'], ['menara', 'Empat menara', 'Melambangkan empat sahabat Nabi.'], ['kaligrafi', 'Kaligrafi hijau, putih, dan emas', 'Mengelilingi bagian dalam ruang salat, di bawah jendela kaca patri.'], ['salat', 'Ruang salat di lantai atas', 'Bisa dicapai lewat tiga tangga dan eskalator.']]
</script>
<template>
  <main>
    <section class="wadah pt-8 pb-16">
      <div class="mb-12 grid items-end gap-7 md:grid-cols-[2fr_1fr]"><h1>Masjid Raya An-Nur, sejak 1968</h1><p class="text-redup">Masjid di Jalan Hangtuah, Pekanbaru, dengan perpaduan gaya Melayu, Arab, Turki, dan India.</p></div>
      <img src="/img/halaman.png" alt="Ilustrasi masjid dari depan" class="w-full">
    </section>
    <div class="motif" />
    <section class="bg-gading bagian">
      <div class="wadah grid gap-12 md:grid-cols-[2fr_3fr]">
        <div><h2>Dari gagasan sampai Masjid Raya</h2><p class="mt-4 text-redup">Lahannya bertambah dari 4 menjadi 12,6 hektare.</p></div>
        <ol><li v-for="[t, s] in waktu" :key="t" v-reveal class="flex gap-7 border-t border-toska/25 py-5"><h3 class="w-20 shrink-0">{{ t }}</h3><p class="text-base">{{ s }}</p></li></ol>
      </div>
    </section>
    <section class="wadah bagian">
      <h2 class="mb-12">Arti di balik bentuknya</h2>
      <div class="grid gap-7 md:grid-cols-2">
        <article v-for="([g, j, s], i) in arti" :key="g" v-reveal="i % 2"><img :src="`/img/${g}.png`" :alt="j" class="mb-4 w-full"><h3>{{ j }}</h3><p class="text-base text-redup">{{ s }}</p></article>
      </div>
      <RouterLink to="/tour" class="tombol mt-12">Lihat langsung di Virtual Tour</RouterLink>
      <p class="mt-7 text-sm text-redup">Sumber: detikcom, skripsi di Universitas Negeri Medan, repositori UIN Suska Riau, dan indonesia.travel.</p>
    </section>
  </main>
</template>
