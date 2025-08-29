import { computed, isRef, markRaw, nextTick, onMounted, onUnmounted, reactive, ref, unref } from 'vue'
import type { ComputedRef, Ref } from 'vue'
import storeModel from '@/model/store';
import { Pic, Right, CheckSmall, Bookmark, BookOpen, Level, DifferenceSet } from '@icon-park/vue-next'
import type { Icon } from '@icon-park/vue-next/lib/runtime'

function getRandomIcon() {
    const icons = [Pic, Bookmark, BookOpen, Level, DifferenceSet]
    const index = Math.floor(Math.random() * icons.length)
    return icons[index]
}

interface IMenuItem {
    id?: string | number,
    text: string | Ref<string>
    leftIcon?: Icon | null
    rightIcon?: Icon | null
    action?: ((arg?: any) => void) | null
    disabled?: boolean
    key?: string | null
    beSelected?: boolean
    subMenu?: IMenuItem[] | IMenuItem[][] | null
}

class MenuItem implements IMenuItem {
    text: string | Ref<string>
    leftIcon: Icon
    rightIcon: Icon
    action: ((arg?: any) => void) | null
    disabled: boolean
    beSelected: boolean
    hasSubMenu: boolean

    constructor(item: IMenuItem) {
        this.text = item.text
        this.leftIcon = item.leftIcon ?? markRaw(getRandomIcon())
        this.action = item.action ?? null
        this.beSelected = item.beSelected ?? false

        this.hasSubMenu = !!item.subMenu
        if (item.rightIcon) {
            this.rightIcon = item.rightIcon
        }
        else if (this.hasSubMenu) {
            this.rightIcon = markRaw(Right)

        }
        else {
            this.rightIcon = markRaw(CheckSmall)
        }

        // 如果是二级菜单就不禁用
        // 如果不是二级菜单且没带处理函数就禁用
        this.disabled = item.disabled ?? (!this.hasSubMenu && !this.action);
    }

    setText(text: string) {
        this.text = text
    }
    setAction(action: (arg?: any) => void) {
        this.action = action
    }
    setDisabled(disabled: boolean) {
        this.disabled = disabled
    }
    setBeSelected(beSelected: boolean) {
        this.beSelected = beSelected
    }
}

function is2dArray(arr: any): arr is any[][] {
    return Array.isArray(arr) && (arr.length !== 0 && arr.every(item => Array.isArray(item)))
}

function isMenuItemInterface(item: any): item is IMenuItem {
    return typeof item.text === 'string' || isRef(item.text)
}

interface IReturnItem {
    id?: string | number,
    menu: MenuItem
    subMenu: IReturnItem[][] | null
}

class Menu {
    private data: Ref<IReturnItem[][]> = ref([])
    constructor(data: IMenuItem[] | IMenuItem[][] | null | undefined) {
        const data_ = this.newMenu(data)
        if (data_) {
            this.data = ref(data_)
        }
    }

    getMenu(id?: string | number) {
        if (!this.data) {
            return null
        }
        for (const block of this.data.value) {
            for (const item of block) {
                if (item.id === id) {
                    return item
                }
            }
        }
    }

    getData() {
        return this.data
    }

    newMenu(data:
        IMenuItem[] | IMenuItem[][] | null | undefined): IReturnItem[][] | null {
        if (is2dArray(data)) {
            return data.map(block => block.map(item => {
                if (isMenuItemInterface(item)) {
                    return { id: item.id ?? crypto.randomUUID(), menu: new MenuItem(item), subMenu: this.newMenu(item.subMenu) }
                }
                console.warn('buildData 未处理的数据类型', item)
                return null
            }).filter(item => item !== null))
        }
        if (Array.isArray(data)) {
            return [data.map(item => {
                if (isMenuItemInterface(item)) {
                    return { id: item.id ?? crypto.randomUUID(), menu: new MenuItem(item), subMenu: this.newMenu(item.subMenu) }
                }
                console.warn('buildData 未处理的数据类型', item)
                return null
            }).filter(item => item !== null)]
        }
        if (data === undefined) {
            return null
        }
        console.warn('buildData 未处理的数据类型', data)
        return null
    }
}



function useMenu(stackingContext: string, boundElement: string) {
    const menuStatus = ref({
        active: false,
        itemIndex: -1
    })
    const menuPos = ref({
        left: -1,
        right: -1,
        top: -1,
        bottom: -1,
        offsetX: 0,
        offsetY: 0,
        leftBound: 0,
        rightBound: 1000000,
        topBound: 0,
        bottomBound: 1000000
    })

    async function handleMenuClick(e: MouseEvent, index: number) {
        const closeMenuFunc = storeModel.getFromType('closeMenu')
        closeMenuFunc?.map(item => item.value())
        await nextTick()

        menuStatus.value.active = true
        menuStatus.value.itemIndex = index
        const stackingContextElement = document.querySelector(stackingContext) as HTMLElement
        const stackingContextRect = stackingContextElement.getBoundingClientRect()

        const boundEle = document.querySelector(boundElement) as HTMLElement
        const boundRect = boundEle.getBoundingClientRect()
        menuPos.value.leftBound = boundRect.left
        menuPos.value.rightBound = boundRect.right
        menuPos.value.topBound = boundRect.top
        menuPos.value.bottomBound = boundRect.bottom

        menuPos.value.offsetX = -stackingContextRect.left
        menuPos.value.offsetY = -stackingContextRect.top
        menuPos.value.left = e.clientX
        menuPos.value.right = e.clientX
        menuPos.value.top = e.clientY
        menuPos.value.bottom = e.clientY
    }

    function handleMenuClose() {
        menuStatus.value.active = false
    }

    const label = crypto.randomUUID()
    onMounted(() => {
        document.addEventListener('click', handleMenuClose)
        document.addEventListener('wheel', handleMenuClose)
        storeModel.add({ label: label, type: 'closeMenu', value: handleMenuClose })
    })
    onUnmounted(() => {
        document.removeEventListener('click', handleMenuClose)
        document.removeEventListener('wheel', handleMenuClose)
        storeModel.delete(label)
    })

    return {
        label,
        menuStatus,
        menuPos,
        handleMenuClick,
        handleMenuClose
    }
}

export {
    MenuItem,
    Menu,
    useMenu
}

export type { IMenuItem as MenuItemInterface, IReturnItem }

// import { getDataModelInstance } from '@/model/data'
// const dataModel = getDataModelInstance()

// const c = ref(0)
// const b = computed(() => dataModel.getData().map(
//     (item, headIndex) => {console.log(1);return {
//         name: item.tag, beSelected: headIndex === c.value,
//         disabled: headIndex === c.value,
//         handler: (itemIndex: number) => {
//             const content = document.getElementById('content') as HTMLElement
//             const item = content.querySelector(`#content > li:nth-child(${itemIndex + 1})`) as HTMLElement
//             item.style.width = content.clientWidth - 30 + 'px'
//             dataModel.moveItemToOtherTag(c.value, headIndex, itemIndex)
//         }
//     }}))
// console.log(b.value)
// c.value = 5
// console.log(b.value)


