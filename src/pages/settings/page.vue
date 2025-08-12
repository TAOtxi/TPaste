<script setup lang="ts">
import { computed, onBeforeMount, onMounted, ref, watch } from 'vue'
import switchButton from '@/components/switchButton.vue';
import selectButton from '@/components/selectButton.vue';
import clickButton from '@/components/clickButton.vue';
import inputNumber from '@/components/inputNumber.vue'
import { getStyleModelInstance } from '@/model/style'
import { getConfigModelInstance } from '@/model/config'

const styleModel = getStyleModelInstance()
const configModel = getConfigModelInstance()


const theme = configModel.getConfig('theme')
const themeList = computed(() => {
    return styleModel.getThemeList()
})
const options = ref([
    { text: 'default', handle: () => { document.documentElement.className = 'default'; theme.value = 'default' } },
    ...themeList.value.map(item => ({ text: item, handle: () => { document.documentElement.className = item; theme.value = item } }))
])

const language = configModel.getConfig('language')
const languageList = ['zh-CN', 'en-US']
const languageOptions = computed(() => {
    return languageList.map(item => ({ text: item, handle: () => { language.value = item } }))
})

onBeforeMount(() => {
    const isDarkMode = window.matchMedia('(prefers-color-scheme: dark)').matches;
    if (isDarkMode) {
        document.body.style.backgroundColor = 'black'

        // document.documentElement.className = 'dark'
        // theme.value = 'dark'
    }
})

</script>

<template>
    <div class="page">
        <div class="block">
            <div class="item">
                <span>界面主题</span>
                <selectButton :size="16" :options="options">{{ theme }}</selectButton>
            </div>
        </div>
        <div class="block">
            <div class="item">
                <span>历史最大条数</span>
                <div class="flex-row">
                    <inputNumber :size="95" :min="10" :max="2000" :step="100"
                        v-model="configModel.getConfig('historyMaxCount').value" />
                    <span>条</span>
                </div>
            </div>
            <div class="divider"></div>
            <div class="item">
                <span>过期时间</span>
                <div class="flex-row">
                    <inputNumber :size="95" :min="1" :max="365" :step="7"
                        v-model="configModel.getConfig('expireDay').value" /><span>天</span>

                </div>
            </div>
        </div>
        <div class="block">
            <div class="item">
                <span>软件宽度</span>
                <div class="flex-row">
                    <inputNumber :size="95" :min="250" :max="1920" :step="10"
                        v-model="styleModel.getStyleWithoutUnit('AppWidth').value" /><span>px</span>

                </div>
            </div>
            <div class="divider"></div>
            <div class="item">
                <span>软件高度</span>
                <div class="flex-row">
                    <inputNumber :size="95" :min="250" :max="1080" :step="10"
                        v-model="styleModel.getStyleWithoutUnit('AppHeight').value" />
                    <span>px</span>
                </div>
            </div>
        </div>
        <div class="block">
            <div class="item">
                <span>语言设置</span>
                <selectButton :size="16" :options="languageOptions">{{ language }}</selectButton>
            </div>
        </div>
        <div class="block">
            <div class="item">
                <span>剪贴板数据</span>
                <div class="flex-row">
                    <clickButton class="button" :size="30" buttonStyle="primary">导入数据</clickButton>
                    <clickButton class="button" :size="30" buttonStyle="primary">导出数据</clickButton>
                </div>
            </div>
        </div>
        <div class="empty" style="height: 50px; width: 100%; flex-shrink: 0"></div>
    </div>
</template>

<style lang="scss" scoped>
div.page {
    position: relative;
    height: calc(100% - 40px);
    display: flex;
    flex-direction: column;
    gap: 20px;
    align-items: center;
    padding: 10px 20px;
    overflow-y: auto;
    font-size: 16px;

    .block {
        width: 100%;
        border-radius: var(--BorderRadius);
        background-color: var(--ContentItemBackgroundColor);
        padding: 6px 20px;
        display: flex;
        flex-direction: column;

        .item {
            color: var(--ContentItemFontColor);
            width: 100%;
            padding: 5px 0;
            display: flex;
            flex-direction: row;
            flex-wrap: wrap;
            align-items: center;
            justify-content: space-between;
        }

        .divider {
            width: 100%;
            height: 1px;
            margin: 5px 0;
            background-color: var(--BorderColor);
        }
    }

    &::-webkit-scrollbar {
        width: 5px;
    }

    &::-webkit-scrollbar-thumb {
        background-color: rgb(200, 200, 200);
        border-radius: 10px;
    }
}

.flex-row {
    display: flex;
    flex-direction: row;
    align-items: center;
    gap: 10px;
}

.flex-col {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 10px;
}
</style>