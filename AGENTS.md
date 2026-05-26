# AGENTS.md

## 项目概览

这是一个个人作品集 / 个人介绍单页项目，当前位于 `/Users/liushuai/Desktop/ls/about-me`。项目不是通用后台或企业官网，主要目标是通过全屏分页、卡片动画、画廊和个人资料版式展示设计能力、作品方向和联系方式。

当前主体验已经做成 8 页全屏内容，通过鼠标滚轮或底部下箭头切换：

1. 首屏：个人作品展示入口，散落作品卡片入场。
2. 作品展示页：卡片重组成 showcase，并显示主文案。
3. 项目轮播页：大色块 banner 轮播。
4. 近期 App 作品集：人物 / 项目卡片从上方落入并排布。
5. App 文件夹页：第 4 页的卡片折叠进入文件夹布局。
6. AI 创作作品墙：作品墙、工具 dock、中心人物卡片。
7. 个人介绍信息卡片：刘帅的介绍、工具箱、领域、联系方式等信息卡片。
8. 社区展示页：参考图风格的上下两排纯色卡片波浪横向滚动，上排向左，下排向右，中间是英文主标题。

## 技术栈

- Vue 3，使用 `<script setup lang="ts">`
- TypeScript
- Vite 8
- Tailwind CSS 4，通过 `@tailwindcss/vite` 接入
- Vue Router 5，目前只有 `/` 路由
- `motion-v` 用于主页部分复杂入场 / 位移动画
- Element Plus、Pinia 已安装，但当前核心页面基本未使用
- 包管理器按锁文件使用 `pnpm`

常用脚本：

```sh
pnpm run dev
pnpm run build
pnpm run preview
```

Vite 8 需要 Node.js 20.19+ 或 22.12+。

## 关键文件

- `src/main.ts`：创建 Vue app，引入全局样式和 router。
- `src/App.vue`：只渲染 `RouterView`。
- `src/router/index.ts`：单路由 `/` 指向 `HomePage.vue`，包含 hash 滚动逻辑。
- `src/views/HomePage.vue`：主页编排入口，只保留全屏 8 页的 `pageStep` 状态、滚轮切页、顶部导航、底部箭头，以及第 1 / 第 2 页共享卡片重组所需的少量动画状态。
- `src/style.css`：全局基础样式，以及第 1 到第 5 页的大量样式。
- `src/components/home-page/PortfolioIntroShowcase.vue`：第 1 / 第 2 页合并组件，负责首屏散落作品卡片、showcase 文案、首屏按钮和卡片重组渲染。第 1 / 第 2 页共享同一组卡片动画，因此保持在同一个组件里。
- `src/components/home-page/ProjectCarouselPage.vue`：第 3 页项目轮播组件，内部管理 banner 数据和当前 banner index。
- `src/components/home-page/AppPortfolioPages.vue`：第 4 / 第 5 页合并组件，负责近期 App 作品卡片、文件夹面板、卡片折叠定位、slot refs 和 clip-path 计算。第 5 页依赖第 4 页卡片的实际 DOM 位置，因此不要轻易拆成两个互不通信的组件。
- `src/components/home-page/SixthGalleryPage.vue`：第 6 页 AI 创作作品墙，使用 `src/assets/sixth-gallery-portrait.png`。
- `src/components/home-page/SeventhProfilePage.vue`：第 7 页个人介绍信息卡片。
- `src/components/home-page/EighthCommunityPage.vue`：第 8 页社区展示页，上下两排 marquee 纯色卡片。
- `src/components/home/*`：早期企业官网式段落组件，目前不是当前全屏首页主路径。未来如果恢复普通长页或旧模板时再使用，不要和 `home-page` 目录混用。
- `src/data/site.ts`：早期企业官网式数据，目前部分组件仍保留但主全屏作品集体验主要写在 `HomePage.vue` 和 `src/components/home-page/*Page.vue` 组件中。
- `src/components/common/*`：跨模块通用组件。未来新增非首页功能时，只有真正通用的组件才放这里；业务组件应放进对应模块目录。

## 页面状态和切页逻辑

`HomePage.vue` 中用 `pageStep` 表示当前页：

- `0`：首屏
- `1`：showcase
- `2`：第三页项目轮播
- `3`：第四页 App 作品集
- `4`：第五页文件夹
- `5`：第六页 AI 创作作品墙
- `6`：第七页个人介绍
- `7`：第八页社区展示

相关 computed：

- `isShowcase`
- `isThirdPage`
- `isFourthPage`
- `isFifthPage`
- `isSixthPage`
- `isSeventhPage`
- `isEighthPage`
- `isStandalonePage`

切页函数：

- `goToPage(step)`：统一处理切页。进入第 2 页时，如果来源是第 1 页，会保留第 1 页卡片位置并使用 `to-showcase` 动画模式；其他切页使用 `direct` 模式。

`handleWheel()` 监听全局 `wheel` 事件，并用 `lastWheelAt` 做节流。继续添加页面时，需要同步更新：

- `pageStep` 对应的 computed
- 最大页码边界，例如 `Math.min(7, pageStep.value + 1)`
- 模板里对应组件的 `:active`
- 底部 `.scroll-cue` 的隐藏条件、`aria-label` 和 `@click` 链路

## 主页组件边界

当前拆分原则：

- 当前全屏首页专用组件统一放在 `src/components/home-page/`，不要继续散落到 `src/components/home/` 或 `src/components/common/`。
- 第 1 / 第 2 页放在 `PortfolioIntroShowcase.vue`：两页共享同一批作品卡片，并且第 2 页动画依赖第 1 页卡片的当前位置。
- 第 3 页放在 `ProjectCarouselPage.vue`：轮播数据和 active index 是局部状态，不需要放在 `HomePage.vue`。
- 第 4 / 第 5 页放在 `AppPortfolioPages.vue`：第 5 页的文件夹收纳动画需要读取第 4 页卡片舞台和文件夹 slot 的 DOM rect，保持同组件内 refs 更稳定。
- 第 6 / 第 7 / 第 8 页分别是独立页面组件：`SixthGalleryPage.vue`、`SeventhProfilePage.vue`、`EighthCommunityPage.vue`。
- `HomePage.vue` 不应该继续堆页面模板。新增页面优先建独立组件，`HomePage.vue` 只负责引入组件、计算 active 状态和切页。

## 未来模块目录约定

这个项目未来会加入首页之外的内容。新增非首页功能时，不要默认放进 `HomePage.vue` 或 `src/components/home-page/`。

- 新页面优先放在 `src/views/<FeatureName>Page.vue`，并在 `src/router/index.ts` 增加路由。
- 新页面的私有组件优先放在 `src/components/<feature-name>/`，例如 `src/components/blog/`、`src/components/projects/`。
- 只有多个页面确实共享的基础 UI 才放入 `src/components/common/`。
- `src/components/home-page/` 只服务当前 `/` 的全屏个人作品集首页。

## 当前内容设定

项目内容目前偏个人设计师作品集：

- 主人公：刘帅
- 定位：品牌 / UIUX 设计师
- 描述：专注品牌视觉、产品界面、体验设计、网页设计、AI 创作展示等
- 第 7 页联系方式：
  - 邮箱：`liushuai.design@email.com`
  - 微信：`LS-Design`
  - 城市：蒙特利尔

注意：`src/data/site.ts` 里还有“安芯智云 / 智慧养老”相关内容，这是早期模板或旧内容，未来如果继续做个人作品集，应优先以 `HomePage.vue` 和第 6、7、8 页组件里的个人作品集内容为准。

## 视觉和实现约定

- 当前页面是全屏沉浸式体验，`body` 和 `.personal-site` 都是 `overflow: hidden`。
- 不要默认改成普通长滚动页面，除非明确要求。
- 页面大多使用 absolute 定位、CSS 动画、`motion-v` 动画和 responsive `clamp()`。
- 第 1 到第 5 页大部分样式在 `src/style.css`。
- 第 6、7、8 页使用组件内 scoped CSS。
- 第 8 页目前用纯色圆角卡片代替真实图片，后续替换图片时可以优先改 `EighthCommunityPage.vue` 的卡片数据和 `.floating-card` 背景。
- 尽量保持设计感和动效连续性，新增页面时不要引入明显的后台管理 / 企业官网风格。
- 文案可以中英混排，当前第 8 页中间标题为英文：`You will find yourself among us`。

## 开发偏好

- 用户明确说明：不需要每次都打包或者运行校验，用户会自己运行并观察校验。
- 因此后续 Agent 修改代码后，除非用户明确要求，通常不要自动执行 `pnpm run build`、完整测试或打包。
- 可以做轻量文件检查、结构阅读、diff 检查。
- 修改文件时尽量小范围改动，优先保持现有 Vue / CSS 风格。
- 不要随意删除现有页面、动效或旧组件，除非用户明确要求。
- 如果发现工作区有大量未跟踪文件，这是当前项目状态的一部分，不要因此执行重置或清理。

## 常见任务提示

新增页面时：

1. 如果是首页内新增全屏分页，优先新建 `src/components/home-page/<PageName>.vue`。
2. 在 `HomePage.vue` 中 import。
3. 增加 `isXPage = computed(() => pageStep.value === n)`。
4. 更新 `goToPage()` 的最大页码边界或相关切页条件。
5. 在模板中挂载 `<XPage :active="isXPage" />`。
6. 更新底部 `.scroll-cue` 的隐藏条件和 `pageLabels`。
7. 如果新页面与上一页共享 DOM 位置或连续动画，优先考虑像 `AppPortfolioPages.vue` 一样合并成一个局部组件，而不是通过 `HomePage.vue` 传递大量 refs。

替换第 8 页占位卡片为图片时：

1. 将图片放入 `src/assets/`。
2. 在 `EighthCommunityPage.vue` 中 import 图片。
3. 把 `topCards` / `bottomCards` 从 `color` 扩展为 `src`。
4. 将 `.floating-card` 改成包含 `img` 或使用 CSS `background-image`。
5. 保留 `.marquee-track` 的左右滚动动画和各卡片的 `--card-y` 波浪偏移。
