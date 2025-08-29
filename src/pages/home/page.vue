<script setup lang="ts">
import { onMounted } from 'vue'
import content from '@/pages/home/content.vue'
import tabbar from '@/pages/home/tabbar.vue'


onMounted(() => {
})
</script>


<template>
    <div class="page" id="homePage">
        <tabbar />
        <content />
    </div>
</template>

<style lang="scss" scoped>
div.page {
    overflow: hidden;
    display: flex;
    flex-direction: column;
}
</style>