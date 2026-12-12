<template>
  <section class="offers home__offers">
    <h4 class="offers__title">Я хочу:</h4>

    <div class="offers__btns">
      <button class="offers__btn btn btn--red" type="button" @click="openPopup">
        Провести мероприятие
      </button>

      <button class="offers__btn btn" type="button">Стать арендатором</button>
    </div>
    <ModalWindow
      :name="'getOffer'"
      :title="'заполните форму<br/>и мы подберем площадку'"
    >
      <form class="form" @submit.prevent="onSubmit">
        <div class="form__list">
          <div class="field form__field form__field--w50">
            <h5 class="field__title">Формат мероприятия:</h5>
            <div class="radio field__radio">
              <label class="radio__item">
                <input
                  class="radio__input"
                  type="radio"
                  name="format"
                  value="seminar"
                  checked
                />
                <span class="radio__mark"></span>
                <span class="radio__label">Мастер-класс/семинар</span>
              </label>
              <label class="radio__item">
                <input
                  class="radio__input"
                  type="radio"
                  name="format"
                  value="concert"
                />
                <span class="radio__mark"></span>
                <span class="radio__label">Концерт/выступление</span>
              </label>
              <label class="radio__item">
                <input
                  class="radio__input"
                  type="radio"
                  name="format"
                  value="show"
                />
                <span class="radio__mark"></span>
                <span class="radio__label">Выставка/показ</span>
              </label>
              <label class="radio__item">
                <input
                  class="radio__input"
                  type="radio"
                  name="format"
                  value="other"
                />
                <span class="radio__mark"></span>
                <span class="radio__label">Другое</span>
              </label>
            </div>
          </div>

          <div class="form__group form__group--w50">
            <label class="form__field field">
              <span class="field__title"
                >Планируемое количество посетителей:</span
              >
              <select name="amount" class="field__select">
                <option value="20">До 20 человек</option>
                <option value="100">От 20 до 100 человек</option>
                <option value="500">От 100 до 500 человек</option>
                <option value="1000">Более 500 человек</option>
              </select>
            </label>

            <div class="field form__field form__field--m0">
              <h5 class="field__title">Дата проведения:</h5>
              <div class="field__date">
                <div class="field__date-inputs">
                  <input
                    class="field__date-input"
                    type="text"
                    placeholder="ДД"
                    readonly
                  />
                  <input
                    class="field__date-input"
                    type="text"
                    placeholder="ММ"
                    readonly
                  />
                  <input
                    class="field__date-input field__date-input--year"
                    type="text"
                    placeholder="ГГГГ"
                    readonly
                  />
                </div>
                <input
                  class="field__date-picker"
                  type="text"
                  name="date"
                  readonly
                  required
                />
                <div class="field__date-calendar"></div>
              </div>
            </div>
          </div>
        </div>

        <h5 class="form__title">Контактные данные:*</h5>
        <div class="form__list">
          <label class="field form__field form__field--w50">
            <span class="field__label">Имя*</span>
            <input
              class="field__input"
              type="text"
              name="name"
              placeholder="Имя"
              required
            />
          </label>
          <label class="field form__field form__field--w50">
            <span class="field__label">Фамилия*</span>
            <input
              class="field__input"
              type="text"
              name="surname"
              placeholder="Фамилия"
              required
            />
          </label>
          <label class="field form__field form__field--w50">
            <span class="field__label">Телефон*</span>
            <input
              class="field__input"
              type="tel"
              name="phone"
              placeholder="Телефон"
              required
            />
          </label>
          <label class="field form__field form__field--w50">
            <span class="field__label">Email*</span>
            <input
              class="field__input"
              type="email"
              name="email"
              placeholder="Email"
              required
            />
          </label>
        </div>

        <label class="field form__field">
          <span class="field__title">Есть пожелания? Напишите нам:</span>
          <textarea class="field__textarea" name="wishes"></textarea>
        </label>

        <label class="check form__check">
          <input
            class="check__input"
            type="checkbox"
            name="agree"
            required
            checked
          />
          <span class="check__mark"></span>
          <span class="check__label check__label--fz14">
            Я соглашаюсь с пользовательским соглашением и с политикой
            использования персональных данных
          </span>
        </label>

        <div class="form__btns">
          <button type="submit" class="btn form__submit">Отправить</button>
          <button type="button" class="form__close-btn" @click="closePopup">
            Закрыть
          </button>
        </div>
      </form>
    </ModalWindow>
  </section>
</template>

<script setup>
import { useStore } from "~/stores/index";
import ModalWindow from "~/components/pop-up/ModalWindow.vue";

const store = useStore();

const openPopup = () => {
  store.openModal("getOffer");
};

const closePopup = () => {
  store.closeModal("getOffer");
};

const onSubmit = () => {
  console.log("Форма отправлена");
  closePopup();
};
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
    display: flex;
    gap: 106px;
    @media @bw1340 {
      gap: 60px;
    }
    @media @bw600 {
      flex-direction: column;
      gap: 25px;

      width: 100%;
    }
  }
}
</style>
