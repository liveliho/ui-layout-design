# Layout UI · 布局与间距设计

[![Layout UI 布局与间距设计 Skill。18 个 React 组件和 6 套设计指南。](docs/layout-ui.png)](https://ui-layout-design.linmengr.chatgpt.site/)

**[在线试用](https://ui-layout-design.linmengr.chatgpt.site/) · [布局实验室](https://ui-layout-design.linmengr.chatgpt.site/#lab) · [下载 Skill](https://github.com/liveliho/ui-layout-design/releases/download/v1.0.0/ui-layout-design-v1.0.0.zip) · [React 组件库](#react-组件库) · [Releases](https://github.com/liveliho/ui-layout-design/releases) · [Packages](https://github.com/liveliho/ui-layout-design/packages)**

这个项目提供中文 [Agent Skill](https://agentskills.io/) 和 18 个 React 组件。Skill 用于设计、实现和评审 Web、iOS、iPadOS 与 Android 界面。它会优先沿用项目已有的组件和间距变量，根据内容实际能用的宽度决定如何分栏、换行和收起辅助面板。

[使用规则](SKILL.md) · [六套规范与 44 个间距令牌](references/systems.md) · [场景和代码示例](references/recipes.md) · [布局标尺](assets/layout-lab.html)

## 安装到 Codex

在项目根目录运行以下命令，即可让当前项目使用这个 Skill。

```sh
git clone https://github.com/liveliho/ui-layout-design.git .agents/skills/ui-layout-design
```

如果想在多个项目使用，在 macOS 或 Linux 上可以改为安装到个人技能目录。

```sh
git clone https://github.com/liveliho/ui-layout-design.git "$HOME/.agents/skills/ui-layout-design"
```

两种方式选一种即可。如果只需要 Skill，可以下载 [独立压缩包](https://github.com/liveliho/ui-layout-design/releases/download/v1.0.0/ui-layout-design-v1.0.0.zip)，解压后取得文件夹 `ui-layout-design`，放入对应的技能目录。确保 `SKILL.md` 直接位于该文件夹内。安装后在 Codex 中输入 `$ui-layout-design`，若尚未出现在列表里，重新打开 Codex。

## 试一试

**评审截图**时，附上页面截图和已知的画板宽度。

```text
$ui-layout-design 评审这张订单页截图。按影响程度列出最值得改的三处，
给出间距调整和复测方法。区分截图估算和实测数据，先不要改代码。
```

**修改前端**时，说清楚谁在占用页面空间，以及什么操作必须保留。

```text
$ui-layout-design 修复筛选区在侧栏展开后按钮被挤掉的问题。
沿用现有 Ant Design 组件，按容器宽度换行，保留输入值和键盘焦点。
在分栏临界点的两侧验证。
```

**设计原生界面**时，说明要适配的窗口和状态。

```text
$ui-layout-design 为 iPhone 和 iPad 设计联系人编辑页。
给出分屏、大字号和软键盘出现时的字段排列、错误提示及保存按钮位置。
```

## 布局标尺

下载仓库后，用浏览器打开 [assets/layout-lab.html](assets/layout-lab.html)。示例可离线运行。拖动滑块或输入宽度，切换舒适与紧凑间距，查看每一栏的实际宽度。点击“复制布局 CSS”可取得与 [layout.css](assets/layout.css) 相同的样式。

![布局标尺示例。容器宽 1150px，两侧各留 32px，两个栏间距各 24px，三栏各宽 346px。](docs/layout-preview.png)

在示例的舒适模式下，若每项至少需要 288px，双栏就需要 `2 × 24 + 2 × 288 + 16 = 640px`。三栏需要 `2 × 32 + 3 × 288 + 2 × 24 = 976px`。这些断点取决于示例内容和根字号。把代码用在自己的页面时，可以从最长的标题、最宽的控件和操作组开始重新测量。

## 什么时候参考哪套规范

| 设计规范 | 适用问题 |
| --- | --- |
| Apple HIG | 安全区、动态字体、按钮命中范围与多窗口适配 |
| Material Design 3 | 窗口尺寸类别、列表与详情切换、辅助窗格 |
| Microsoft Fluent 2 | 4px 基础单位与图标的光学对齐 |
| IBM Carbon | 组件内边距、组间留白和间距档位 |
| Atlassian Design | 跨页面的间距令牌、用途映射和密度切换 |
| Ant Design | 24 栏栅格、响应式表单和中后台工作区 |

[规范速查](references/systems.md) 收录官方链接和平台差异。[实作示例](references/recipes.md) 包含 CSS 容器查询、React 与 Ant Design 筛选表单、原生应用的验收场景和 Figma 标注方法。

## React 组件库

[在网页中试用](https://ui-layout-design.linmengr.chatgpt.site/)时，可以按 `/` 聚焦搜索框，用中文或英文筛选 18 个组件。每个示例都能展开查看属性、间距说明和可复制的 TSX。切换密度或深色主题，观察控件的留白与状态。

| 分类 | 组件 |
| --- | --- |
| 布局 | `Grid` 与 `Grid.Item`、`Stack`、`Inline`、`Card` |
| 基础 | `Button`、`Avatar`、`Badge` |
| 表单 | `Input`、`Select`、`Switch`、`Checkbox`、`Slider`、`Segmented` |
| 导航 | `Tabs` |
| 反馈 | `Alert`、`Dialog`、`Progress`、`Tooltip` |

### 安装

项目需要 React 与 React DOM 18.2 以上的 18.x 版本，或 19.x。直接从公开的 [Release](https://github.com/liveliho/ui-layout-design/releases/tag/v1.0.0) 安装，无需登录 GitHub。

```sh
npm install https://github.com/liveliho/ui-layout-design/releases/download/v1.0.0/liveliho-ui-layout-design-1.0.0.tgz
```

<details>
<summary>使用 GitHub Packages 的 npm 源</summary>

将 `@liveliho` 作用域指向 GitHub Packages。用有权读取该包的 GitHub 账号登录。在 npm 询问密码时，使用带 `read:packages` 权限的 GitHub 个人访问令牌（classic）。请勿将令牌写入仓库。

```sh
npm login --auth-type=legacy --scope=@liveliho --registry=https://npm.pkg.github.com
npm install @liveliho/ui-layout-design@1.0.0
```

</details>

### 从一栏切换到三栏

```tsx
import { Card, Grid, Stack, Switch } from '@liveliho/ui-layout-design'
import '@liveliho/ui-layout-design/styles.css'

export function Preferences() {
  return (
    <Grid gap={16}>
      {['自动保存', '共享预览', '消息通知'].map(label => (
        <Grid.Item key={label} span={[24, 12, 8]}>
          <Card inset={16}>
            <Stack gap={8}>
              <Switch label={label} defaultChecked={label === '自动保存'} />
            </Stack>
          </Card>
        </Grid.Item>
      ))}
    </Grid>
  )
}
```

这里用 24 栏分配宽度。`Grid` 自身小于 `40rem` 时每项占 24 栏，达到 `40rem` 时占 12 栏，达到 `61rem` 时占 8 栏。只传一个数字可固定跨度。浏览器不支持 CSS 容器查询时保留第一档。侧栏开合时，表单控件仍在同一位置。

- 将 `data-lu-theme="dark"` 放到父级，局部切换深色主题。浅色使用 `light`。
- 使用 `data-lu-density="compact"` 缩小默认间距，使用 `comfortable` 恢复。显式传入的 `gap` 或 `inset` 保持不变。
- `spacing` 提供 `0、2、4、8、12、16、20、24、32、40、48、64`，以 16px 根字号为参考。CSS 使用 `rem`，例如 `var(--lu-space-16)`。六套设计系统各自的原始令牌见[对照表](references/systems.md)。
- 弹窗使用原生 `dialog`。建议使用支持容器查询和原生弹窗的现代浏览器。

## 在本地构建

准备 Node.js 24、npm 和 Python 3。Python 只使用标准库打包 ZIP。

```sh
npm ci --ignore-scripts
npm run verify:release
```

`dist/` 是组件库，`site-dist/` 是可直接打开的静态站点，`artifacts/` 有独立的 Skill、npm 包、离线站点和 SHA-256 清单。示例代码从 [demos.tsx](website/demos.tsx) 提取，间距对照表从 [systems.md](references/systems.md) 生成。

使用 [发布流程](.github/workflows/release.yml) 时，先校验构建和测试结果，再发布版本并核对三个下载文件。GitHub Packages 复用同一份 npm 安装包。
