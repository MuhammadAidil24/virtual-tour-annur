<script setup>
import { ref, computed } from 'vue'

const semua = [
  // Foto IMG_0540 - IMG_0549
  ['foto/IMG_0540.JPG', 'Area wudhu dan halaman masjid', 'Luar'],
  ['foto/IMG_0541.JPG', 'Taman dalam area masjid', 'Luar'],
  ['foto/IMG_0542.JPG', 'Koridor dan ruang sekretariat', 'Dalam'],
  ['foto/IMG_0543.JPG', 'Selasar dan tempat penitipan alas kaki', 'Dalam'],
  ['foto/IMG_0545.JPG', 'Sisi samping kiri kubah dan menara', 'Luar'],
  ['foto/IMG_0547.JPG', 'Tampak depan Masjid Raya An-Nur', 'Luar'],
  ['foto/IMG_0548.JPG', 'Menara dan tiang payung pelataran', 'Luar'],
  ['foto/IMG_0549.JPG', 'Tampak depan sisi kanan masjid', 'Luar'],

  // Foto IMG_0550 - IMG_0559
  ['foto/IMG_0550.JPG', 'Selasar dan tempat penitipan barang', 'Dalam'],
  ['foto/IMG_0551.JPG', 'Tampak depan sisi kanan masjid lebih dekat', 'Luar'],
  ['foto/IMG_0552.JPG', 'Menara masjid dilihat dari taman', 'Luar'],
  ['foto/IMG_0553.JPG', 'Bedug masjid di dekat tangga', 'Detail'],
  ['foto/IMG_0555.JPG', 'Tangga dan eskalator pintu utama', 'Dalam'],
  ['foto/IMG_0556.JPG', 'Dinding marmer dan hiasan kaca patri', 'Detail'],
  ['foto/IMG_0557.JPG', 'Pelataran dan tiang payung saat sore', 'Luar'],
  ['foto/IMG_0558.JPG', 'Pemandangan pelataran dari tangga masuk', 'Dalam'],
  ['foto/IMG_0559.JPG', 'Ruang salat utama dan mihrab', 'Dalam'],

  // Foto IMG_0560 - IMG_0565
  ['foto/IMG_0560.JPG', 'Ruang salat utama dan mihrab', 'Dalam'],
  ['foto/IMG_0561.JPG', 'Lampu gantung kristal dan kaligrafi di dalam kubah', 'Detail'],
  ['foto/IMG_0562.JPG', 'Mimbar dan mihrab', 'Dalam'],
  ['foto/IMG_0565.JPG', 'Langit-langit kubah dan pilar penyangga ruang salat', 'Dalam'],

  // Foto lama (hapus 3 baris di bawah ini jika tidak ingin ditampilkan)
  ['foto/1.jpg', 'Tampak depan masjid', 'Luar'],
  ['foto/2.jpg', 'Tampak depan sisi kiri masjid', 'Luar'],
  ['foto/3.jpg', 'Menara dan halaman', 'Luar'],
]

const saring = ref('Semua'), no = ref(0)
const daftar = computed(() => semua.filter(f => saring.value === 'Semua' || f[2] === saring.value))
const geser = d => (no.value = (no.value + d + daftar.value.length) % daftar.value.length)
</script>

<template>
  <main class="wadah pt-8 pb-16">
    <div class="mb-12 flex flex-wrap items-end justify-between gap-4">
      <h1>Galeri</h1>
      <p class="text-redup">Pilih foto untuk melihatnya lebih besar.</p>
    </div>
    <Transition name="hal" mode="out-in">
      <img :key="daftar[no][0]" :src="'/' + daftar[no][0]" :alt="daftar[no][1]" class="h-[60vh] w-full bg-gading object-contain">
    </Transition>
    <div class="mt-4 flex flex-wrap items-center justify-between gap-4">
      <h3>{{ daftar[no][1] }}</h3>
      <div class="flex gap-2">
        <button class="kedua" @click="geser(-1)">Sebelumnya</button>
        <button class="kedua" @click="geser(1)">Berikutnya</button>
      </div>
    </div>
    <div class="mt-12 mb-4 flex gap-5 text-base font-semibold">
      <button v-for="k in ['Semua', 'Luar', 'Dalam', 'Detail']" :key="k" class="min-h-11 border-b-2" :class="saring === k ? 'border-emas' : 'border-transparent'" @click="saring = k; no = 0">{{ k }}</button>
    </div>
    <div class="grid grid-cols-2 gap-3 md:grid-cols-4">
      <button v-for="(f, i) in daftar" :key="f[0]" class="cursor-pointer overflow-hidden" @click="no = i">
        <img :src="'/' + f[0]" :alt="f[1]" loading="lazy" class="aspect-4/3 w-full object-cover transition duration-500 hover:scale-110">
      </button>
    </div>
  </main>
</template>