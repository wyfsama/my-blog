---
title: "Chrome标签脚本"
description: 把常用的 JavaScript 片段放进浏览器书签。
pubDate: 2021-05-09
tags:
  - DOM
  - JavaScript
---

#### 整活背景

浏览B站或者看微信公众号文章的时候，发现很多好图的时候（尤其是一些纸片人老婆的图），很想将其下载下来。这时候就需要F12审查元素，找到图片链接，再另存到本地。苦于想要的图片实在太多，这样的方法就会显得很笨了。这时候就需要好朋友JS来帮忙了！

#### 插件宗旨

没必要的事就不做,必要的事就尽快做。–《冰菓》

#### 原理

书签可以在网址处插入一段 `javascript:` 开头的JS片段，来作为脚本使用

#### 使用方法

迁移说明：下方保留的是 2021 年的脚本源码，网站结构可能已经改变。请先检查脚本功能，尤其是批量取关等操作。

#### 插件大全（持续更新中）

### 获取B站视频封面

```javascript
javascript:window.open(document.querySelector('[itemprop=\'image\']').content)
```

### 获取微信文章封面

```javascript
javascript:let imgUrl=document.querySelector('[property=\'twitter:image\']').content;window.open(imgUrl)
```

### 网页双屏

```javascript
javascript:document.write('<HTML><HEAD></HEAD><FRAMESET COLS=\'50%25,*\'><FRAME SRC=' + location.href + '><FRAME SRC=' + location.href + '></FRAMESET></HTML>')
```

### 加速播放

```javascript
javascript:document.querySelector('video').playbackRate=15
```

### 微博全部取关

```javascript
javascript:$(\'.btn_link.S_txt1\').click();$$(\'.member_li\').forEach(l=>l.click());$(\'.W_btn_a[node-type=\'cancelFollowBtn\']\').click();$(\'[node-type=\'ok\']\').click();
```
