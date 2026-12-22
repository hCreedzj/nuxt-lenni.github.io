<template>
  <section class="offers home__offers">
    <h4 class="offers__title">Я хочу:</h4>

    <div class="offers__btns">
      <button
        class="offers__btn btn btn--red"
        type="button"
        @click="emits('open-offer')"
      >
        Провести мероприятие
      </button>

      <button class="offers__btn btn" type="button">Стать арендатором</button>
    </div>
  </section>
</template>

<script setup>
const emits = defineEmits(["open-offer"]);
</script>

<style lang="less">
.offers {
  .container();
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-bottom: 200px;
  @media @bw1020 {
    margin-bottom: 130px;
  }
  @media @bw670 {
    margin-bottom: 100px;
  }

  &__title {
    margin: 0 0 46px;
    font-family: @font2;
    text-align: center;
    font-size: 22px;
    font-weight: 400;
    text-transform: uppercase;
    position: relative;
    left: 9px;
    @media @bw1020 {
      font-size: 16px;
    }
  }

  &__btns {
    display: inline-grid;
    grid-auto-flow: column;
    grid-auto-columns: 1fr;
    gap: 106px;

    @media @bw1340 {
      gap: 60px;
    }
    @media @bw600 {
      display: grid;
      grid-auto-flow: row;
      grid-template-columns: 1fr;
      gap: 25px;
      width: 100%;
    }
  }
}
</style>
