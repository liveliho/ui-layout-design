# 从需求到交付

选择与当前任务最接近的例子。数值和产品文案都是演示用的设计选择。已有设计系统时沿用对应令牌和现有行为。

## Web 资料库 · 按工作区宽度增减列数

**示例请求**　“给设计团队做一个资料库，打开右侧详情后也别把标题挤成一串字。”

先以较长的真实标题和两行说明试排。假设含内边距的单项最小宽度为 18rem。让列表容器取得导航、详情占位之外的空间。示例最大宽度 80rem，根字号 16px 时为 1280px。

| 容器 | 列数 | 单侧留白 | 列间距 | 组件内边距 | 标题与说明 |
| --- | ---: | ---: | ---: | ---: | ---: |
| 小于 40rem | 1 | 16 | 16 | 16 | 8 |
| 40rem 至不足 61rem | 2 | 24 | 16 | 16 | 8 |
| 61rem 起 | 3 | 32 | 24 | 24 | 8 |

列间距同时用于行间距，单位为参考 CSS px。紧凑模式保持断点与页边距，依次用 12 / 12 / 16 的列间距和组件内边距，标题与说明间距为 4。单列只呈现行间距。空间小于 20rem 时允许单项继续变窄并让文字换行。

配套 [layout.css](../assets/layout.css) 只负责布局。将样式引入工程后，以下结构可直接复用。为项目的标题、段落、列表清除不需要的默认外边距，避免叠加。用 `data-density="compact"` 切换紧凑模式。

```html
<section class="uld-frame" aria-label="设计资料" data-density="comfortable">
  <div class="uld-body">
    <div class="uld-grid">
      <article class="uld-item uld-pad uld-stack">
        <a href="https://developer.apple.com/design/human-interface-guidelines/layout">Apple 布局指南</a>
        <span>布局随安全区与文字大小变化。</span>
      </article>
      <article class="uld-item uld-pad uld-stack">
        <a href="https://fluent2.microsoft.design/layout">Fluent 2 间距</a>
        <span>检视图标的可见边界与盒间距。</span>
      </article>
      <article class="uld-item uld-pad uld-stack">
        <a href="https://ant.design/components/grid-cn/">Ant Design 栅格</a>
        <span>按内容宽度分配 24 栏。</span>
      </article>
    </div>
  </div>
</section>
```

验证时先固定窗口，再开关侧栏。根字号为 16px 时，639、640、641px 的预期分别为 1、2、2 栏，975、976、977px 为 2、3、3 栏。将根字号改到 20px，切换点随之移动到 800、1220px。没有容器查询支持的环境保持单列。打开[离线布局标尺](../assets/layout-lab.html)可查看示范。

## Ant Design 后台 · 订单筛选与详情

**示例请求**　“在订单列表上加客户、状态、下单时间三个筛选条件，抽屉打开时也能用。”

- 将阅读和键盘顺序设为客户 → 状态 → 下单时间 → 查询 / 重置。窄状态每行 24，按钮可换行。中等状态两列各 12。足够宽时可用 6 + 6 + 8 + 4，日期范围与操作区都要实测。
- 当筛选区足够接近视口宽度，并已验证断点时，可用下面的 React 片段。它假设项目已有三个带可见标签的字段以及操作组，使用项目现有的表单和状态逻辑。

```tsx
import { Col, Row } from 'antd'
import type { ReactNode } from 'react'

type Filters = { customer: ReactNode, status: ReactNode, dates: ReactNode, actions: ReactNode }

export function OrderFilters({ customer, status, dates, actions }: Filters) {
  return (
    <Row gutter={[16, 16]} align="top">
      <Col span={24} md={12} xl={6}>{customer}</Col>
      <Col span={24} md={12} xl={6}>{status}</Col>
      <Col span={24} md={12} xl={8}>{dates}</Col>
      <Col span={24} md={12} xl={4}>{actions}</Col>
    </Row>
  )
}
```

- **侧栏改变可用宽度时**，若 Col 依赖的视口断点未变，可在项目现有的容器测量机制中选择一套 span，或使用 CSS 容器查询控制内部布局。抽屉若为覆盖式，检查遮挡、焦点和关闭后的返回位置，不要再从布局宽度里减去抽屉。
- **先逐列验算内容能否放下。** 假设 1200px 视口中有 280px 常驻侧栏，工作区扣掉两边各 24px 后只剩 872px。若所需内容宽度依次为 208、160、272、160px，间隔 16px，合计 848px，整体看似能放。按 Ant 的半间隔补偿，行实际宽为 888px。使用上例的 antd 6.3.0 组件时，四列净宽约为 206、206、280、132px，首列也比目标少 2px。末列净宽只有 `888 × 4 / 24 − 16 = 132px`，容不下 160px 的操作组。改用两列各 12 或调整分配，再测每列。实际项目按渲染后的列内宽复核。
- 明细表保留订单号、状态和关键操作。窄屏可以提供行详情。确需横向比较的列放进有名称且键盘可滚动的表区，检查表头、阅读顺序及固定列对焦点的遮挡。

当工作区会被常驻侧栏压缩，按容器内容宽度决定 span。下面的版本可以替换上面的筛选组件。按示例的四个最小宽度倒算，每列净宽约为 `(内容区宽度 + 16) × span / 24 − 16`。双列由最宽的日期控件决定，阈值为 `2 × (272 + 16) − 16 = 560px`。四列由操作组决定，阈值为 `6 × (160 + 16) − 16 = 1040px`。有项目自己的尺寸监听工具时直接复用。换文案、字体、间隔或组件后重新测算阈值。

```tsx
import { Col, Row } from 'antd'
import { useEffect, useRef, useState, type ReactNode } from 'react'

type Filters = { customer: ReactNode, status: ReactNode, dates: ReactNode, actions: ReactNode }

export function AdaptiveFilters({ customer, status, dates, actions }: Filters) {
  const host = useRef<HTMLDivElement>(null)
  const [columns, setColumns] = useState(1)

  useEffect(() => {
    const node = host.current
    if (!node || typeof ResizeObserver === 'undefined') return
    const observer = new ResizeObserver(([entry]) => {
      const width = entry.contentRect.width
      setColumns(width >= 1040 ? 4 : width >= 560 ? 2 : 1)
    })
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  const span = columns === 4 ? [6, 6, 8, 4] : columns === 2 ? [12, 12, 12, 12] : [24, 24, 24, 24]
  return (
    <div ref={host} style={{ minWidth: 0 }}>
      <Row gutter={[16, 16]} align="top">
        <Col span={span[0]}>{customer}</Col>
        <Col span={span[1]}>{status}</Col>
        <Col span={span[2]}>{dates}</Col>
        <Col span={span[3]}>{actions}</Col>
      </Row>
    </div>
  )
}
```

将示例放在有水平内边距的页面内，容纳 Row 对两侧半个间隔的补偿。单列可用宽度低于 272px 时，日期范围控件还需支持换行或拆成上下两个字段。复测 559、560、1039、1040px，以及手动改变侧栏宽度的情况。

## iPhone 与 iPad · 编辑联系人

**示例请求**　“联系人编辑页在大字模式下，保存按钮和错误信息被切掉了。”

| 观察点 | 改动 | 复测 |
| --- | --- | --- |
| 姓名、公司和电话标签挤占输入区 | 优先系统表单组件，将标签和输入框从并排改成上下关系，错误提示紧跟字段 | 常规字号、辅助功能大字号、德语长标签、中文姓名均可读 |
| 自绘底栏遮挡最后一个字段 | 用系统工具栏或安全区内嵌操作区，滚动区处理键盘和底栏占位 | 键盘出现、横屏、外接键盘和分屏下能聚焦最后一个字段并提交 |
| 只有 20pt 图形可以点击 | 保留图形，扩大按钮命中区，添加辅助功能名称和按压反馈 | 核对通常至少 44 × 44 pt 的命中区以及相邻操作无重叠 |
| 改变窗口后草稿消失 | 用稳定的联系人 ID 和独立草稿状态绑定编辑器 | iPad 分屏反复缩放，保持输入和选中人 |

## Android · 列表与详情的连续性

**示例请求**　“平板和折叠屏可以看双栏，折起来别回到列表顶部。”

把选中 ID、当前主视图、列表锚点和草稿存到布局之外。典型路径如下。

| 场景 | 预期行为 |
| --- | --- |
| 412dp 宽，列表已滚到第 30 项 | 点第 30 项进入详情。返回恢复滚动锚点和可访问焦点 |
| 保持详情，扩大到 900dp 宽 | 高度与窗格净宽允许时并排显示列表和详情，列表选中第 30 项 |
| 宽度仍为 900dp，但高度仅 400dp | 复核工具栏、键盘和可滚动高度，必要时保持单窗格 |
| 持续编辑，缩到 720dp 宽 | 单窗格保留详情与草稿。返回列表后仍能找到第 30 项 |
| 跨越折痕或铰链 | 分别校验两侧可用区域，避免控件、分隔拖柄和文字穿过遮挡区 |

## 跨页面整理间距 · 从实测到令牌

**示例请求**　“项目里有大量 7、8、9、15、16、17px 的间距，统一一下。”

1. 在设计稿与代码中抽取常用页面、组件、密度及异常状态。记录规则来源、计算后的 gap、padding、margin，以及控件边界。先消除容器与子项重复留白。
2. 按用途归类。下表是假设项目选用 Atlassian 基础档位后的整改样例。

| 位置与证据 | 处理 | 验证 |
| --- | --- | --- |
| 同类按钮图标与标签 gap 为 7、8、9px | 试映射到 `icon.gap → space.100` | 核对图标画布内部留白，保留有依据的光学校正 |
| 表单组的 gap 为 16px，子项另有 8px 外边距 | 父层统一控制，若目标为 16px 就移除子项叠加项 | 量取最终相邻边界为 16px |
| 某行显示 17px，其中 1px 为分隔线 | 保留 1px 线宽与 16px 内边距 | 分别检查盒模型与截图，不能把线宽当间距处理 |
| 面板内边距在紧凑模式缩小 | `panel.inset` 常规绑定 `space.200`，紧凑绑定 `space.150` | 页面边距与按钮触控范围保持稳定 |

3. 在 Figma 中为基础数值建立 Number 变量，按用途设置别名和模式，在 Auto Layout 的间隔与内边距上绑定。内容用 Hug，填满剩余空间用 Fill，图标等明确尺寸用 Fixed。为长文本启用自适应高度。用不同宽度的实例验证断点和重排，交付时标明何时切换。
4. 在代码中对齐变量名和用途。先迁移共用容器与组件，再处理局部覆盖。给确有必要的例外标注适用组件和理由。复查缩放、方向、焦点和密度切换。

## 走查结论的写法

**示例**　“影响效率。订单页在 1200px 视口、侧栏展开时，操作列按当前布局估算只有 132px，两个按钮共需 160px。建议改为两列筛选布局，让操作组独占半行。复测时开关侧栏，确认两个按钮能读全、能按顺序聚焦。尚未取得运行页面，宽度待实测。”

有真实结果时用实测值和截图位置替代估算。若仅有截图，说明哪些问题要通过 DOM、原生检查器或交互操作才能确认。
