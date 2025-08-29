<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import selectButton from '@/components/selectButton.vue';
import switchButton from '@/components/switchButton.vue';
import clickButton from '@/components/clickButton.vue';
import inputNumber from '@/components/inputNumber.vue'
import { getStyleModelInstance } from '@/model/style'
import { getConfigModelInstance } from '@/model/config'
import { useI18n } from 'vue-i18n'
const { t, locale } = useI18n()

const styleModel = getStyleModelInstance()
const configModel = getConfigModelInstance()

const config = {
    theme: configModel.getConfig('Theme'),
    language: configModel.getConfig('Language'),
    historyMaxCount: configModel.getConfig('HistoryMaxCount'),
    expireDay: configModel.getConfig('ExpireDay'),
    hideTitle: configModel.getConfig('HideTitle')
}

watch(config.hideTitle, (newValue) => {
    console.log(111)
    if (newValue) {
        const header = document.querySelector('header') as HTMLElement
        header.style.display = 'none'
    } else {
        const header = document.querySelector('header') as HTMLElement
        header.style.display = 'block'
    }
})


const themeList = computed(() => {
    return styleModel.getThemeList()
})
const themeOptions = ref([
    { text: 'default', handle: () => { document.documentElement.className = 'default'; config.theme.value = 'default' } },
    ...themeList.value.map(item => ({ text: item, handle: () => { document.documentElement.className = item; config.theme.value = item } }))
])

const { availableLocales } = useI18n()
const languageOptions = computed(() => {
    return availableLocales.map(item => ({ text: item, handle: () => { config.language.value = item, locale.value = item } }))
})

</script>

<template>
    <div class="page">
        <div class="block">
            <div class="item">
                <span>{{ t('setting.appTheme') }}</span>
                <selectButton :options="themeOptions" :value="config.theme.value"></selectButton>
            </div>
        </div>
        <div class="block">
            <div class="item">
                <span>{{ t('setting.historyMaxCount') }}</span>
                <div class="flex-row">
                    <inputNumber :min="10" :max="2000" :step="100"
                        v-model="config.historyMaxCount.value" />
                    <span>{{ t('setting.items') }}</span>
                </div>
            </div>
            <div class="divider"></div>
            <div class="item">
                <span>{{ t('setting.expireTime') }}</span>
                <div class="flex-row">
                    <inputNumber :min="1" :max="365" :step="7"
                        v-model="config.expireDay.value" /><span>{{ t('setting.day') }}</span>
                </div>
            </div>
        </div>
        <div class="block">
            <div class="item">
                <span>{{ t('setting.languageSetting') }}</span>
                <selectButton :options="languageOptions" :value="config.language.value"></selectButton>
            </div>
        </div>
        <div class="block">
            <div class="item">
                <span>{{ t('setting.hideTitle') }}</span>
                <switchButton v-model:active="config.hideTitle.value"></switchButton>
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