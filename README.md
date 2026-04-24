# 恒能数智官网 · Hengneng Digital Intelligence Official Website

> 纯静态双语公司官网 · Pure Static Bilingual Corporate Website  
> 新能源 / 光伏发电 · New Energy / Solar PV  
> 深蓝 + 绿色科技风 · Navy Blue & Green Tech Theme

---

## 📂 目录结构 · File Structure

```
hn-official-website/
├── index.html          # 中文首页 · Chinese Homepage
├── en.html             # 英文首页 · English Homepage
├── assets/
│   ├── css/
│   │   └── style.css   # 全站样式 · Global Stylesheet
│   ├── js/
│   │   └── main.js     # 交互逻辑 · Interactivity
│   └── img/            # 图片资源（见下方说明）· Images (see below)
└── README.md
```

---

## 🚀 本地预览 · Local Preview

无需安装任何工具，直接用浏览器打开 `index.html` 即可。  
No build tools required. Simply open `index.html` in your browser.

```bash
# 推荐：用 Python 起一个本地服务器 · Recommended: local server
python3 -m http.server 8080
# 访问 · Visit: http://localhost:8080
```

---

## ✏️ 内容自定义 · Customization Guide

### 1. 替换 LOGO · Replace Logo

找到以下代码并替换：

```html
<!-- 当前占位 Logo -->
<div class="brand-logo-placeholder">恒</div>

<!-- 替换为图片 Logo -->
<img src="assets/img/logo.png" alt="恒能数智" class="brand-logo" />
```

建议图片尺寸：200×60px，PNG 透明背景，放入 `assets/img/logo.png`。

### 2. 修改联系方式 · Update Contact Info

在 `index.html` 和 `en.html` 中搜索并替换以下占位内容：

| 占位内容 | 说明 |
|----------|------|
| `+86-000-0000-0000` | 公司电话 |
| `contact@placeholder.com` | 邮箱地址 |
| `贵州省贵阳市观山湖区` | 中文地址 |
| `Guanshanhu District, Guiyang, Guizhou, China` | 英文地址 |

### 3. 更换公司名称 · Update Company Name

全局搜索 `恒能数智` / `Hengneng Digital Intelligence` 替换为您的公司名称。

### 4. 替换图片 · Replace Images

将图片放入 `assets/img/` 并取消 HTML 注释：

| 文件名 | 用途 |
|--------|------|
| `about.jpg` | 公司简介配图 |
| `project-1.jpg` | 项目案例 1 |
| `project-2.jpg` | 项目案例 2 |
| `project-3.jpg` | 项目案例 3 |

取消 HTML 中注释块（删除 `<!--` 和 `-->`）即可显示图片。

### 5. 修改配色 · Change Colors

打开 `assets/css/style.css`，替换顶部色值：

| 色值 | 用途 |
|------|------|
| `#0A2540` | 主色（深蓝）— 导航/Hero 背景 |
| `#00C389` | 强调色（绿）— 按钮/高亮 |
| `#F4F8FB` | 浅背景色 — 交替区块 |

---

## 🌐 页面模块 · Page Sections

两页面均包含 7 个标准模块：

1. **导航栏** — 固定顶部，含语言切换按钮
2. **Hero 横幅** — 主标题、副标题、统计数据
3. **公司简介** — 图文并茂，4 个亮点特征
4. **业务范围** — 6 张服务卡片
5. **核心优势** — 4 张优势卡片（深色背景）
6. **项目案例** — 3 个案例卡片
7. **联系我们** — 联系信息 + 在线询盘表单
8. **页脚** — 快速导航 + 版权信息

---

## 📱 响应式支持 · Responsive Design

- 桌面端（> 768px）：多列网格
- 平板端（768–1024px）：2 列网格
- 手机端（< 768px）：单列 + 汉堡菜单

---

## 🌍 GitHub Pages 部署 · Deploy to GitHub Pages

1. 推送代码至 GitHub 仓库
2. 进入 **Settings → Pages**
3. Source 选择 **main 分支 / (root)**
4. 保存后访问 `https://<username>.github.io/<repo>/`

---

## 📄 许可 · License

本模板可自由用于商业与非商业项目。  
Free to use for commercial and non-commercial projects.
