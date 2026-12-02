<!-- components/TheMap.client.vue -->
<template>
  <ol-map class="the-map">
    <ol-view
      :enable-rotation="false"
      :center="center"
      :zoom="zoom"
      :projection="projection"
    />

    <ol-tile-layer class-name="grayscale-layer">
      <ol-source-osm />
    </ol-tile-layer>

    <ol-vector-layer>
      <ol-source-vector :projection="projection">
        <ol-feature>
          <ol-geom-point :coordinates="center" />
          <ol-style>
            <ol-style-icon src="/icons/logo-marker.svg" :size="[80, 58]" />
          </ol-style>
        </ol-feature>
      </ol-source-vector>
    </ol-vector-layer>

    <ol-interaction-mouse-wheel-zoom :condition="shiftKeyOnly" />
  </ol-map>
</template>

<script setup>
import { fromLonLat } from "ol/proj";
import { shiftKeyOnly } from "ol/events/condition";

const projection = ref("EPSG:3857");
const zoom = ref(15);
const center = ref(fromLonLat([84.972386, 56.459641]));
</script>

<style lang="less" scoped>


.the-map {
  width: 100%;
  height: 100%;
  overflow: hidden;
  cursor: grab;

  &:active {
    cursor: grabbing;
  }

  :deep(.grayscale-layer) {
    filter: grayscale(100%);
  }

  :deep(.ol-zoom) {
    top: auto;
    left: auto;
    right: 20px;
    bottom: 30px;
  }

  :deep(.ol-control button) {
    width: 30px;
    height: 30px;
    border: 1px solid @red;
    background-color: @red;
    color: @white;
    cursor: pointer;
    outline: none;
    &:hover {
      outline: none;
    }
  }
}
</style>