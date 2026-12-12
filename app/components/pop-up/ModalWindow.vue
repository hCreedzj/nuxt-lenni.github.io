<template>
  <ClientOnly>
    <teleport to="body">
      <div v-if="isActive" class="modal-window">
        <div class="modal-window__wrapper">
          <div class="modal-window__sticky-close">
            <button
              type="button"
              title="Закрыть"
              class="modal-window__x-btn x-btn"
              @click="close"
            >
              <SvgIcon class="x-btn__icon" name="x" width="24" height="24" />
            </button>
          </div>
          <div class="modal-window__container">
            <h2 class="modal-window__title" v-html="title"></h2>
            <slot></slot>
          </div>
        </div>
      </div>
    </teleport>
  </ClientOnly>
</template>

<script setup>
import { computed } from "vue";
import { useStore } from "~/stores/index";

const props = defineProps({
  name: {
    type: String,
    required: true,
  },
  title: {
    type: String,
    default: "",
  },
});

const store = useStore();

const isActive = computed(() => {
  return props.name ? store.modal[props.name] : null;
});

const close = () => {
  if (props.name) store.closeModal(props.name);
};
</script>
