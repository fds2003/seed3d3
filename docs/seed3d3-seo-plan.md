# `seed3d3.com` 网站建设与 SEO 流量抢占策划方案

> 定位：独立第三方辅助工具站（Unofficial Companion Tool & Guide for Seed3D 3.0）
> 技术方案：Next.js (App Router, `output: 'export'`) + TypeScript + Tailwind CSS + Cloudflare Pages

---

## 一、 项目定位与核心策略

* **目标域名**：`seed3d3.com`（精确匹配 `seed3d3` 与 `Seed3D 3.0` 搜索意图）
* **目标市场**：海外（以美国 US 英语用户为主，兼顾全球 AI 3D 创作者与短视频/短剧导演）
* **核心打法（EMD 首页打大站内页）**：利用新词发布初期大站仅有普通内页、缺乏定制页面的真空期，通过“精确匹配域名 + 100% 权重聚焦首页 + 高留存纯前端小工具”，在 1–2 周内冲刺 Google `seed3d3` 与 `Seed3D 3.0` 搜索结果前三，稳住排名并承接自然流量。
* **合规红线**：全站明确标注独立第三方定位（Unofficial Companion Tool & Guide for Seed3D 3.0），绝不在 Logo、Title 或正文中使用 `Official` 误导用户，规避大厂域名仲裁风险。

---

## 二、 网站信息架构与页面模块规划（MVP 阶段）

首页采用 **“信息聚合 + 交互工具 + 3D 预览”** 的一体化单页架构，全站默认英文输出，兼顾 SEO 关键词密度与用户停留时长（目标平均停留 > 60 秒）。

### 1. SEO 核心标签规范（Head 区）

* **Title**：`Seed3D 3.0 (seed3d3) - Multi-View Image to 3D Model & 3D Director AI`
* **Meta Description**：`Explore Seed3D 3.0 (seed3d3) by ByteDance Jimeng / Dreamina. Generate textured 3D models from up to 6 multi-view images, prep your 6-view grids, and build camera & motion prompts for the 3D Director stage.`
* **Canonical & Open Graph**：配置规范化 URL（`https://seed3d3.com/`）与社交分享卡片（1200×630）。
* **JSON-LD**：内嵌 `SoftwareApplication` 与 `FAQPage` 结构化数据。

### 2. 首页核心板块拆解（自上而下）

| 板块顺序 | 模块名称 | 核心功能与内容设计 |
| --- | --- | --- |
| **01** | **Hero 首屏区** | H1 + 核心能力简述 + 双 CTA（`Try 6-View Prep Tool` 锚点跳转 + `Launch in Dreamina / Jimeng ↗` 外链） |
| **02** | **6-View Reference Grid & Splitter** | HTML5 Canvas 本地图片上传、2×3 / 3×2 网格一键切图、背景色填充、单张预览与 `jszip` + `file-saver` 一键打包 `.zip` 下载 |
| **03** | **3D Director Prompt Builder** | 镜头运动 + 人物走位 + 景别组合，实时生成英文为主（可选中文对照）标准分镜指令并支持一键复制 |
| **04** | **Interactive 3D Texture Showcase** | 基于 `@google/model-viewer` 的 360° 交互式 `.glb` 预览展厅 |
| **05** | **Workflow & FAQ** | 3 步图文工作流 + 带 `FAQPage` Schema 的高频问题解答 |

---

## 三、 技术选型与部署架构

* **前端框架**：Next.js（`output: 'export'` 静态导出，首屏完整静态 HTML 输出，确保 Googlebot 秒抓取）
* **样式与图标**：Tailwind CSS + `lucide-react`
* **核心依赖**：`@google/model-viewer`、`jszip`、`file-saver`
* **部署平台**：Cloudflare Pages（绑定 GitHub 自动部署，`robots.txt`、`sitemap.xml` 就绪）

---

## 四、 30 天冷启动与商业化路径

* **第 1–2 天**：DNS/Cloudflare Pages 上线、`robots.txt` + `sitemap.xml` + GSC / Bing 提交索引。
* **第 3–10 天**：AI 导航站提交（30–40 个）+ X / Product Hunt / Reddit 实操分享冷启动。
* **第 11–30 天**：依据 GSC 长尾词扩展 `/prompts` 与 `/guide` 内页，内链反哺首页。
* **商业化**：0–1 月免费无登录攒流量 → 1–3 月广告 + Affiliate → 3 月+ 接入官方商用 API 做 SaaS 闭环。
