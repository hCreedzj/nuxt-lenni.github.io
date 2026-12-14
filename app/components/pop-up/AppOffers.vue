<template>
  <OffersSection @open-offer="openPopup" />

  <ModalWindow
    name="getOffer"
    title="заполните форму<br/>и мы подберем площадку"
  >
    <EventsForm @close="closePopup" />
  </ModalWindow>
</template>

<script setup>
import { useStore } from "~/stores/index";
import OffersSection from "~/components/offers/OffersSection.vue";
import ModalWindow from "~/components/pop-up/ModalWindow.vue";
import EventsForm from "~/components/events/EventsForm.vue";

const store = useStore();

const openPopup = () => {
  store.openModal("getOffer");
};

const closePopup = () => {
  store.closeModal("getOffer");
};
</script>