<template>
  <section class="events-upcoming">
    <div class="events-upcoming__wrapper">
      <div class="events-upcoming__container">
        <h2 class="events-upcoming__title section-title">Мероприятия</h2>
        <TheSwiper
          :component="EventCard"
          :list="list"
          class="events-upcoming__swiper"
        />
        <a href="#" class="events-upcoming__link link">Смотреть все</a>
      </div>
    </div>
  </section>
</template>

<script setup>
import { EventCard } from "#components";
const list = ref([]);

const URL = `${useRequestURL().origin}/json/events.json`;

const { data } = await useAsyncData(`events-upcoming`, () => {
  return $fetch(URL);
});
if (data?.value) list.value = data.value;
</script>

<style lang="less">
.events-upcoming {
  position: relative;
  width: 100%;
  padding: 35px 0;
  overflow: hidden;
  margin-bottom: 55px;
  &__link {
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    font-size: 16px;
    font-weight: 600;
    margin-top: 15px;
    line-height: 1.375;
    color: @black;
    text-decoration: none;
    @media @bw1340 {
      margin-top: 15px;
    }
    @media @bw1170 {
      max-width: 708px;
      width: 100%;
      margin-left: auto;
      
      margin-top: 15px;
    }
    @media @bw768 {
      margin-top: 15px;
    }
  }

  &::before,
  &::after {
    content: "";
    display: block;
    position: absolute;
    top: 0;
    width: 0;
    height: 0;
    border-bottom: 35px solid fade(@white, 60%);
  }
  &::before {
    left: 0;
    border-right: 34vw solid transparent;
  }
  &::after {
    right: 0;
    border-left: 66vw solid transparent;
  }

  &__wrapper {
    width: 100%;
    padding: 90px 0;
    background-color: fade(@white, 60%);

    &::before,
    &::after {
      content: "";
      display: block;
      position: absolute;
      bottom: 0;
      width: 0;
      height: 0;
      border-top: 35px solid fade(@white, 60%);
    }
    &::before {
      left: 0;
      border-right: 65vw solid transparent;
    }
    &::after {
      right: 0;
      border-left: 35vw solid transparent;
    }
  }

  &__container {
    .container();
    display: flex;
    flex-direction: column;
  }
}
</style>
