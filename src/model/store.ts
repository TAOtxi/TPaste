interface IItem {
    label?: string
    type?: string
    from?: string
    value: any
}

class Container {
    private data: IItem[] = []
    add(item: IItem) {
        item.label = item.label ?? crypto.randomUUID()
        this.data.push(item)
        return item.label
    }
    get(label: string) {
        return this.data.filter(item => item.label === label)
    }
    getFromType(type: string) {
        return this.data.filter(item => item.type === type)
    }
    deleteFromType(type: string) {
        this.data = this.data.filter(item => item.type !== type)
    }
    delete(label: string) {
        this.data = this.data.filter(item => item.label !== label)
    }
}

const storeModel = new Container()
export default storeModel
