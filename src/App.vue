<script setup lang="ts">
import { ref, watch } from 'vue'
import DataApplication from '@/utils/data'
import homePage from '@/pages/content/page.vue'
import contextMenu from '@/components/contextMenu.vue'
const dataApplication = new DataApplication()

const commonStyle = ref({
    borderRadius: '8px',
    fontSize: '15px',
})
const mainWindowStyle = ref({
    width: '357px',
    height: '500px',
    backgroundColor: '#F1F1F1',
    borderRadius: commonStyle.value.borderRadius
})
const homePageStyle = ref({
    fontSize: '13px',
    padding: '10px',
    minHeight: '40px',
    maxHeight: '40px',
    borderRadius: commonStyle.value.borderRadius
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
    <!-- <contextMenu></contextMenu> -->
    <div class="center window" :style="mainWindowStyle">
        <header>
            <span @wheel="changeHeight">𝑻-𝑷𝒂𝒔𝒕𝒆</span>
        </header>
        <homePage v-model:currentIndex="currentIndex" v-model:dataApplication="dataApplication"
            :tabFontSize="commonStyle.fontSize" :customStyle="homePageStyle" />
    </div>
</template>

<style lang="scss" scoped>
@import '@/assets/main.css';

.window {
    box-shadow: 0 0 7px rgba(0, 0, 0, 0.5);
    padding: 10px 20px;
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
