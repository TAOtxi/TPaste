<script setup lang="ts">
import { onMounted } from 'vue'
import content from '@/pages/home/content.vue'
import tabbar from '@/pages/home/tabbar.vue'


onMounted(() => {
})
</script>


<template>
    <div class="page">
        <tabbar />
        <content />
    </div>
</template>

<style lang="scss" scoped>
div.page {
    position: relative;
    height: calc(100% - 40px);
    overflow: hidden;
}
</style>