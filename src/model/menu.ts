import { computed, isRef, nextTick, onMounted, onUnmounted, ref, unref } from 'vue'
import type { ComputedRef, Ref } from 'vue'
import storeModel from '@/model/store';
import { Pic, Right, CheckSmall, Bookmark, BookOpen, Level, DifferenceSet } from '@icon-park/vue-next'
import type { Icon } from '@icon-park/vue-next/lib/runtime'

function getRandomIcon() {
    const icons = [Pic, Bookmark, BookOpen, Level, DifferenceSet]
    const index = Math.floor(Math.random() * icons.length)
    return icons[index]
}

interface MenuItemInterface {
    name: string | Ref<string>
    leftIcon?: Icon | null
    rightIcon?: Icon | null
    handler?: ((arg?: any) => void) | null
    disabled?: boolean
    key?: string | null
    beSelected?: boolean
    subMenu?: MenuItemInterface[][] | MenuItemInterface[] | Ref<MenuItemInterface>[] | Ref<MenuItemInterface>[][] | null
}

class MenuItem implements MenuItemInterface {
    name: string | Ref<string>
    leftIcon: Icon
    rightIcon: Icon
    handler: ((arg?: any) => void) | null
    disabled: boolean
    key: string | null
    beSelected: boolean
    isSubMenu: boolean

    constructor(item: MenuItemInterface) {
        this.name = item.name
        this.leftIcon = item.leftIcon ?? getRandomIcon()
        this.key = item.key ?? null
        this.handler = item.handler ?? null
        this.beSelected = item.beSelected ?? false

        this.isSubMenu = !!item.subMenu
        if (item.rightIcon) {
            this.rightIcon = item.rightIcon
        }
        else if (this.isSubMenu) {
            this.rightIcon = Right
        }
        else {
            this.rightIcon = CheckSmall
        }

        // 如果是二级菜单就不禁用
        // 如果不是二级菜单且没带处理函数就禁用
        this.disabled = item.disabled ?? (!this.isSubMenu && !this.handler);
    }
}

function is2dArray(arr: any): arr is any[][] {
    return Array.isArray(arr) && (arr.length !== 0 && arr.every(item => Array.isArray(item)))
}

function isMenuItemInterface(item: any): item is MenuItemInterface {
    return typeof item.name === 'string' || isRef(item.name)
}

function buildData(data: MenuItemInterface[] | MenuItemInterface[][] | Ref<MenuItemInterface>[] |
    Ref<MenuItemInterface>[][] | Ref<MenuItemInterface[]> | Ref<MenuItemInterface[][]> | null) {
    // if (Array.) { }
    if (is2dArray(data)) {
        return data.map(block => block.map(item => {
            if (isMenuItemInterface(item)) {
                return { menu: computed(() => new MenuItem(item)), subMenu: item.subMenu }
            }
            if (isRef(item)) {
                return { menu: computed(() => new MenuItem(item.value)), subMenu: item.value.subMenu }
            }
            console.warn('buildData 未处理的数据类型', item)
            return null
        }).filter(item => item !== null))
    }
    if (Array.isArray(data)) {
        return [data.map(item => {
            if (isMenuItemInterface(item)) {
                return { menu: computed(() => new MenuItem(item)), subMenu: item.subMenu }
            }
            if (isRef(item)) {
                return { menu: computed(() => new MenuItem(item.value)), subMenu: item.value.subMenu }
            }
            console.warn('buildData 未处理的数据类型', item)
            return null
        }).filter(item => item !== null)]
    }
    if (!data) {
        return null
    }
    console.warn('buildData 未处理的数据类型', data)
    return null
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
    buildData,
    useMenu
}

export type { MenuItemInterface }
