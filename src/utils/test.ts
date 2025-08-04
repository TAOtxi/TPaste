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

// div {
//     position: absolute;
//     min-width: 70px;
//     min-height: 30px;
//     border-radius: 8px;
//     padding: 5px 10px;
//     outline: none;
//     box-shadow: 2px 1px 7px rgba(0, 0, 0, 0.5);
//     background-color: var(--BackgroundColor);
//     cursor: pointer;
//     display: flex;
//     justify-content: center;
//     align-items: center;

//     &:hover {
//         outline: 1px dashed var(--FoucsColor);
//     }
// }

import { onMounted, onUnmounted, onBeforeUnmount } from 'vue'
function useTest(x: number, y: number, text: string, callback: (arg?: any) => void) {
    const button = document.createElement('div')
    const span = document.createElement('span')
    button.style.position = 'absolute'
    button.style.left = x + 'px'
    button.style.top = y + 'px'
    button.style.borderRadius = '8px'
    button.style.padding = '5px 10px'
    button.style.boxShadow = '2px 1px 7px rgba(0, 0, 0, 0.5)'
    button.style.backgroundColor = 'var(--BackgroundColor)'
    button.style.cursor = 'pointer'
    button.style.display = 'flex'
    button.style.justifyContent = 'center'
    button.style.alignItems = 'center'
    span.textContent = text

    const mouseenter = () => {
        button.style.outline = '1px dashed var(--FoucsColor)'
    }
    const mouseleave = () => {
        button.style.outline = 'none'
    }

    onMounted(() => {
        button.addEventListener('click', callback)
        button.addEventListener('mouseenter', mouseenter)
        button.addEventListener('mouseleave', mouseleave)
        button.appendChild(span)
        document.getElementById('window')?.appendChild(button)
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

function test() {
}

export {
    getRandomIcon,
    test,
    useTest,
}