<script setup lang="ts">
import { ref, watch, provide } from 'vue'
import DataApplication from '@/utils/data'
import homePage from '@/pages/content/page.vue'
const dataApplication = new DataApplication()

const commonStyle = ref({
    borderRadius: '8px',
    fontSize: '15px',
})
provide('commonStyle', commonStyle)
const mainWindowStyle = ref({
    borderRadius: commonStyle.value.borderRadius,
    width: '357px',
    height: '500px',
    backgroundColor: '#F1F1F1',
})
const homePageStyle = ref({
    borderRadius: commonStyle.value.borderRadius,
    fontSize: '13px',
    padding: '10px',
    minHeight: '40px',
    maxHeight: '40px',
})

const currentIndex = ref(0)

function changeHeight(e: WheelEvent) {
    homePageStyle.value.maxHeight = `${parseInt(homePageStyle.value.maxHeight) + e.deltaY * 0.05}px`
    if (parseInt(homePageStyle.value.maxHeight) < parseInt(homePageStyle.value.minHeight)) {
        homePageStyle.value.maxHeight = homePageStyle.value.minHeight
    }
}

watch(currentIndex, (newValue: number, oldValue: number) => {
    if (newValue === oldValue) {
        return
    }
    if (newValue < 0) {
        currentIndex.value = 0
        return
    }
    if (newValue > dataApplication.data.length - 1) {
        currentIndex.value = dataApplication.data.length - 1
        return
    }
    currentIndex.value = newValue
})
</script>

<template>
    <div id="window" class="center window" :style="mainWindowStyle" @contextmenu.prevent>
        <header>
            <span @wheel="changeHeight">𝑻-𝑷𝒂𝒔𝒕𝒆</span>
        </header>
        <homePage v-model:currentIndex="currentIndex" v-model:dataApplication="dataApplication"
            :homePageStyle />
    </div>
</template>

<style lang="scss" scoped>
@import '@/assets/main.css';

.window {
    padding: 10px 20px;
    box-shadow: 0 0 7px rgba(0, 0, 0, 0.5);
}

header {
    width: 100%;
    height: 40px;
    display: flex;
    justify-content: center;
    align-self: center;

    span {
        font-size: 25px;
        font-weight: bold;
    }
}
</style>
