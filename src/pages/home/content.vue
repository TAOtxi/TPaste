<script setup lang="ts">
import { getDataModelInstance } from '@/model/data';
import { ref, onMounted, computed, inject, nextTick, watch } from 'vue'
import contextMenu from '@/components/contextMenu.vue'
import type { WritableComputedRef } from 'vue'
import { useMenu, type MenuItemInterface } from '@/model/menu'
import { useI18n } from 'vue-i18n'
const { t } = useI18n()
import { BringForward, Delete, PreviewOpen, TagOne } from '@icon-park/vue-next'


const dataModel = getDataModelInstance()
const currentTab = inject('currentTab') as WritableComputedRef<number, number>


function dragStart(e: DragEvent, fromIndex: number) {
    if (e.dataTransfer) {
        e.dataTransfer.setData('itemIndex', fromIndex.toString())
        e.dataTransfer.setData('from', 'content')
    }
}

function dragEnter(e: DragEvent) {
    const enterElement = e.target as HTMLElement
    enterElement.classList.add('drag-enter')

    // TODO: create enter swap animation
}

function dragLeave(e: DragEvent) {
    const fromTarget = e.target as HTMLElement
    const toTarget = e.relatedTarget as HTMLElement
    if (fromTarget.contains(toTarget)) {
        return
    }
    fromTarget.classList.remove('drag-enter')
}

async function dragDrop(e: DragEvent, toIndex: number) {
    if (e.dataTransfer === null) {
        return
    }
    const dropTarget = e.currentTarget as HTMLElement
    dropTarget.classList.remove('drag-enter')
    const from = e.dataTransfer.getData('from')
    if (from !== 'content') {
        return
    }

    const fromIndex = parseInt(e.dataTransfer.getData('itemIndex'))
    dataModel.moveItem(currentTab.value, fromIndex, toIndex)

    await nextTick()
    const dragElement = dropTarget.parentElement?.children[toIndex] as HTMLElement
    dragElement.focus()
}

function handleKeyDown(e: KeyboardEvent, itemIndex: number) {
    if (e.key !== 'Tab') {
        e.preventDefault()
    }

    const target = e.target as HTMLElement
    if (e.key === 'ArrowUp') {
        const prevEle = target.previousElementSibling as HTMLElement
        if (prevEle) {
            prevEle.focus()
            prevEle.scrollIntoView({ behavior: 'instant', block: 'center' });
        }
    }
    else if (e.key === 'ArrowDown') {
        const nextEle = target.nextElementSibling as HTMLElement
        if (nextEle) {
            nextEle.focus()
            nextEle.scrollIntoView({ behavior: 'instant', block: 'center' });
        }
    }
    else if (e.key === 'Delete') {
        deleteItem(itemIndex)
    }
}

function deleteItem(itemIndex: number) {
    const content = document.getElementById('content') as HTMLElement
    const item = content.querySelector(`#content > li:nth-child(${itemIndex + 1})`) as HTMLElement

    item.style.width = content.clientWidth - 30 + 'px'
    const nextEle = item.nextElementSibling as HTMLElement
    if (nextEle) {
        nextEle.focus()
    }
    dataModel.deleteItem(currentTab.value, itemIndex)
}


onMounted(() => {
    const content = document.getElementById('content')
    const firstChild = content?.firstElementChild as HTMLElement
    firstChild?.focus()
})

const { menuStatus, handleMenuClick } = useMenu()
const menuData: MenuItemInterface[][] = [
    [
        {
            name: computed(() => t('content.menu.adaptContent')), leftIcon: PreviewOpen, handler: (itemIndex: number) => {
                const content = document.getElementById('content') as HTMLElement
                const item = content.children[itemIndex] as HTMLElement
                item.classList.toggle('expand')
            },
        },
        {
            name: computed(() => t('content.menu.tag')), leftIcon: TagOne,
            subMenu: [dataModel.getData().map((item, headIndex) => computed(() => ({
                name: item.tag, beSelected: headIndex === currentTab.value, disabled: headIndex === currentTab.value, handler: (itemIndex: number) => {
                    dataModel.moveItemToOtherTag(currentTab.value, headIndex, itemIndex)
                }
            })))]
        },
    ], [
        {
            name: computed(() => t('content.menu.moveToTop')), leftIcon: BringForward, handler: (itemIndex: number) => {
                dataModel.moveItem(currentTab.value, itemIndex, 0)
            }
        },
    ],
    [
        {
            name: computed(() => t('content.menu.delete')), leftIcon: Delete, handler: deleteItem
        }
    ]
]


const moveDirection = ref('contentToLeft')
watch(currentTab, (newValue, oldValue) => {
    if (oldValue > newValue) {
        moveDirection.value = 'contentToRight'
    }
    else if (oldValue < newValue) {
        moveDirection.value = 'contentToLeft'
    }
})

let load = false
function handleScroll(e: Event) {
    const target = e.target as HTMLElement
    if (!load && target.scrollTop + target.clientHeight >= target.scrollHeight - 120) {
        loadMore()
    }
}


function loadMore() {
    load = true
    setTimeout(() => {
        dataModel.addItem(currentTab.value, '新的内容', -1)
        dataModel.addItem(currentTab.value, '新的内容', -1)
        dataModel.addItem(currentTab.value, '新的内容', -1)
        dataModel.addItem(currentTab.value, '新的内容', -1)
        load = false
    }, 100)
}


</script>

<template>
    <contextMenu :class="['topMenu', { 'active': menuStatus.active }]" :itemIndex="menuStatus.itemIndex"
        :data="menuData" v-model:topActive="menuStatus.active"
        :style="{ left: `${menuStatus.x}px`, top: `${menuStatus.y}px` }">
    </contextMenu>
    <Transition :name="moveDirection">
        <TransitionGroup tag="ul" name="drag" class="content" id="content" :key="currentTab" @scroll="handleScroll">
            <li class="contentItem" v-for="(item, itemIndex) in dataModel.getTag(currentTab)?.items" :key="item.id"
                tabindex="0" draggable="true" @dragenter.self.prevent="dragEnter" @dragleave.self="dragLeave"
                @dragover.prevent @dragstart="dragStart($event, itemIndex)" @drop.prevent="dragDrop($event, itemIndex)"
                @keydown="handleKeyDown($event, itemIndex)" @contextmenu.prevent="handleMenuClick($event, itemIndex)">
                <span class="text">{{ item.text }}</span>
            </li>
        </TransitionGroup>
    </Transition>
</template>

<style lang="scss" scoped>
ul.content {
    height: calc(100% - 40px);
    padding: 5px 15px;
    margin: 0 5px;
    overflow-y: auto;
    overflow-x: hidden;

    li.contentItem {
        line-height: 1.6;
        background-color: var(--ContentItemBackgroundColor);
        padding: 10px;
        border-radius: var(--BorderRadius);
        min-height: var(--ContentItemMinHeight);
        box-shadow: 1px 2px 3px rgba(0, 0, 0, 0.1);
        overflow: hidden;

        &:focus {
            outline: 1px solid var(--FoucsColor);
        }

        &:not(:last-child) {
            margin-bottom: 10px;
        }

        &:hover {
            cursor: pointer;
            // background-color: var(--ContentItemHoverBackgroundColor);
            outline: 1px dashed var(--FoucsColor);
        }

        &.drag-enter {
            outline: 1px dashed var(--FoucsColor);
        }

        &.expand span.text {
            height: auto;
        }

        span.text {
            display: block;
            overflow: hidden;
            height: var(--ContentItemTextHeight);
            color: var(--ContentItemFontColor);
            font-size: var(--ContentItemFontSize);
            transition: all 0.3s ease;
        }
    }
}

ul.content::-webkit-scrollbar {
    width: 5px;
}

ul.content::-webkit-scrollbar-thumb {
    background-color: rgb(200, 200, 200);
    border-radius: 10px;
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

.contentToRight-enter-from,
.contentToLeft-leave-to {
    opacity: 0;
    transform: translateX(-40%);
}

.contentToLeft-enter-from,
.contentToRight-leave-to {
    opacity: 0;
    transform: translateX(40%);
}

.contentToLeft-enter-active,
.contentToLeft-leave-active,
.contentToRight-enter-active,
.contentToRight-leave-active {
    transition: all 0.2s ease-in-out;
}

.contentToLeft-leave-active,
.contentToRight-leave-active {
    position: absolute;
}
</style>
