# T-Paste
A clipboard software
<img src="./preview/首页.png" width="300" alt="首页">
<img src="./preview/深色主题.png" width="300" alt="深色主题">

## Feature
- [x] 文本拖拽排序结果动画
- [ ] 文本拖拽排序过程动画
- [x] 切换标签动画
- [x] 标签拖拽排序
- [x] 右键菜单
- [x] 递归菜单组件
- [x] 语言国际化
- [x] 设置页面
- [ ] 快捷键支持
- [x] 菜单功能
- [ ] 复制文本
- [ ] 粘贴文本
- [ ] 复制图片
- [ ] 粘贴图片
- [ ] 复制文件
- [ ] 粘贴文件
- [ ] 代码内容高亮
- [ ] 懒加载内容
- [x] 自定义主题样式
- [ ] 数据库存储
- [ ] 数据库导入导出

## Bug
- [x] ~~拖拽文本到另一个标签后不能自动聚焦~~ (现在设置拖拽到目标标签后，页面不会跳转标签，从根源解决问题😄)
- [x] ~~拖拽时的聚焦问题~~
- [x] ~~切换标签无法聚焦~~ (过度动画问题...)
- [x] ~~切换标签或者更新小部分菜单数据时，需要重新计算菜单数据的问题~~ (Typescript啊啊啊啊啊啊啊啊啊啊!)
- [x] ~~切换标签时动画超出边框问题~~
- [ ] 切换主页和设置页面的时候，标签会有个飞的动画
- [ ] 删除内容时，预想自动聚焦到下个内容，但由于删除带有动画，即便使用了nextTick，DOM节点也不会立刻更新，导致多次删除会有聚焦丢失的问题

## Project Setup

```sh
npm install
```

### Compile and Hot-Reload for Development

```sh
npm run dev
```

### Type-Check, Compile and Minify for Production

```sh
npm run build
```
