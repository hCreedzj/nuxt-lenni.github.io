<template>
  <div class="contacts__info">
    <article class="contacts__info-item">
      <div class="contacts__icon">
        <img :src="locIcon" alt="location icon" class="contacts__icon-logo" />
      </div>
      <div class="contacts__content">
        <p class="contacts__content-title">г. Томск</p>
        <p class="contacts__content-text">
          Ул. Красноармейская 146<br />2 этаж оф. 206
        </p>
      </div>
    </article>

    <article class="contacts__info-item">
      <div class="contacts__icon">
        <img :src="homeIcon" alt="home icon" class="contacts__icon-logo" />
      </div>
      <div class="contacts__content">
        <p class="contacts__content-title">Отдел аренды</p>
        <p class="contacts__content-text">
          8 (3822) 90-72-56<br />idat@utsur.ru
        </p>
      </div>
    </article>

    <article class="contacts__info-item">
      <div class="contacts__icon">
        <img :src="starIcon" alt="star icon" class="contacts__icon-logo" />
      </div>
      <div class="contacts__content">
        <p class="contacts__content-title">Отдел мероприятий</p>
        <p class="contacts__content-text">
          8 (3822) 90-72-56<br />idat@utsur.ru
        </p>
      </div>
    </article>
  </div>
</template>

<script setup>
import locIcon from "~/assets/images/contacts/loc.svg?url";
import homeIcon from "~/assets/images/contacts/home.svg?url";
import starIcon from "~/assets/images/contacts/star.svg?url";
</script>

<style lang="less">
.contacts__info {
  display: flex;
  flex-direction: column;
  align-self: center;
  gap: 65px;

  @media @bw1340 {
    flex-direction: row;
    justify-content: center;
    align-items: flex-start;
    width: 100%;
    gap: 30px;
  }
  @media @bw600 {
    flex-direction: column;
    justify-content: flex-start;
    align-items: flex-start;
    width: 100%;
    gap: 30px;
  }
}

.contacts__info-item {
  display: grid;
  grid-template-columns: 110px 1fr;
  height: 110px;
  gap: 55px;
  align-items: start;

  @media @bw1340 {
    flex: 1 1 0;
    width: 0;
    height: auto;
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
    gap: 10px;
  }
  @media @bw600 {
    flex: none;
    width: 100%;
    display: grid;
    grid-template-columns: 110px 1fr;
    gap: 10px;
  }
  @media @bw450 {
    grid-template-columns: 65px 1fr;
  }
}

.contacts__icon {
  width: 110px;
  height: 110px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: @black;

  @media @bw450 {
    width: 65px;
    height: 65px;
  }
}

.contacts__icon-logo {
  display: block;
  width: 25px;
}

.contacts__content {
  @media @bw1340 {
    display: flex;
    flex-direction: column;
    align-items: center;
    width: 100%;
  }
  @media @bw600 {
    align-items: flex-start;
    width: auto;
    text-align: left;
  }
}

.contacts__content-title {
  margin-top: 12px;
  margin-bottom: 10px;
  font-weight: 600;
  font-size: 20px;

  @media @bw1340 {
    margin-top: 0;
    font-size: 18px;
  }
  @media @bw768 {
    font-size: 14px;
  }
}

.contacts__content-text {
  font-size: 16px;
  font-weight: 400;
  margin-bottom: 12px;
  margin-top: 0;

  @media @bw1340 {
    margin-bottom: 0;
  }
}
</style>
