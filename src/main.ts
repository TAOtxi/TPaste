import { createApp } from 'vue'
import App from './App.vue'
import { createI18n } from 'vue-i18n'

const app = createApp(App)
app.mount('#app')


const i18n = createI18n({
    legacy: false,
    locale: 'zh-CN',
    messages: {
        'zh-CN': {
            tab: {
                recent: '最近',
                star: '收藏',
                default: '标签'
            }
        },
        'en-US': {
            tab: {
                recent: 'Recent',
                star: 'Star',
                default: 'Tag'
            }
        }
    }
})

app.use(i18n)
