<template>
  <div class="informcard">
    <div class="informcard__info">
      <article class="informcard__info-item">
        <div class="informcard__icon">
          <img :src="icon1" alt="" class="informcard__icon-logo" />
        </div>
        <div class="informcard__content">
          <p class="informcard__content-title">Цены</p>
          <p class="informcard__content-text">
            Цены, указанные на сайте носят информационный характер. Мы
            придерживаемся индивидуального подхода в работе с клиентом.
          </p>
        </div>
      </article>

      <article class="informcard__info-item">
        <div class="informcard__icon">
          <img :src="icon2" alt="" class="informcard__icon-logo" />
        </div>
        <div class="informcard__content">
          <p class="informcard__content-title">Контакты</p>
          <p class="informcard__content-text">
            Отдел организации мероприятий 8 (3822) 90-72-56 idat@tusur.ru
          </p>
        </div>
      </article>

      <article class="informcard__info-item">
        <div class="informcard__icon">
          <img :src="icon3" alt="" class="informcard__icon-logo" />
        </div>
        <div class="informcard__content">
          <p class="informcard__content-title">Преимущество</p>
          <p class="informcard__content-text">
            Мы имеем все возможности для того, чтобы помочь как малому бизнесу и
            молодым талантам, так и большим корпорациям и холдингам.
          </p>
        </div>
      </article>
    </div>
  </div>
</template>

<script setup>
import icon1 from "~/assets/images/listing/prices.svg?url";
import icon2 from "~/assets/images/listing/contact.svg?url";
import icon3 from "~/assets/images/listing/preim.svg?url";
</script>

<style lang="less">
.informcard {
  .container();
  container-type: inline-size;
  width: 100%;
  min-width: 0;
}

.informcard__info {
  display: flex;
  flex-direction: row;
  flex-wrap: wrap;
  justify-content: center;
  align-items: flex-start;
  row-gap: 65px;
  column-gap: clamp(30px, calc((100cqw - 1203px) / 2), 150px);
}

.informcard__info-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  flex: 0 0 401px;
  width: 401px;
  max-width: 100%;
  height: auto;
  gap: 20px;
}

.informcard__icon {
  width: 110px;
  height: 110px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: @black;
  flex-shrink: 0;
}

.informcard__icon-logo {
  display: block;
  width: 25px;
}

.informcard__content {
  width: 100%;
}

.informcard__content-title {
  margin: 0 0 10px;
  font-weight: 600;
  font-size: 20px;
}

.informcard__content-text {
  margin: 0;
  font-size: 16px;
  font-weight: 400;
  line-height: 1.4;
}


@container (max-width: 769px) {
  .informcard__info {
    flex-direction: column;
    align-items: center;
    row-gap: 30px;
    column-gap: 0;
  }

  .informcard__info-item {
    flex: 0 0 auto;
    width: 401px;
    max-width: 100%;
    height: auto;
  }

  .informcard__icon {
    width: 65px;
    height: 65px;
  }
}
</style>
