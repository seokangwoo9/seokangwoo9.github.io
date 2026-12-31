# 给你 · 2027

这是一个纯 HTML / CSS / JavaScript 的新年告白 landing page，不需要安装依赖。

## 本地预览

在当前文件夹运行

```bash
python -m http.server 4173
```

然后打开 `http://127.0.0.1:4173`。

## 替换照片和文字

打开 `script.js` 顶部的 `story` 对象即可修改。

- `heroPhotos` 控制首屏的 3 张照片
- `memories` 控制回忆横向胶片带
- `wishes` 控制新年心愿清单
- `letter` 控制信件内容
- `heroLede`、`bandCopy`、`finaleCopy` 控制页面其他文案

图片可以使用网络 URL，也可以放进当前的 `asset/optimized` 文件夹后写成 `asset/optimized/photo-01.jpg`。改完保存并刷新页面即可。

## 现有交互

- 首屏叠放照片会随鼠标轻微浮动
- 回忆胶片支持拖动和左右按钮
- 心愿清单可以逐项勾选
- 信件支持展开 / 收起
- 页面默认持续播放完整动效
- 所有区块带有滚动入场动效

页面默认按你的要求持续播放完整动效，界面中没有关闭开关。

