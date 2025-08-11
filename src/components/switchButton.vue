<script lang="ts" setup>
import { ref } from 'vue'


const props = defineProps({
    size: {
        type: Number,
        default: 30
    },
    disabled: {
        type: Boolean,
        default: false
    }
})

const active = defineModel('active', {
    type: Boolean,
    default: false
})

function handleClick() {
    if (!props.disabled) {
        active.value = !active.value
    }
}

</script>


<template>
    <button role="switch" :aria-selected="active"
        :class="['switch-button', { 'active': active, 'disabled': props.disabled }]"
        :style="{ width: `${props.size}px`, padding: `${props.size * 0.05}px` }" @click="handleClick">
        <div class="circle"></div>
    </button>
</template>


<style lang="scss" scoped>
.switch-button {
    all: unset;
    box-sizing: border-box;
    display: block;
    aspect-ratio: 2 / 1;
    background-color: rgb(201, 205, 212);
    border-radius: 50% / 100%;
    cursor: pointer;
    transition: background-color 0.3s ease-in-out;

    .circle {
        position: relative;
        left: 0;
        background-color: var(--BackgroundColor);
        border-radius: 100%;
        height: 100%;
        aspect-ratio: 1 / 1;
        transition: all 0.3s ease-in-out;
    }
}

.switch-button.disabled {
    cursor: not-allowed;
    background-color: var(--ButtonDisabledFontColor);

}

.switch-button.active {
    background-color: var(--ButtonHoverFontColor);

    .circle {
        left: 100%;
        transform: translateX(-100%);
    }
}
</style>