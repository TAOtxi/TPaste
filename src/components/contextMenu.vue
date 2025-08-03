<script setup lang="ts">
import { ref, onMounted, inject, computed } from 'vue'
import { MenuItem } from '@/model/menu'
import type { MenuItemInterface } from '@/model/menu'

const props = defineProps({
    menuWidth: {
        type: String,
        default: 'auto'
    },
    data: {
        type: [Array<Array<MenuItemInterface>>, Array<MenuItemInterface>, Array<Array<MenuItem>>, null],
        default: []
    },
    index: {
        type: Number,
        default: -1
    }
})

const active = defineModel('active', {
    type: Boolean,
    default: false,
    required: true
})

const menu = computed(() => {
    return MenuItem.buildData(props.data)
})

function handleClick(e: MouseEvent, item: MenuItem) {
    if (item.disabled || item.isSubMenu) {
        return
    }
    item.handler?.(props.index)
    active.value = false
}

const subMenuStatus = ref({
    x: 0,
    y: 0,
    active: false
})

function handleMouseEnter(e: MouseEvent, item: MenuItem) {
    if (item.disabled || !item.isSubMenu) {
        return
    }
    const element = e.target as HTMLElement
    subMenuStatus.value.x = element.offsetWidth - 5
    subMenuStatus.value.y = element.offsetTop - 5
}

onMounted(() => {
})

</script>

<template>
    <ul class="menu" :style="{ width: props.menuWidth }" @click.stop>
        <div class="block" v-for="block in menu">
            <li :class="['menuItem', { 'disabled': item.disabled }]" v-for="item in block"
                @click="handleClick($event, item)" @mouseenter="handleMouseEnter($event, item)">
                <img class="leftIcon" :src="item.leftIcon">
                <span class="text">{{ item.name }}</span>
                <img class="rightIcon" v-show="item.beSelected || item.isSubMenu" :src="item.rightIcon" />
                <context-menu class="subMenu" v-if="item.isSubMenu" :data="item.subMenu" :index="props.index" v-model:active="active"
                    :style="{ top: `${subMenuStatus.y}px`, left: `${subMenuStatus.x}px` }"></context-menu>
            </li>
        </div>
    </ul>
</template>

<style lang="scss" scoped>
ul.menu {
    position: fixed;
    z-index: 999;
    min-width: 150px;
    top: 0;
    opacity: 0;
    left: 100%;
    pointer-events: none;
    background-color: var(--MenuBackgroundColor);
    visibility: hidden;
    display: flex;
    cursor: default;
    flex-direction: column;
    padding: 5px 0;
    border-radius: var(--BorderRadius);
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);

    .block {
        width: 100%;
        display: flex;
        flex-direction: column;

        &:not(:last-child):after {
            content: '';
            width: 100%;
            height: 1px;
            margin: 6px 0;
            background-color: var(--MenuDivideBackgroundColor);
        }

        li.menuItem {
            width: 100%;
            height: 30px;
            display: flex;
            flex-direction: row;
            column-gap: 10px;
            align-items: center;
            justify-content: flex-start;
            padding: 0 15px;
            cursor: pointer;
            font-size: var(--ContentItemFontSize);
            color: var(--ContentItemFontColor);

            img.leftIcon,
            img.rightIcon {
                height: 15px;
            }

            span.text {
                width: 70%;
                text-overflow: ellipsis;
                overflow: hidden;
                text-wrap: nowrap;
            }

            &.disabled {
                // color: #B0B0B0;
                cursor: default;
                opacity: 0.5;
                // filter: brightness(0) invert(69%) sepia(0%) saturate(0%) hue-rotate(0deg);
            }

            &:hover:not(.disabled) {
                background-color: var(--MenuHoverBackgroundColor);

                &>.subMenu {
                    visibility: visible;
                    opacity: 1;
                    transform: translateX(0);
                    pointer-events: auto;
                }
            }

            .subMenu {
                transition: all 0.12s ease;
                transform-origin: top left;
                transform: translateX(-10px);
            }
        }
    }
}
</style>