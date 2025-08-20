import { computed, ref, type Ref } from "vue"
import { exists, BaseDirectory, writeTextFile, readTextFile, watch, type WatchEvent } from '@tauri-apps/plugin-fs';

interface StyleConfig {
    BorderRadius: string
    FontColor: string
    FoucsColor: string
    BackgroundColor: string
    BorderColor: string
    AppBackgroundColor: string
    TitleHeight: string
    TitleFontSize: string
    TabFontSize: string
    ContentItemMinHeight: string
    ContentItemTextHeight: string
    ContentItemFontSize: string
    ContentItemFontColor: string
    ContentItemBackgroundColor: string
    ContentItemHoverBackgroundColor: string
    MenuBackgroundColor: string
    MenuHoverBackgroundColor: string
    MenuDivideBackgroundColor: string
    ButtonFontColor: string
    ButtonDisabledFontColor: string
    ButtonBorderColor: string
    ButtonHoverFontColor: string
    ButtonHoverBorderColor: string
    ButtonHoverBackgroundColor: string
    ButtonPrimaryFontColor: string
    ButtonPrimaryDisabledFontColor: string
    ButtonPrimaryBackgroundColor: string
    ButtonPrimaryHoverBackgroundColor: string
    Themes?: Record<string, Partial<Omit<StyleConfig, "Themes">>>
}


const defaultStyle: StyleConfig = {
    BorderRadius: '8px',
    FontColor: 'black',
    FoucsColor: '#055dff',
    BackgroundColor: 'white',
    BorderColor: 'rgb(220, 223, 230)',
    AppBackgroundColor: '#f1f1f1',
    TitleHeight: '40px',
    TitleFontSize: '25px',
    TabFontSize: '15px',
    ContentItemMinHeight: '40px',
    ContentItemTextHeight: '20px',
    ContentItemFontSize: '13px',
    ContentItemFontColor: '#363636',
    ContentItemBackgroundColor: '$BackgroundColor',
    ContentItemHoverBackgroundColor: '#F0F0F0',
    MenuBackgroundColor: '#FDFCFC',
    MenuHoverBackgroundColor: '#F0F0F0',
    MenuDivideBackgroundColor: '#EEEEEE',

    ButtonFontColor: 'rgb(96, 98, 102)',
    ButtonDisabledFontColor: 'rgb(190, 190, 190)',
    ButtonBorderColor: '$BorderColor',
    ButtonHoverFontColor: 'rgb(64, 158, 255)',
    ButtonHoverBorderColor: 'rgb(33, 61, 91)',
    ButtonHoverBackgroundColor: 'rgb(236, 245, 255)',

    ButtonPrimaryFontColor: 'rgb(255, 255, 255)',
    ButtonPrimaryDisabledFontColor: 'rgb(190, 190, 190)',
    ButtonPrimaryBackgroundColor: 'rgb(64, 158, 255)',
    ButtonPrimaryHoverBackgroundColor: 'rgb(121, 187, 255)',

    Themes: {
        dark: {
            FontColor: 'rgba(235, 235, 245, 0.6)',
            FoucsColor: '#569CD6',
            BorderColor: 'rgb(76, 77, 79)',
            BackgroundColor: '#1D1D1D',
            ButtonFontColor: 'rgb(207, 211, 220)',
            ButtonDisabledFontColor: 'rgb(120, 120, 120)',
            ButtonBorderColor: '$BorderColor',
            ButtonHoverBorderColor: 'rgb(198, 226, 255)',
            ButtonHoverBackgroundColor: 'rgb(24, 34, 43)',

            ButtonPrimaryHoverBackgroundColor: 'rgb(51, 117, 185)',

            AppBackgroundColor: '#1F1F1F',
            MenuBackgroundColor: '#1B1C1C',
            MenuHoverBackgroundColor: '#323333',
            MenuDivideBackgroundColor: '#4B5456',
            ContentItemFontColor: '$FontColor',
            ContentItemBackgroundColor: '#303030',
        }
    }
}

class StyleModel {
    private styleConfig: Ref<StyleConfig> = ref({ ...defaultStyle })
    private styleFileName = 'style.json'
    private timer: number | null = null

    async init() {
        this.styleConfig.value = await this.loadFromFile()
        this.styleToCss()

        const unwatch = await watch(this.styleFileName, async (e: WatchEvent) => {
            if (e.type === 'any' || e.type === 'other' || !('modify' in e.type))
                return

            this.styleConfig.value = await this.loadFromFile()
            this.styleToCss()
        }, { baseDir: BaseDirectory.AppConfig })
    }

    styleToCss() {
        let css: string = 'html {\n'
        for (let key in this.styleConfig.value) {
            let value = this.styleConfig.value[key as keyof StyleConfig];
            if (typeof value === 'string') {
                css += `\t--${key}: ${value};\n`
            }
        }
        css += '}\n'
        for (let key in this.styleConfig.value['Themes']) {
            css += `\n.${key} {\n`
            let theme = this.styleConfig.value['Themes'][key]
            for (let key in theme) {
                let value = theme[key as keyof StyleConfig['Themes']]
                css += `\t--${key}: ${value};\n`
            }
            css += '}\n'
        }

        css = css.replace(/\$[a-zA-Z0-9_]+/g, (match) => {
            return `var(--${match.slice(1)})`
        })
        if (document.querySelector('style#custom-style')) {
            document.querySelector('style#custom-style')!.textContent = css
            return
        }
        const style = document.createElement('style')
        style.id = 'custom-style'
        style.textContent = css
        document.head.appendChild(style)
    }

    delayChange(delayTime: number = 5000) {
        if (this.timer) {
            clearTimeout(this.timer)
        }
        this.timer = setTimeout(() => {
            this.timer = null
            this.styleToCss()
            this.saveToFile(this.styleConfig.value)
        }, delayTime)
    }

    async saveToFile(styleData: StyleConfig) {
        await writeTextFile(this.styleFileName, JSON.stringify(styleData, null, 4), { baseDir: BaseDirectory.AppConfig })
    }

    async loadFromFile() {
        const result = await exists(this.styleFileName, { baseDir: BaseDirectory.AppConfig })
        if (!result) {
            this.saveToFile(defaultStyle)
            return defaultStyle
        }
        let style = await readTextFile(this.styleFileName, { baseDir: BaseDirectory.AppConfig })
        return { ...defaultStyle, ...JSON.parse(style) } as StyleConfig
    }

    setStyle<K extends Exclude<keyof StyleConfig, "Themes">>(name: K, value: StyleConfig[K], delayTime: number = 2000) {
        this.styleConfig.value[name] = value
        document.documentElement.style.setProperty(`--${name}`, value)
        this.delayChange(delayTime)
    }
    getStyle<K extends Exclude<keyof StyleConfig, "Themes">>(name: K) {
        return computed({
            set: (value: StyleConfig[K]) => {
                this.setStyle(name, value)
            },
            get: () => {
                return this.styleConfig.value[name]
            }
        })
    }

    getStyleWithoutUnit<K extends Exclude<keyof StyleConfig, "Themes">>(name: K, unit: string = 'px') {
        return computed({
            set: (value: StyleConfig[K]) => {
                this.setStyle(name, value + unit)
            },
            get: () => {
                return parseInt(this.styleConfig.value[name].replace(unit, ''))
            }
        })
    }

    getThemeList() {
        return Object.keys(this.styleConfig.value['Themes'] || {})
    }



    async loadStyle() {
        // TODO
        // 从文件读取样式配置
        let style = await this.loadFromFile()
        this.styleConfig.value = {
            ...defaultStyle,
            ...style
        }
    }
}

const styleModel = new StyleModel()
export function getStyleModelInstance() {
    return styleModel
}
