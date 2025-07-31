<script setup lang="ts">
import { ref, onMounted, inject, computed } from 'vue'
import { Right } from '@icon-park/vue-next'
import { MenuItem, type MenuItemInterface, isMenuItemArray } from '@/common/model'

const commonStyle = inject('commonStyle') as {
    borderRadius: string
}

const props = defineProps({
    menuWidth: {
        type: String,
        default: '150px'
    },
    data: {
        type: [Array<Array<MenuItemInterface>>, Array<MenuItemInterface>],
        default: () => []
    }
})

const active = defineModel('active', {
    type: Boolean,
    default: false
})

const menu = computed(() => {
    if (isMenuItemArray(props.data)) {
        return [props.data.map(item => new MenuItem(item))]
    }
    return props.data.map(block =>
        block.map(item => new MenuItem(item))
    )
})

function handleClick(e: MouseEvent, item: MenuItem) {
    if (item.disabled || item.isSubMenu) {
        e.stopPropagation()
        return
    }
    item.handler?.()
    active.value = false
}

const pos = ref({
    x: 0,
    y: 0
})

function handleMouseEnter(e: MouseEvent, item: MenuItem) {
    if (item.disabled || !item.isSubMenu) {
        return
    }
    const element = e.target as HTMLElement
    pos.value.x = element.offsetWidth - 5
    pos.value.y = element.offsetTop
}

onMounted(() => {
    //console.log(menu.value)
})

</script>

<template>
    <ul :class="['contextMenu', { 'active': active }]" :style="{ width: props.menuWidth, ...commonStyle }" @click.stop>
        <div class="block" v-for="block in menu">
            <li v-for="item in block" @click="handleClick($event, item)" @mouseenter="handleMouseEnter($event, item)"
                :class="{ disabled: item.disabled }">
                <img class="icon" :src="item.icon">
                <span class="text">{{ item.name }}</span>
                <right class="c-center" theme="outline" :size="17" fill="#333" v-show="item.isSubMenu" />

                <ul class="subMenu" v-show="item.isSubMenu && !item.disabled"
                    :style="{ width: props.menuWidth, ...commonStyle, top: `${pos.y}px`, left: `${pos.x}px` }">
                    <div class="block" v-for="subBlock in item.subMenu">
                        <li v-for="subItem in subBlock" @click="handleClick($event, subItem)"
                            :class="{ disabled: subItem.disabled }">
                            <img class="icon" :src="subItem.icon">
                            <span class="text">{{ subItem.name }}</span>
                        </li>
                    </div>
                </ul>

            </li>
        </div>
    </ul>
</template>

<style lang="scss" scoped>
ul {
    position: fixed;
    z-index: 999;
    pointer-events: none;
    background-color: #FDFCFC;
    visibility: hidden;
    display: flex;
    flex-direction: column;
    padding: 5px 0;
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);

    .block {
        width: 100%;
        display: flex;
        flex-direction: column;
        cursor: default;

        &:not(:last-child):after {
            content: '';
            width: 100%;
            height: 1px;
            margin: 6px 0;
            background-color: #EEEEEE;
        }

        li {
            width: 100%;
            height: 30px;
            display: flex;
            flex-direction: row;
            column-gap: 10px;
            align-items: center;
            justify-content: flex-start;
            padding: 0 15px;
            cursor: pointer;
            font-size: 13px;

            img.icon {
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
                background-color: #F0F0F0;

                .subMenu {
                    visibility: visible;
                    opacity: 1;
                    transform: translateX(0);
                    pointer-events: auto;
                }
            }

            .subMenu {
                position: fixed;
                top: 0;
                opacity: 0;
                left: 100%;
                transition: all 0.12s ease;
                transform-origin: top left;
                transform: translateX(-10px);
            }
        }
    }
}

.contextMenu {
    opacity: 0;
    transition: transform 0.12s ease, opacity 0.12s ease, visibility 0.12s ease;
    transform-origin: top left;
    transform: scale(0.9);

    &.active {
        visibility: visible;
        opacity: 1;
        transform: scale(1);
        pointer-events: auto;
    }
}
</style>