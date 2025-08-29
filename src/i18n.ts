import { createI18n } from 'vue-i18n'
import { getConfigModelInstance } from '@/model/config'

const configModel = getConfigModelInstance()
const language = configModel.getConfig('Language')

const i18n = createI18n({
    legacy: false,
    locale: language.value,
    fallbackLocale: 'English',
    messages: {
        '简体中文': {
            tab: {
                recent: '最近',
                star: '收藏',
                default: '标签',
                menu: {
                    addTag: '添加标签',
                    deleteTag: '删除标签',
                    renameTag: '重命名标签',
                    moveTotheFarLeft: '移动到最左边',
                    newTag: '新标签',
                }
            },
            setting: {
                appTheme: '界面主题',
                languageSetting: '语言',
                historyMaxCount: '历史最大条数',
                expireTime: '过期时间',
                appWidth: '软件宽度',
                appHeight: '软件高度',
                clipboardData: '剪贴板数据',
                importData: '导入数据',
                exportData: '导出数据',
                items: '条',
                day: '天',
                hideTitle: '隐藏标题'
            },
            content: {
                menu: {
                    adaptContent: '适应文本内容',
                    tag: '标签',
                    moveToTop: '移动到顶部',
                    delete: '删除',
                }
            }
        },
        'English': {
            tab: {
                recent: 'Recent',
                star: 'Star',
                default: 'Tag',
                menu: {
                    addTag: 'Add Tag',
                    deleteTag: 'Delete Tag',
                    renameTag: 'Rename Tag',
                    moveTotheFarLeft: 'Move to the Far Left',
                    newTag: 'New Tag',
                }
            },
            setting: {
                appTheme: 'App Theme',
                languageSetting: 'Language',
                historyMaxCount: 'History Max Count',
                expireTime: 'Expire Time',
                appWidth: 'App Width',
                appHeight: 'App Height',
                clipboardData: 'Clipboard Data',
                importData: 'Import Data',
                exportData: 'Export Data',
                items: 'Items',
                day: 'Day',
                hideTitle: 'Hide Title'
            },
            content: {
                menu: {
                    adaptContent: 'Adapt Content',
                    tag: 'Tag',
                    moveToTop: 'Move to Top',
                    delete: 'Delete',
                }
            }
        }
    }
})

export default i18n