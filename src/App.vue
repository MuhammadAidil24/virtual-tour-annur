<script setup>
const menu = [['/', 'Beranda'], ['/tour', 'Virtual Tour'], ['/profil', 'Profil Masjid'], ['/galeri', 'Galeri'], ['/tentang', 'Tentang Kami']]
</script>
<template>
  <header class="wadah flex flex-wrap items-center justify-between gap-4 py-4">
    <RouterLink to="/"><img src="/img/logo.png" alt="Virtual Tour Masjid Raya An-Nur" class="h-11"></RouterLink>
    <nav class="flex flex-wrap gap-x-7 text-base font-semibold">
      <RouterLink v-for="[ke, n] in menu" :key="ke" :to="ke" class="border-b-2 border-transparent py-2 hover:border-emas" exact-active-class="!border-emas">{{ n }}</RouterLink>
    </nav>
  </header>
  <RouterView v-slot="{ Component }">
    <Transition name="hal" mode="out-in"><component :is="Component" /></Transition>
  </RouterView>
  <div class="motif" />
  <footer class="wadah grid gap-7 py-12 text-base text-redup md:grid-cols-3">
    <img src="/img/logo.png" alt="" class="h-11">
    <p><b class="block text-tinta">Lokasi masjid</b>Jalan Hangtuah, Pekanbaru, Riau</p>
    <p><b class="block text-tinta">Tentang proyek</b>Tugas kuliah Teknik Informatika. Tour dibuat dengan 3DVista.</p>
  </footer>
</template>
