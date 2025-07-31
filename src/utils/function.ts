function outPutPosition(e: MouseEvent) {
    const target = e.target as HTMLElement
    console.clear()
    console.log(`target:\t ${target.tagName}`)
    console.log(`cursor:\t (${e.clientX}, ${e.clientY})`)
    console.log(`(x, y):\t (${target.getBoundingClientRect().left}, ${target.getBoundingClientRect().top})`)

    // 相对文档的位置
    // console.log(`pageX:\t ${e.pageX}, pageY:\t ${e.pageY}`)

    // 包含border的宽度
    console.log(`width:\t ${target.offsetWidth}`)
    console.log(`height:\t ${target.offsetHeight}`)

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
    const left = target.getBoundingClientRect().left
    const top = target.getBoundingClientRect().top
    const width = target.offsetWidth
    const height = target.offsetHeight
    return isOutOfBound(x, y, left, top, width, height, isContainBorder)
}

export {
    outPutPosition,
    isOutOfBoundFromEvent
}