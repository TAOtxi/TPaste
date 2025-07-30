const icon = {
    basePath: './src/assets/images/',
    list: [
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
}

export function getIcon() {
    // 返回随机icon
    const index = Math.floor(Math.random() * icon.list.length)
    return icon.basePath + icon.list[index]
}