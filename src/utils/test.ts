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

function test() {
}

export {
    getRandomIcon,
    test
}