<template>
  <form class="events-form" @submit="onSubmit">
    <div class="events-form__list">
      <div class="events-form__group events-form__group--w50">
        <FieldRadio
          name="format"
          :options="[
            { label: 'Мастер-класс/семинар', value: 'seminar' },
            { label: 'Концерт/выступление', value: 'concert' },
            { label: 'Выставка/показ', value: 'show' },
            { label: 'Другое', value: 'other' },
          ]"
          :initialValue="'seminar'"
          :rules="{ required: true }"
          :submitCount="submitCount"
          :label="'Формат мероприятия:'"
          class="events-form__field"
        />
      </div>

      <div class="events-form__group events-form__group--w50">
        <FieldSelect
          name="amount"
          :options="[
            { label: 'до 20 человек', value: '20' },
            { label: 'от 20 до 100 человек', value: '100' },
            { label: 'от 100 до 500 человек', value: '500' },
            { label: 'более 500 человек', value: '1000' },
          ]"
          :initialValue="'20'"
          :rules="{ required: true }"
          :submitCount="submitCount"
          label="Планируемое количество посетителей:"
          placeholder="Выберите количество"
          class="events-form__field"
        />
        <FieldDate
          name="date"
          label="Дата проведения:"
          :rules="{ required: true }"
          :submitCount="submitCount"
        />
      </div>
      <div class="events-form__section">
        <h3 class="events-form__section-title field-title">
          Контакные данные:
        </h3>

        <div class="events-form__list">
          <FieldInput
            name="first_name"
            label="Имя"
            placeholder="Имя"
            :rules="{ required: true }"
            :submitCount="submitCount"
            class="events-form__field events-form__field--w50"
          />

          <FieldInput
            name="last_name"
            label="Фамилия"
            placeholder="Фамилия"
            :rules="{ required: true }"
            :submitCount="submitCount"
            class="events-form__field events-form__field--w50"
          />

          <FieldInput
            name="phone"
            label="Телефон"
            placeholder="+7 (###) ###-##-##"
            :rules="{ required: true, phone: true }"
            mask="+7 (###) ###-##-##"
            :submitCount="submitCount"
            class="events-form__field events-form__field--w50"
          />

          <FieldInput
            name="email"
            label="Email"
            type="email"
            placeholder="Email"
            :rules="{ required: true, email: true }"
            :submitCount="submitCount"
            class="events-form__field events-form__field--w50"
          />
        </div>
      </div>
      <FieldText
        name="wishes"
        label="Есть пожелания? Напишите нам:"
        placeholder=""
        :submitCount="submitCount"
        class="events-form__field"
      />
      <FieldCheck
        name="agreement"
        :rules="{ required: true }"
        :submitCount="submitCount"
        :label="`Я соглашаюсь с <a href='#' target='_blank'>пользовательским соглашением</a> и с <a href='#' target='_blank'>политикой</a> использования персональных данных`"
        smallLabel
        class="events-form__field"
      />
    </div>

    <div class="events-form__btns">
      <button type="submit" class="btn events-form__submit">Отправить</button>
      <button type="button" class="events-form__close-btn" @click="close">
        Закрыть
      </button>
    </div>
  </form>
</template>

<script setup>
import { useForm } from "vee-validate";

const emits = defineEmits(["close"]);

const { submitCount, handleSubmit } = useForm();

const close = () => {
  emits("close");
};

const onSubmit = handleSubmit((submitValues) => {
  console.log(submitValues);
  alert("Отправлено");

  close();
});
</script>

<style lang="less"></style>
