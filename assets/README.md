# 资源说明

## 图片资源

### 推荐尺寸

1. **头像图片**
   - 尺寸：至少200x200px
   - 格式：PNG或JPG
   - 建议：使用正方形图片，背景简洁

2. **项目缩略图**
   - 尺寸：800x600px（4:3比例）或1200x800px（3:2比例）
   - 格式：PNG或JPG
   - 建议：使用高质量图片，清晰展示项目内容

3. **背景图片**
   - 尺寸：至少1920x1080px
   - 格式：JPG或WebP
   - 建议：使用高分辨率图片，适当压缩以保证加载速度

### 图片替换指南

1. **替换头像**
   - 在`index.html`中找到Hero区域的`.hero-avatar`和About区域的`.about-avatar`
   - 将`<i class="fas fa-user-circle"></i>`替换为`<img src="path/to/your/avatar.jpg" alt="Your Name" class="avatar-img">`
   - 在CSS中添加`.avatar-img`样式

2. **替换项目图片**
   - 在`index.html`中找到Projects区域的`.project-image`
   - 将`<i class="fas fa-brain"></i>`替换为`<img src="path/to/your/project-image.jpg" alt="Project Name" class="project-img">`
   - 确保图片路径正确

## 图标资源

### Font Awesome图标

当前网站使用Font Awesome 6.4.0图标库，可通过CDN直接访问。

#### 查找图标

1. 访问Font Awesome官网：https://fontawesome.com/icons
2. 搜索所需图标
3. 复制图标代码，例如：`<i class="fas fa-user"></i>`
4. 在HTML中替换相应位置的图标

#### 常用图标类别

- **用户/个人**：fa-user, fa-user-circle, fa-user-graduate
- **技能/能力**：fa-brain, fa-code, fa-chart-bar, fa-book
- **兴趣/爱好**：fa-futbol, fa-map-marked-alt, fa-book-open
- **项目/作品**：fa-laptop-code, fa-project-diagram, fa-rocket
- **联系方式**：fa-envelope, fa-phone, fa-map-marker-alt
- **社交媒体**：fa-weixin, fa-weibo, fa-github, fa-linkedin

### 自定义图标

如果需要使用自定义图标：

1. 准备SVG格式的图标文件
2. 将SVG文件放置在assets/icons/目录下
3. 在HTML中使用`<svg>`标签直接嵌入，或通过`<img>`标签引用

## 字体资源

### 现有字体

当前网站使用Google Fonts提供的Inter字体：
- 字体链接：https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap
- 字重：300（Light）、400（Regular）、500（Medium）、600（SemiBold）、700（Bold）

### 更换字体

1. 访问Google Fonts：https://fonts.google.com/
2. 选择所需字体
3. 复制字体链接
4. 在`index.html`中替换现有的字体链接
5. 在`css/styles.css`中修改`--font-family`变量

## 颜色资源

### 主题色

当前网站使用的主题色：
- 主背景：#07112b（深蓝）
- 次背景：#0b1538
- 强调色：#36d1dc（霓虹蓝）到#5b86e5（紫色）的渐变

### 自定义颜色

在`css/styles.css`中修改CSS变量即可更换主题色：

```css
:root {
    --bg-primary: #07112b;
    --bg-secondary: #0b1538;
    --accent-primary: #36d1dc;
    --accent-secondary: #5b86e5;
    /* 其他颜色变量 */
}
```

## 其他资源

### 第三方库

当前网站使用的第三方库：

| 库名 | 用途 | CDN链接 |
|------|------|---------|
| Font Awesome | 图标库 | https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css |
| AOS | 滚动动画 | https://unpkg.com/aos@2.3.1/dist/aos.css |
| particles.js | 粒子背景 | https://unpkg.com/particles.js@2.0.0/particles.min.js |

### 本地资源

如果需要将第三方库改为本地资源：

1. 下载库文件
2. 放置在相应目录（css/或js/）
3. 修改HTML中的链接路径

## 资源优化建议

1. **图片压缩**
   - 使用工具如TinyPNG或Squoosh压缩图片
   - 优先使用WebP格式，提供更好的压缩率

2. **图标优化**
   - 仅加载所需图标，避免加载整个图标库
   - 考虑使用SVG图标，减少HTTP请求

3. **字体优化**
   - 仅加载所需字重和字符集
   - 考虑使用字体子集，减少字体文件大小

4. **资源缓存**
   - 设置适当的缓存头
   - 使用CDN缓存静态资源

## 资源目录结构

```
assets/
├── images/          # 图片资源
│   ├── avatar.jpg   # 头像图片
│   └── projects/    # 项目图片
├── icons/           # 自定义图标（可选）
└── README.md        # 资源说明文档
```

## 注意事项

1. 确保所有资源路径正确，避免404错误
2. 遵守资源使用许可，使用合法授权的图片和字体
3. 定期更新资源，保持网站内容新鲜
4. 监控资源加载速度，优化用户体验