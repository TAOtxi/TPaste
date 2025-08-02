<script setup lang="ts">
import { ref, provide, computed, onMounted, watch } from 'vue'
import { getDataModelInstance } from '@/model/data'
import homePage from '@/pages/content/page.vue'
import { test } from '@/utils/test'
import { getStyleModelInstance } from './model/style'

const dataModel = getDataModelInstance()
const styleModel = getStyleModelInstance()

const currentIndex = ref(0)
provide('currentIndex', computed({
    get() {
        return currentIndex.value
    },
    set(value) {
        if (value >= 0 && value < dataModel.getTagLen()) {
            currentIndex.value = value
        }
    }
}))

function changeHeight(e: WheelEvent) {
    const oldHeight = styleModel.getStyle('ContentItemTextHeight')
    if (oldHeight === 'auto') {
        return
    }
    let newValue = parseInt(oldHeight) + e.deltaY * 0.05
    if (newValue + 20 < parseInt(styleModel.getStyle('ContentItemMinHeight'))) {
        newValue = 20
    }
    styleModel.setStyle('ContentItemTextHeight', `${newValue}px`)
}

function handleClick() {
    if (theme.value === 'default') {
        theme.value = 'dark'
    } else {
        theme.value = 'default'
    }
    styleModel.toggleTheme(theme.value)
    document.body.style.backgroundColor = styleModel.getStyle('BackgroundColor')
}

const theme = ref('dark')

onMounted(() => {
    test()
    handleClick()
})
</script>

<template>
    <div id="window" class="center window" @contextmenu.prevent :style="styleModel.stylesheet.value">
        <header>
            <span @wheel="changeHeight">𝑻-𝑷𝒂𝒔𝒕𝒆</span>
        </header>
        <homePage />
    </div>
    <button @click="handleClick">切换主题</button>
</template>

<style lang="scss" scoped>
button {
    position: absolute;
    top: 300px;
    left: 200px;
}

.window {
    padding: 10px 0;
    width: var(--AppWidth);
    height: var(--AppHeight);
    border-radius: var(--BorderRadius);
    background-color: var(--AppBackgroundColor);
    box-shadow: 0 0 7px rgba(0, 0, 0, 0.5);
    background-color: var(--AppBackgroundColor);
    color: var(--FontColor);
}

header {
    width: 100%;
    height: var(--TitleHeight);
    display: flex;
    justify-content: center;
    align-self: center;

    span {
        font-size: var(--TitleFontSize);
        font-weight: bold;
    }
}
</style>
