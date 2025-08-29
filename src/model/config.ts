import { computed, ref, type Ref } from "vue"
import { exists, BaseDirectory, writeTextFile, readTextFile, watch, type WatchEvent } from '@tauri-apps/plugin-fs';

interface IConfig {
    AppWidth: number
    AppHeight: number
    HideTitle: boolean
    Theme: string
    HistoryMaxCount: number
    ExpireDay: number
    Language: string
}

const defaultConfig: IConfig = {
    AppWidth: 357,
    AppHeight: 500,
    HideTitle: false,
    Theme: 'default',
    HistoryMaxCount: 500,
    ExpireDay: 14,
    Language: '简体中文',
}

class ConfigModel {
    private config: Ref<IConfig> = ref({ ...defaultConfig })
    private configFileName = 'config.json'
    private timer: number | null = null

    async init() {
        this.config.value = await this.loadFromFile()

        // watch(this.configFileName, async (e: WatchEvent) => {
        //     if (e.type === 'any' || e.type === 'other' || !('modify' in e.type))
        //         return

        //     this.config.value = await this.loadFromFile()
        // }, { baseDir: BaseDirectory.AppConfig })
    }

    delayChange(delayTime: number = 5000) {
        if (this.timer) {
            clearTimeout(this.timer)
        }
        this.timer = setTimeout(() => {
            this.timer = null
            this.saveToFile(this.config.value)
        }, delayTime)
    }

    async saveToFile(configData: IConfig) {
        await writeTextFile(this.configFileName, JSON.stringify(configData, null, 4), { baseDir: BaseDirectory.AppConfig })

    }

    async loadFromFile() {
        const result = await exists(this.configFileName, { baseDir: BaseDirectory.AppConfig })
        if (!result) {
            this.saveToFile(this.config.value)
            return defaultConfig
        }
        let config = await readTextFile(this.configFileName, { baseDir: BaseDirectory.AppConfig })
        return { ...defaultConfig, ...JSON.parse(config) } as IConfig
    }

    setConfig<K extends keyof IConfig>(key: K, value: IConfig[K]) {
        this.config.value[key] = value
        this.delayChange()

    }
    getConfig<K extends keyof IConfig>(key: K) {
        return computed({
            get: () => this.config.value[key],
            set: (value: IConfig[K]) => {
                this.config.value[key] = value
                this.delayChange()
            }
        })
    }
}

const configModel = new ConfigModel()
function getConfigModelInstance() {
    return configModel
}

export {
    getConfigModelInstance
}




