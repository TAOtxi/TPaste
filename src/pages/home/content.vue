<script setup lang="ts">
import { getDataModelInstance } from '@/model/data';
import { ref, onMounted, computed, inject, onBeforeUnmount, nextTick, watch } from 'vue'
import { isOutOfBoundFromEvent, outPutPosition, useEventListener } from '@/utils/function'
import contextMenu from '@/components/contextMenu.vue'
import type { Ref, WritableComputedRef } from 'vue'
import type { MenuItemInterface } from '@/model/menu'
import { useTest } from '@/utils/test';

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

function handleKeyBoard(e: KeyboardEvent) {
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
}

function handleContextMenu(e: MouseEvent, index: number) {
    menu.value.active = true
    menu.value.itemIndex = index
    const windowElement = document.getElementById('window') as HTMLElement
    const rect = windowElement.getBoundingClientRect()
    menu.value.x = e.clientX - rect.left
    menu.value.y = e.clientY - rect.top
}

useEventListener(document, 'click', (e: MouseEvent) => {
    menu.value.active = false
})
onMounted(() => {
    const content = document.getElementById('content')
    const firstChild = content?.firstElementChild as HTMLElement
    firstChild?.focus()
})


const menu = ref<{
    active: boolean
    itemIndex: number
    x: number
    y: number
    data: MenuItemInterface[] | MenuItemInterface[][] | null
}>({
    active: false,
    itemIndex: -1,
    x: 0,
    y: 0,
    data: [
        [
            { name: '预览', handler: () => { }, },
            {
                name: '标签',
                subMenu: [dataModel.getData().map((item, headIndex) => computed(() => ({
                    name: item.tag, beSelected: headIndex === currentTab.value, disabled: headIndex === currentTab.value, handler: (itemIndex: number) => {
                        dataModel.moveItemToOtherTag(currentTab.value, headIndex, itemIndex)
                    }
                })))]
            },
        ], [
            {
                name: '移到最上面', handler: (itemIndex: number) => {
                    dataModel.moveItem(currentTab.value, itemIndex, 0)
                }
            },
        ],
        [
            {
                name: '删除', handler: (itemIndex: number) => {
                    dataModel.deleteItem(currentTab.value, itemIndex)
                }
            }
        ]
    ]
})

useTest('测试', () => {
    const data = dataModel.getData()
    data[0].tag = Date.now().toString()
    // menu.value.data[0][0].name = 'TeST'
})

const moveDirection = ref('contentToLeft')
watch(currentTab, (newValue, oldValue) => {
    if (oldValue > newValue) {
        moveDirection.value = 'contentToRight'
    }
    else if (oldValue < newValue) {
        moveDirection.value = 'contentToLeft'
    }
})
</script>

<template>
    <contextMenu :class="['topMenu', { 'active': menu.active }]" :itemIndex="menu.itemIndex" :data="menu.data"
        v-model:topActive="menu.active" :style="{ left: `${menu.x}px`, top: `${menu.y}px` }">
    </contextMenu>
    <Transition :name="moveDirection">
        <TransitionGroup tag="ul" name="drag" class="content" id="content" :key="currentTab">
            <li class="contentItem" v-for="(item, itemIndex) in dataModel.getTag(currentTab)?.items" :key="item.id"
                tabindex="0" draggable="true" @dragenter.self.prevent="dragEnter" @dragleave.self="dragLeave"
                @dragover.prevent @dragstart="dragStart($event, itemIndex)" @drop.prevent="dragDrop($event, itemIndex)"
                @keydown="handleKeyBoard" @contextmenu.prevent="handleContextMenu($event, itemIndex)">
                <span class="text">{{ item.text }}</span>
            </li>
        </TransitionGroup>
    </Transition>
</template>

<style lang="scss" scoped>
ul.content {
    height: calc(var(--AppHeight) - 20px - var(--TitleHeight) - 40px);
    padding: 5px 15px;
    margin: 0 5px;
    overflow-y: scroll;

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
            outline: 1px dashed var(--FoucsColor);
        }

        &.drag-enter {
            outline: 1px dashed var(--FoucsColor);
        }

        span.text {
            display: block;
            overflow: hidden;
            height: var(--ContentItemTextHeight);
            color: var(--ContentItemFontColor);
            font-size: var(--ContentItemFontSize);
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

.drag-move {
    transition: all 0.5s ease;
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
    // position: absolute;
}

</style>
