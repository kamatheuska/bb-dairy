<template>
  <div class="font-display pt-10 text-center flex flex-col items-center">
    <h1 class="text-6xl">Lullaby</h1>
    <figure class="mt-20">
      <audio
        controls
        src="/media/music/lullaby_compressed.mp3">
          Your browser does not support the
          <code>audio</code> element.
      </audio>
    </figure>

    <figure>
      <img src="/images/lullaby-sheet.webp" alt="">
    </figure>
  </div>
</template>

<script>
export default {
  name: 'MusicView',

}
</script>