<template>
  <form class="subscribe-form" novalidate @submit.prevent="onSubmit">
    <h4 class="subscribe-form__title">
      Подпишись и будь в курсе происходящего
    </h4>

    <div class="subscribe-form__wrapper">
      <div class="subscribe-form__field-wrapper">
        <input
          id="subscribe-email"
          v-model.trim="email"
          name="email"
          type="email"
          placeholder="Email"
          class="subscribe-form__input"
          aria-label="Ваш Email"
          aria-describedby="subscribe-email-error"
          :aria-invalid="showEmailError"
          autocomplete="email"
          required
        />

        <span
          v-if="showEmailError"
          id="subscribe-email-error"
          class="subscribe-form__error field-error"
          role="alert"
        >
          {{ emailErrorMessage }}
        </span>
      </div>

      <button type="submit" class="subscribe-form__submit">Подписаться</button>
    </div>

    <label class="subscribe-form__check check">
      <input
        id="subscribe-agreement"
        v-model="agreement"
        :true-value="1"
        :false-value="0"
        name="agreement"
        type="checkbox"
        class="check__input"
        aria-describedby="subscribe-agreement-error"
        :aria-invalid="showAgreementError"
        required
      />
      <span class="check__mark"></span>
      <span class="check__label">
        Согласен на обработку персональных данных
      </span>
    </label>

    <span
      v-if="showAgreementError"
      id="subscribe-agreement-error"
      class="subscribe-form__error field-error"
      role="alert"
    >
      Необходимо согласие
    </span>
  </form>
</template>

<script setup>
import { computed, ref } from "vue";

const email = ref("");
const agreement = ref(0);
const submitCount = ref(0);

const emailIsValid = computed(() =>
  /^[-\w.+]+@([A-Za-z0-9][-A-Za-z0-9]*\.)+[A-Za-z]{2,}$/.test(email.value),
);

const showEmailError = computed(
  () => submitCount.value > 0 && (!email.value || !emailIsValid.value),
);

const showAgreementError = computed(
  () => submitCount.value > 0 && !agreement.value,
);

const emailErrorMessage = computed(() =>
  email.value && !emailIsValid.value
    ? "Email адрес некорректен"
    : "Это поле обязательно",
);

const onSubmit = () => {
  submitCount.value += 1;

  if (!email.value || !emailIsValid.value || !agreement.value) return;

  console.log({ email: email.value, agreement: agreement.value });
  alert("Подписка оформлена");
};
</script>

<style lang="less">
.subscribe-form {
  width: 405px;
  max-width: 100%;

  &__title {
    margin: 0 0 25px;
    font-size: 16px;
    line-height: 22px;
    @media @bw500 {
      margin: 0 0 15px;
      font-weight: 400;
      font-size: 13px;
      line-height: 18px;
    }
  }

  &__wrapper {
    display: flex;
    width: 100%;
  }

  &__field-wrapper {
    display: flex;
    flex-direction: column;
    flex: 1;
    min-width: 0;
  }

  &__input {
    width: 100%;
    height: 50px;
    padding: 0 25px;

    border: 0;
    outline: none;

    background-color: @white;

    font-size: 14px;
    font-weight: 400;
    line-height: 1.375;
  }

  &__submit {
    flex: 0 0 135px;
    height: 50px;
    padding: 0;

    border: 0;

    background: @black;
    color: @white;

    font-family: @font1;
    font-size: 14px;
    font-weight: 400;
    line-height: 1.357;

    cursor: pointer;
    transition: background 0.2s;

    &:hover {
      background: @red;
    }

    @media @bw500 {
      flex-basis: 116px;
    }
  }

  &__check {
    margin-top: 15px;
    justify-content: center;

    .check__label {
      font-weight: 300;
      font-size: 14px;
      line-height: 1.375;

      @media @bw450 {
        font-size: 12px;
        line-height: 1.333;
      }
    }
  }

  &__error {
    display: block;
    width: 100%;
    margin-top: 5px;
    color: @red;
  }
}
</style>
