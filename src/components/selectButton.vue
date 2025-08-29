<script setup lang="ts">
import { onMounted, ref, useTemplateRef } from 'vue'
import { Down } from '@icon-park/vue-next'


const props = defineProps({
    size: {
        type: Number,
        default: 16
    },
    options: {
        type: Array<{ text: string, handle: () => void }>,
        default: [{ text: "This is a option", handle: () => { } }]
    },
    value: {
        type: String,
        default: ''
    }
})

const expand = ref(false)

import { useEventListener } from '@/utils/function'
useEventListener(document, 'click', (e) => {
    expand.value = false
})

function handleClick(index: number) {
    if (text.value) {
        text.value.textContent = props.options[index].text
    }
    props.options[index].handle()
}

const text = useTemplateRef('text')
onMounted(() => {
    if (props.value && text.value) {
        text.value.textContent = props.value
    }
    else if (text.value) {
        text.value.textContent = props.options[0]?.text
    }
})

</script>

<template>
    <div :class="['select-button', { 'expand': expand }]" @click.stop="expand = !expand"
        :style="{ fontSize: `${props.size}px` }">
        <span ref="text">
        </span>
        <Down />
        <div class="inner">
            <div class="item" v-for="(item, index) in options" @click="handleClick(index)">
                {{ item.text }}
            </div>
        </div>
    </div>
</template>

<style lang="scss" scoped>
.select-button {
    position: relative;
    background-color: var(--BackgroundColor);
    height: 1.7em;
    padding: 0 0.5em;
    gap: 0.5em;
    border-radius: 0.25em;
    outline: 1px solid var(--BorderColor);
    color: var(--ButtonFontColor);
    display: flex;
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
    cursor: pointer;

    &:hover {
        color: var(--ButtonHoverFontColor);
        background-color: var(--ButtonHoverBackgroundColor);
    }

    &.expand .inner {
        visibility: visible;
        opacity: 1;
        z-index: 5;
        pointer-events: auto;
        transform: translateY(0);
    }

    .inner {
        position: absolute;
        visibility: hidden;
        top: 100%;
        left: 0;
        width: 100%;
        pointer-events: none;
        background-color: var(--BackgroundColor);
        outline: 1px solid var(--BorderColor);
        transition: transform 0.2s ease-in-out, opacity 0.2s ease-in-out, visibility 0.2s ease-in-out;
        transform: translateY(-10px);
        opacity: 0;
        display: flex;
        flex-direction: column;
        border-radius: 4px;

        .item {
            color: var(--ContentItemFontColor);
            background-color: var(--MenuBackgroundColor);
            font-size: 0.8em;
            padding: 0.5em 0;
            text-align: center;
            white-space: nowrap;
            overflow: hidden;
            text-overflow: ellipsis;

            &:hover {
                background-color: var(--MenuHoverBackgroundColor);
            }

        }
    }

}
</style>
