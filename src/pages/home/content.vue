<script setup lang="ts">
import { getCurrentWindow } from '@tauri-apps/api/window';
import { getDataModelInstance } from '@/model/data';
import storeModel from '@/model/store'
import { ref, onMounted, computed, inject, nextTick, watch, markRaw } from 'vue'
import contextMenu from '@/components/contextMenu.vue'
import type { WritableComputedRef } from 'vue'
import { useMenu, Menu } from '@/model/menu'

import { useI18n } from 'vue-i18n'
const { t } = useI18n()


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

// let menu: Menu;
// onMounted(async () => {
//     menu = await Menu.new({
//         items: [
//             {
//                 id: 'content.menu.adaptContent',
//                 text: t('content.menu.adaptContent'),
//                 icon: '../src/assets/images/logo.png',
//                 action: () => {
//                     console.log('adaptContent');
//                 },
//             },
//             {
//                 id: 'content.menu.tag',
//                 text: t('content.menu.tag'),
//                 icon: '../src/assets/images/logo.png',
//                 action: () => {
//                     console.log('tag');
//                 },
//             },
//             {
//                 id: 'content.menu.moveToTop',
//                 text: t('content.menu.moveToTop'),
//                 icon: '../src/assets/images/logo.png',
//                 action: () => {
//                     console.log('moveToTop');
//                 },
//             },
//             {
//                 id: 'content.menu.delete',
//                 text: t('content.menu.delete'),
//                 icon: '../src/assets/images/logo.png',
//                 action: () => {
//                     console.log('delete');
//                 },
//             },
//         ],
//     });
// })

// async function handleMenuClick(e: MouseEvent, itemIndex: number) {
//     e.preventDefault()
//     await menu.popup()
// }


const tagList = computed(() => dataModel.getData().map(item => item.tag))
function updateMenuTagList() {
    return tagList.value.map(
        (tag, tabIndex) => ({
            text: tag, beSelected: tabIndex === currentTab.value,
            disabled: tabIndex === currentTab.value,
            action: (itemIndex: number) => {
                const content = document.getElementById('content') as HTMLElement
                const item = content.querySelector(`#content > li:nth-child(${itemIndex + 1})`) as HTMLElement
                item.style.width = content.clientWidth - 30 + 'px'
                dataModel.moveItemToOtherTag(currentTab.value, tabIndex, itemIndex)
            }
        })
    )
}

import { BringForward, Delete, PreviewOpen, TagOne } from '@icon-park/vue-next'
const { menuStatus, menuPos, handleMenuClick } = useMenu('#window', '#window')
const menu = new Menu([
    [
        {
            text: computed(() => t('content.menu.adaptContent')), leftIcon: markRaw(PreviewOpen),
            action: (itemIndex: number) => {
                const content = document.getElementById('content') as HTMLElement
                const item = content.children[itemIndex] as HTMLElement
                item.classList.toggle('expand')
            },
        },
        {
            id: 'content.menu.tag',
            text: computed(() => t('content.menu.tag')), leftIcon: markRaw(TagOne),
            subMenu: updateMenuTagList()
        },
    ], [
        {
            text: computed(() => t('content.menu.moveToTop')), leftIcon: markRaw(BringForward),
            action: (itemIndex: number) => {
                dataModel.moveItem(currentTab.value, itemIndex, 0)
            }
        },
    ],
    [
        { text: computed(() => t('content.menu.delete')), leftIcon: markRaw(Delete), action: deleteItem }
    ]
])
const menuTag = menu.getMenu('content.menu.tag')
watch([tagList, currentTab], () => {
    if (menuTag) {
        menuTag.subMenu = menu.newMenu(updateMenuTagList())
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

function handleClick(itemIndex: number) {
    const item = dataModel.getItem(currentTab.value, itemIndex)
    if (item) {
        navigator.clipboard.writeText(item.text)
        getCurrentWindow().hide()
    }
}

const moveDirection = ref('contentToLeft')
watch(currentTab, (newValue, oldValue) => {
    if (oldValue > newValue) {
        moveDirection.value = 'contentToRight'
    }
    else if (oldValue < newValue) {
        moveDirection.value = 'contentToLeft'
    }
})

const menuData = menu.getData()
onMounted(() => {
    const content = document.getElementById('content')
    const firstChild = content?.firstElementChild as HTMLElement
    firstChild?.focus()
})
</script>

<template>
    <Transition name="menu-animation">
        <contextMenu v-if="menuStatus.active" class="topMenu" :itemIndex="menuStatus.itemIndex" :data="menuData"
            v-model:topActive="menuStatus.active" :pos="menuPos">
        </contextMenu>
    </Transition>
    <div class="contentContainer">
        <Transition :name="moveDirection">
            <TransitionGroup tag="ul" name="drag" class="content" id="content" :key="currentTab" @scroll="handleScroll">
                <li class="contentItem" v-for="(item, itemIndex) in dataModel.getTag(currentTab)?.items" :key="item.id"
                    tabindex="0" draggable="true" @dragenter.self.prevent="dragEnter" @dragleave.self="dragLeave"
                    @dragover.prevent @dragstart="dragStart($event, itemIndex)"
                    @drop.prevent="dragDrop($event, itemIndex)" @keydown="handleKeyDown($event, itemIndex)"
                    @click="handleClick(itemIndex)" @contextmenu.prevent="handleMenuClick($event, itemIndex)">
                    <span class="text">{{ item.text }}</span>
                </li>
            </TransitionGroup>
        </Transition>
    </div>
</template>

<style lang="scss" scoped>
div.contentContainer {
    position: relative;
    height: 100vh;
    overflow: hidden;
    display: flex;
    flex-direction: row;
}

ul.content {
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
