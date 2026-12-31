<template>
  <form class="reserve event__reserve" @submit.prevent="onSubmit">
    <div class="reserve__checks">
      <h5 class="reserve__checks-title">Забронировать столик</h5>

      <div class="reserve__checks-list">
        <label
          v-for="table in tables"
          :key="table.id"
          class="check reserve__check"
          :class="checkboxClasses(table)"
        >
          <input
            class="check__input"
            type="checkbox"
            name="table"
            :value="table.id"
            :checked="table.selected"
            :disabled="table.reserved"
            @change="toggleTable(table.id)"
          />
          <span class="check__mark"></span>
          <span class="check__label check__label--fz-16">
            {{ table.id }} стол
          </span>
        </label>
      </div>
    </div>

    <div class="reserve__scheme">
      <div class="reserve__scene">
        <h4 class="reserve-title section-title--reserve">Сцена</h4>
      </div>

      <div class="reserve__map">
        <SceneScheme :tables="tables" @toggle="toggleTable" />
      </div>
    </div>

    <div class="reserve__order">
      <div class="reserve__tickets">
        <h5 class="reserve__tickets-title">Ваши пригласительные билеты</h5>

        <div
          v-for="group in ticketGroups"
          :key="group.price"
          class="reserve__ticket"
        >
          <span>{{ group.count }} шт. | {{ group.price }} ₽</span>
          <span class="reserve__ticket-price">
            {{ formatPrice(group.total) }} ₽
          </span>
        </div>
      </div>

      <div class="reserve__total">
        <span class="reserve__total-label">Сумма</span>
        <span class="reserve__total-value">
          {{ formatPrice(totalPrice) }} ₽
        </span>
      </div>

      <button class="btn btn--red reserve__submit" type="submit">
        Купить билеты
      </button>
    </div>

    <!-- Правая нижняя часть -->
    <div class="reserve__legend">
      <div class="reserve__price">
        <h5 class="reserve__price-title">Стоимость пригласительного билета</h5>
        <div class="reserve__price-item reserve__price-item--red">
          1400 ₽ | 1 персона
        </div>
        <div class="reserve__price-item reserve__price-item--black">
          1250 ₽ | 1 персона
        </div>
      </div>

      <div class="reserve__note">
        <h5 class="reserve__note-title">Примечание</h5>
        <div class="legend">
          <div class="legend__item legend__item--available">
            <div class="legend__icon-wrap">
              <span class="legend__icon"></span>
              <span class="legend__icon-inner"></span>
            </div>
            Доступные места
          </div>
          <div class="legend__item legend__item--reserved">
            <div class="legend__icon-wrap">
              <span class="legend__icon"></span>
            </div>
            Забронировано
          </div>
        </div>
      </div>
    </div>
  </form>
</template>

<script setup>
import { ref, computed, watch } from "vue";
import SceneScheme from "./SceneScheme.vue";

const props = defineProps({
  
  reservedIds: {
    type: Array,
    default: () => [],
  },
});

const emit = defineEmits(["submit"]);

const PRICES = {
  red: 1400,
  black: 1250,
};


const BASE_TABLES = [
  { id: 1, type: "red", seats: 5 },
  { id: 2, type: "black", seats: 7 },
  { id: 3, type: "black", seats: 7 },
  { id: 4, type: "red", seats: 5 },
  { id: 5, type: "black", seats: 7 },
  { id: 6, type: "black", seats: 7 },
  { id: 7, type: "red", seats: 4 },
  { id: 8, type: "red", seats: 3 },
  { id: 9, type: "red", seats: 3 },
  { id: 10, type: "black", seats: 4 },
  { id: 11, type: "black", seats: 7 },
];


const tables = ref(
  BASE_TABLES.map((t) => ({
    ...t,
    selected: false,
    reserved: props.reservedIds.includes(t.id),
  })),
);


watch(
  () => props.reservedIds,
  (ids) => {
    tables.value.forEach((t) => {
      t.reserved = ids.includes(t.id);
      if (t.reserved) t.selected = false;
    });
  },
  { deep: true },
);

const checkboxClasses = (table) => ({
  "reserve__check--selected": table.selected,
  "reserve__check--reserved": table.reserved,
  "reserve__check--red": table.type === "red",
  "reserve__check--black": table.type === "black",
});

const toggleTable = (id) => {
  const table = tables.value.find((t) => t.id === id);
  if (!table || table.reserved) return;
  table.selected = !table.selected;
};

const selectedTables = computed(() => tables.value.filter((t) => t.selected));

const ticketGroups = computed(() => {
  const groups = new Map();
  for (const table of selectedTables.value) {
    const price = PRICES[table.type];
    const existing = groups.get(price) || { price, count: 0, total: 0 };
    existing.count += table.seats;
    existing.total += table.seats * price;
    groups.set(price, existing);
  }
  return Array.from(groups.values()).sort((a, b) => b.price - a.price);
});

const totalPrice = computed(() =>
  ticketGroups.value.reduce((sum, g) => sum + g.total, 0),
);

const formatPrice = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, " ");

const onSubmit = () => {
  if (selectedTables.value.length === 0) {
    alert("Выберите хотя бы один стол");
    return;
  }

  
  emit("submit", {
    tableIds: selectedTables.value.map((t) => t.id),
    total: totalPrice.value,
    groups: ticketGroups.value,
  });
};
</script>

<style lang="less">
.reserve {
  .container();
  display: grid;
  gap: 65px 11%;
  grid-template-columns: 405px 1fr;
  grid-template-areas:
    "checks scheme"
    "order legend";
  width: 100%;

  @media @bw1340 {
    grid-template-columns: 340px 1fr;
    gap: 65px 6.5%;
  }
  @media @bw1020 {
    gap: 60px;
    grid-template-columns: 1fr 390px;
    grid-template-areas:
      "scheme scheme"
      "checks legend"
      "checks order";
  }
  @media @bw768 {
    grid-template-columns: 100%;
    grid-template-areas:
      "scheme"
      "legend"
      "checks"
      "order";
  }

  &__checks {
    grid-area: checks;
    width: fit-content;
  }

  &__checks-title {
    margin: 0 0 25px;
    font-size: 18px;
    font-weight: 700;
    line-height: 25px;
    @media @bw768 {
      font-size: 16px;
    }
  }

  &__checks-list {
    display: flex;
    flex-direction: column;
    gap: 10px;
  }

  &__check {
    display: flex;
    align-items: flex-start;
    gap: 8px;
    font-size: 14px;
    line-height: 19px;
    cursor: pointer;
  }

  &__scheme {
    grid-area: scheme;
  }

  &__order {
    grid-area: order;
  }

  &__tickets {
    margin-bottom: 30px;
  }

  &__tickets-title {
    margin: 0 0 20px;
    font-size: 18px;
    font-weight: 700;
    line-height: 1.388;
    @media @bw768 {
      font-size: 16px;
    }
  }

  &__ticket {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    margin-bottom: 15px;
    font-size: 16px;
    font-weight: 400;
    line-height: 1.375;
    @media @bw768 {
      font-size: 14px;
    }

    &-price {
      font-size: 18px;
      font-weight: 600;
      line-height: 1.388;
      @media @bw768 {
        font-size: 16px;
      }
    }

    &:last-child {
      margin-bottom: 0;
    }
  }

  &__total {
    display: flex;
    max-width: 405px;
    width: 100%;
    gap: 33px;
    margin-bottom: 55px;
    @media @bw768 {
      margin-left: auto;
      margin-right: auto;
    }
  }

  &__total-label,
  &__total-value {
    width: 50%;
    font-size: 20px;
    font-weight: 600;
    line-height: 1.35;
    @media @bw768 {
      font-size: 18px;
    }
  }

  &__total-label {
    text-align: right;
  }
  &__total-value {
    text-align: left;
  }

  &__submit {
    display: flex;
    justify-content: center;
    align-items: center;
    width: 100%;
    max-width: 405px;
    min-height: 52px;
    border: none;
    background-color: @red;
    color: @white;
    font-size: 16px;
    font-weight: 600;
    cursor: pointer;
    transition: background-color 0.2s;

    &:hover {
      background-color: @red_dark;
    }
    @media @bw768 {
      margin-left: auto;
      margin-right: auto;
      font-size: 14px;
    }
  }

  &__legend {
    grid-area: legend;
    display: flex;
    flex-direction: column;
    gap: 48px;
    align-items: flex-end;
    margin-left: auto;
    @media @bw768 {
      align-items: flex-start;
      margin-left: 0;
    }
  }

  &__price,
  &__note {
    width: fit-content;
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    @media @bw768 {
      align-items: flex-start;
    }
  }

  &__price-title,
  &__note-title {
    font-size: 18px;
    font-weight: 700;
    margin: 0 0 20px 0;
    @media @bw768 {
      font-size: 16px;
    }
  }

  &__price-item {
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 14px;
    font-weight: 400;
    margin-bottom: 15px;
    width: fit-content;

    &:last-child {
      margin-bottom: 0;
    }

    &::before {
      content: "";
      display: inline-block;
      width: 24px;
      height: 24px;
      flex-shrink: 0;
    }

    &--red::before {
      background: @red;
    }
    &--black::before {
      background: @black;
    }
  }

  &__scene {
    display: flex;
    justify-content: center;
  }

  &__map {
    width: 100%;
    overflow: hidden;
  }
}

.reserve__check--red {
  .check__mark {
    border-color: @red;
  }
  .check__input:checked + .check__mark {
    background-color: @red;
    border-color: @red;
  }
}

.reserve__check--black {
  .check__mark {
    border-color: @black;
  }
  .check__input:checked + .check__mark {
    background-color: @black;
    border-color: @black;
  }
}

.reserve__check--reserved {
  opacity: 0.5;
  cursor: not-allowed;
}
.legend {
  display: flex;
  flex-direction: column;
  gap: 10px;
  align-items: flex-end;
  list-style: none;
  margin: 0;
  padding: 0;

  @media @bw768 {
    align-items: flex-start;
  }

  &__item {
    display: flex;
    align-items: center;
    gap: 10px;
    font-size: 14px;
    font-weight: 400;
    width: fit-content;

    @media @bw768 {
      align-items: center;
    }
  }

  &__icon-wrap {
    width: 36px;
    height: 24px;
    flex-shrink: 0;
    position: relative;
  }

  &__icon {
    position: absolute;
    left: 0;
    top: 0;
    width: 24px;
    height: 24px;
    border-radius: 50%;
  }

  &__icon-inner {
    position: absolute;
    left: 12px;
    top: 0;
    width: 24px;
    height: 24px;
    border-radius: 50%;
    border: 1.5px solid @red;
    background: transparent;
  }

  &__item--available &__icon {
    border: 1.5px solid @black;
    background: transparent;
  }

  &__item--reserved &__icon {
    background-color: @gray_dark;
  }
}
</style>
