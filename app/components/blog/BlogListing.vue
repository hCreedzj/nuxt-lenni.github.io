<template>
  <section class="listing" id="blog">
    <h2 class="section-title listing__title">Блог</h2>

    <div class="listing__article-list">
      <ArticleCard v-for="post in posts" :key="post.title" v-bind="post" />
    </div>

    <a href="#" class="listing__link link"> Смотреть все </a>
  </section>
  
</template>

<script setup>
import posts from "~/data/blog-listing.json";
</script>

<style lang="less">
.listing {
  box-sizing: border-box;
  display: flex;
  flex-direction: column;

  width: 100%;
  max-width: 1414px;
  margin: 0 auto 100px;
  padding-left: 40px;
  padding-right: 40px;
  @media @bw1340 {
    padding-right: 30px;
    padding-left: 30px;
  }
  @media @bw768 {
    padding-right: 20px;
    padding-left: 20px;
    margin-bottom: 60px;
  }

  &__article-list {
    display: flex;
    flex-wrap: wrap;
    gap: 115px 58px;
    @media @bw1660 {
      gap: 90px 40px;
    }
    @media @bw1020 {
      gap: 90px 30px;
    }
    @media @bw670 {
      gap: 60px 0;
      justify-content: center;
    }
  }

  &__event-card {
    width: calc(33.3333% - 38.666px);
    @media @bw1660 {
      width: calc(33.3333% - 26.666px);
    }
    @media @bw1020 {
      width: calc(50% - 15px);
    }
    @media @bw670 {
      max-width: 450px;
      width: 100%;
    }
  }
  &__link {
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    font-size: 16px;
    font-weight: 600;
    margin-top: 85px;
    line-height: 1.375;
    color: @black;
    text-decoration: none;
    @media @bw1340 {
      margin-top: 75px;
    }
    @media @bw1170 {
      max-width: 708px;
      width: 100%;
      margin-left: auto;
      margin-right: auto;
      margin-top: 55px;
    }
    @media @bw768 {
      margin-top: 40px;
    }
  }
}
</style>
