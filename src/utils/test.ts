const basePath = './src/assets/images/'
const iconList = [
    'add-three.svg',
    'all-application.svg',
    'add-three.svg',
    'all-application.svg',
    'application-effect.svg',
    'delete-two.svg',
    'dislike.svg',
    'email-push.svg',
    'hamburger-button.svg',
    'inner-shadow-right.svg',
    'lightning.svg',
    'link.svg',
    'preview-close-one.svg',
    'setting-two.svg',
    'code.svg',
    'edit-one.svg',
    'layers.svg',
    'list-checkbox.svg'
]


function getRandomIcon() {
    const index = Math.floor(Math.random() * iconList.length)
    return basePath + iconList[index]
}

import { onMounted, onUnmounted, onBeforeUnmount } from 'vue'
function createButtonBar() {
    if (document.querySelector('#test-button-bar')) {
        return document.querySelector('#test-button-bar')
    }
    const bar = document.createElement('div')
    bar.id = 'test-button-bar'
    bar.style = `
        position: absolute;
        top: 120px;
        left: 50%;
        transform: translateX(-50%);
        height: 40px;
        display: flex;
        flex-direction: row;
        justify-content: flex-start;
        align-items: center;
        border-radius: 20px;
        overflow: hidden;
        box-shadow: 1px 2px 3px rgba(0, 0, 0, 0.1);
        outline: 1px solid var(--ButtonBorderColor);
    `
    document.body.appendChild(bar)
    return bar
}

function useTest(text: string, callback: (arg?: any) => void) {
    const bar = createButtonBar()
    const button = document.createElement('button')
    const span = document.createElement('span')
    span.textContent = text
    button.style = `
        height: 100%;
        width: 100px;
        overflow: hidden;
        padding: 5px 10px;
        background-color: var(--BackgroundColor);
        cursor: pointer;
        display: flex;
        justify-content: center;
        align-items: center;
        color: var(--ButtonFontColor);
        outline: 1px solid var(--ButtonBorderColor);
        border: none;
    `

    const mouseenter = () => {
        button.style.color = 'var(--ButtonHoverFontColor)';
        button.style.backgroundColor = 'var(--ButtonHoverBackgroundColor)';
    }
    const mouseleave = () => {
        button.style.color = 'var(--ButtonFontColor)';
        button.style.backgroundColor = 'var(--BackgroundColor)';
    }

    onMounted(() => {
        button.addEventListener('click', callback)
        button.addEventListener('mouseenter', mouseenter)
        button.addEventListener('mouseleave', mouseleave)
        button.appendChild(span)
        bar?.appendChild(button)
    })

    onUnmounted(() => {
        button.removeEventListener('click', callback)
        button.removeEventListener('mouseenter', mouseenter)
        button.removeEventListener('mouseleave', mouseleave)
    })

    onBeforeUnmount(() => {
        button.remove()
    })
}

interface a {
    test?: string
}

async function test() {
}

export {
    getRandomIcon,
    test,
    useTest,
}