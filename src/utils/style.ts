import { ref, computed } from "vue"

interface StyleConfig {
    BorderRadius: string
    FontColor: string
    FoucsColor: string
    BackgroundColor: string
    AppWidth: string
    AppHeight: string
    AppBackgroundColor: string
    TitleHeight: string
    TitleFontSize: string
    TabFontSize: string
    ContentItemMinHeight: string
    ContentItemTextHeight: string
    ContentItemFontSize: string
    ContentItemFontColor: string
    ContentItemBackgroundColor: string
    MenuBackgroundColor: string
    MenuHoverBackgroundColor: string
    MenuDivideBackgroundColor: string
    Themes?: Record<string, Partial<Omit<StyleConfig, "Themes">>>
}


const defaultStyle: StyleConfig = {
    BorderRadius: '8px',
    FontColor: 'black',
    FoucsColor: '#055dff',
    BackgroundColor: 'white',
    AppBackgroundColor: '#f1f1f1',
    AppWidth: '357px',
    AppHeight: '500px',
    TitleHeight: '40px',
    TitleFontSize: '25px',
    TabFontSize: '15px',
    ContentItemMinHeight: '40px',
    ContentItemTextHeight: '20px',
    ContentItemFontSize: '13px',
    ContentItemFontColor: '#363636',
    ContentItemBackgroundColor: '$BackgroundColor',
    MenuBackgroundColor: '#f5f5f5',
    MenuHoverBackgroundColor: '#F0F0F0',
    MenuDivideBackgroundColor: '#EEEEEE',

    Themes: {
        dark: {
            FontColor: 'rgba(235, 235, 245, 0.6)',
            FoucsColor: '#569CD6',
            BackgroundColor: '#1D1D1D',
            AppBackgroundColor: '#1F1F1F',
            MenuBackgroundColor: '#1B1C1C',
            ContentItemFontColor: '$FontColor',
            ContentItemBackgroundColor: '#303030',
            MenuHoverBackgroundColor: '#323333',
            MenuDivideBackgroundColor: '#4B5456',
        }
    }
}

class StyleModel {
    private styleConfig = ref<StyleConfig>({ ...defaultStyle })
    public stylesheet = computed(() => {
        let css: string = ''
        for (let key in this.styleConfig.value) {
            let value = this.styleConfig.value[key as keyof StyleConfig];
            if (typeof value === 'string') {
                css += `--${key}: ${value};\n`
            }
        }

        // 提取css中所有的$key
        css = css.replace(/\$[a-zA-Z0-9_]+/g, (match) => {
            return this.getStyle(match.slice(1) as Exclude<keyof StyleConfig, "Themes">)
        })
        return css
    })

    constructor() {
        this.loadStyle()
    }

    setStyle(name: Exclude<keyof StyleConfig, "Themes">, value: string) {
        this.styleConfig.value[name] = value
    }

    getStyle(name: Exclude<keyof StyleConfig, "Themes">) {
        return this.styleConfig.value[name]
    }

    loadStyle() {
        // TODO
        // 从文件读取样式配置
        this.styleConfig.value = { ...defaultStyle }
        this.styleConfig.value = {
            ...defaultStyle,
            ...this.styleConfig.value
        }
    }

    toggleTheme(theme: string) {
        if (theme.toLowerCase() === 'default') {
            this.styleConfig.value = {
                ...defaultStyle
            }
            return true
        }

        const themeConfig = this.styleConfig.value.Themes?.[theme]
        if (themeConfig) {
            this.styleConfig.value = {
                ...defaultStyle,
                ...themeConfig
            }
            return true
        }
        return false
    }
}

const styleModel = new StyleModel()
export function getStyleModelInstance() {
    return styleModel
}
