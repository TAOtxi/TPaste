import { getRandomIcon } from '@/utils/test'
import { computed, isRef, unref } from 'vue'
import type { ComputedRef, Ref } from 'vue'

function is2dArray(arr: any): arr is any[][] {
    return Array.isArray(arr) && (arr.length !== 0 && arr.every(item => Array.isArray(item)))
}

function isMenuItemInterface(item: any): item is MenuItemInterface {
    return typeof item.name === 'string'
}


interface MenuItemInterface {
    name: string
    leftIcon?: string | null
    rightIcon?: string | null
    handler?: ((arg?: any) => void) | null
    disabled?: boolean
    key?: string | null
    beSelected?: boolean
    subMenu?: MenuItemInterface[][] | MenuItemInterface[] | Ref<MenuItemInterface>[] | Ref<MenuItemInterface>[][] | null
}

class MenuItem implements MenuItemInterface {
    name: string
    leftIcon: string
    rightIcon: string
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
            this.rightIcon = './src/assets/images/right.svg'
        }
        else {
            this.rightIcon = './src/assets/images/check-small.svg'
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


export {
    MenuItem,
    buildData
}

export type { MenuItemInterface }
