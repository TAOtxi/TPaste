<script lang="ts" setup>
import { ref } from 'vue'

const props = defineProps({
    disabled: {
        type: Boolean,
        default: false
    },
    size: {
        type: Number,
        default: 16
    },
    round: {
        type: Number,
        default: 4
    },
    buttonStyle: {
        type: String,
        default: 'plain'
    }
})

function handleClick(e: MouseEvent) {
    if (!props.disabled) {
        e.stopPropagation()
    }
}
</script>



<template>
    <button :class="['click-button', buttonStyle]" @click="handleClick"
        :style="{ fontSize: `${props.size}px`, borderRadius: `${props.round}px` }">
        <span>
            <slot></slot>
        </span>
    </button>
</template>

<style lang="scss" scoped>
.click-button {
    width: fit-content;
    height: fit-content;
    padding: 0.3em 0.5em;
    box-sizing: border-box;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;

    span {
        text-wrap: nowrap;
    }
}

.plain {
    background-color: var(--BackgroundColor);
    outline: 1px solid var(--BorderColor);
    color: var(--ButtonFontColor);

    &:hover {
        color: var(--ButtonHoverFontColor);
        background-color: var(--ButtonHoverBackgroundColor);
    }
}

.primary {
    background-color: var(--ButtonPrimaryBackgroundColor);
    color: var(--ButtonPrimaryFontColor);

    &:hover {
        background-color: var(--ButtonPrimaryHoverBackgroundColor);
    }
}

.disabled {
    opacity: 0.5;
    cursor: default;
}
</style>
