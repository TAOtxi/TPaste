import { getRandomIcon } from '@/utils/test'
import { computed, isRef, onMounted, onUnmounted, ref, unref } from 'vue'
import type { ComputedRef, Ref } from 'vue'
import { Pic, Right, CheckSmall } from '@icon-park/vue-next'
import type { Icon } from '@icon-park/vue-next/lib/runtime'

function is2dArray(arr: any): arr is any[][] {
    return Array.isArray(arr) && (arr.length !== 0 && arr.every(item => Array.isArray(item)))
}

function isMenuItemInterface(item: any): item is MenuItemInterface {
    return typeof item.name === 'string'
}


interface MenuItemInterface {
    name: string
    leftIcon?: Icon | null
    rightIcon?: Icon | null
    handler?: ((arg?: any) => void) | null
    disabled?: boolean
    key?: string | null
    beSelected?: boolean
    subMenu?: MenuItemInterface[][] | MenuItemInterface[] | Ref<MenuItemInterface>[] | Ref<MenuItemInterface>[][] | null
}

class MenuItem implements MenuItemInterface {
    name: string
    leftIcon: Icon
    rightIcon: Icon
    handler: ((arg?: any) => void) | null
    disabled: boolean
    key: string | null
    beSelected: boolean
    isSubMenu: boolean

    constructor(item: MenuItemInterface) {
        this.name = item.name
        this.leftIcon = item.leftIcon ?? Pic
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

function buildData(data: MenuItemInterface[] | MenuItemInterface[][] | Ref<MenuItemInterface>[] |
    Ref<MenuItemInterface>[][] | null) {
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

function useMenu() {
    const menuStatus = ref({
        active: false,
        itemIndex: -1,
        x: 0,
        y: 0,
    })

    function handleMenuClick(e: MouseEvent, index: number) {
        menuStatus.value.active = true
        menuStatus.value.itemIndex = index
        const windowElement = document.getElementById('window') as HTMLElement
        const rect = windowElement.getBoundingClientRect()
        menuStatus.value.x = e.clientX - rect.left
        menuStatus.value.y = e.clientY - rect.top
    }

    function handleMenuClose() {
        menuStatus.value.active = false
    }

    onMounted(() => {
        document.addEventListener('click', handleMenuClose)

    })
    onUnmounted(() => {
        document.removeEventListener('click', handleMenuClose)
    })


    return {
        menuStatus,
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
