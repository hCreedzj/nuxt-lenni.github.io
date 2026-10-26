<template>
  <!-- Обратите внимание: мы оставили класс home__main-header, 
       чтобы ваши старые стили из Gulp-проекта продолжили работать -->
  <header class="main-header home__main-header">
    <h1 class="main-header__title">АРТ - ПРОСТРАНСТВО</h1>

    <!-- Меняем путь к картинке с абсолютного на алиас ~ (Vite ее подхватит) -->
    <img class="main-header__img" src="~/assets/images/hero/LENNI.png" alt="LENNI" />

    <p class="main-header__text">
      ДЛЯ ЛЮДЕЙ, ГОРЯЩИХ СЕРДЦЕМ И ДЕЛОМ<br />
      МЕСТО ДЛЯ НАСТОЯЩЕГО
    </p>
  </header>
</template>

<script setup>
// Здесь пока нет логики
</script>

<style lang="less" scoped>
.main-header {
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-bottom: 100px;
  margin-top: 100px;
  max-width: 100%;
  @media @bw768 {
    margin-bottom: 75px;
    margin-top: 80px;
  }
  @media @bw450 {
    margin-bottom: 40px;
  }

  &__title {
    margin: 0 0 70px;
    text-align: center;
    font-family: @font2;
    text-transform: uppercase;
    font-size: 45px;
    line-height: 1.288;
    font-weight: 400;
    @media @bw1340 {
      font-size: 35px;
    }
    @media @bw1020 {
      margin-bottom: 50px;
      font-size: 30px;
    }
    @media @bw670 {
      margin-bottom: 30px;
      font-size: 20px;
    }
    @media @bw450 {
      font-size: 13px;
    }
  }

  &__img {
    display: block;
    width: 100%;
    height: auto;
    margin-bottom: 70px;
    @media @bw768 {
      margin-bottom: 50px;
    }
  }

  &__text {
    margin: 0;
    text-align: center;
    font-family: @font2;
    text-transform: uppercase;
    font-size: 45px;
    line-height: 1.288;
    font-weight: 400;
    @media @bw1340 {
      font-size: 35px;
    }
    @media @bw1020 {
      font-size: 30px;
    }
    @media @bw670 {
      font-size: 20px;
    }
    @media @bw450 {
      font-size: 13px;
    }
  }
}
</style>
