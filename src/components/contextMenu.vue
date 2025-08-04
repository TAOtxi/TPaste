<script setup lang="ts">
import { ref, onMounted, inject, computed } from 'vue'
import type { Ref } from 'vue'
import { MenuItem, buildData } from '@/model/menu'
import type { MenuItemInterface } from '@/model/menu'

const props = defineProps({
    menuWidth: {
        type: String,
        default: 'auto'
    },
    data: {
        type: [Array<Array<Ref<MenuItemInterface>>>, Array<Ref<MenuItemInterface>>,
        Array<Array<MenuItemInterface>>, Array<MenuItemInterface>, null],
        default: null
    },
    itemIndex: {
        type: Number,
        default: -1
    }
})

const topActive = defineModel('topActive', {
    type: Boolean,
    default: false,
    required: true
})

const menu: {
    menu: Ref<MenuItem>,
    subMenu: MenuItemInterface[] | MenuItemInterface[][] | Ref<MenuItemInterface>[] | Ref<MenuItemInterface>[][] | null | undefined
}[][] | null = buildData(props.data)


function handleClick(e: MouseEvent, item: MenuItem) {
    if (item.disabled || item.isSubMenu) {
        return
    }
    item.handler?.(props.itemIndex)
    topActive.value = false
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
    subMenuStatus.value.active = true
}

</script>

<template>
    <ul class="menu" :style="{ width: props.menuWidth }" @click.stop v-if="menu">
        <div class="block" v-for="block in menu">
            <li :class="['menuItem', { 'disabled': item.menu.value.disabled }]" v-for="item in block"
                @click="handleClick($event, item.menu.value)" @mouseenter="handleMouseEnter($event, item.menu.value)"
                @mouseleave="subMenuStatus.active = false">
                <img class="leftIcon" :src="item.menu.value.leftIcon">
                <span class="text">{{ item.menu.value.name }}</span>
                <img class="rightIcon" v-show="item.menu.value.beSelected || item.menu.value.isSubMenu" :src="item.menu.value.rightIcon" />
                <Transition name="menu-animation">
                    <context-menu class="subMenu" v-show="subMenuStatus.active && item.menu.value.isSubMenu" :data="item.subMenu"
                        :itemIndex="props.itemIndex" v-model:topActive="topActive"
                        :style="{ top: `${subMenuStatus.y}px`, left: `${subMenuStatus.x}px` }">
                    </context-menu>
                </Transition>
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
    // opacity: 0;
    left: 100%;
    // pointer-events: none;
    background-color: var(--MenuBackgroundColor);
    // visibility: hidden;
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
                cursor: not-allowed;
                opacity: 0.5;
                // filter: brightness(0) invert(69%) sepia(0%) saturate(0%) hue-rotate(0deg);
            }

            &:hover:not(.disabled) {
                background-color: var(--MenuHoverBackgroundColor);
            }
        }
    }
}

.menu-animation-enter-active,
.menu-animation-leave-active {
    transition: all 0.12s ease;
}

.menu-animation-enter-from,
.menu-animation-leave-to {
    z-index: 0;
    opacity: 0;
    transform: translatex(-10px);
}
</style>