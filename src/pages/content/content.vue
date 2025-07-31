<script setup lang="ts">
import { getInstance } from '@/common/data';
import { ref, onMounted, computed, inject, onBeforeUnmount, type ComputedRef, nextTick } from 'vue'
import contextMenu from '@/components/contextMenu.vue'
import { type MenuItemInterface } from '@/common/model'
import { isOutOfBoundFromEvent } from '@/utils/function'

const props = defineProps({
    customStyle: {
        type: Object,
        required: true
    }
})

const dataModel = getInstance()
const currentIndex = inject('currentIndex') as ComputedRef<number>

const calcHeight = computed(() => {
    return parseInt(props.customStyle.maxHeight) - 2 * parseInt(props.customStyle.padding)
})

function dragstart(e: DragEvent, fromIndex: number) {
    if (e.dataTransfer) {
        //e.dataTransfer.dropEffect = 'move'
        e.dataTransfer.setData('itemIndex', fromIndex.toString())
        e.dataTransfer.setData('from', 'content')
    }
}

function dragenter(e: DragEvent) {
    const enterElement = e.target as HTMLElement
    enterElement.classList.add('drag-enter')

    // TODO: create enter swap animation
    // const container = document.getElementById('content-container')
    // if (container === null) {
    //     return
    // }
    // const dragFromEle = container.children[dragIndex]
    // const dragToEle = container.children[index]

    // container.removeChild(dragFromEle)
    // if (index < dragIndex) {
    //     dragToEle.before(dragFromEle);
    // } else {
    //     dragToEle.after(dragFromEle);
    // }
}

function dragleave(e: DragEvent) {
    if (isOutOfBoundFromEvent(e)) {
        const leaveElement = e.target as HTMLElement
        leaveElement.classList.remove('drag-enter')
    }
}

async function dragdrop(e: DragEvent, toIndex: number) {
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
    dataModel.moveItem(currentIndex.value, fromIndex, toIndex)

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

const menu = ref<{
    active: boolean
    x: number
    y: number
    data: MenuItemInterface[][]
}>({
    active: false,
    x: 0,
    y: 0,
    data: [
        [
            { name: '新建文件', handler: () => { console.log('新建文件') } },
            {
                name: '打开文件',
                subMenu: [
                    [{ name: '以 VSCode 打开' },
                    { name: '以 Chrome 打开' },
                    { name: '以 Firefox 打开' },
                    { name: '以 Edge 打开' },],
                    [{ name: '以 terminal 打开' }]
                ]
            },
            {
                name: '保存',
                subMenu: [
                    { name: '保存到当前文件夹' },
                    { name: '保存到桌面', handler: () => { console.log('保存到桌面') } }
                ]
            }
        ], [
            { name: '剪切' },
            { name: '复制' },
            { name: '粘贴' }
        ], [
            { name: '搜索' },
            { name: '设置' }
        ],
        [
            { name: '删除' }
        ]
    ]
})

function handleContextMenu(e: MouseEvent, index: number) {
    menu.value.active = true
    const windowElement = document.getElementById('window') as HTMLElement
    const rect = windowElement.getBoundingClientRect()
    menu.value.x = e.clientX - rect.left
    menu.value.y = e.clientY - rect.top
}

function hideMenu() {
    menu.value.active = false
}

onMounted(() => {
    const content = document.getElementById('content')
    const firstChild = content?.firstChild as HTMLElement
    firstChild?.focus()

    document.addEventListener('click', hideMenu)
})

onBeforeUnmount(() => {
    document.removeEventListener('click', hideMenu)
})
</script>

<template>
    <contextMenu v-model:active="menu.active" :data="menu.data" :style="{ left: `${menu.x}px`, top: `${menu.y}px` }">
    </contextMenu>
    <TransitionGroup tag="ul" name="drag" class="content" id="content">
        <li v-for="(item, itemIndex) in dataModel.getTag(currentIndex)?.items" :key="item.id" :style="props.customStyle"
            tabindex="0" draggable="true" @dragenter.self.prevent="dragenter" @dragleave.self="dragleave"
            @dragover.prevent @dragstart="dragstart($event, itemIndex)"
            @drop.prevent="dragdrop($event, itemIndex)" @keydown="handleKeyBoard"
            @contextmenu.prevent="handleContextMenu($event, itemIndex)">
            <span :style="{ height: `${calcHeight}px` }">{{ item.text }}</span>
        </li>
    </TransitionGroup>
</template>

<style lang="scss" scoped>
ul.content {
    height: calc(100% - 39px);
    width: 100%;
    padding: 5px 15px;
    overflow-y: auto;

    li {
        line-height: 1.6;
        background-color: white;
        box-shadow: 1px 2px 3px rgba(0, 0, 0, 0.1);
        overflow: hidden;

        &:focus {
            outline: 1px solid #055dff;
        }

        &:not(:last-child) {
            margin-bottom: 10px;
        }

        &:hover {
            cursor: pointer;
        }

        &.drag-enter {
            outline: 1px dashed #055dff;
        }
    }

    span {
        display: inline-block;
        overflow: hidden;
        color: #363636;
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
</style>
