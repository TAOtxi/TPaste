import { ref, computed } from "vue"

interface StyleConfig {
    BorderRadius: string
    FontColor: string
    FoucsColor: string
    BackgroundColor: string
    BorderColor: string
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
    private styleConfig = ref<StyleConfig>({ ...defaultStyle })
    public stylesheet = computed(() => {
        let css: string = ''
        for (let key in this.styleConfig.value) {
            let value = this.styleConfig.value[key as keyof StyleConfig];
            if (typeof value === 'string') {
                css += `--${key}: ${value};\n`
            }
        }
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
