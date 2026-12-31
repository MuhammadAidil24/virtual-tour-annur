<script setup>
const pintu = [['/foto/1.jpg', 'Depan Mesjid'], ['/foto/2.jpg', 'Payung Elektrik'], ['/foto/3.jpg', 'Menara Kanan']]
const tahun = [['1968', 'Diresmikan pada 19 Oktober, dengan rancangan arsitek Ir. Roseno.'], ['1970', 'Kaligrafi di dalam masjid dikerjakan oleh Azhari Nur.'], ['2007', 'Dibuka kembali setelah renovasi besar, dengan lahan 12,6 hektare.'], ['2015', 'Namanya resmi menjadi Masjid Raya.']]
</script>
<template>
  <main>
    <section class="wadah pt-8 pb-16">
      <div class="grid items-end gap-7 md:grid-cols-[2fr_1fr]">
        <h1 v-reveal>Masuk ke Masjid Raya An-Nur lewat layar</h1>
        <div v-reveal="1"><p class="mb-4 text-redup">Pilih satu serambi, lalu lihat sekelilingmu dalam foto 360 derajat.</p><RouterLink to="/tour" class="tombol">Mulai Virtual Tour</RouterLink></div>
      </div>
      <div class="mt-12 grid items-end gap-7 sm:grid-cols-3">
        <RouterLink v-for="([g, n], i) in pintu" :key="g" v-reveal="i" to="/tour" class="group text-center">
          <div class="bingkai-pintu overflow-hidden transition duration-500 group-hover:-translate-y-3">
            <img :src="g" :alt="n" class="aspect-[4/3] w-full object-cover">
          </div>
          <h3 class="mt-4 !text-2xl">{{ n }}</h3>
        </RouterLink>
      </div>
    </section>
    <div class="motif" />
    <section class="bg-gading bagian">
      <div class="wadah">
        <h2 v-reveal class="mb-12">Perjalanan masjid ini</h2>
        <div class="grid gap-7 md:grid-cols-4">
          <div v-for="([t, s], i) in tahun" :key="t" v-reveal="i" class="border-t-3 border-toska pt-4"><h3>{{ t }}</h3><p class="mt-2 text-base text-redup">{{ s }}</p></div>
        </div>
        <RouterLink to="/profil" class="mt-7 inline-block border-b border-toska text-base font-semibold text-toska">Baca profil masjid</RouterLink>
      </div>
    </section>
  </main>
</template>
