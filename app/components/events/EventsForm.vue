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
      </div>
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
