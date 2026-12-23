# UI 布局与间距设计

一个中文 [Agent Skill](https://agentskills.io/)，用于设计、实现和评审 Web、iOS、iPadOS 与 Android 界面。它会优先沿用项目已有的组件和间距变量，根据内容实际能用的宽度决定如何分栏、换行和收起辅助面板。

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

两种方式选一种即可。也可以用 GitHub 的 **Code → Download ZIP** 下载，解压后将文件夹改名为 `ui-layout-design`，放入对应的技能目录。确保 `SKILL.md` 直接位于该文件夹内。安装后在 Codex 中输入 `$ui-layout-design`，若尚未出现在列表里，重新打开 Codex。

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
