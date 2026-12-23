# 六套设计规范速查

按目标平台查一个章节。处理令牌迁移时再看对照表。下方记录公开指南中的数值和适用边界，项目的组件库版本、主题覆盖和设备环境决定最终实现。

## Apple HIG · 先保护内容与操作

[人机界面指南](https://developer.apple.com/design/human-interface-guidelines/) · [布局](https://developer.apple.com/design/human-interface-guidelines/layout) · [按钮](https://developer.apple.com/design/human-interface-guidelines/buttons) · [辅助功能](https://developer.apple.com/design/human-interface-guidelines/accessibility)

- 重要信息放在阅读起点。用共同起始边、缩进、分组和渐进披露表现关系。面向多语言时使用 leading / trailing。
- 背景可以延伸至屏幕边缘。标题、输入框、按钮和最后一行可操作内容要避开系统遮挡。先看系统容器已处理的安全区，再补缺失的边距。弹出键盘后确认焦点与提交操作仍可见、可达。
- iOS、iPadOS 的水平和垂直尺寸类别各有 compact、regular。由系统根据当前环境给出，旋转、分屏、动态调整窗口时会变化。以实际可用空间和内容能否放下做最终判断。
- 使用动态字体（Dynamic Type）和语义化文本样式。为长文案留出换行和自增高空间，必要时让横排操作变成纵向。横向并排时检查基线和起始边。
- 区分可见图形、控件尺寸与命中区。Buttons 一般建议至少 44 × 44 pt 的命中区，visionOS 为 60 × 60 pt。Accessibility 的控件表另列 iOS、iPadOS 的默认尺寸 44 × 44 pt 和最小尺寸 28 × 28 pt。常用触屏按钮按前述命中区设计，同时检查相邻命中区不会重叠。macOS 等平台查各自的表。

## Google Material 3 · 按窗口决定结构

[自适应布局](https://m3.material.io/foundations/layout/layout-overview/adaptive-design) · [断点](https://m3.material.io/foundations/layout/breakpoints/overview) · [Android 窗口尺寸类别](https://developer.android.com/develop/ui/compose/layouts/adaptive/use-window-size-classes) · [典型布局](https://developer.android.com/develop/ui/compose/layouts/adaptive/canonical-layouts) · [单位](https://developer.android.com/design/ui/mobile/guides/layout-and-content/grids-and-units) · [触控目标](https://developer.android.com/guide/topics/ui/accessibility/apps)

Android 用应用窗口宽度 w（dp）分类。右栏为本 skill 的选型建议，实际窗格还受高度、系统栏、折叠铰链和内容最小宽度限制。

| 宽度类别 | w（dp） | 可考虑的布局 |
| --- | --- | --- |
| Compact | w < 600 | 列表与详情分步进入，次要工具收进菜单或底部面板 |
| Medium | 600 ≤ w < 840 | 列表与详情通常仍分步，信息流可在放得下时增加列数 |
| Expanded | 840 ≤ w < 1200 | 试排列表与详情双窗格，或主内容与辅助面板并排 |
| Large | 1200 ≤ w < 1600 | 保留主内容合理行长，按任务增加常驻辅助区 |
| Extra large | w ≥ 1600 | 允许更宽的工作区、对照或多窗格，避免让正文无限拉长 |

高度类别另判，分界为 480、900dp。高度小于 480dp 时需特别检查横屏的工具栏和可滚动区域。部分 Compose Adaptive 版本需要显式启用 Large 和 Extra large。按安装版本查询 API，保持小窗口行为可用。

- **列表与详情**适合消息、订单、联系人。宽变窄时若已选中项目，保留当前详情，返回恢复列表位置。窄变宽时恢复选中态。
- **信息流**适合图库、资料库。按内容最小宽度增减列，维持主体阅读顺序与滚动锚点。
- **辅助窗格**适合文章与目录、编辑器与属性。空间不足时将辅助内容移到抽屉、底部面板或独立视图，保留重新打开的入口。
- 布局尺寸用 dp，字号用 sp。触控目标通常至少 48 × 48 dp。可以给较小的图形扩展可点击区域。

## Microsoft Fluent 2 · 以 4 为基本单位

[Layout · Spacing and proximity](https://fluent2.microsoft.design/layout)

Web 对应的间距序列为 0、2、4、6、8、10、12、16、20、24、28、32、36、40、48、52、56px。Fluent 的全局间距按平台采用各自单位。量取元素边界框，关注图形自身的透明留边。

通常先用 4 的倍数。图标有内置留白时可用 2、6、10 做光学校正。例如图形在边界内缩 2px，期望可见图形与文字相隔约 8px，可先试 6px 的盒间距。记录校正原因，复查不同图标和缩放，保持可点击区域。

## IBM Carbon · 用固定档位组织组件

[Spacing · Overview](https://www.carbondesignsystem.com/building-blocks/foundations/spacing/overview)

前十档覆盖常用的 2–64px。扩展档位为 `$spacing-11`、`$spacing-12`、`$spacing-13`。Carbon 同时提供 rem 表达。表中的 CSS px 以 1rem = 16px 示意。

- 父级 Stack 或布局负责兄弟间距。组件只携带自身需要的 padding，以便在不同上下文复用。
- 档位值本身固定。响应式布局可让同一用途从 `$spacing-05` 改用 `$spacing-03`。不要全局改写底层档位来解决单页密度问题。

## Atlassian Design · 统一管理项目间距

[Spacing](https://atlassian.design/foundations/spacing/) · [Design tokens](https://atlassian.design/foundations/tokens/design-tokens)

`space.100` 对应 8px，后缀是基数的百分比。0–8px 常用于图标、小控件和组内，12–24px 常用于大控件和内容组，32–80px 常用于区段。优先通过布局组件或令牌调用间距。需要边缘扩展时先考虑 Bleed，再评估负值和焦点裁切。

**管理项目间距时**，建立“基础档位 → 用途 → 组件”的映射。例如，`space.200` → `panel.inset` → 筛选区内边距。`panel.inset` 是项目自定义名。密度变化时仅将这一用途映射到 `space.150`，其他使用 `space.200` 的区域保持原样。设计稿和代码共享名称与变更记录。迁移先按用途分组，按相同数值批量替换容易误改不同用途。

### 三套间距对照

横向只表示相同的参考尺寸。各体系的标识与导入方式不同。破折号表示该体系的这张公开间距表中没有该值。Fluent 列为指南中的全局名称，实际代码使用项目库暴露的令牌。

| CSS px | Fluent 2 | Carbon | Atlassian |
| ---: | --- | --- | --- |
| 0 | `sizeNone` | — | `space.0` |
| 2 | `size20` | `$spacing-01` | `space.025` |
| 4 | `size40` | `$spacing-02` | `space.050` |
| 6 | `size60` | — | `space.075` |
| 8 | `size80` | `$spacing-03` | `space.100` |
| 10 | `size100` | — | — |
| 12 | `size120` | `$spacing-04` | `space.150` |
| 16 | `size160` | `$spacing-05` | `space.200` |
| 20 | `size200` | — | `space.250` |
| 24 | `size240` | `$spacing-06` | `space.300` |
| 28 | `size280` | — | — |
| 32 | `size320` | `$spacing-07` | `space.400` |
| 36 | `size360` | — | — |
| 40 | `size400` | `$spacing-08` | `space.500` |
| 48 | `size480` | `$spacing-09` | `space.600` |
| 52 | `size520` | — | — |
| 56 | `size560` | — | — |
| 64 | — | `$spacing-10` | `space.800` |
| 80 | — | `$spacing-11` | `space.1000` |
| 96 | — | `$spacing-12` | — |
| 160 | — | `$spacing-13` | — |

## Ant Design · 24 栏用于划分内容区

[布局规范](https://ant.design/docs/spec/layout-cn/) · [Grid 栅格](https://ant.design/components/grid-cn/) · [官方间隔示例说明](https://github.com/ant-design/ant-design/blob/master/components/grid/demo/gutter.md)

网格基数为 8，栅格将内容区划为 24 份。1440 是示范画板宽度，仍要评估导航、工作区、页边距和缩放。固定一档内的 gutter，让列宽随可用宽度变化。水平间隔可从 `16 + 8n` px 中选取，如 16、24、32。响应式间隔和较小的间隔也可按需使用。

- Row 下直接放 Col，内容放在 Col 内。`span` 与 `offset` 合计决定一行占用量。默认换行时放不下的整列进入下一行。`span={0}` 会隐藏内容，需保证关键操作另有入口。
- 等宽布局可用 24、12 + 12、8 + 8 + 8、6 + 6 + 6 + 6。主辅布局可用 16 + 8 或 18 + 6。列数以内容可用为准。表单横向分栏要维持键盘阅读顺序。
- 默认视口断点为 xs < 576，sm ≥ 576，md ≥ 768，lg ≥ 992，xl ≥ 1200，xxl ≥ 1600，单位为 CSS px。antd 6.3.0 起还列有 xxxl ≥ 1920。检查实际版本与主题覆盖。
- `gutter={[水平间隔, 垂直间隔]}` 已经管理行列距离，避免在同一层再加一套 gap。Ant 的响应式属性看视口。在可伸缩面板中另外量容器，必要时用容器查询或根据实测宽度确定 span。

## Web 补充核查

依据 [WCAG 2.2](https://www.w3.org/TR/WCAG22/) 中的相关成功标准，以下核查不构成完整合规认证。

- [1.4.3 文字对比度](https://www.w3.org/TR/WCAG22/#contrast-minimum) 与 [1.4.11 非文本对比度](https://www.w3.org/TR/WCAG22/#non-text-contrast) 要求适用的普通文字至少 4.5∶1，大文本至少 3∶1。大文本通常为至少 18pt 或粗体 14pt，此处是排版单位。辨认控件及状态所必需的视觉信息与相邻色至少 3∶1，注意各条例外。
- [1.4.4 文字缩放](https://www.w3.org/WAI/WCAG22/Understanding/resize-text.html) 与 [1.4.10 回流](https://www.w3.org/WAI/WCAG22/Understanding/reflow.html) 分开测。文字放大到 200% 后无信息或功能损失。纵向内容在等效 320 CSS px 宽度下检查双向滚动，例如从 1280 CSS px 宽的视口放大到 400%。依赖二维布局的内容另行处理。
- [2.5.8 指针目标](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html) 的 AA 尺寸基准是目标内部可容纳 24 × 24 CSS px 的正方形。小目标若依靠间距例外，以其边界框中心画直径 24 CSS px 的圆，检查该圆与其他目标、其他小目标的同类圆没有交叠。另有等效控件、行内、用户代理控制和必要呈现等例外。
- [2.4.7 焦点可见](https://www.w3.org/TR/WCAG22/#focus-visible) 与 [2.4.11 焦点不被完全遮挡](https://www.w3.org/TR/WCAG22/#focus-not-obscured-minimum) 要一起测。用键盘正反向遍历，特别检查吸顶栏、固定底栏、弹层和局部滚动容器。
