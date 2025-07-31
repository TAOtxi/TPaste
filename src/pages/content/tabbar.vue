<script setup lang="ts">
import { getInstance } from '@/utils/data';
import { ref, inject, onMounted, useTemplateRef, nextTick } from 'vue'
import type { Ref } from 'vue'

const commonStyle = inject('commonStyle') as {
    fontSize: string,
}

const dataModel = getInstance()
const currentIndex = inject('currentIndex') as Ref<number>

async function scrollToTab(deltaY: number = 0, index?: number) {
    const beforeIndex = currentIndex.value
    if (deltaY > 0) {
        currentIndex.value++
    } else if (deltaY < 0) {
        currentIndex.value--
    }
    if (index !== undefined) {
        currentIndex.value = index
    }
    await nextTick()
    if (currentIndex.value === beforeIndex) {
        return
    }
    const tabbar = document.getElementById('tabbar')
    if (tabbar) {
        const tab = tabbar.children[currentIndex.value] as HTMLElement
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
        scrollToTab(1)
    }
    else if (e.key === 'ArrowLeft') {
        e.preventDefault()
        scrollToTab(-1)
    }
}

function drop(e: DragEvent, headIndex: number) {
    if (e.dataTransfer === null) {
        return
    }
    const itemIndex = parseInt(e.dataTransfer.getData('text/plain'))
    const item = dataModel.deleteItem(currentIndex.value, itemIndex)
    if (item) {
        dataModel.addItem(headIndex, item.text)
    }
    scrollToTab(0, headIndex)
}

onMounted(() => {
    document.addEventListener('keydown', handleKeyBoard)
})
</script>

<template>
    <ul id="tabbar" class="tabbar" @wheel="scrollToTab($event.deltaY)" tabindex="-1">
        <li v-for="(item, headIndex) in dataModel.getData()" :key="item.tagId" @click="scrollToTab(0, headIndex)"
            :style="{ fontSize: commonStyle.fontSize }" :class="{ active: currentIndex === headIndex }"
            @keydown.enter="scrollToTab(0, headIndex)" @dragover.prevent @drop.prevent="drop($event, headIndex)">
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
