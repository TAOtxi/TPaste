<script setup lang="ts">
import { onMounted } from 'vue'
import switchButton from '@/components/switchButton.vue';
import clickButton from '@/components/clickButton.vue';

onMounted(() => {
})
</script>


<template>
    <div class="page">
        <div class="block">
            <div class="item">
                <span>深色模式</span>
                <switchButton :size="52" />
            </div>
            <div class="divider"></div>
            <div class="item">
                <span>深色模式</span>
                <switchButton :size="52" />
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
    padding: 20px 20px;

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
</style>