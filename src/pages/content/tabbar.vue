<script setup lang="ts">
import { getInstance } from '@/common/data';
import { ref, inject, onMounted, nextTick } from 'vue'
import type { Ref } from 'vue'
import { isOutOfBoundFromEvent } from '@/utils/function'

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

function dragenter(e: DragEvent) {
    const target = e.target as HTMLElement
    target.classList.add('drag-enter')
}

function dragleave(e: DragEvent) {
    if (isOutOfBoundFromEvent(e, true)) {
        const target = e.target as HTMLElement
        target.classList.remove('drag-enter')
    }
}

async function drop(e: DragEvent, headIndex: number) {
    if (e.dataTransfer === null) {
        return
    }
    const from = e.dataTransfer.getData('from')
    if (from === 'content') {
        const itemIndex = parseInt(e.dataTransfer.getData('itemIndex'))
        if (currentIndex.value === headIndex) {
            return
        }
        const item = dataModel.deleteItem(currentIndex.value, itemIndex)
        if (item) {
            dataModel.addItem(headIndex, item.text)
        }
        await scrollToTab(0, headIndex)
        await nextTick()

        const content = document.getElementById('content')
        const dragElement = content?.children[itemIndex] as HTMLElement
        console.log(dragElement)
        dragElement?.focus()
    }

}

onMounted(() => {
    document.addEventListener('keydown', handleKeyBoard)
})
</script>

<template>
    <ul id="tabbar" class="tabbar" @wheel="scrollToTab($event.deltaY)" tabindex="-1">
        <li v-for="(item, headIndex) in dataModel.getData()" :key="item.tagId" @click="scrollToTab(0, headIndex)"
            :style="{ fontSize: commonStyle.fontSize }" :class="{ active: currentIndex === headIndex }"
            @keydown.enter="scrollToTab(0, headIndex)" @dragover.prevent @dragenter.self.prevent="dragenter"
            @dragleave.self="dragleave" @drop.prevent="drop($event, headIndex)">
            <span>{{ item.tag }}</span>
        </li>
    </ul>
</template>

<style lang="scss" scoped>
.tabbar {
    display: flex;
    flex-direction: row;
    align-items: center;
    overflow-x: scroll;
    flex-flow: row nowrap;
    scrollbar-width: none;
    text-wrap: nowrap;
    padding-bottom: 2px;
    margin: 0 15px;
    margin-bottom: 11px;

    li {
        flex: 0 0 auto;
        padding: 3px 5px 1px 5px;

        &.drag-enter {
            outline: 1px dashed #055dff;
        }

        &.active {
            color: #055dff;
            border-bottom: 2px solid #055dff;
            transform: translateY(1.3px);
        }

        span:hover {
            cursor: pointer;
        }
    }
}
</style>
