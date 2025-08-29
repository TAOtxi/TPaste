<script setup lang="ts">
import { ref, onMounted, inject, computed, useTemplateRef } from 'vue'
import type { Ref } from 'vue'
import { MenuItem, type IReturnItem } from '@/model/menu'
import type { MenuItemInterface } from '@/model/menu'

const props = defineProps({
    data: {
        type: [Array<Array<IReturnItem>>, null],

        default: null
    },
    itemIndex: {
        type: Number,
        default: -1
    },
    pos: {
        type: Object,
        required: true
    }
})

const topActive = defineModel('topActive', {
    type: Boolean,
    default: false,
    required: true
})


function handleClick(e: MouseEvent, item: MenuItem) {
    if (item.disabled || item.hasSubMenu) {
        return
    }
    item.action?.(props.itemIndex)
    topActive.value = false
}

const subMenuActive = ref(false)
// const subMenuPos = ref({ ...props.pos.value })
const subMenuPos = ref({
    left: -1,
    right: -1,
    top: -1,
    bottom: -1,
    offsetX: props.pos.offsetX,
    offsetY: props.pos.offsetY,
    leftBound: props.pos.leftBound,
    rightBound: props.pos.rightBound,
    topBound: props.pos.topBound,
    bottomBound: props.pos.bottomBound
})

function handleMouseEnter(e: MouseEvent, item: MenuItem) {
    if (item.disabled || !item.hasSubMenu) {
        return
    }
    const element = e.target as HTMLElement
    subMenuActive.value = true

    if (!menuRef.value) return
    const rect = menuRef.value.getBoundingClientRect()
    subMenuPos.value.left = rect.left + element.offsetWidth - 5
    subMenuPos.value.right = rect.left + 5
    subMenuPos.value.top = rect.top + element.offsetTop - 5
    subMenuPos.value.bottom = rect.top + 5
}

function handleMove(e: MouseEvent) {
    const target = e.currentTarget as HTMLElement
    const y = (e.clientY - target.offsetTop) / target.offsetHeight * target.scrollHeight - 50
    target.scrollTo({
        top: y,
        left: 0,
    })
}


const pos = { x: props.pos.left, y: props.pos.top }
const menuRef = useTemplateRef('menuRef')
onMounted(() => {
    if (!menuRef.value) return
    const width = menuRef.value.offsetWidth
    const height = menuRef.value.offsetHeight

    if (pos.x + width > props.pos.rightBound && props.pos.right - width >= props.pos.leftBound) {
        pos.x = props.pos.right - width
    }
    if (pos.y + height > props.pos.bottomBound) {
        if (menuRef.value.classList.contains('topMenu')) {
            if (pos.y - height >= props.pos.topBound) {
                pos.y = props.pos.bottom - height
            }
        }
        else if (height <= props.pos.bottomBound - props.pos.topBound + 10) {
            pos.y = props.pos.bottomBound - height - 10
        }
        else {
            pos.y = props.pos.topBound
        }
    }

    menuRef.value.style.left = `${pos.x + props.pos.offsetX}px`
    menuRef.value.style.top = `${pos.y + props.pos.offsetY}px`
})
</script>

<template>
    <ul ref="menuRef" class="menu" @click.stop @mousemove="handleMove" @wheel.stop>
        <div class="block" v-for="block in props.data">
            <li :class="['menuItem', { 'disabled': item.menu.disabled }]" v-for="item in block"
                @click="handleClick($event, item.menu)" @mouseenter="handleMouseEnter($event, item.menu)"
                @mouseleave="subMenuActive = false">
                <div class="label">
                    <component :is="item.menu.leftIcon" class="leftIcon" :size="15" />
                    <span class="text">{{ item.menu.text }}</span>
                </div>
                <component :is="item.menu.rightIcon" class="rightIcon" :size="15"
                    v-show="item.menu.beSelected || item.subMenu" />
                <Transition name="menu-animation">
                    <context-menu class="subMenu" v-if="subMenuActive && item.subMenu" :data="item.subMenu"
                        :itemIndex="props.itemIndex" v-model:topActive="topActive" :pos="subMenuPos">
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
    max-height: 80vh;
    overflow: auto;
    scrollbar-width: none;
    top: 0;
    left: 100%;
    background-color: var(--MenuBackgroundColor);
    outline: 1px solid var(--BorderColor);
    display: flex;
    cursor: default;
    flex-direction: column;
    padding: 5px 0;
    border-radius: var(--BorderRadius);
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
    color: black;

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
            justify-content: space-between;
            padding: 0 15px;
            cursor: pointer;
            font-size: var(--ContentItemFontSize);

            .label {
                display: flex;
                flex-direction: row;
                column-gap: 10px;
            }

            span.text {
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
    transition: opacity 0.12s ease, transform 0.12s ease;
}

.menu-animation-enter-from,
.menu-animation-leave-to {
    z-index: 0;
    opacity: 0;
    transform: scale(0.9);
}
</style>