<script setup>
import { ref, computed } from 'vue'
const semua = [['img/halaman.png', 'Masjid dan kolam dari depan', 'Luar'], ['img/kubah.png', 'Kubah', 'Detail'], ['img/menara.png', 'Menara', 'Luar'], ['foto/1.jpg', 'Tampak depan', 'Luar'], ['foto/2.jpg', 'Payung elektrik', 'Luar'], ['foto/3.jpg', 'Menara dan halaman', 'Luar'], ['img/salat.png', 'Ruang salat', 'Dalam'], ['img/mihrab.png', 'Mihrab', 'Dalam'], ['img/kaligrafi.png', 'Kaligrafi dan kaca patri', 'Detail'], ['img/lampu.png', 'Lampu gantung', 'Detail']]
const saring = ref('Semua'), no = ref(0)
const daftar = computed(() => semua.filter(f => saring.value === 'Semua' || f[2] === saring.value))
const geser = d => (no.value = (no.value + d + daftar.value.length) % daftar.value.length)
</script>
<template>
  <main class="wadah pt-8 pb-16">
    <div class="mb-12 flex flex-wrap items-end justify-between gap-4"><h1>Galeri</h1><p class="text-redup">Pilih foto untuk melihatnya lebih besar.</p></div>
    <Transition name="hal" mode="out-in"><img :key="daftar[no][0]" :src="'/' + daftar[no][0]" :alt="daftar[no][1]" class="h-[60vh] w-full bg-gading object-contain"></Transition>
    <div class="mt-4 flex flex-wrap items-center justify-between gap-4"><h3>{{ daftar[no][1] }}</h3><div class="flex gap-2"><button class="kedua" @click="geser(-1)">Sebelumnya</button><button class="kedua" @click="geser(1)">Berikutnya</button></div></div>
    <div class="mt-12 mb-4 flex gap-5 text-base font-semibold"><button v-for="k in ['Semua', 'Luar', 'Dalam', 'Detail']" :key="k" class="min-h-11 border-b-2" :class="saring === k ? 'border-emas' : 'border-transparent'" @click="saring = k; no = 0">{{ k }}</button></div>
    <div class="grid grid-cols-2 gap-3 md:grid-cols-4">
      <button v-for="(f, i) in daftar" :key="f[0]" class="cursor-pointer overflow-hidden" @click="no = i"><img :src="'/' + f[0]" :alt="f[1]" loading="lazy" class="aspect-4/3 w-full object-cover transition duration-500 hover:scale-110"></button>
    </div>
  </main>
</template>
