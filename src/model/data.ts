// import { v4 as uuidv4 } from 'uuid';
import { reactive } from 'vue'
import type { Reactive } from 'vue'

const MAX_LEN: number = 500

interface DataInterface {
    tagId: string,
    tag: string,
    items: {
        id: string,
        text: string,
        timestamp: number,
    }[]
}

const data: DataInterface[] = [
    {
        tagId: '0',
        tag: '最近',
        items: [
            { id: "72", text: "记不分明疑是梦，梦来还隔一重帘。", timestamp: 1734238419.5357656 },
            { id: "71", text: "不是每一个人都能成为伟大的艺术家，但是伟大的艺术家可以来自任何一个地方。", timestamp: 1734238413.823001 },
            { id: "70", text: "她去世时，自己并没有想象中那么悲伤，只是感到很失落。现在才知道，原来是那份悲伤被分散到我的整个余生了。", timestamp: 1734238412.4258242 },
            { id: "69", text: "暴雨中前进，伞是倒划天空的船。", timestamp: 1734238410.833305 },
            { id: "68", text: "这个世界对于笑话来讲是很残酷的，如果不好笑，它甚至活不到下一张嘴。", timestamp: 1734238404.9577072 },
            { id: "67", text: "人是万灵之长，智慧的差异是很小的，经历本身也是文化。", timestamp: 1734238403.960701 },
            { id: "66", text: "山一程，水一程，身向榆关那畔行，夜深千帐灯。", timestamp: 1734238403.1149647 },
            { id: "65", text: "世界上的男人 80%都抱有“她是不是喜欢我？”这样的想法而活 正因为如此 我才需要告诫自己 「永远都不要以为妹子喜欢你」", timestamp: 1734238402.3204925 },
            { id: "64", text: "相信十年后的八月，我们还会相遇。", timestamp: 1734238401.6094966 },
            { id: "63", text: "赢了萌王，输了京介", timestamp: 1734238399.822463 },
            { id: "62", text: "愿我如星君如月，夜夜流光相皎洁。", timestamp: 1734238399.0228207 },
            { id: "61", text: "当你面临死亡时，当你参加亲人葬礼的时候，当你看到无数的死亡时，你会真真切切地领悟它，看透它。最后化为四个字：即死领悟。", timestamp: 1734238398.247784 },
            { id: "60", text: "为了我，你就永远当个废物吧；为了能让我好好努力，就一生，都成为我的负担吧。", timestamp: 1734238397.4608958 },
            { id: "59", text: "波暖绿粼粼，燕飞来，好是苏堤才晓。", timestamp: 1734238396.682025 },
            { id: "58", text: "人总是贪婪的，就像最开始，我也只是想知道你的名字。", timestamp: 1734238395.854978 },
            { id: "57", text: "愿你的青春如花般绽放。", timestamp: 1734238394.982896 },
            { id: "56", text: "你呢，是这辈子没故事，想拥有一段故事，我呢，是故事太多，想给故事一个结局。", timestamp: 1734238394.1948285 },
            { id: "55", text: "痛苦犹如一艘船，欲望是指南针。", timestamp: 1734238393.4148035 },
            { id: "54", text: "嗯呐......软绵绵的人偶，来治愈你们的哟。", timestamp: 1734238392.8097196 },
            { id: "53", text: "人活着不就是为了蕾姆，艾米莉亚，碧翠丝，麻衣，雪乃，亚丝娜，炮姐，纱雾，英梨梨，加藤，霞之丘诗羽，真白…", timestamp: 1734238392.0805051 },
            { id: "52", text: "当遇到你时，大脑连上CSGO都会掉帧。", timestamp: 1734238391.36698 },
            { id: "51", text: "远看山有色，近听水无声。", timestamp: 1734238390.4726894 },
            { id: "50", text: "人生三大错觉，我能反杀，下一发能出金，她喜欢我。", timestamp: 1734238389.5542393 },
            { id: "49", text: "一辈子，能坚持做好一件事就很伟大了！", timestamp: 1734238388.735435 },
            { id: "48", text: "明明只是活着，哀伤却无处不在……", timestamp: 1734238387.8834133 },
            { id: "47", text: "喂？FFF团团长须川亮吗？这有一个要入团的！", timestamp: 1734238387.162655 },
            { id: "46", text: "生活是晨起暮落，日子是柴米油盐，喜欢烟火气的平淡与真实。", timestamp: 1734238386.3650565 },
            { id: "45", text: "我明白，洛克昂。我是只能选择战斗的破坏者，所以要战斗，为击败催生战争的人，粉碎这扭曲。", timestamp: 1734238385.5359511 },
            { id: "44", text: "老子就是一门炮。", timestamp: 1734238384.842807 },
            { id: "43", text: "我以为看到了你，便拥有了整个世界。却没想到你的梦里，早已有了我。", timestamp: 1734238384.0525637 },
            { id: "42", text: "憧憬是距离理解最遥远的感情。", timestamp: 1734238383.1735306 },
            { id: "41", text: "月色与雪色之间，你是第三种绝色。", timestamp: 1734238382.2727385 },
            { id: "40", text: "你，对，你，就是你，你是你。", timestamp: 1734238381.0052392 },
            { id: "39", text: "我正在，寻找着我自己……请问，您知道些什么吗？", timestamp: 1734238379.8300674 },
            { id: "38", text: "我希望兜兜转转之后那个人还是你。", timestamp: 1734238378.5520928 },
            { id: "37", text: "刀剑无眼，匠人有情。人情二字。不就是人类最引以为傲的事物吗？", timestamp: 1734238377.3472085 },
            { id: "36", text: "不要太小看人类了！", timestamp: 1734238376.161885 },
            { id: "35", text: "某些人和事，哪怕是路边的风景，可是只要看一眼，依然会让人觉得很美好。", timestamp: 1734238374.9994628 },
            { id: "34", text: "就连一直都无容身之地的我…也不是可以任意舍弃的生命。", timestamp: 1734238373.7162352 },
            { id: "33", text: "这个世界对于笑话来讲是很残酷的，如果不好笑，它甚至活不到下一张嘴。", timestamp: 1734238372.5721903 },
            { id: "32", text: "依然记得从你口中说出再见坚决如铁", timestamp: 1734238371.3198912 },
            { id: "31", text: "管他不会说话还是不会交流，只要不放弃就一定能把意思传达给对方。", timestamp: 1734238369.4326925 },
            {
                id: "30", text: "所谓有趣的灵魂，实际上就是这个人的信息密度和知识层面，都远高于你，并愿意俯下身去听你说那毫无营养的废话和你交流，提出一些你没有听过的观点，颠覆了你短浅的想象力及三观。", timestamp:
                    1734238368.298452
            },
            { id: "29", text: "人们总是在意得不到的，从而忘记了已经拥有的", timestamp: 1734238367.0224173 },
            { id: "28", text: "一阴一阳之谓道，乐天知命故不忧。", timestamp: 1734238365.722095 },
            { id: "27", text: "每夜你上床时，一定要觉得，今天可真活了个够，那么你的人生都不会有遗憾！", timestamp: 1734238364.325797 },
            { id: "26", text: "我本来不想使出这一招的", timestamp: 1734238362.9077744 },
            { id: "25", text: "逸一时，误一世。", timestamp: 1734238361.452505 },
            { id: "24", text: "也罢就这样吧，淡看缘起缘落，有缘聚，无缘不见", timestamp: 1734238360.205691 },
            { id: "23", text: "如果我手上没有剑，我就无法保护你；如果我一直握着剑，我就无法抱紧你", timestamp: 1734238358.9444196 },
            { id: "22", text: "这短短的一生我们终将会失去，你不妨大胆一点，爱一个人，攀一座山，追一个梦。", timestamp: 1734238357.0860002 },
            { id: "21", text: "我一直注视着你，似近，似远。但你永远，看不见我……", timestamp: 1734238355.442924 },
            { id: "20", text: "为什么闪电侠无法穿过窗户？因为 Windows 不支持 Flash。", timestamp: 1734238353.814785 },
            { id: "19", text: "我从没有爱过这世界，它对我也一样", timestamp: 1734238352.076762 },
            { id: "18", text: "入我相思门，知我相思苦。", timestamp: 1734238350.3631024 },
            { id: "17", text: "一定要保护自己的梦想，即使牺牲一切。", timestamp: 1734238348.6125925 },
            { id: "16", text: "那天放学的时候人很多。楼道很挤，你的手不小心碰到了我的手背，这是我漫长而又短暂的初恋。", timestamp: 1734238346.7275963 },
            { id: "15", text: "扬帆起航，于舟渡之。", timestamp: 1734238344.5073028 },
            { id: "14", text: "若是你所期望的，那定会得到强烈的回应。", timestamp: 1734238342.2453904 },
            { id: "13", text: "与天奋斗，其乐无穷！与地奋斗，其乐无穷！与人奋斗，其乐无穷！", timestamp: 1734238340.1488543 },
            { id: "12", text: "人活着不就是为了蕾姆，艾米莉亚，碧翠丝，麻衣，雪乃，亚丝娜，炮姐，纱雾，英梨梨，加藤，霞之丘诗羽，真白…", timestamp: 1734238338.2701855 },
            { id: "11", text: "在这个世界上，失恋了就失恋了。反正没有比我更爱你的人。以前是，现在是，将来不是了。", timestamp: 1734238336.6175547 },
            { id: "10", text: "欲买桂花同载酒，荒泷天下第一斗。", timestamp: 1734238333.779417 },
            { id: "9", text: "幻术世界有什么不好，现实太残酷，只会让这空洞越来越大。", timestamp: 1734238324.737983 },
            { id: "8", text: "痴情的妖怪啊,请再等一世吧。", timestamp: 1734238316.2689958 },
            { id: "7", text: "往回首。即使那些不悦的，厌恶的，也化作尘埃，随风而去。", timestamp: 1734238314.9152777 },
            { id: "6", text: "所谓爱情，是对对自己最重要的人，以慈悲的心保护他的想法。", timestamp: 1734238313.2828207 },
            { id: "5", text: "牛肉面算是我的人生菜单，很高兴有一天，我终于学会了你的味道。", timestamp: 1734238312.2921364 },
            { id: "4", text: "梦存高远，志在争霸，这股热情确实值得赞许。但所谓梦，终有一天是要醒来的。", timestamp: 1734238311.185375 },
            { id: "3", text: "犯大吴疆土者，盛必击而破之。", timestamp: 1734238308.96173 },
            { id: "2", text: "造物无言却有情，每于寒尽觉春生。", timestamp: 1734238306.1425521 },
            { id: "1", text: "如果能实现我的一个愿望，我希望……世界上所有弹药都变成棉花糖。然后用棉花糖填满整个地球，让人类沉浸在软绵绵的感觉中灭亡。", timestamp: 1734238299.064446 },
            { id: "0", text: "有情人终成眷属，没钱人亲眼目睹。", timestamp: 1734238297.465009 },
        ]
    },
    {
        tagId: '1',
        tag: '常用',
        items: [
            { id: "1001", text: "有情人终成眷属，没钱人亲眼目睹。", timestamp: 1734238297.465009 }, 
            { id: "100", text: "生命和死亡都是可以搬运的。", timestamp: 1734238451.5267167 },
            { id: "99", text: "能保护好大哥，我已经很满足了。", timestamp: 1734238450.7418528 },
            { id: "98", text: "在这个世界上，失恋了就失恋了。反正没有比我更爱你的人。以前是，现在是，将来不是了。", timestamp: 1734238449.963083 },
            { id: "97", text: "有时写信才能表达，平时难以说出口的心声。", timestamp: 1734238449.2042766 },
            { id: "96", text: "Everything ends. But everything begins again too.", timestamp: 1734238448.4738243 },
            { id: "95", text: "红颜未老恩先断，斜倚薰笼坐到明。", timestamp: 1734238447.6214502 },
            { id: "94", text: "在隆冬，我终于知道，我身上有一个不可战胜的夏天。", timestamp: 1734238446.846122 },
            { id: "93", text: "别人说的记在脑袋里，而自己的，则放在心里。", timestamp: 1734238446.0546496 },
            { id: "92", text: "即使天还没有亮，固执做梦的人，身前会有光。", timestamp: 1734238445.2277231 },
            { id: "91", text: "我没有梦想，但是我能保护！", timestamp: 1734238444.5208495 },
            { id: "90", text: "希望只在一瞬之间，而黑暗，永恒。", timestamp: 1734238443.684149 },
            { id: "89", text: "你，对，你，就是你，你是你。", timestamp: 1734238442.8540657 },
            { id: "88", text: "世界原本就不是属于你，因此你用不着抛弃，要抛弃的是一切的执著。万物皆为我所用，但非我所属。", timestamp: 1734238442.0524454 },
            { id: "87", text: "臣鞠躬尽瘁，死而后已。", timestamp: 1734238441.202053 },
            { id: "86", text: "不从善恶意，只遵本心行。", timestamp: 1734238440.1948686 },
            {
                id: "85", text: "He sa idx one day you'll leave this world behind , So live a life you will remember.", timestamp:
                    1734238435.094653
            },
            { id: "84", text: "没有BUG的代码是不完美的！", timestamp: 1734238434.4556806 },
            { id: "83", text: "只有不怕死的人才配活着。", timestamp: 1734238433.635331 },
            { id: "82", text: "青春把记忆印成彩色的相片，镶嵌在少女如云柔软的裙摆里！", timestamp: 1734238432.8534546 },
            { id: "81", text: "一棵树对人来说，只有削去了枝叶，成为了一颗原木，才是有用的，人成长的过程便是长出枝叶然后被削去的过程。", timestamp: 1734238432.059734 },
            { id: "80", text: "有些路很远，走下去会很累。可是，不走，会后悔。", timestamp: 1734238431.372692 },
            { id: "79", text: "我们等待着戈多，在等待的过程中发现戈多就是等待本身。", timestamp: 1734238430.5323822 },
            { id: "78", text: "别人看见的只有你的光鲜亮丽，他们永远不知道你失去了什么。", timestamp: 1734238429.0397024 },
            { id: "77", text: "旅行唯有出发前最愉快，狗儿唯有叫声最吓人，女人唯有背影最美丽。", timestamp: 1734238424.2304478 },
            { id: "76", text: "只有破碎的心才有伤人的棱角。", timestamp: 1734238423.1044958 },
            { id: "75", text: "无边的海洋里漂流的小船，不知何时就会被狂风所倾覆；而小船上平凡的我们，也只能怀着渺茫的希望，跟随着舵手指引的航向前行吧。", timestamp: 1734238422.4741535 },
            { id: "74", text: "一个人在沙漠的机场，等一艘开往亚特兰蒂斯的船。", timestamp: 1734238421.6954815 },
            { id: "73", text: "邂逅本身，就是一种奇迹啊。", timestamp: 1734238420.8397565 },
        ]
    },
    {
        tagId: '2',
        tag: '最近',
        items: []
    },
    {
        tagId: '3',
        tag: '收藏',
        items: []
    },
    {
        tagId: '4',
        tag: '自定义',
        items: []
    },
    {
        tagId: '5',
        tag: '自定义',
        items: []
    },
    {
        tagId: '6',
        tag: '自定义',
        items: []
    },
    {
        tagId: '7',
        tag: '自定义',
        items: []
    },
    {
        tagId: '8',
        tag: '自定义',
        items: []
    },
    {
        tagId: '9',
        tag: '自定义',
        items: []
    },
    {
        tagId: '10',
        tag: '自定义',
        items: []
    },
    {
        tagId: '11',
        tag: '自定义',
        items: []
    },
]

class DataModel {
    private data: Reactive<DataInterface[]>
    constructor(data: DataInterface[]) {
        this.data = reactive(data)
    }

    getData() {
        return this.data
    }

    checkTagIndexBounds(tagIdx: number) {
        if (tagIdx < 0 || tagIdx >= this.data.length) {
            console.warn('idx out of range')
            return false;
        }
        return true;
    }

    checkItemIndexBounds(tagIdx: number, itemIdx: number) {
        if (!this.checkTagIndexBounds(tagIdx)) {
            return false;
        }
        const itemList = this.data[tagIdx].items
        if (itemIdx < 0 || itemIdx >= itemList.length) {
            console.warn('idx out of range')
            return false;
        }
        return true;
    }

    getTag(tagIdx: number) {
        if (!this.checkTagIndexBounds(tagIdx)) {
            return null;
        }
        return this.data[tagIdx]
    }

    getItem(tagIdx: number, itemIdx: number) {
        const itemList = this.getTag(tagIdx)?.items
        if (!itemList) {
            return null;
        }
        if (!this.checkItemIndexBounds(tagIdx, itemIdx)) {
            return null;
        }
        return itemList[itemIdx]
    }

    addItem(tagIdx: number, text: string, toIdx: number = 0) {
        const itemList = this.getTag(tagIdx)?.items
        if (!itemList) {
            return false;
        }

        if (toIdx < 0) {
            itemList.push({
                id: crypto.randomUUID(),
                text: text,
                timestamp: Date.now(),
            })
        }
        else {
            itemList.splice(toIdx, 0, {
                id: crypto.randomUUID(),
                text: text,
                timestamp: Date.now(),
            })
        }

        if (itemList.length > MAX_LEN) {
            itemList.pop()
        }
        return true
    }

    updateTag(tagIdx: number, tag: string) {
        if (!this.checkTagIndexBounds(tagIdx)) {
            return false;
        }
        this.data[tagIdx].tag = tag.trim()
        return true;
    }

    updateItem(tagIdx: number, itemIdx: number, text: string) {
        const item = this.getItem(tagIdx, itemIdx)
        if (!item) {
            return false;
        }
        item.text = text
        item.timestamp = Date.now()
        return true;
    }

    deleteItem(tagIdx: number, itemIdx: number) {
        const itemList = this.getTag(tagIdx)?.items
        if (!itemList) {
            return null;
        }
        return itemList.splice(itemIdx, 1)[0]
    }

    addTag(tag: string, toIdx: number = -1) {
        if (tag.trim() === '') {
            return false;
        }
        if (toIdx < 0) {
            this.data.push({
                tagId: crypto.randomUUID(),
                tag: tag.trim(),
                items: [],
            })
        } else {
            this.data.splice(toIdx, 0, {
                tagId: crypto.randomUUID(),
                tag: tag.trim(),
                items: [],
            })
        }
        return true;
    }

    deleteTag(tagIdx: number) {
        if (!this.checkTagIndexBounds(tagIdx)) {
            return false;
        }
        return this.data.splice(tagIdx, 1)[0]
    }

    swapTag(tagIdx_1: number, tagIdx_2: number) {
        if (!this.checkTagIndexBounds(tagIdx_1) || !this.checkTagIndexBounds(tagIdx_2)) {
            return false;
        }
        const tmp = this.data[tagIdx_1]
        this.data[tagIdx_1] = this.data[tagIdx_2]
        this.data[tagIdx_2] = tmp
        return true;
    }

    moveTag(fromTagIdx: number, toTagIdx: number) {
        if (!this.checkTagIndexBounds(fromTagIdx) || !this.checkTagIndexBounds(toTagIdx)) {
            return false;
        }
        const tag = this.data.splice(fromTagIdx, 1)[0]
        this.data.splice(toTagIdx, 0, tag)
        return true;
    }

    swapItem(tagIdx: number, itemIdx_1: number, itemIdx_2: number) {
        if (itemIdx_1 === itemIdx_2) {
            return false;
        }
        const itemList = this.getTag(tagIdx)?.items
        if (!itemList) {
            return false;
        }
        if (!this.checkItemIndexBounds(tagIdx, itemIdx_1) || !this.checkItemIndexBounds(tagIdx, itemIdx_2)) {
            return false;
        }
        const tmp = itemList[itemIdx_1]
        itemList[itemIdx_1] = itemList[itemIdx_2]
        itemList[itemIdx_2] = tmp
        return true;
    }

    moveItem(tagIdx: number, fromItemIdx: number, toItemIdx: number) {
        if (fromItemIdx === toItemIdx) {
            return false;
        }
        const itemList = this.getTag(tagIdx)?.items
        if (!itemList) {
            return false;
        }
        if (!this.checkItemIndexBounds(tagIdx, fromItemIdx) || !this.checkItemIndexBounds(tagIdx, toItemIdx)) {
            return false;
        }
        const item = itemList.splice(fromItemIdx, 1)[0]
        itemList.splice(toItemIdx, 0, item)
        return true;
    }

    moveItemToOtherTag(tagIdx_1: number, tagIdx_2: number, itemIndex: number) {
        if (tagIdx_1 === tagIdx_2) {
            return false
        }
        const item = this.deleteItem(tagIdx_1, itemIndex)
        if (!item) {
            return false
        }
        const targetTag = this.getTag(tagIdx_2)
        if (!targetTag) {
            return false
        }
        targetTag.items?.unshift(item)
        return true

    }

    getTagLen() {
        return this.data.length
    }

    getItemLen(tagIdx: number) {
        if (!this.checkTagIndexBounds(tagIdx)) {
            return null;
        }
        return this.data[tagIdx].items.length;
    }

}

const dataModel = new DataModel(data)
export function getDataModelInstance() {
    return dataModel
}