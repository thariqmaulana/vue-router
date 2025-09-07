import { createApp } from 'vue'
import App from './components/App.vue'
import {createRouter, createWebHistory} from "vue-router";
import Home from "./components/Home.vue";
// import About from "./components/About.vue";
import ProductDetail from "./components/ProductDetail.vue";
// import NotFound from './components/NotFound.vue';
import ProductSearch from './components/ProductSearch.vue';
import User from './components/User.vue';
import UserProfile from './components/UserProfile.vue';
import UserWishlist from './components/UserWishlist.vue';
import UserOrder from './components/UserOrder.vue';
import UserFooter from './components/UserFooter.vue';
import UserOrderFooter from './components/UserOrderFooter.vue';

const router = createRouter({
    routes: [
        {
            path: '/',
            component: Home,
            props: {
                title: 'Home Page'
            }
        },
        {
            path: '/home',
            redirect: '/'
        },  
        {
            path: '/about',
            component: () => import('./components/About.vue'),//jangan lupa hapus imp diatas
            sensitive: true
        },
        {
            path: '/products/search',
            component: ProductSearch,
            name: 'product-search',
            props: route => ({
                product: route.query.product
            }),
        },
        {
            path: '/products/search/:keyword',
            redirect: route => {
                return {name: 'product-search', query: {product: route.params.keyword}}
            }
        },
        {
            path: '/products/:productId(\\d+)',
            component: ProductDetail,
            sensitive: true,
            props: true //best practice, daripada route.params
        },
        {
            path: '/users',
            component: User,
            children: [
                {
                    path: '',
                    name: 'user',
                    components: {
                        default: UserProfile,
                        footer: UserFooter
                    }
                },
                {
                    path: 'profile',
                    name: 'user-profile',
                    components: {
                        default: UserProfile,
                        footer: UserFooter
                    }
                },
                {
                    path: 'wishlist',
                    name: 'user-wishlist',
                    components: {
                        default: UserWishlist,
                        footer: UserFooter
                    }
                },
                {
                    path: 'order', 
                    name: 'user-order',
                    components: {
                        default: UserOrder,
                        footer: UserOrderFooter 
                    }
                }
            ],
        },
        {
            path: '/:notfound*',
            component: () => import('./components/NotFound.vue'),
            beforeEnter: (to, from, next) => {
                console.log(`Not found : ${to.fullPath}`);
                next();
            }
        }
    ],
    history: createWebHistory(),
})

router.beforeEach((to, from, next) => {
    console.log(`From : ${from.fullPath} to : ${to.fullPath}`)
    next();
});

router.afterEach((to, from) => {
    console.log(`after`)
})

createApp(App).use(router).mount('#app')
