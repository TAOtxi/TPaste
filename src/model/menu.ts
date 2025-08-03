import { getRandomIcon } from '@/utils/test'
import { isRef, unref } from 'vue'
import type { Ref } from 'vue'

function isMenuItemInterfaceArray(arr: any): arr is MenuItemInterface[] {
    return Array.isArray(arr) && (arr.length !== 0 && typeof arr[0].name === 'string')
}

function isMenuItemInterface2DArray(arr: any): arr is MenuItemInterface[][] {
    return Array.isArray(arr)
        && (arr.length !== 0 && Array.isArray(arr[0]))
        && (arr[0].length !== 0 && typeof arr[0][0].name === 'string'
            && !(arr[0][0] instanceof MenuItem))
}

function isMenuItem2DArray(arr: any): arr is MenuItem[][] {
    return Array.isArray(arr)
        && (arr.length !== 0 && Array.isArray(arr[0]))
        && (arr[0].length !== 0 && arr[0][0] instanceof MenuItem)
}


interface MenuItemInterface {
    name: string
    leftIcon?: string
    rightIcon?: string
    handler?: (arg?: any) => void
    disabled?: boolean
    key?: string
    beSelected?: boolean
    subMenu?: MenuItemInterface[][] | MenuItemInterface[] | Ref<MenuItemInterface[]> | Ref<MenuItemInterface[][]>
}

class MenuItem {
    name: string
    leftIcon: string
    rightIcon: string
    handler: ((arg?: any) => void) | null
    disabled: boolean
    key: string | null
    beSelected: boolean
    subMenu: MenuItem[][] | null
    isSubMenu: boolean
    activeSubMenu: boolean

    constructor(item: MenuItemInterface) {
        this.name = item.name
        this.leftIcon = item.leftIcon ?? getRandomIcon()
        this.key = item.key ?? null
        this.handler = item.handler ?? null
        this.beSelected = item.beSelected ?? false
        this.activeSubMenu = false

        this.subMenu = MenuItem.buildData(unref(item.subMenu) ?? null)
        this.isSubMenu = !!this.subMenu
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

    static buildData(data: MenuItemInterface[] | MenuItemInterface[][] | MenuItem[][] | null) {
        if (isMenuItemInterfaceArray(data)) {
            return [data.map(item => new MenuItem(item))]
        }
        if (isMenuItemInterface2DArray(data)) {
            return data.map(block =>
                block.map(item => new MenuItem(item))
            )
        }
        if (isMenuItem2DArray(data)) {
            return data
        }
        return null
    }
}


export {
    MenuItem
}

export type { MenuItemInterface }
