<script setup lang="ts">
import { ref, provide, computed, onMounted } from 'vue'
import { getDataModelInstance } from '@/model/data'
import homePage from '@/pages/home/page.vue'
import settingPage from '@/pages/settings/page.vue'
import { test, useTest } from '@/utils/test'
import { getStyleModelInstance } from './model/style'
import '@icon-park/vue-next/styles/index.css';

const dataModel = getDataModelInstance()
const styleModel = getStyleModelInstance()

const currentTab = ref(-1)
provide('currentTab', computed({
    get() {
        return currentTab.value
    },
    set(value) {
        if (value >= 0 && value < dataModel.getTagLen()) {
            currentTab.value = value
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
    document.body.style = styleModel.stylesheet.value
}

const theme = ref('default')
useTest('切换主题', () => {
    if (theme.value === 'default') {
        theme.value = 'dark'
    } else {
        theme.value = 'default'
    }
    styleModel.toggleTheme(theme.value)
    document.documentElement.style = styleModel.stylesheet.value
})
onMounted(async () => {
    await test()
    document.documentElement.style = styleModel.stylesheet.value
})

import inputNumber from '@/components/inputNumber.vue'
</script>

<template>
    <div class="test-container">
        <inputNumber :size="100" :min="0" :max="100" :step="10" />
    </div>
    <div id="window" class="center window" @contextmenu.prevent>
        <header>
            <span @wheel="changeHeight" @click="() => {if (currentTab === -1) {currentTab = 0} else {currentTab = -1}}">𝑻-𝑷𝒂𝒔𝒕𝒆</span>
        </header>
        <homePage v-show="currentTab >= 0" />
        <settingPage v-show="currentTab === -1" />
    </div>
</template>

<style lang="scss" scoped>
.test-container {
    position: absolute;
    width: 300px;
    height: 600px;
    padding: 20px;
    top: 50px;
    left: 50px;
    outline: 1px dashed black;
}

.window {
    padding: 10px 0;
    width: var(--AppWidth);
    height: var(--AppHeight);
    border-radius: var(--BorderRadius);
    background-color: var(--AppBackgroundColor);
    box-shadow: 0 0 7px rgba(0, 0, 0, 0.5);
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

<style>
@import './assets/main.css';
</style>
