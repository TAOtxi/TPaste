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

const canDrag = ref<boolean>(false)

onMounted(() => {
    document.addEventListener('keydown', (e) => {
        if (e.code === 'ControlLeft') {
            canDrag.value = true
        }
    })
    document.addEventListener('keyup', (e) => {
        if (e.code === 'ControlLeft') {
            canDrag.value = false
        }
    })
})
</script>


<template>
    <div>
        <tabbar :canDrag />
        <content :canDrag :customStyle="props.homePageStyle" />
    </div>
</template>

<style lang="scss" scoped>
div {
    height: calc(100% - 40px);
}
</style>