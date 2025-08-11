<script setup lang="ts">
import { getDataModelInstance } from '@/model/data';
import { ref, inject, onMounted, nextTick } from 'vue'
import { isOutOfBoundFromEvent, outPutPosition } from '@/utils/function'
import type { ComputedRef, Ref, WritableComputedRef } from 'vue'
import contextMenu from '@/components/contextMenu.vue'
import { useMenu, type MenuItemInterface } from '@/model/menu'

const dataModel = getDataModelInstance()
const currentTab = inject('currentTab') as WritableComputedRef<number, number>

async function scrollToTab(deltaY: number = 0, index?: number) {
    const beforeIndex = currentTab.value
    if (deltaY > 0) {
        currentTab.value = currentTab.value + 1
    } else if (deltaY < 0) {
        currentTab.value = currentTab.value - 1
    }
    if (index !== undefined) {
        currentTab.value = index
    }

    await nextTick()
    if (currentTab.value === beforeIndex) {
        return
    }
    const tabbar = document.getElementById('tabbar')
    if (tabbar) {
        const tab = tabbar.children[currentTab.value] as HTMLElement
        tab.scrollIntoView({
            behavior: 'smooth',
            inline: 'center'
        })
        setTimeout(() => {
            const content = document.getElementById('content') as HTMLElement
            const firstChild = content.firstElementChild as HTMLElement
            firstChild?.focus()
        }, 210)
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

function dragStart(e: DragEvent, fromTag: number) {
    if (e.dataTransfer) {
        e.dataTransfer.setData('tabIndex', fromTag.toString())
        e.dataTransfer.setData('from', 'tab')
    }
}

function dragEnter(e: DragEvent) {
    const toTarget = e.target as HTMLElement
    toTarget.classList.add('drag-enter')
}

function dragLeave(e: DragEvent) {
    const fromTarget = e.target as HTMLElement
    const toTarget = e.relatedTarget as HTMLElement
    if (fromTarget.contains(toTarget)) {
        return
    }
    fromTarget.classList.remove('drag-enter')
}

async function dragDrop(e: DragEvent, targetTag: number) {
    const dropTarget = e.currentTarget as HTMLElement
    dropTarget.classList.remove('drag-enter')
    if (e.dataTransfer === null) {
        return
    }
    const from = e.dataTransfer.getData('from')
    if (from === 'content') {
        const itemIndex = parseInt(e.dataTransfer.getData('itemIndex'))
        if (currentTab.value === targetTag) {
            return
        }
        dataModel.moveItemToOtherTag(currentTab.value, targetTag, itemIndex)
        // scrollToTab(0, headIndex)
    }
    else if (from === 'tab') {
        const fromTag = parseInt(e.dataTransfer.getData('tabIndex'))
        if (fromTag === targetTag) {
            return
        }
        dataModel.moveTag(fromTag, targetTag)
        await nextTick()
        scrollToTab(0, targetTag)
    }
}

const { menuStatus, handleMenuClick } = useMenu()
const menuData: MenuItemInterface[] | MenuItemInterface[][] | null = [
    { name: '添加标签', handler: () => { }, },
    { name: '移到最左边', handler: () => { }, },
    { name: '更改标签名称', handler: () => { }, },
    { name: '删除标签', handler: () => { }, },
]
onMounted(() => {
    document.addEventListener('keydown', handleKeyBoard)
})
</script>

<template>
    <contextMenu :class="['topMenu', { 'active': menuStatus.active }]" :itemIndex="menuStatus.itemIndex" :data="menuData"
        v-model:topActive="menuStatus.active" :style="{ left: `${menuStatus.x}px`, top: `${menuStatus.y}px` }">
    </contextMenu>
    <ul id="tabbar" class="tabbar" @wheel="scrollToTab($event.deltaY)" tabindex="-1">
        <li class="tabItem" v-for="(item, headIndex) in dataModel.getData()" :key="item.tagId" draggable="true"
            @click="scrollToTab(0, headIndex)" :class="{ active: currentTab === headIndex }"
            @contextmenu.prevent="handleMenuClick($event, headIndex)"
            @dragstart="dragStart($event, headIndex)" @keydown.enter="scrollToTab(0, headIndex)" @dragover.prevent
            @dragenter.self.prevent="dragEnter" @dragleave.self="dragLeave" @drop.prevent="dragDrop($event, headIndex)">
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
    margin: 0 20px 10px 20px;

    li.tabItem {
        flex: 0 0 auto;
        padding: 3px 8px 2px 8px;
        font-size: var(--TabFontSize);

        &.drag-enter {
            outline: 1px dashed var(--FoucsColor);
        }

        &.active {
            color: var(--FoucsColor);
            border-bottom: 2px solid var(--FoucsColor);
            transform: translateY(1.3px);
        }

        span:hover {
            cursor: pointer;
        }
    }
}

.topMenu {
    transition: transform 0.12s ease, opacity 0.12s ease, visibility 0.12s ease;
    transform-origin: top left;
    transform: scale(0.9);
    visibility: hidden;
    opacity: 0;

    &.active {
        visibility: visible;
        opacity: 1;
        transform: scale(1);
        pointer-events: auto;
    }
}
</style>
