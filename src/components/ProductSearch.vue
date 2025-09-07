<script setup>
import { ref, watchEffect } from 'vue';
import { useRoute, useRouter } from 'vue-router';

const products = ref([]);
const route = useRoute();
const router = useRouter();
// const search = ref(route.query.product || '');
const {product} = defineProps(['product'])
const search = ref(product || '');

watchEffect(async () => {
    router.replace({query:  {product: search.value}})
    const res = await fetch('/api/products/products.json');
    const datum = await res.json();
    // console.log(datum);
    
    const dataFiltered = datum.filter(data => {
        // console.log(data.name);
        // console.log(data.name.includes(search));
        
        return data.name.toLowerCase().includes(search.value)
    })
    console.log(dataFiltered);
    
    products.value = dataFiltered;
});
</script>

<template>
    <h1>Products</h1>
    <form>
        <input type="text" v-model="search" placeholder="search product">
    </form>
    <table>
        <thead>
            <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Price</th>
            </tr>
        </thead>
        <tbody>
            <tr v-for="product in products" :key="product.id">
                <td>{{ product.id }}</td>
                <td>{{ product.name }}</td>
                <td>{{ product.price }}</td>
            </tr>
        </tbody>
    </table>
</template>