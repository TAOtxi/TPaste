import { createApp } from 'vue'
import App from './App.vue'
import i18n from './i18n'
import { getStyleModelInstance } from '@/model/style'
import { getConfigModelInstance } from './model/config';
import storeModel from './model/store';
import { getCurrentWindow, LogicalSize } from '@tauri-apps/api/window';
import { appConfigDir } from '@tauri-apps/api/path';
import { listen, TauriEvent } from '@tauri-apps/api/event';
import { exists, mkdir } from '@tauri-apps/plugin-fs';
import { TrayIcon, type TrayIconEvent } from '@tauri-apps/api/tray';
import { getName } from '@tauri-apps/api/app';

const appConfigDirPath = await appConfigDir()
const result = await exists(appConfigDirPath)
if (!result) {
    await mkdir(appConfigDirPath)
}

const styleModel = getStyleModelInstance()
await styleModel.init()
const configModel = getConfigModelInstance()
await configModel.init()

const appWidth = configModel.getConfig('AppWidth')
const appHeight = configModel.getConfig('AppHeight')

const currentWindow = getCurrentWindow()
await currentWindow.setSize(new LogicalSize(appWidth.value, appHeight.value))
currentWindow.onResized(({ payload: size }) => {
    appWidth.value = size.width
    appHeight.value = size.height
}).then()

listen(TauriEvent.WINDOW_BLUR, async () => {
    // close Menu when dragging
    const closeMenuFunc = storeModel.getFromType('closeMenu')
    // closeMenuFunc?.map(item => item.value())

    const isFocus = await currentWindow.isFocused()
    if (isFocus) return
    // currentWindow.hide()
}).then()

const options = {
    id: '1',
    icon: '../src/assets/images/logo.png',
    tooltip: await getName(),
    action: async (event: TrayIconEvent) => {
        if (event.type === 'Click') {
            if (event.button === 'Left') {
                currentWindow.show()
            } else if (event.button === 'Right') {
                currentWindow.hide()
            }
        }
    },
};

const preTray = await TrayIcon.getById('1')
if (preTray !== null) {
    await TrayIcon.removeById(preTray.id)
}
const tray = await TrayIcon.new(options);
await getCurrentWindow().setContentProtected(true);

const app = createApp(App)
app.use(i18n)
app.mount('#app')






