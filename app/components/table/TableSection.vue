<template>
  <section class="events__services">
    <h2 class="events__section-title section-title section-title--sub">
      Дополнительные услуги
    </h2>

    <p class="events__section-description">
      Перед запуском проекта мы подготавливаем подробную смету и согласуем её с
      клиентом. Убедившись, что все пожелания учтены и мы можем приступать к
      реализации проекта, начинается сложная, но интересная работа, результатом
      которой будет проведение вашего мероприятия на высшем уровне.
    </p>
    <table class="table">
      <thead class="table__head">
        <tr class="table__head-tr">
          <th class="table__head-th"></th>
          <th class="table__head-th">Тариф <br />«Light»</th>
          <th class="table__head-th">Тариф <br />«Promo»</th>
          <th class="table__head-th">Тариф <br />«All stars»</th>
        </tr>
      </thead>

      <tbody class="table__body">
        <tr class="table__body-tr">
          <th class="table__body-th">Стоимость за час</th>
          <td class="table__body-td">1 000 ₽</td>
          <td class="table__body-td">3 000 ₽</td>
          <td class="table__body-td">от 6 000 ₽</td>
        </tr>

        <tr class="table__body-tr">
          <th class="table__body-th">Ведущий мероприятия</th>
          <td class="table__body-td"></td>
          <td class="table__body-td">
            <span class="table__ok"></span>
          </td>
          <td class="table__body-td">
            <span class="table__ok"></span>
          </td>
        </tr>

        <tr class="table__body-tr">
          <th class="table__body-th">Фотосъемка</th>
          <td class="table__body-td">
            <span class="table__ok"></span>
          </td>
          <td class="table__body-td">
            <span class="table__ok"></span>
          </td>
          <td class="table__body-td">
            <span class="table__ok"></span>
          </td>
        </tr>

        <tr class="table__body-tr">
          <th class="table__body-th">Видеосъемка</th>
          <td class="table__body-td"></td>
          <td class="table__body-td"></td>
          <td class="table__body-td">
            <span class="table__ok"></span>
          </td>
        </tr>

        <tr class="table__body-tr">
          <th class="table__body-th">Организация питания</th>
          <td class="table__body-td"></td>
          <td class="table__body-td">
            <span class="table__ok"></span>
          </td>
          <td class="table__body-td">
            <span class="table__ok"></span>
          </td>
        </tr>

        <tr class="table__body-tr">
          <th class="table__body-th">Декор</th>
          <td class="table__body-td"></td>
          <td class="table__body-td"></td>
          <td class="table__body-td">
            <span class="table__ok"></span>
          </td>
        </tr>

        <tr class="table__body-tr">
          <th class="table__body-th">Звуковое сопровождение</th>
          <td class="table__body-td"></td>
          <td class="table__body-td">
            <span class="table__ok"></span>
          </td>
          <td class="table__body-td">
            <span class="table__ok"></span>
          </td>
        </tr>

        <tr class="table__body-tr">
          <th class="table__body-th">Дополнительное освещение</th>
          <td class="table__body-td"></td>
          <td class="table__body-td"></td>
          <td class="table__body-td">
            <span class="table__ok"></span>
          </td>
        </tr>

        <tr class="table__body-tr">
          <th class="table__body-th">Клининг</th>
          <td class="table__body-td"></td>
          <td class="table__body-td"></td>
          <td class="table__body-td">
            <span class="table__ok"></span>
          </td>
        </tr>
      </tbody>

      <tfoot class="table__footer">
        <tr class="table__footer-tr">
          <th class="table__footer-th"></th>
          <th class="table__footer-th">Тариф <br />«Light»</th>
          <th class="table__footer-th">Тариф <br />«Promo»</th>
          <th class="table__footer-th">Тариф <br />«All stars»</th>
        </tr>
      </tfoot>
    </table>
  </section>
</template>

<style lang="less">
.table {
  .container();
  width: 100%;
  border-collapse: collapse;
  color: @black;
  text-align: center;
  @media @bw768 {
    display: block;
  }
  &__head,
  &__body,
  &__footer {
    @media @bw768 {
      display: block;
      margin: 0 -20px;
    }
  }

  &__head-tr {
    @media @bw768 {
      display: flex;
    }
  }

  &__head-th,
  &__footer-th {
    @media @bw768 {
      box-sizing: border-box;
      display: flex;
      justify-content: center;
      align-items: center;
      text-transform: uppercase;
      height: auto;
      width: 33.333%;
      padding: 15px 5px;
    }
    br {
      display: none;
      @media @bw768 {
        display: block;
      }
    }

    &:first-child {
      @media @bw768 {
        display: none;
      }
    }
    &:nth-child(2) {
      @media @bw768 {
        padding-left: 15px;
      }
    }
    &:last-child {
      @media @bw768 {
        padding-right: 15px;
      }
      @media @bw450 {
        padding-right: 7px;
      }
    }
  }

  &__head-th {
    height: 85px;
    text-transform: uppercase;
    font-weight: 600;
    font-size: 18px;
    line-height: 1.388;
    border-right: 1px solid @gray_dark;
    @media @bw1020 {
      font-size: 14px;
    }
    @media @bw768 {
      font-weight: 600;
    }
    &:last-child {
      border-right: none;
    }
  }
  &__body-tr {
    @media @bw768 {
      display: flex;
      flex-wrap: wrap;
      &:last-child {
        border-bottom: 1px solid @gray_dark;
      }
    }
    &:nth-child(2n-1) {
      background-color: fade(@black, 5%);
      @media @bw768 {
        background-color: transparent;
      }
    }
  }

  &__body-th,
  &__body-td {
    box-sizing: border-box;
    height: 50px;
  }
  &__body-th {
    padding: 13px 15px 12px 0;
    border-top: 1px solid @gray_dark;
    border-bottom: 1px solid @gray_dark;
    font-weight: 400;
    font-size: 18px;
    line-height: 1.388;
    text-align: left;
    @media @bw768 {
      padding: 13px 15px;

      display: flex;
      justify-content: center;
      align-items: center;
      width: 100%;
      text-align: center;
      font-weight: 600;
      line-height: 1.375;
      font-size: 14px;
    }
  }
  &__body-td {
    padding: 13px 10px 12px;
    border: 1px solid @gray_dark;
    font-weight: 600;
    font-size: 16px;
    line-height: 1.375;
    @media @bw768 {
      box-sizing: border-box;
      display: flex;
      justify-content: center;
      align-items: center;
      width: 33.333%;
      border: none;
      border-right: 1px solid @gray_dark;
    }
    &:nth-child(2) {
      @media @bw768 {
        padding-left: 20px;
      }
    }
    &:last-child {
      border-right: none;
      @media @bw768 {
        padding-right: 20px;
      }
    }
  }
  &__footer-tr {
    @media @bw768 {
      display: flex;
    }
  }
  &__footer-th {
    height: 60px;
    font-size: 0;
    border-right: 1px solid @gray_dark;
    &:last-child {
      border-right: none;
    }

    @media @bw768 {
      font-weight: 300;
      font-size: 14px;
    }
  }

  &__ok {
    display: block;
    position: relative;
    margin: auto;
    width: 26px;
    height: 26px;
    border-radius: 50%;
    background-color: @black;
    &::after {
      content: "";
      position: absolute;
      left: 9px;
      top: 4px;
      width: 6px;
      height: 12px;
      border-bottom: 2px solid @white;
      border-right: 2px solid @white;
      transform: rotate(45deg);
    }
  }
}
</style>
