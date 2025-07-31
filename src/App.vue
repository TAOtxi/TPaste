<script setup lang="ts">
import { ref, provide, computed, onMounted } from 'vue'
import { getInstance } from '@/utils/data'
import homePage from '@/pages/content/page.vue'

const dataModel = getInstance()

const commonStyle = ref({
    borderRadius: '8px',
    fontSize: '15px',
})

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

provide('commonStyle', computed(() => commonStyle.value))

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
    homePageStyle.value.maxHeight = `${parseInt(homePageStyle.value.maxHeight) + e.deltaY * 0.05}px`
    if (parseInt(homePageStyle.value.maxHeight) < parseInt(homePageStyle.value.minHeight)) {
        homePageStyle.value.maxHeight = homePageStyle.value.minHeight
    }
}

onMounted(() => {
})
</script>

<template>
    <div id="window" class="center window" :style="mainWindowStyle" @contextmenu.prevent>
        <header>
            <span @wheel="changeHeight">𝑻-𝑷𝒂𝒔𝒕𝒆</span>
        </header>
        <homePage :homePageStyle />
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
