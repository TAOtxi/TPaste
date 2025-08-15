<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import selectButton from '@/components/selectButton.vue';
import clickButton from '@/components/clickButton.vue';
import inputNumber from '@/components/inputNumber.vue'
import { getStyleModelInstance } from '@/model/style'
import { getConfigModelInstance } from '@/model/config'
import { useI18n } from 'vue-i18n'
const { t, locale } = useI18n()

const styleModel = getStyleModelInstance()
const configModel = getConfigModelInstance()


const theme = configModel.getConfig('theme')
const themeList = computed(() => {
    return styleModel.getThemeList()
})
const themeOptions = ref([
    { text: 'default', handle: () => { document.documentElement.className = 'default'; theme.value = 'default' } },
    ...themeList.value.map(item => ({ text: item, handle: () => { document.documentElement.className = item; theme.value = item } }))
])

const language = configModel.getConfig('language')


const { availableLocales } = useI18n()
const languageOptions = computed(() => {
    return availableLocales.map(item => ({ text: item, handle: () => { language.value = item, locale.value = item } }))
})

</script>

<template>
    <div class="page">
        <div class="block">
            <div class="item">
                <span>{{ t('setting.appTheme') }}</span>
                <selectButton :options="themeOptions" :value="theme"></selectButton>
            </div>
        </div>
        <div class="block">
            <div class="item">
                <span>{{ t('setting.historyMaxCount') }}</span>
                <div class="flex-row">
                    <inputNumber :min="10" :max="2000" :step="100"
                        v-model="configModel.getConfig('historyMaxCount').value" />
                    <span>{{ t('setting.items') }}</span>
                </div>
            </div>
            <div class="divider"></div>
            <div class="item">
                <span>{{ t('setting.expireTime') }}</span>
                <div class="flex-row">
                    <inputNumber :min="1" :max="365" :step="7"
                        v-model="configModel.getConfig('expireDay').value" /><span>{{ t('setting.day') }}</span>

                </div>
            </div>
        </div>
        <div class="block">
            <div class="item">
                <span>{{ t('setting.appWidth') }}</span>
                <div class="flex-row">
                    <inputNumber :min="250" :max="1920" :step="10"
                        v-model="styleModel.getStyleWithoutUnit('AppWidth').value" /><span>px</span>

                </div>
            </div>
            <div class="divider"></div>
            <div class="item">
                <span>{{ t('setting.appHeight') }}</span>
                <div class="flex-row">
                    <inputNumber :min="250" :max="1080" :step="10"
                        v-model="styleModel.getStyleWithoutUnit('AppHeight').value" />
                    <span>px</span>
                </div>
            </div>
        </div>
        <div class="block">
            <div class="item">
                <span>{{ t('setting.languageSetting') }}</span>
                <selectButton :options="languageOptions" :value="language"></selectButton>
            </div>
        </div>
        <div class="block">
            <div class="item">
                <span>{{ t('setting.clipboardData') }}</span>
                <div class="flex-row">
                    <clickButton class="button" buttonStyle="primary">{{ t('setting.importData') }}
                    </clickButton>
                    <clickButton class="button" buttonStyle="primary">{{ t('setting.exportData') }}
                    </clickButton>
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
        transition: background-color 0.3s;

        .item {
            color: var(--ContentItemFontColor);
            width: 100%;
            padding: 5px 0;
            display: flex;
            row-gap: 10px;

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
    flex-wrap: wrap;
    gap: 10px;
}

.flex-col {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 10px;
}
</style>