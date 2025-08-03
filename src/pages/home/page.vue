<script setup lang="ts">
import { onMounted } from 'vue'
import content from '@/pages/home/content.vue'
import tabbar from '@/pages/home/tabbar.vue'


onMounted(() => {
})
</script>


<template>
    <div>
        <tabbar />
        <content />
    </div>
</template>

<style lang="scss" scoped>
div {
    padding: 0 5px;
    height: calc(100% - 40px);
}
</style>