<script setup lang="ts">
import { onMounted, ref } from 'vue'
import switchButton from '@/components/switchButton.vue';
import clickButton from '@/components/clickButton.vue';

onMounted(() => {
})


const historyMaxNum = ref(500)
const expireDay = ref(30)

const appStyle = ref({
    width: 357,
    height: 500,
})
</script>


<template>
    <div class="page">
        <div class="block">
            <div class="item">
                <span>深色模式</span>
                <switchButton :size="50" />
            </div>
            <div class="divider"></div>
            <div class="item">
                <span>深色模式</span>
                <switchButton :size="50" />
            </div>
        </div>
        <div class="block">
            <div class="item">
                <span>历史最大条数</span>
                <div class="flex-row">
                    <inputNumber :size="95" :min="10" :max="2000" :step="100" v-model="historyMaxNum" /><span>条</span>
                </div>
            </div>
            <div class="divider"></div>
            <div class="item">
                <span>过期时间</span>
                <div class="flex-row">
                    <inputNumber :size="95" :min="1" :max="365" :step="7" v-model="expireDay" /><span>天</span>
                </div>
            </div>
        </div>
        <div class="block">
            <div class="item">
                <span>软件宽度</span>
                <div class="flex-row">
                    <inputNumber :size="95" :min="50" :max="1920" :step="10" v-model="appStyle.width" /><span>px</span>
                </div>
            </div>
            <div class="divider"></div>
            <div class="item">
                <span>软件高度</span>
                <div class="flex-row">
                    <inputNumber :size="95" :min="50" :max="1080" :step="10" v-model="appStyle.height" /><span>px</span>
                </div>
            </div>
        </div>
        <div class="block">
            <div class="item">
                <span>剪贴板数据</span>
                <clickButton class="button" :size="30" buttonStyle="primary">导入数据</clickButton>
                <clickButton class="button" :size="30" buttonStyle="primary">导出数据</clickButton>
            </div>
        </div>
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

    .block {
        width: 100%;
        border-radius: var(--BorderRadius);
        background-color: var(--ContentItemBackgroundColor);
        padding: 6px 20px;
        display: flex;
        flex-direction: column;

        .item {
            color: var(--ContentItemFontColor);
            font-size: 16px;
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