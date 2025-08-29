<script setup lang="ts">
import contextMenu from '@/components/contextMenu.vue'
import { useEventListener } from '@/utils/function'
import { getDataModelInstance } from '@/model/data';
import storeModel from '@/model/store';
import { inject, onMounted, nextTick, computed, markRaw } from 'vue'
import type { WritableComputedRef } from 'vue'
import { useMenu, Menu } from '@/model/menu'
import { useI18n } from 'vue-i18n'
const { t } = useI18n()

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
    const tab = document.querySelector(`#tabbar > li:nth-child(${currentTab.value + 1})`)
    if (tab) {
        tab.scrollIntoView({
            behavior: 'smooth',
            inline: 'center'
        })
        setTimeout(() => {
            const firstChild = document.querySelector('#content > li:first-child') as HTMLElement
            firstChild?.focus()
        }, 210)
    }
}

useEventListener(document, 'keydown', handleKeyBoard)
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
        const content = document.getElementById('content') as HTMLElement
        const item = content.querySelector(`#content > li:nth-child(${itemIndex + 1})`) as HTMLElement
        item.style.width = content.clientWidth - 30 + 'px'
        dataModel.moveItemToOtherTag(currentTab.value, targetTag, itemIndex)
        // scrollToTab(0, headIndex)
    }
    else if (from === 'tab') {
        const fromTag = parseInt(e.dataTransfer.getData('tabIndex'))
        if (fromTag === targetTag) {
            return
        }
        dataModel.moveTag(fromTag, targetTag)

        currentTab.value = targetTag
        // await nextTick()
        // scrollToTab(0, targetTag)
    }
}

import { Add, RunLeft, Edit, Delete } from '@icon-park/vue-next'
const { menuStatus, menuPos, handleMenuClick } = useMenu('#window', '#window')
const menu = new Menu([
    { text: computed(() => t('tab.menu.addTag')), leftIcon: markRaw(Add), action: addTag, },
    {
        text: computed(() => t('tab.menu.moveTotheFarLeft')), leftIcon: markRaw(RunLeft), action: (headIndex: number) => {
            if (headIndex === 0) {
                return
            }
            dataModel.moveTag(headIndex, 0)
            if (currentTab.value < headIndex) {
                scrollToTab(0, currentTab.value + 1)
            }
        },
    },
    { text: computed(() => t('tab.menu.renameTag')), leftIcon: markRaw(Edit), action: (headIndex: number) => { setEditable(headIndex, true) }, },
    {
        text: computed(() => t('tab.menu.deleteTag')), leftIcon: markRaw(Delete), action: (headIndex: number) => {
            const tabbar = document.getElementById('tabbar') as HTMLElement
            const tab = document.querySelector(`#tabbar > li:nth-child(${headIndex + 1})`) as HTMLElement

            tab.style.left = tab.getBoundingClientRect().left - tabbar.getBoundingClientRect().left + 20 + 'px'
            tab.style.top = tab.offsetTop + 'px'
            dataModel.deleteTag(headIndex)
            if (headIndex < currentTab.value) {
                scrollToTab(0, currentTab.value - 1)
            }
        },
    },
])

async function addTag(headIndex: number) {
    dataModel.addTag(t('tab.menu.newTag'), headIndex + 1)
    await nextTick()
    setEditable(headIndex + 1, true)
}

function setEditable(headIndex: number, editable: boolean) {
    const tab = document.querySelector(`#tabbar > li:nth-child(${headIndex + 1})`) as HTMLElement
    if (editable) {
        tab.setAttribute('contenteditable', 'true')
        tab.scrollIntoView({
            behavior: 'smooth',
            inline: 'center'
        })
        currentTab.value = headIndex

        const range = document.createRange();
        range.selectNodeContents(tab);

        const selection = window.getSelection();
        selection?.removeAllRanges();
        selection?.addRange(range);

        tab.focus()
    } else {
        tab.removeAttribute('contenteditable')
    }
    return tab
}

function handleBlur(headIndex: number) {
    const tab = setEditable(headIndex, false)
    dataModel.updateTag(headIndex, tab.textContent || '新标签')
}

function handleTransitionEnd(e: TransitionEvent, headIndex: number) {
    if (currentTab.value !== headIndex) {
        return
    }

    const target = e.target as HTMLElement
    target.scrollIntoView({
        behavior: 'smooth',
        inline: 'center'
    })
}

const menuData = menu.getData()
const tagList = computed(() => dataModel.getData().map(item => ({
    tag: item.tag,
    tagId: item.tagId,
})))
</script>

<template>
    <Transition name="menu-animation">
        <contextMenu v-if="menuStatus.active" class="topMenu" :itemIndex="menuStatus.itemIndex" :data="menuData"
            v-model:topActive="menuStatus.active" :pos="menuPos">
        </contextMenu>
    </Transition>
    <TransitionGroup tag="ul" name="drag" id="tabbar" class="tabbar" @wheel="scrollToTab($event.deltaY)" tabindex="-1">
        <li class="tabItem" v-for="(item, headIndex) in tagList" :key="item.tagId" draggable="true"
            @transitionend="handleTransitionEnd($event, headIndex)" @click="scrollToTab(0, headIndex)"
            :class="{ active: currentTab === headIndex }" @blur="handleBlur(headIndex)"
            @contextmenu.prevent="handleMenuClick($event, headIndex)" @dragstart="dragStart($event, headIndex)"
            @keydown.enter="scrollToTab(0, headIndex)" @dragover.prevent @dragenter.self.prevent="dragEnter"
            @dragleave.self="dragLeave" @drop.prevent="dragDrop($event, headIndex)">
            <span>{{ item.tag }}</span>
        </li>
    </TransitionGroup>
</template>

<style lang="scss" scoped>
.tabbar {
    display: flex;
    flex: 0 0 auto;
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

.drag-move,
.drag-enter-active,
.drag-leave-active {
    transition: all 0.5s ease;
}

.drag-leave-active {
    position: absolute;
}

.drag-enter-from,
.drag-leave-to {
    opacity: 0;
    transform: translateY(-10px);
}
</style>
