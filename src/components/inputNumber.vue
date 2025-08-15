<script setup lang="ts">
import { ref, useTemplateRef } from 'vue'
import type { Ref } from 'vue'
import { Minus, Plus } from '@icon-park/vue-next';

const props = defineProps({
    size: {
        type: Number,
        default: 16
    },
    min: {
        type: Number,
        default: 0
    },
    max: {
        type: Number,
        default: 100
    },
    step: {
        type: Number,
        default: 1
    },
    name: {
        type: String,
        default: 'inputNumber'
    }
})

const value = defineModel({
    default: 0,
    type: Number
})


const inputRef = useTemplateRef('inputRef')
function handleClick(step: number) {
    if (!inputRef.value) {
        return
    }
    const inputValue = parseInt(inputRef.value.value)
    if (inputValue + step < props.min) {
        inputRef.value.value = props.min.toString()
    } else if (inputValue + step > props.max) {
        inputRef.value.value = props.max.toString()
    } else {
        inputRef.value.value = (inputValue + step).toString()
    }
    value.value = parseInt(inputRef.value.value)
}

function handleWheel(e: WheelEvent) {
    if (e.deltaY > 0) {
        handleClick(-props.step)
    } else {
        handleClick(props.step)
    }
}

</script>

<template>
    <div class="input-container" @wheel.prevent="handleWheel"
        :style="{ fontSize: `${props.size}px` }">
        <div class="icon" @click="handleClick(-props.step)">
            <Minus />
        </div>
        <input type="number" ref="inputRef" :min="props.min" :max="props.max" :step="props.step" :name="props.name"
            :value="value" @change="handleClick(0)" />
        <div class="icon" @click="handleClick(props.step)">
            <Plus />
        </div>
    </div>
</template>


<style lang="scss" scoped>
.input-container {
    width: 5.3em;
    height: 1.6em;
    display: flex;
    flex-direction: row;
    align-items: center;
    overflow: hidden;
    border-radius: 4px;
    outline: 1px solid var(--BorderColor);

    .icon {
        display: flex;
        align-items: center;
        justify-content: center;
        height: 100%;
        aspect-ratio: 1 / 1;
        cursor: pointer;
        fill: var(--ContentItemFontColor);
        background-color: var(--BackgroundColor);
    }

    input {
        all: unset;
        width: 60%;
        height: 100%;
        text-align: center;
        color: var(--ContentItemFontColor);
    }

    input[type="number"]::-webkit-inner-spin-button,
    input[type="number"]::-webkit-outer-spin-button {
        -webkit-appearance: none;
        margin: 0;
    }

    &.disabled {
        opacity: 0.5;
    }

}
</style>
