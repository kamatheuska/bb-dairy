<template>
    <div class="h-screen flex flex-col items-center justify-center px-5 relative font-display ">
      <Transition>
        <div v-if="intro.show" class="flex items-center flex-col md:flex-row">
          <span class="text-3xl md:text-6xl">
            El diario de un garbanzo
          </span>

          <figure class="hidden md:inline-block ml-5 mt-5">
            <img src="/images/garbanzo.png">
          </figure>
        </div>
      </Transition>
      <Transition>
        <div class="flex flex-col  items-center justify-center" v-if="start.show">
          <span>"Click me!"</span>
          <figure class="inline-block z-10" @click="toggleMain">
            <img class="h-20" src="/images/garbanzo.png">
          </figure>
        </div>
      </Transition>
      <Transition>
        <AppNavigation v-if="main.show">
        </AppNavigation>
      </Transition>
    </div>
</template>
<script>
import AppNavigation from '@/components/AppNavigation.vue'
export default {
  name: 'HomeView',
  components: {
    AppNavigation
  },
  data() {
    return {
      intro: {
        show: true,
        duration: 2000
      },
      main: {
        show: false,
        delay: 500,
      },
      start: {
        show: false,
        delay: 500,
      }
    }
  },
  methods: {
    hideIntro() {
      this.intro.show = false;
    },
    toggleStart() {
      this.start.show = !this.start.show
    },
    toggleMain() {
      this.main.show = !this.main.show
    },
  },
  created() {
    if (!this.$route.query?.skipIntro) {
      setTimeout(this.hideIntro, this.intro.duration)
    } else {
      this.hideIntro();
    }
  },
  watch: {
    'intro.show': function(show) {
      if (!show) {
        setTimeout(this.toggleStart, this.start.delay)
      }
    }
  }
}
</script>
