<script setup lang="ts">
import type DataApplication from '@/utils/data';
import { ref, onMounted, computed, useTemplateRef } from 'vue'

const props = defineProps({
    customStyle: {
        type: Object,
        required: true
    }
})
const dataApplication = defineModel<DataApplication>('dataApplication', { required: true })
const currentIndex = defineModel<number>('currentIndex', { required: true })


let dragIndex: number = -1

const calcHeight = computed(() => {
    return parseInt(props.customStyle.maxHeight) - 2 * parseInt(props.customStyle.padding)
})

async function dragstart(e: DragEvent, index: number) {
    dragIndex = -1;
    if (!e.altKey) {
        e.dataTransfer?.setDragImage(new Image(), 0, 0);
        return
    }
    dragIndex = index;
}

function dragenter(e: DragEvent, index: number) {
    if (dragIndex === -1) {
        return
    }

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

function dragdrop(e: DragEvent, index: number) {
    if (dragIndex === -1) {
        return
    }
    dataApplication.value.moveItem(currentIndex.value, dragIndex, index)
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

onMounted(() => {
    const content = document.getElementById('content')
    const firstChild = content?.firstChild as HTMLElement
    firstChild?.focus()
})
</script>

<template>
    <TransitionGroup tag="ul" name="drag" class="content" id="content">
        <li v-for="(item, index) in dataApplication.data[currentIndex].items" :key="item.id" :style="props.customStyle"
            tabindex="0" draggable="true" @dragenter.prevent="dragenter($event, index)" @dragover.prevent
            @dragstart="dragstart($event, index)" @drop.prevent="dragdrop($event, index)" @keydown="handleKeyBoard">
            <span :style="{ height: `${calcHeight}px` }">{{ item.text }}</span>
        </li>
    </TransitionGroup>
</template>

<style scoped>
ul.content {
    height: calc(100% - 39px);
    width: calc(100% + 15px);
    padding-right: 15px;
    padding-top: 5px;
    padding-left: 3px;
    overflow-y: auto;

    li {
        line-height: 1.6;
        background-color: white;
        box-shadow: 1px 2px 3px rgba(0, 0, 0, 0.1);
        overflow: hidden;
    }

    li.drag:hover {
        cursor: grab;
    }

    li:focus {
        outline: 1px solid #055dff;
    }

    span {
        display: inline-block;
        overflow: hidden;
        color: #363636;
    }

    li:not(:last-child) {
        margin-bottom: 10px;
    }

    li:hover {
        cursor: pointer;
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
