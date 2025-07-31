import type { InjectionKey } from 'vue'

interface CommonStyle {
    borderRadius: string,
    fontSize: string,
}
const commonStyleKey: InjectionKey<CommonStyle> = Symbol()

interface CurrentStatus {
    currentIndex: number,
    updateCurrentIndex: (index: number) => boolean,
}
const currentStatusKey: InjectionKey<CurrentStatus> = Symbol()


export {
    commonStyleKey,
    currentStatusKey,
}


export type { CommonStyle, CurrentStatus }
