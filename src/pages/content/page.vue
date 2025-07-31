<script setup lang="ts">
import { ref, onMounted } from 'vue'
import content from '@/pages/content/content.vue'
import tabbar from '@/pages/content/tabbar.vue'

const props = defineProps({
    homePageStyle: {
        type: Object,
        required: true
    }
})

onMounted(() => {
})
</script>


<template>
    <div>
        <tabbar />
        <content :customStyle="props.homePageStyle" />
    </div>
</template>

<style lang="scss" scoped>
div {
    padding: 0 5px;
    height: calc(100% - 40px);
}
</style>