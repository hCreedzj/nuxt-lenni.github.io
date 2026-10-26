<template>
  <section class="about home__about" id="about">
    <h2 class="about__section-title section-title">О нас</h2>
    <div class="about__container">
      <p class="about__container-text">Проект «Millennials»</p>
      <p class="about__container-text2">
        Вдохновлен молодыми идейными людьми, увлеченными творчеством, эмоциями и
        желанием сделать мир лучше, проявить себя. У них есть талант и
        стремление, у нас возможность помочь им воплотить их мечту в реальность.
      </p>
    </div>

    <div class="about__container2">
      <div class="about__picture">
        <img
          src="~/assets/images/about/about_pic1.png"
          alt="Концерт"
          class="about__picture-img"
        />
      </div>

      <div class="about__picture2">
        <img
          src="~/assets/images/about/about_pic2.png"
          alt="Выставка"
          class="about__picture2-img"
        />
      </div>

      <h2 class="about__title">
        Мы предоставляем площади для вашего мероприятия
      </h2>
      <p class="about__text">
        И оказываем помощь с организацией, если вам это нужно. <br />
        Наша цель: вовлечь в культурную жизнь города как можно больше людей,
        помочь молодым ребятам сделать первые шаги к своей мечте и рассказать
        всем о том, что их волнует.
      </p>

      <div class="about__picture3">
        <img
          class="about__picture3-img"
          src="~/assets/images/about/about_pic3.png"
          alt="Атриум"
        />
      </div>

      <div class="about__content">
        <p class="about__text">
          Мы уже успешно организовали и провели более 100 проектов.<br />
          Посмотрите, как это было классно.
        </p>
        <a href="#" class="about__link">
          Смотреть
          <span class="arrow">
            <!-- ИСПРАВЛЯЕМ ПУТЬ К SVG -->
            <svg class="arrow__icon" width="91" height="60">
              <use href="/icons/arrow.svg"></use>
            </svg>
          </span>
        </a>
      </div>
    </div>
  </section>
</template>

<script setup></script>

<style lang="less">

.about {
  .container(); 

  &__container {
    display: flex;
    flex-direction: column;

    &-text {
      margin: 0 0 50px;
      align-self: flex-start;
      font-family: @font1;
      font-size: 44px;
      font-weight: 700;
      line-height: 1.363;
      @media @bw1020 {
        font-size: 32px;
        margin: 0 0 50px;
      }
      @media @bw852 {
        font-size: 26px;
        margin: 0 0 50px;
      }
      @media @bw450 {
        font-size: 18px;
        margin: 0 0 30px;
      }
    }

    &-text2 {
      align-self: flex-end;
      max-width: 865px;
      margin: 0 0 100px;
      font-family: @font1;
      font-size: 18px;
      font-weight: 400;
      line-height: 1.388;
      @media @bw1020 {
        margin-bottom: 90px;
        max-width: none;
        margin-left: 80px;
      }
      @media @bw852 {
        margin-bottom: 85px;
        font-size: 16px;
      }
      @media @bw768 {
        margin-bottom: 80px;
      }
      @media @bw670 {
        margin-bottom: 60px;
      }
      @media @bw450 {
      }
    }
  }
  &__container2 {
    display: grid;
    grid-template-columns: 1fr 30.46%;
    gap: 100px 60px;
    margin-bottom: 210px;
    grid-template-areas:
      "pic pic2"
      "title pic2"
      "text text"
      "pic3 content";

    @media @bw1340 {
      gap: 52px 30px;
    }
    @media @bw1170 {
      gap: 52px 30px;
    }
    @media @bw1020 {
      grid-template-columns: 1fr 36.52%;
      grid-template-areas:
        "pic pic"
        "title pic2"
        "text pic2"
        "pic3 pic3"
        "content content";
    }
    @media @bw670 {
      grid-template-columns: 1fr;
      grid-template-areas:
        "pic"
        "title"
        "text"
        "pic2"
        "pic3"
        "content";
    }
  }
  &__picture {
    grid-area: pic;
    &-img {
      @media @bw1020 {
        width: 100%;
      }
    }
  }
  &__picture2 {
    grid-area: pic2;
    align-self: flex-end;
    @media @bw670 {
      text-align: right;
    }
    &-img {
      @media @bw670 {
        max-width: 350px;
        width: 100%;
      }
    }
  }
  &__picture3 {
    grid-area: pic3;
    position: relative;
    padding-top: 15px;
    padding-left: 35px;
    max-height: 365px;

    &::before {
      content: "";
      position: absolute;
      top: 0;
      left: 0;
      width: calc(100% + 9px);
      height: 66%;
      background-color: @red;
    }

    &-img {
      display: block;
      width: 100%;
      height: 100%;
      object-fit: cover;
      position: relative;
      z-index: 10;
    }
  }

  &__title {
    grid-area: title;
    margin: 10px 0 0;
    font-size: 44px;
    font-weight: 700;
    line-height: 1.346;
    @media @bw1020 {
      font-size: 32px;
    }
    @media @bw852 {
      font-size: 26px;
    }
    @media @bw450 {
      font-size: 18px;
    }
  }

  &__text {
    grid-area: text;
    margin: 0 clamp(0px, calc(13.793vw - 184.828px), 80px) 0 auto;
    max-width: 870px;
    width: 100%;

    font-family: @font1;
    font-size: 18px;
    font-weight: 400;
    line-height: 1.388;
    @media @bw1020 {
      font-size: 16px;
      max-width: 600px;
    }
  }

  &__content {
    grid-area: content;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    padding: 30px 0 0 0;
    @media @bw1020 {
      flex-direction: row;
    }
    @media @bw670 {
      flex-direction: column;
    }

    .about__text {
      margin: auto 0;
    }
  }

  &__link {
    display: flex;
    align-items: center;
    justify-content: space-between;
    text-decoration: none;
    font-size: 16px;
    font-weight: 600;
    gap: 115px;
    color: @black;
    cursor: pointer;
    @media @bw1020 {
      margin-top: 30px;
    }
    @media @bw670 {
      gap: 0;
    }
  }

  &__link .arrow {
    margin-left: auto;
  }
}
</style>
