function outPutPosition(e: MouseEvent) {
    const target = e.target as HTMLElement
    console.clear()
    console.log(`target:\t ${target.tagName}`)
    console.log('isOutOfBound:\t', isOutOfBoundFromEvent(e))

    const rect = target.getBoundingClientRect()
    console.log(`(x1, y1):\t (${rect.left}, ${rect.top})`)
    console.log(`cursor:\t\t (${e.clientX}, ${e.clientY})`)
    console.log(`(x2, y2):\t (${rect.right}, ${rect.bottom})`)

    // 相对文档的位置
    // console.log(`pageX:\t ${e.pageX}, pageY:\t ${e.pageY}`)

    // 包含border的宽度
    // console.log(`width:\t ${target.offsetWidth}`)
    // console.log(`height:\t ${target.offsetHeight}`)

    // 相对父元素的位置
    console.log(`offsetLeft:\t ${target.offsetLeft}`)
    console.log(`offsetTop:\t ${target.offsetTop}`)

    // 不含border
    // console.log(`width:\t ${enterTarget.clientWidth}, height: ${enterTarget.clientHeight}`)

    // border宽度
    // console.log(`borderLeft:\t ${enterTarget.clientLeft}, borderTop:\t ${enterTarget.clientTop}`)
    // console.log(`scrollLeft:\t ${enterTarget.scrollLeft}, scrollTop:\t ${enterTarget.scrollTop}`)
}

function isOutOfBound(x: number, y: number, left: number, top: number, width: number, height: number, isContainBorder: boolean = false) {
    if (isContainBorder) {
        return x <= left || x >= left + width || y <= top || y >= top + height
    }
    return x < left || x > left + width || y < top || y > top + height
}

function isOutOfBoundFromEvent(e: MouseEvent, isContainBorder: boolean = false) {
    if (!(e instanceof MouseEvent)) {
        throw new Error('参数必须是MouseEvent类型')
    }

    const target = e.target as HTMLElement
    const x = e.clientX
    const y = e.clientY
    const rect = target.getBoundingClientRect()
    const left = rect.left
    const top = rect.top
    const width = rect.width
    const height = rect.height
    return isOutOfBound(x, y, left, top, width, height, isContainBorder)
}


import { onMounted, onUnmounted } from 'vue'
function useEventListener(target: any, event: string, callback: (arg?: any) => void) {
    if (typeof target === 'string') {
        target = document.getElementById(target)
    }
    if (!target) return
    onMounted(() => target.addEventListener(event, callback))
    onUnmounted(() => target.removeEventListener(event, callback))
}


export {
    outPutPosition,
    isOutOfBoundFromEvent,
    useEventListener
}