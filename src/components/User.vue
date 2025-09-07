<script setup>
</script>

<template>
    <header><h1>User.vue</h1></header>
    <ul>
        <li><RouterLink :to="{name: 'user-profile'}">Profile</RouterLink></li>
        <li><RouterLink :to="{name: 'user-order'}">Order</RouterLink></li>
        <li><RouterLink :to="{name: 'user-wishlist'}">Wishlist</RouterLink></li>
    </ul>
    <RouterView v-slot="{Component}">
        <component :is="Component" :request-id="$route.query.requestId"/>
        <!-- kalau ada  yang mau dikirim misalnya -->
    </RouterView>
    <RouterView name="footer"/>
    
</template>
<style>
header {
    color: red;
}
.router-link-exact-active {
    color: magenta;
    font-weight: bold;
}
</style>