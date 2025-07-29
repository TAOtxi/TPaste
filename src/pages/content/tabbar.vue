<script setup lang="ts">
import DataApplication from '@/utils/data';
import { ref, onMounted, useTemplateRef, nextTick } from 'vue'

const props = defineProps({
    tabFontSize: {
        type: String,
        required: true
    }
})
const dataApplication = defineModel<DataApplication>('dataApplication', { required: true })
const currentIndex = defineModel<number>('currentIndex', { required: true })

const tabbar = useTemplateRef<HTMLUListElement>('tabbar')

async function selectTab(deltaY: number) {
    if (deltaY > 0) {
        currentIndex.value++
    } else if (deltaY < 0) {
        currentIndex.value--
    }
    await nextTick()
    if (tabbar.value) {
        const tab = tabbar.value.children[currentIndex.value] as HTMLElement
        tab.scrollIntoView({
            behavior: 'smooth',
            inline: 'center'
        })
        const content = document.getElementById('content') as HTMLElement
        const firstChild = content.firstElementChild as HTMLElement
        firstChild?.focus()
    }
}

function handleKeyBoard(e: KeyboardEvent) {
    if (e.key === 'ArrowRight') {
        e.preventDefault()
        selectTab(1)
    }
    else if (e.key === 'ArrowLeft') {
        e.preventDefault()
        selectTab(-1)
    }
}

onMounted(() => {
    document.addEventListener('keydown', handleKeyBoard)
})
</script>

<template>
    <ul id="tabbar" class="tabbar" @wheel="selectTab($event.deltaY)" ref="tabbar">
        <li v-for="(item, index) in dataApplication.data" :key="item.tagId" @click="currentIndex = index"
            :style="{ fontSize: props.tabFontSize }" :class="{ active: currentIndex === index }" tabindex="0"
            @keydown.enter="currentIndex = index">
            {{ item.tag }}
        </li>
    </ul>
</template>

<style scoped>
.tabbar {
    display: flex;
    flex-direction: row;
    align-items: center;
    overflow-x: auto;
    flex-flow: row nowrap;
    scrollbar-width: none;
    text-wrap: nowrap;
    padding-top: 3px;
    padding-bottom: 7px;
    margin-bottom: 6px;

    li {
        padding: 0 10px;
    }

    li:focus {
        background-color: #E8E9EA;
        outline: none;
    }

    li:hover {
        cursor: pointer;
    }

    li.active {
        color: #055dff;
        border-bottom: 2px solid #055dff;
        transform: translateY(1.3px);
    }
}
</style>
