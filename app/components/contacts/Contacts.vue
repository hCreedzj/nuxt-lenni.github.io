<template>
  <section class="contacts home__contacts" id="contacts">
    <h2 class="contacts__section-title section-title">Контакты</h2>

    <div class="contacts__container">
      <ContactCard />

      <div class="contacts__map">
        <TheMap />
      </div>
    </div>
  </section>
</template>

<script setup>
</script>

<style lang="less">


.contacts {
  scroll-margin-top: 150px;
  .container();

  &__container {
    display: flex;
    gap: 115px;
    margin-bottom: 150px;
    @media @bw1660 {
      gap: 45px;
    }
    @media @bw1340 {
      flex-direction: column-reverse;
      gap: 100px;
      margin-bottom: 135px;
    }
    @media @bw600 {
      gap: 80px;
      margin-bottom: 100px;
    }
  }

  &__map {
    width: 100%;
    max-width: 750px;
    height: 500px;
    margin-left: auto;
    background-color: #eee;

    @media @bw1340 {
      margin: 0 auto 0;
      max-width: 100vw;
      width: 100%;
      height: clamp(465px, calc(465px + (100vw - 768px) * 0.0516), 500px);
    }
    @media @bw768 {
      height: clamp(300px, calc(300px + (100vw - 450px) * 0.5176), 465px);
    }
  }
}
</style>