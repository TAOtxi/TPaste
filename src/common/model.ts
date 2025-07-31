import { getRandomIcon } from '@/utils/test'

export function isMenuItemArray(arr: any): arr is MenuItemInterface[] {
    return Array.isArray(arr) && (arr.length === 0 || 'name' in arr[0])
}

export function isMenuItem2DArray(arr: any): arr is MenuItemInterface[][] {
    return Array.isArray(arr) && (arr.length === 0 || Array.isArray(arr[0]))
}


export interface MenuItemInterface {
    name: string
    icon?: string
    handler?: () => void
    disabled?: boolean
    key?: string
    subMenu?: MenuItemInterface[][] | MenuItemInterface[]
}

export class MenuItem {
    name: string
    icon: string
    handler: (() => void) | null
    disabled: boolean
    key: string | null
    subMenu: MenuItem[][] | null
    isSubMenu: boolean
    activeSubMenu: boolean

    constructor(item: MenuItemInterface) {
        this.name = item.name
        this.icon = item.icon ?? getRandomIcon()
        this.key = item.key ?? null
        this.handler = item.handler ?? null
        this.activeSubMenu = false

        if (isMenuItemArray(item.subMenu)) {
            this.subMenu = [item.subMenu.map(item => new MenuItem(item))]
        }
        else if (isMenuItem2DArray(item.subMenu)) {
            this.subMenu = item.subMenu.map(subMenu => subMenu.map(item => new MenuItem(item)))
        }
        else {
            this.subMenu = null
        }

        this.isSubMenu = !!item.subMenu

        // 如果是二级菜单就不禁用
        // 如果不是二级菜单且没带处理函数就禁用
        this.disabled = item.disabled ?? (!this.isSubMenu && !this.handler);
    }
}