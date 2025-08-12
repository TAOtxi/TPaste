import { computed, ref, type Ref } from "vue"

interface IConfig {
    theme: string
    historyMaxCount: number
    expireDay: number
    language: string
}

const defaultConfig: IConfig = {
    theme: 'default',
    historyMaxCount: 500,
    expireDay: 14,
    language: 'zh-CN',
}

class ConfigModel {
    private config: Ref<IConfig> = ref({...defaultConfig})
    constructor() {
        this.load()
    }
    load() {
        // TODO
        // Read from file..
        this.config = ref({...defaultConfig})

    }

    setConfig<K extends keyof IConfig>(key: K, value: IConfig[K]) {
        this.config.value[key] = value
    }
    getConfig<K extends keyof IConfig>(key: K) {
        return computed({
            get: () => this.config.value[key],
            set: (value: IConfig[K]) => {
                this.config.value[key] = value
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




