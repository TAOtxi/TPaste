<script setup lang="ts">
import { ref } from 'vue'
import DataApplication from '@/utils/data'
import content from '@/pages/content/content.vue'
import tabbar from '@/pages/content/tabbar.vue'

const props = defineProps({
    homePageStyle: {
        type: Object,
        required: true
    }
})

const dataApplication = defineModel<DataApplication>('dataApplication', { required: true })
const currentIndex = defineModel<number>('currentIndex', { required: true })

</script>


<template>
    <div>
        <tabbar v-model:currentIndex="currentIndex"
            v-model:dataApplication="dataApplication" />
        <content v-model:currentIndex="currentIndex" :customStyle="props.homePageStyle"
            v-model:dataApplication="dataApplication" />
    </div>
</template>

<style lang="scss" scoped>
div {
    height: calc(100% - 40px);
}
</style>
