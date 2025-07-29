<script setup lang="ts">
import { ref } from 'vue'
import DataApplication from '@/utils/data'
import content from '@/pages/content/content.vue'
import tabbar from '@/pages/content/tabbar.vue'
import { defineProps } from 'vue'

const props = defineProps({
    customStyle: {
        type: Object,
        required: true
    },
    tabFontSize: {
        type: String,
        required: true
    }
})

const dataApplication = defineModel<DataApplication>('dataApplication', { required: true })
const currentIndex = defineModel<number>('currentIndex', { required: true })

</script>


<template>
    <div>
        <tabbar :tabFontSize="props.tabFontSize" v-model:currentIndex="currentIndex"
            v-model:dataApplication="dataApplication" />
        <content :customStyle="props.customStyle" v-model:currentIndex="currentIndex"
            v-model:dataApplication="dataApplication" />
    </div>
</template>

<style lang="scss" scoped>
div {
    height: calc(100% - 40px);
}
</style>
