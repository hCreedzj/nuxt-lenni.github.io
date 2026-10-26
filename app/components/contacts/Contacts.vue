<template>
  <section class="contacts home__contacts" id="contacts">
    <h2 class="contacts__section-title section-title">Контакты</h2>

    <div class="contacts__container">
      <div class="contacts__info">
        <article class="contacts__info-item">
          <div class="contacts__icon">
            <img
              :src="locIcon"
              alt="location icon"
              class="contacts__icon-logo"
            />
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
            <img
              :src="homeIcon"
              alt="location icon"
              class="contacts__icon-logo"
            />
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
            <img
              :src="starIcon"
              alt="location icon"
              class="contacts__icon-logo"
            />
          </div>
          <div class="contacts__content">
            <p class="contacts__content-title">Отдел мероприятий</p>
            <p class="contacts__content-text">
              8 (3822) 90-72-56<br />idat@utsur.ru
            </p>
          </div>
        </article>
      </div>

      <div class="contacts__map" ref="mapContainer"></div>
    </div>
  </section>
</template>

<script setup>
import locIcon from "~/assets/images/contacts/loc.svg?url";
import homeIcon from "~/assets/images/contacts/home.svg?url";
import starIcon from "~/assets/images/contacts/star.svg?url";

import { onMounted, ref } from "vue";

import "ol/ol.css";
import Map from "ol/Map";
import View from "ol/View";
import TileLayer from "ol/layer/Tile";
import OSM from "ol/source/OSM";
import { fromLonLat } from "ol/proj";
import VectorLayer from "ol/layer/Vector";
import VectorSource from "ol/source/Vector";
import Feature from "ol/Feature";
import Point from "ol/geom/Point";
import Style from "ol/style/Style";
import Icon from "ol/style/Icon";

const mapContainer = ref(null);

onMounted(() => {
  if (mapContainer.value) {
    const centerCoordinates = fromLonLat([84.972386, 56.459641]);

    const vectorSource = new VectorSource({
      features: [
        new Feature({
          geometry: new Point(centerCoordinates),
        }),
      ],
    });

    const iconStyle = new Style({
      image: new Icon({
        src: "/icons/logo.svg",
        anchor: [0.5, 0.5],
        width: 80,
        height: 58,
      }),
    });

    const vectorLayer = new VectorLayer({
      source: vectorSource,
      style: iconStyle,
    });

    new Map({
      target: mapContainer.value,
      layers: [
        new TileLayer({
          source: new OSM(),
          className: "grayscale-layer",
        }),
        vectorLayer,
      ],
      view: new View({
        center: centerCoordinates,
        zoom: 15,
        projection: "EPSG:3857",
        enableRotation: false,
      }),
    });
  }
});
</script>

<style lang="less" scoped>
@import "~/styles/variables.less";
@import "~/styles/mixins.less";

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

  &__info {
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

  &__info-item {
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

  &__icon {
    width: 110px;
    height: 110px;
    display: flex;
    align-items: center;
    justify-content: center;
    background: @black;
    &-logo {
      width: 25px;
    }
    @media @bw450 {
      width: 65px;
      height: 65px;
    }
  }

  &__icon-logo {
    display: block;
  }

  &__content {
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
    &-title {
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
    &-text {
      font-size: 16px;
      font-weight: 400;
      margin-bottom: 12px;
      margin-top: 0;
      @media @bw1340 {
        margin-bottom: 0;
      }
    }
  }

  &__map {
    width: 100%;
    max-width: 750px;
    height: 500px;
    margin-left: auto;
    background-color: #eee;

    :deep(.grayscale-layer) {
      filter: grayscale(100%);
    }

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