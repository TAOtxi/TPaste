<script lang="ts" setup>
import { ref } from 'vue'

const props = defineProps({
    disabled: {
        type: Boolean,
        default: false
    },
    size: {
        type: Number,
        default: 30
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
        :style="{ height: `${props.size}px`, padding: `0 ${props.size * 0.3}px`, fontSize: `${props.size * 0.45}px`, borderRadius: `${props.round}px` }">
        <span>
            <slot></slot>
        </span>
    </button>
</template>

<style lang="scss" scoped>
.click-button {
    all: unset;
    box-sizing: border-box;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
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
