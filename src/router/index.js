import AppLayout from "@/layout/AppLayout.vue";
import { createRouter, createWebHistory } from "vue-router";

const router = createRouter({
    history: createWebHistory(),
    routes: [
        {
            path: "/",
            component: AppLayout,
            children: [
                {
                    path: "/",
                    name: "dashboard",
                    component: () => import("@/views/Dashboard.vue")
                },
                {
                    path: "/empty",
                    name: "empty",
                    component: () => import("@/views/Empty.vue")
                },
                {
                    path: "/crud",
                    name: "crud",
                    component: () => import("@/views/Crud.vue")
                }
            ]
        },
        {
            path: "/landing",
            name: "landing",
            component: () => import("@/views/Landing.vue")
        },
        {
            path: "/notfound",
            name: "notfound",
            component: () => import("@/views/NotFound.vue")
        },

        {
            path: "/login",
            name: "login",
            component: () => import("@/views/Login.vue")
        },
        {
            path: "/access",
            name: "accessDenied",
            component: () => import("@/views/Access.vue")
        },
        {
            path: "/error",
            name: "error",
            component: () => import("@/views/Error.vue")
        }
    ]
});

export default router;
