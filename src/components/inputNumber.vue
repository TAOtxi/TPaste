<script setup lang="ts">
import { ref } from 'vue'
import { Minus, Plus } from '@icon-park/vue-next';

const props = defineProps({
    size: {
        type: Number,
        default: 30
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
    type: Number,
    default: 0
})

function handleClick(step: number) {
    if (value.value + step < props.min) {
        value.value = props.min
    } else if (value.value + step > props.max) {
        value.value = props.max
    } else {
        value.value += step
    }
}

</script>

<template>
    <div class="input-container"
        :style="{ width: `${props.size}px`, height: `${props.size * 0.27}px`, fontSize: `${props.size * 0.17}px` }">
        <div class="icon" @click="handleClick(-props.step)">
            <Minus />
        </div>
        <input type="number" :min="props.min" :max="props.max" :step="props.step" v-model="value" :name="props.name"
            @change="handleClick(0)" />
        <div class="icon" @click="handleClick(props.step)">
            <Plus />
        </div>
    </div>
</template>


<style lang="scss" scoped>
.input-container {
    width: auto;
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
