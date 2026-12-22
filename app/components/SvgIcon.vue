
<script setup>
import { computed, defineAsyncComponent } from "vue";

const props = defineProps({
  name: {
    type: String,
    required: true,
  },
});


const icons = import.meta.glob("@/assets/svg-icons/*.svg", { eager: true });

const iconComponent = computed(() => {
  const path = `/assets/svg-icons/${props.name}.svg`;

  return (
    icons[path] ||
    icons[`../assets/svg-icons/${props.name}.svg`] ||
    null
  );
});
</script>

<template>
  <component :is="iconComponent" v-if="iconComponent" />
</template>


