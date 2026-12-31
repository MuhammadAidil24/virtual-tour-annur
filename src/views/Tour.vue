<script setup>
import { ref } from 'vue'
const area = [['halaman', 'Halaman depan', 'Kubah utama dan empat menara dari depan.'], ['a-halaman', 'Tepi kolam', 'Bayangan masjid di air.'], ['a-salat', 'Serambi', 'Masuk menuju ruang salat.'], ['menara', 'Menara', 'Menara masjid dari dekat.'], ['salat', 'Ruang salat', 'Tiang putih dan lantai hijau.'], ['mihrab', 'Mihrab', 'Tempat imam memimpin salat.']]
const pilih = ref(area[0]), jalan = ref(false)
</script>
<template>
  <main>
    <section class="wadah pt-8 pb-16">
      <div class="mb-12 grid items-center gap-7 md:grid-cols-[2fr_1fr]">
        <h1>Mau masuk dari mana?</h1>
        <p class="text-redup">Pilih area di bawah, lalu tekan Mulai. Geser gambar untuk melihat ke segala arah.</p>
      </div>
      <iframe v-if="jalan" src="/tour/index.htm" title="Virtual tour 360" class="h-[75vh] w-full" allow="fullscreen; gyroscope; accelerometer; xr-spatial-tracking" allowfullscreen />
      <template v-else>
        <Transition name="hal" mode="out-in"><img :key="pilih[0]" :src="`/img/${pilih[0]}.png`" :alt="pilih[1]" class="h-[50vh] w-full object-cover"></Transition>
        <div class="flex flex-wrap items-center justify-between gap-4 bg-toska p-5 text-white">
          <div><h3 class="!text-white">{{ pilih[1] }}</h3><p class="text-base">{{ pilih[2] }}</p></div>
          <button class="tombol !bg-emas !text-tinta" @click="jalan = true">Mulai Virtual Tour</button>
        </div>
      </template>
      <div class="mt-7 grid grid-cols-3 gap-4 md:grid-cols-6">
        <button v-for="a in area" :key="a[1]" class="group cursor-pointer" :aria-pressed="pilih === a" @click="pilih = a; jalan = false">
          <img :src="`/img/${a[0]}.png`" alt="" class="h-36 w-full rounded-t-full border-4 object-cover transition group-hover:-translate-y-2" :class="pilih === a ? 'border-toska' : 'border-toska/40'">
          <span class="font-judul mt-2 block font-bold text-toska">{{ a[1] }}</span>
        </button>
      </div>
    </section>
    <section class="bg-gading bagian">
      <div class="wadah">
        <h2 class="mb-12">Cara menjelajah</h2>
        <div class="grid gap-7 md:grid-cols-3">
          <div v-for="([j, t], i) in [['Geser', 'Tahan dan geser gambar dengan mouse atau jari.'], ['Pindah tempat', 'Tekan penanda di dalam gambar.'], ['Perbesar', 'Gulir mouse, atau cubit layar di HP.']]" :key="j" v-reveal="i" class="border-t-3 border-toska pt-4"><h3>{{ j }}</h3><p class="text-base text-redup">{{ t }}</p></div>
        </div>
      </div>
    </section>
  </main>
</template>
