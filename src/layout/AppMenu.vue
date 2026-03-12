<script setup>
import { ref } from "vue";
import AppMenuItem from "./AppMenuItem.vue";

const model = ref([
    {
        label: "Home",
        items: [
            {
                label: "Dashboard",
                icon: "pi pi-fw pi-home",
                to: "/"
            }
        ]
    },
    {
        label: "Pages",
        icon: "pi pi-fw pi-briefcase",
        path: "/pages",
        items: [
            {
                label: "Landing",
                icon: "pi pi-fw pi-globe",
                to: "/landing"
            },
            {
                label: "Login",
                icon: "pi pi-fw pi-sign-in",
                to: "/login"
            },
            {
                label: "Error",
                icon: "pi pi-fw pi-times-circle",
                to: "/error"
            },
            {
                label: "Access Denied",
                icon: "pi pi-fw pi-lock",
                to: "/access"
            },
            {
                label: "Crud",
                icon: "pi pi-fw pi-pencil",
                to: "/crud"
            },
            {
                label: "Not Found",
                icon: "pi pi-fw pi-exclamation-circle",
                to: "/notfound"
            },
            {
                label: "Empty",
                icon: "pi pi-fw pi-circle-off",
                to: "/empty"
            }
        ]
    },
    {
        label: "Reports",
        icon: "pi pi-fw pi-align-left",
        path: "/reports",
        items: [
            {
                label: "Pass",
                icon: "pi pi-fw pi-align-left",
                to: "/pass"
            },
            {
                label: "Not Pass",
                icon: "pi pi-fw pi-align-left",
                to: "/not_pass"
            }
        ]
    }
]);
</script>

<template>
    <ul class="layout-menu">
        <template v-for="(item, i) in model" :key="item">
            <app-menu-item v-if="!item.separator" :item="item" :index="i"></app-menu-item>
            <li v-if="item.separator" class="menu-separator"></li>
        </template>
    </ul>
</template>

<style lang="scss" scoped></style>
