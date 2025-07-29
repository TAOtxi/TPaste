<script setup lang="ts">
import { ref, onMounted } from 'vue'


interface MenuItem {
    name: string
    key?: string
    icon?: string
    handler?: () => void
    disabled?: boolean
    subMenu?: MenuItem[]
    isSubMenu?: boolean
}

const menuData = ref<MenuItem[][]>([
    [{
        name: '新建文件',
        handler: () => {
            console.log('新建文件')
        },
    },
    {
        name: '打开文件夹',
        handler: () => {
            console.log('打开文件夹')
        },
    },
    {
        name: '保存',
        handler: () => {
            console.log('保存')
        },
    }
    ], [{
        name: '剪切',
        handler: () => {
            console.log('剪切')
        },
    }, {
        name: '复制',
        handler: () => {
            console.log('复制')
        },
    }, {
        name: '粘贴',
        handler: () => {
            console.log('粘贴')
        },
    }], [{
        name: '搜索',
        handler: () => {
            console.log('搜索')
        },
    }, {
        name: '设置',
        handler: () => {
            console.log('设置')
        },
    }], [{
        name: '删除',
        handler: () => {
            console.log('删除')
        },
    }]
])

function check(menu: MenuItem[]) {
    menu.forEach(item => {
        if (item.subMenu !== undefined) {
            item.isSubMenu = true
            check(item.subMenu)
        }
        else {
            item.isSubMenu = false
        }
        if (item.disabled === undefined) {
            item.disabled = false
        }
        if (item.handler === undefined) {
            item.handler = () => { }
        }
        if (item.icon === undefined) {
            item.icon = '../assets/images/inner-shadow-right.svg'
        }
    })
}

onMounted(() => {
    menuData.value.forEach(block => {
        check(block)
    });
})
</script>

<template>
    <ul class="contextMenu">
        <slot>
            <div v-for="block in menuData">
                <li v-for="item in block">
                    <img :src="item.icon" :alt="item.name">
                    <span>{{ item.name }}</span>
                </li>
            </div>
        </slot>
    </ul>
</template>

<style lang="scss" scoped>
.contextMenu {
    position: absolute;
    top: 150px;
    left: 150px;
    width: 150px;
    border-radius: 8px;
    box-shadow: 1px 2px 3px rgba(0, 0, 0, 0.1);
    z-index: 999;
    background-color: #fff;
    display: flex;
    flex-direction: column;
    padding: 10px 0;

    div {
        width: 100%;
        display: flex;
        flex-direction: column;

        li {
            width: 100%;
            height: 30px;
            display: flex;
            flex-direction: row;
            align-items: center;
            justify-content: flex-start;
            padding: 0 10px;
            cursor: pointer;
        }
    }
}
</style>