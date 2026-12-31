<script setup>
const tim = ['Beranda', 'Profil Masjid', 'Galeri', 'Tentang Kami']
const info = [['Mata kuliah', '[Nama mata kuliah]'], ['Dosen', '[Nama dosen]'], ['Kampus', '[Nama kampus], Teknik Informatika'], ['Virtual tour', 'Foto 360 derajat, disusun dengan 3DVista'], ['Web', 'Vue dan Tailwind CSS']]
</script>
<template>
  <main>
    <section class="wadah pt-8 pb-16">
      <div class="mb-12 grid items-end gap-7 md:grid-cols-[2fr_1fr]"><h1>Empat orang, satu masjid</h1><p class="text-redup">Web ini kami buat supaya siapa pun bisa melihat Masjid Raya An-Nur, walau belum sempat datang ke Pekanbaru.</p></div>
      <div class="grid gap-7 sm:grid-cols-2 md:grid-cols-4">
        <div v-for="(h, i) in tim" :key="h" v-reveal="i"><div class="mb-4 grid aspect-4/5 place-items-center bg-toska/10 text-base text-redup">Foto anggota</div><h3>[Nama anggota]</h3><p class="text-base text-redup">Virtual tour dan halaman {{ h }}</p></div>
      </div>
    </section>
    <div class="motif" />
    <section class="bg-gading bagian">
      <div class="wadah grid gap-12 md:grid-cols-[2fr_3fr]">
        <div><h2>Tentang proyek ini</h2><p class="mt-4 text-redup">Foto 360 kami ambil bersama. Setiap anggota lalu menyusun tour-nya sendiri di 3DVista, dan webnya kami kerjakan bersama.</p></div>
        <dl class="text-base"><div v-for="[k, v] in info" :key="k" class="grid grid-cols-[1fr_2fr] gap-4 border-t border-toska/25 py-4"><dt class="font-semibold">{{ k }}</dt><dd>{{ v }}</dd></div></dl>
      </div>
    </section>
  </main>
</template>
