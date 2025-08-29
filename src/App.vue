<script setup lang="ts">
import { ref, provide, computed, onMounted } from 'vue'
import homePage from '@/pages/home/page.vue'
import settingPage from '@/pages/settings/page.vue'
import { getDataModelInstance } from '@/model/data'
import { getConfigModelInstance } from '@/model/config'
import { getStyleModelInstance } from './model/style'
import '@icon-park/vue-next/styles/index.css';

const dataModel = getDataModelInstance()
const styleModel = getStyleModelInstance()
const configModel = getConfigModelInstance()

const currentTab = ref(0)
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
    if (currentTab.value < 0) {
        return
    }
    const oldHeight = styleModel.getStyle('ContentItemTextHeight')
    if (oldHeight.value === 'auto') {
        return
    }
    let newValue = parseInt(oldHeight.value) + e.deltaY * 0.05
    if (newValue + 20 < parseInt(styleModel.getStyle('ContentItemMinHeight').value)) {
        newValue = 20
    }
    oldHeight.value = `${newValue}px`
}

onMounted(() => {
    document.documentElement.className = configModel.getConfig('Theme').value
    if (configModel.getConfig('HideTitle').value) {
        const header = document.querySelector('header') as HTMLElement
        header.style.display = 'none'
    }
})
</script>

<template>
    <div id="window" class="center window" data-tauri-drag-region>
        <header>
            <span @wheel="changeHeight"
                @click="() => { if (currentTab === -1) { currentTab = 0 } else { currentTab = -1 } }">𝑻-𝑷𝒂𝒔𝒕𝒆</span>
        </header>
        <homePage v-show="currentTab >= 0" />
        <settingPage v-if="currentTab === -1" />
    </div>
</template>

<style lang="scss" scoped>
.window {
    display: flex;
    flex-direction: column;
    padding: 10px 0;
    width: 100%;
    height: 100%;
    background-color: var(--AppBackgroundColor);
    color: var(--FontColor);
    transition: width 0.3s, height 0.3s, background-color 0.3s;
}

header {
    flex: 0 0 auto;
    height: var(--TitleHeight);
    display: flex;
    justify-content: center;
    align-self: center;

    span {
        font-size: var(--TitleFontSize);
        font-weight: bold;
    }
}

// @media (max-height: 300px) {
//     header {
//         display: none;
//     }
// }
</style>

<style>
@import './assets/main.css';
</style>
