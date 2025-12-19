# 科技感个人网页

## 修改点概览

### 设计风格转变
- **深色主题**：从原有的浅色莫兰迪风格转变为深色科技感主题，主背景色为深蓝 #07112b，营造专业、现代的视觉效果
- **霓虹渐变**：使用霓虹蓝到紫色的渐变（#36D1DC → #5B86E5）作为强调色，增强科技感
- **玻璃拟态**：模块卡片采用半透明磨砂玻璃效果（backdrop-filter: blur），提升视觉层次感

### 布局与结构优化
- **单页滚动**：将原有多页结构整合为单页滚动布局，提升用户体验
- **响应式设计**：全面优化移动端体验，适配不同屏幕尺寸
- **模块化组件**：将页面拆分为清晰的功能模块（Hero、About、Skills、Interests、Projects、Timeline、Contact）

### 交互与动效增强
- **动态粒子背景**：Hero区域添加交互式粒子效果，增强视觉吸引力
- **滚动动画**：使用AOS库实现元素进入视口时的淡入、上移等动画
- **微交互动效**：卡片悬停时的缩放、阴影变化，按钮的状态反馈
- **平滑滚动**：锚点导航实现平滑滚动，提升浏览体验

### 可访问性与性能
- **语义化HTML**：使用正确的HTML5语义标签，提升可访问性
- **优化的CSS**：使用CSS变量实现主题统一管理，便于维护和修改
- **轻量JS**：仅使用必要的JavaScript，确保页面加载速度
- **CDN资源**：所有外部库通过CDN引入，无需本地构建

## 项目结构

```
myselfnew/
├── index.html              # 主页面文件
├── css/
│   └── styles.css          # 样式文件
├── js/
│   └── scripts.js          # 交互脚本
├── pages/                  # 原有页面（保留，可作为参考）
├── README.md               # 项目说明
└── assets/
    └── README.md           # 资源说明
```

## 如何部署

### 静态部署方式

1. **GitHub Pages**
   - 将项目推送到GitHub仓库
   - 进入仓库设置，开启GitHub Pages
   - 选择main分支作为源，即可获得访问地址

2. **Vercel / Netlify**
   - 登录Vercel或Netlify
   - 连接GitHub仓库
   - 自动部署，获得访问地址

3. **本地服务器**
   ```bash
   # 使用http-server（已安装）
   http-server -p 8080
   
   # 或使用Python
   python -m http.server 8080
   
   # 访问 http://localhost:8080
   ```

## 如何修改主题色/字体

### 修改主题色

在`css/styles.css`中修改CSS变量：

```css
:root {
    /* 主色调 */
    --bg-primary: #07112b;          /* 主背景色 */
    --bg-secondary: #0b1538;        /* 次背景色 */
    
    /* 强调色 */
    --accent-primary: #36d1dc;       /* 主强调色 */
    --accent-secondary: #5b86e5;     /* 次强调色 */
    --accent-gradient: linear-gradient(135deg, var(--accent-primary), var(--accent-secondary));
}
```

### 修改字体

在`css/styles.css`中修改字体变量：

```css
:root {
    --font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
}
```

或在`index.html`中修改Google Fonts链接：

```html
<link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&display=swap" rel="stylesheet">
```

## 如何替换内容

### 修改文字内容

直接在`index.html`中编辑对应模块的文字内容：

- **个人信息**：修改Hero区域和About区域的文字
- **技能数据**：修改Skills区域的技能名称和进度值
- **兴趣爱好**：修改Interests区域的兴趣卡片内容
- **项目展示**：修改Projects区域的项目卡片内容
- **经历时间线**：修改Timeline区域的时间节点
- **联系方式**：修改Contact区域的联系信息

### 替换图片

1. **头像**：目前使用Font Awesome图标，可替换为真实图片
2. **项目缩略图**：替换Projects区域的项目图片
3. **背景图片**：可根据需要修改模块背景

### 替换图标

使用Font Awesome图标库，可通过修改HTML中的class名称更换图标：

```html
<!-- 示例：将用户图标替换为其他图标 -->
<i class="fas fa-user-circle"></i> <!-- 原图标 -->
<i class="fas fa-user-graduate"></i> <!-- 替换为毕业图标 -->
```

## 如何关闭动画

### 关闭滚动动画

在`js/scripts.js`中修改AOS初始化配置：

```javascript
AOS.init({
    duration: 0, // 设置为0关闭动画
    // 其他配置...
});
```

### 关闭粒子背景

在`index.html`中注释或删除粒子背景相关代码：

```html
<!-- <div id="particles-js" class="particles"></div> -->
```

或在`js/scripts.js`中注释initParticles()调用：

```javascript
// initParticles();
```

### 关闭悬停动画

在`css/styles.css`中修改或删除transition属性：

```css
:root {
    /* --transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1); */
}
```

## 适配移动端的关键策略

1. **弹性布局**
   - 使用Grid和Flexbox实现自适应布局
   - 关键断点：1024px、768px、480px

2. **响应式导航**
   - 桌面端显示完整导航菜单
   - 移动端转为汉堡菜单，点击展开
   - 代码位置：CSS中的@media查询和JS中的菜单切换逻辑

3. **内容适配**
   - 调整字体大小、间距和行高
   - 简化复杂布局，转为单列显示
   - 优化触摸目标大小（按钮、链接至少48x48px）

4. **性能优化**
   - 图片懒加载
   - 减少动画效果或降低动画复杂度
   - 确保页面加载速度在移动网络下依然良好

## 极简快速版本建议

以下是一个仅使用HTML和50行以内CSS的极简版本：

```html
<!DOCTYPE html>
<html lang="zh-CN">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>刘鑫磊 - 智能经济专业学生</title>
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { font-family: 'Inter', sans-serif; line-height: 1.6; color: #333; background: #f5f5f5; }
        .container { max-width: 1200px; margin: 0 auto; padding: 0 20px; }
        header { background: #07112b; color: white; padding: 60px 0; text-align: center; }
        h1 { font-size: 2.5rem; margin-bottom: 10px; }
        h2 { font-size: 2rem; margin: 40px 0 20px; color: #07112b; }
        section { padding: 40px 0; }
        .section { background: white; margin: 20px 0; padding: 30px; border-radius: 8px; box-shadow: 0 2px 10px rgba(0,0,0,0.1); }
        .grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 20px; }
        .card { background: #fafafa; padding: 20px; border-radius: 8px; border: 1px solid #e0e0e0; }
        footer { background: #07112b; color: white; text-align: center; padding: 20px 0; margin-top: 40px; }
        a { color: #36d1dc; text-decoration: none; }
        a:hover { text-decoration: underline; }
    </style>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet">
</head>
<body>
    <header>
        <div class="container">
            <h1>刘鑫磊</h1>
            <p>武汉理工大学智能经济专业学生</p>
        </div>
    </header>
    <main class="container">
        <section class="section">
            <h2>关于我</h2>
            <p>专注智能经济交叉领域学习，喜欢用数据视角分析问题，热爱生活中的体育、地理与历史。</p>
        </section>
        <section class="section">
            <h2>专业能力</h2>
            <div class="grid">
                <div class="card">
                    <h3>智能经济建模</h3>
                    <p>80%</p>
                </div>
                <div class="card">
                    <h3>数据分析工具</h3>
                    <p>75%</p>
                </div>
                <div class="card">
                    <h3>编程基础</h3>
                    <p>70%</p>
                </div>
                <div class="card">
                    <h3>经济学核心知识</h3>
                    <p>85%</p>
                </div>
            </div>
        </section>
        <section class="section">
            <h2>联系我</h2>
            <p>邮箱：liuxinlei@example.com</p>
            <p>电话：138-xxxx-xxxx</p>
        </section>
    </main>
    <footer>
        <div class="container">
            <p>&copy; 2024 刘鑫磊. 保留所有权利.</p>
        </div>
    </footer>
</body>
</html>
```

## 浏览器兼容性

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+

## 性能优化建议

1. **图片优化**
   - 使用适当尺寸的图片
   - 压缩图片大小
   - 考虑使用WebP格式

2. **减少HTTP请求**
   - 合并CSS和JavaScript文件
   - 使用CSS Sprites优化图标

3. **延迟加载**
   - 实现图片懒加载
   - 非关键JS延迟执行

4. **缓存策略**
   - 设置适当的缓存头
   - 使用CDN缓存静态资源

## 自定义指南

### 修改主题色

```css
/* 示例：改为绿色科技风 */
:root {
    --accent-primary: #4CAF50;
    --accent-secondary: #45a049;
}
```

### 修改字体

```css
/* 示例：改为Poppins字体 */
:root {
    --font-family: 'Poppins', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
}
```

### 添加新模块

1. 在HTML中添加新的section
2. 在CSS中添加对应的样式
3. 在JS中添加必要的交互逻辑

### 修改布局

通过调整CSS中的Grid和Flexbox属性，可以轻松修改页面布局，例如：

```css
/* 示例：将技能卡片改为2列布局 */
.skills-grid {
    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
}
```

## 致谢

- 字体：Google Fonts - Inter
- 图标：Font Awesome 6.4.0
- 动画：AOS 2.3.1
- 粒子背景：particles.js 2.0.0

## 许可证

MIT License