<script setup>
import {ref, watchEffect} from "vue";
import {useRoute} from "vue-router";

const loaded = ref(false);
const error = ref(false);
const product = ref(null);
const route = useRoute();
const {productId} = defineProps(['productId'])

watchEffect(() => {
  // fetch(`/api/products/${route.params.productId}.json`)
  fetch(`/api/products/${productId}.json`)
    .then(res => res.json())
    .then(data => {
        product.value = data;
        loaded.value = true;
      })
    .catch(err => {
        console.log(`Error fetching product: ${err}`);
        error.value = true;
      })
})
</script>

<template>
  <div v-if="loaded">
<!--    <template v-if="product">-->
      <h1>{{product.id}} - {{product.name}}</h1>
      <p>{{product.desc}}</p>
      <p>Price : {{product.price}}</p>
<!--    </template>-->
  </div>
  <div v-else-if="error">
    <h1>Error Loading product : {{route.params.productId}}</h1>
  </div>
  <div v-else>
    <h1>Loading product : {{route.params.productId}}</h1>
  </div>
</template>

<style scoped>

</style>