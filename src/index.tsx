import {
  forwardRef, useEffect, useId, useRef, useState,
  type ButtonHTMLAttributes, type CSSProperties, type HTMLAttributes,
  type InputHTMLAttributes, type ReactNode, type SelectHTMLAttributes,
} from 'react'

export const spacing = [0, 2, 4, 8, 12, 16, 20, 24, 32, 40, 48, 64] as const
export type Space = (typeof spacing)[number]
export type Tone = 'neutral' | 'info' | 'success' | 'warning' | 'danger'
export type Density = 'comfortable' | 'compact'
export type Span = 1|2|3|4|5|6|7|8|9|10|11|12|13|14|15|16|17|18|19|20|21|22|23|24
export type ResponsiveSpan = Span | readonly [Span, Span, Span]

const cls = (...items: (string | undefined | false)[]) => items.filter(Boolean).join(' ')
const token = (n: Space) => `var(--lu-space-${n}, ${n / 16}rem)`
type DivProps = HTMLAttributes<HTMLDivElement>
type LayoutProps = DivProps & {gap?: Space, align?: CSSProperties['alignItems'], justify?: CSSProperties['justifyContent']}

/** Use data-lu-theme="dark" and data-lu-density="compact" on any ancestor to scope appearance. */
export const Stack = forwardRef<HTMLDivElement, LayoutProps>(function Stack(
  { gap, align, justify, className, style, ...props }, ref,
) {
  return <div ref={ref} className={cls('lu-stack', className)}
    style={{gap: gap != null ? token(gap) : undefined, alignItems: align, justifyContent: justify, ...style}} {...props} />
})

export const Inline = forwardRef<HTMLDivElement, LayoutProps & {wrap?: boolean}>(function Inline(
  { gap, align, justify, wrap = true, className, style, ...props }, ref,
) {
  return <div ref={ref} className={cls('lu-inline', className)}
    style={{gap: gap != null ? token(gap) : undefined, alignItems: align, justifyContent: justify,
      flexWrap: wrap ? 'wrap' : 'nowrap', ...style}} {...props} />
})

const GridItem = forwardRef<HTMLDivElement, DivProps & {span?: ResponsiveSpan}>(function GridItem(
  {span = 24, className, style, ...props}, ref,
) {
  const [s, m, l] = typeof span === 'number' ? [span, span, span] : span
  return <div ref={ref} className={cls('lu-col', className)}
    style={{'--lu-s': s, '--lu-m': m, '--lu-l': l, ...style} as CSSProperties} {...props} />
})

/** Responsive spans use the grid container width (<40rem, 40rem+, 61rem+). */
export const Grid = Object.assign(forwardRef<HTMLDivElement, DivProps & {gap?: Space}>(function Grid(
  {gap, className, children, ...props}, ref,
) {
  return <div ref={ref} className={cls('lu-grid', className)} {...props}>
    <div className="lu-row" style={gap == null ? undefined : {'--lu-gutter': token(gap)} as CSSProperties}>
      {children}
    </div>
  </div>
}), {Item: GridItem})

export type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger'
  size?: 'sm' | 'md' | 'lg'
  loading?: boolean
}
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  {variant = 'primary', size = 'md', loading, disabled, type = 'button', children, className, ...props}, ref,
) {
  return <button {...props} ref={ref} type={type} disabled={loading || disabled}
    aria-busy={loading || undefined} className={cls('lu-btn', 'lu-btn-' + variant, 'lu-btn-' + size, className)}>
    {loading && <span aria-hidden="true" className="lu-spin" />}{children}
  </button>
})

export function Badge({tone = 'neutral', className, ...props}: HTMLAttributes<HTMLSpanElement> & {tone?: Tone}) {
  return <span className={cls('lu-badge', 'lu-tone-' + tone, className)} {...props} />
}

export function Avatar({name, src, size = 40, className, style, ...props}: Omit<HTMLAttributes<HTMLSpanElement>, 'children'> & {
  name: string, src?: string, size?: number
}) {
  const [failed, setFailed] = useState('')
  const words = name.trim().split(/\s+/)
  const initials = words.slice(0, 2).map(word => Array.from(word)[0]).join('').toUpperCase()
  const side = Math.max(16, size)
  return <span role="img" aria-label={name} {...props} className={cls('lu-avatar', className)}
    style={{inlineSize: side, blockSize: side, fontSize: side * .38, ...style}}>
    {src && src !== failed ? <img loading="lazy" src={src} alt="" onError={() => setFailed(src)} /> : initials || '?'}
  </span>
}

export const Card = forwardRef<HTMLDivElement, DivProps & {inset?: Space}>(function Card(
  {inset, style, className, ...props}, ref,
) {
  return <div ref={ref} className={cls('lu-card', className)}
    style={{padding: inset != null ? token(inset) : undefined, ...style}} {...props} />
})

type FieldProps = {label: ReactNode, error?: string, hint?: string}
function Field({label, error, hint, id, children}: FieldProps & {id: string, children: ReactNode}) {
  return <div className="lu-field">
    <label htmlFor={id}>{label}</label>
    {children}
    {(error || hint) && <span id={id + '-hint'} className={error ? 'lu-error' : 'lu-hint'} role={error ? 'alert' : undefined}>{error || hint}</span>}
  </div>
}
function fieldAttrs(id: string, error?: string, hint?: string, describedBy?: string) {
  return {id, 'aria-invalid': error ? true : undefined,
    'aria-describedby': cls(describedBy, (error || hint) && id + '-hint') || undefined}
}
export type InputProps = InputHTMLAttributes<HTMLInputElement> & FieldProps
export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  {label, error, hint, id, className, ...props}, ref,
) {
  const uid = useId()
  const fieldId = id ?? uid
  return <Field {...{label, error, hint}} id={fieldId}>
    <input ref={ref} {...props} className={cls('lu-input', className)}
      {...fieldAttrs(fieldId, error, hint, props['aria-describedby'])} />
  </Field>
})
export const Select = forwardRef<HTMLSelectElement, SelectHTMLAttributes<HTMLSelectElement> & FieldProps>(function Select(
  {id, label, error, hint, className, ...props}, ref,
) {
  const uid = useId()
  const fieldId = id ?? uid
  return <Field {...{label, error, hint}} id={fieldId}>
    <span className="lu-select">
      <select {...props} ref={ref} className={cls('lu-input', className)}
        {...fieldAttrs(fieldId, error, hint, props['aria-describedby'])} />
    </span>
  </Field>
})

export type ToggleProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'children' | 'role'> & {label: ReactNode}
export const Switch = forwardRef<HTMLInputElement, ToggleProps>(function Switch({label, className, ...props}, ref) {
  return <label className={cls('lu-switch', className)}>
    <span>{label}</span>
    <input ref={ref} {...props} type="checkbox" role="switch" />
    <span className="lu-track" aria-hidden="true" />
  </label>
})

export const Checkbox = forwardRef<HTMLInputElement, ToggleProps>(function Checkbox({label, className, ...props}, ref) {
  return <label className={cls('lu-check', className)}>
    <input ref={ref} {...props} type="checkbox" /><span>{label}</span>
  </label>
})

export type SliderProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'value' | 'defaultValue' | 'min' | 'max'> & {
  label: ReactNode, value: number, min?: number, max?: number, format?: (value: number) => string
}
export const Slider = forwardRef<HTMLInputElement, SliderProps>(function Slider(
  {label, value, format, min = 0, max = 100, style, id, className, ...props}, ref,
) {
  const uid = useId()
  const inputId = id ?? uid
  const v = Math.max(min, Math.min(Math.max(min, max), value))
  const percent = max <= min ? 0 : ((v - min) / (max - min)) * 100
  const text = format?.(v)
  return <div className="lu-slider">
    <div><label htmlFor={inputId}>{label}</label><span aria-hidden="true">{text ?? v}</span></div>
    <input type="range" aria-valuetext={text} {...props} ref={ref} id={inputId} value={v} min={min} max={Math.max(min, max)}
      className={cls('lu-range', className)} style={{'--lu-ratio': percent + '%', ...style} as CSSProperties} />
  </div>
})

export type Option<T extends string = string> = {value: T, label: ReactNode, disabled?: boolean}
export type SegmentedProps<T extends string = string> = {
  label: string, value: T, onValueChange: (value: T) => void, options: readonly Option<T>[], name?: string, className?: string
}
export function Segmented<T extends string>({label, value, onValueChange, options, name, className}: SegmentedProps<T>) {
  const uid = useId()
  return <div className={cls('lu-segmented', className)} role="radiogroup" aria-label={label}>
    {options.map(o => <label key={o.value}>
      <input type="radio" value={o.value} disabled={o.disabled} name={name ?? uid} checked={o.value === value}
        onChange={() => onValueChange(o.value)} /><span>{o.label}</span>
    </label>)}
  </div>
}

export type TabItem = Option & {content: ReactNode}
export function Tabs({items, label, defaultValue, onValueChange, className}: {
  items: readonly TabItem[], label: string, defaultValue?: string, onValueChange?: (id: string) => void, className?: string
}) {
  const uid = useId()
  const [selected, setSelected] = useState(defaultValue)
  const buttons = useRef<Array<HTMLButtonElement | null>>([])
  const enabled = items.map((item, i) => item.disabled ? -1 : i).filter(i => i >= 0)
  const found = items.findIndex(t => t.value === selected && !t.disabled)
  const index = found < 0 ? enabled[0] : found
  const change = (i: number) => {
    if (i === index || !items[i] || items[i].disabled) return
    setSelected(items[i].value)
    onValueChange?.(items[i].value)
  }
  return <div className={cls('lu-tabs', className)}>
    <div className="lu-tablist" role="tablist" aria-label={label}>
      {items.map(({label: title, value, disabled}, i) => <button type="button" role="tab" key={value}
        ref={node => {buttons.current[i] = node}} id={uid + '-t-' + i} aria-controls={uid + '-p-' + i}
        aria-selected={i === index} tabIndex={i === index ? 0 : -1} disabled={disabled}
        onClick={() => change(i)}
        onKeyDown={e => {
          const n = enabled.length
          const sign = getComputedStyle(e.currentTarget).direction === 'rtl' ? -1 : 1
          const j = enabled.indexOf(i)
          const targets: Record<string, number> = {Home: 0, End: n - 1, ArrowRight: (j + sign + n) % n, ArrowLeft: (j - sign + n) % n}
          if (!Object.hasOwn(targets, e.key)) return
          e.preventDefault()
          const next = enabled[targets[e.key]]
          change(next)
          buttons.current[next]?.focus()
        }}>{title}</button>)}
    </div>
    {items.map(({value, content}, i) => <div key={value} hidden={index !== i} role="tabpanel" tabIndex={0}
      id={uid + '-p-' + i} aria-labelledby={uid + '-t-' + i}>{content}</div>)}
  </div>
}

export function Alert({tone = 'info', className, ...props}: DivProps & {tone?: Tone}) {
  return <div role={tone === 'danger' ? 'alert' : 'status'} className={cls('lu-alert', 'lu-tone-' + tone, className)} {...props} />
}

export function Progress({label, value, max = 100, className}: {label: string, value?: number, max?: number, className?: string}) {
  const limit = Math.max(1, max)
  const n = value == null ? undefined : Math.max(0, Math.min(limit, value))
  return <div className={cls('lu-progress', className)}>
    <span><span>{label}</span>{n != null && <span>{Math.round(n / limit * 100)}%</span>}</span>
    <progress aria-label={label} value={n} max={limit} />
  </div>
}

export type DialogProps = {open: boolean, title: ReactNode, onClose: () => void, children: ReactNode,
  closeLabel?: string, className?: string, description?: ReactNode}
export function Dialog({open, title, onClose, children, closeLabel = '关闭', description, className}: DialogProps) {
  const el = useRef<HTMLDialogElement>(null)
  const uid = useId()
  const pressedBackdrop = useRef(false)
  useEffect(() => {
    const dialog = el.current
    if (!dialog) return
    if (open && !dialog.open) dialog.showModal()
    if (!open && dialog.open) dialog.close()
    return () => { if (dialog.open) dialog.close() }
  }, [open])
  return <dialog className={cls('lu-dialog', className)} ref={el}
    aria-labelledby={uid} aria-describedby={description ? uid + '-desc' : undefined}
    onCancel={e => {e.preventDefault(); onClose()}}
    onClose={e => {if (open && !e.currentTarget.open) onClose()}}
    onPointerDown={e => {pressedBackdrop.current = e.target === e.currentTarget}}
    onClick={e => { if (pressedBackdrop.current && e.currentTarget === e.target) onClose(); pressedBackdrop.current = false }}>
    <div className="lu-dialog-body">
      <div className="lu-dialog-header"><h2 id={uid}>{title}</h2>
        <button type="button" className="lu-close" aria-label={closeLabel} onClick={onClose}>
          <svg aria-hidden="true" viewBox="0 0 20 20" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><path d="m5 5 10 10M15 5 5 15"/></svg>
        </button>
      </div>
      {description && <div className="lu-dialog-desc" id={uid + '-desc'}>{description}</div>}
      {children}
    </div>
  </dialog>
}

/** A focusable icon or short text trigger with a pointer- and keyboard-accessible tip. */
export function Tooltip({label, content, children, className}: {
  label: string, content: ReactNode, children: ReactNode, className?: string
}) {
  const uid = useId()
  const [show, setShow] = useState(false)
  const tip = useRef<HTMLSpanElement>(null)
  const hover = useRef(false)
  const focus = useRef(false)
  useEffect(() => {
    if (!show) return
    const close = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {setShow(false); e.preventDefault()}
    }
    const fit = () => {
      const box = tip.current
      if (!box) return
      box.style.setProperty('--lu-shift', '0px')
      box.dataset.side = 'top'
      const r = box.getBoundingClientRect()
      if (r.top < 8) box.dataset.side = 'bottom'
      box.style.setProperty('--lu-shift', Math.max(8 - r.left, Math.min(0, innerWidth - r.right - 8)) + 'px')
    }
    fit()
    window.addEventListener('keydown', close)
    window.addEventListener('resize', fit)
    return () => {window.removeEventListener('keydown', close); window.removeEventListener('resize', fit)}
  }, [show])
  return <span className={cls('lu-tooltip', className)}
    onPointerEnter={e => {if (e.pointerType !== 'touch') {hover.current = true; setShow(true)}}}
    onPointerLeave={() => {hover.current = false; if (!focus.current) setShow(false)}}>
    <button type="button" aria-label={label} aria-describedby={uid} onFocus={() => {focus.current = true; setShow(true)}}
      onClick={() => setShow(true)} onBlur={() => {focus.current = false; if (!hover.current) setShow(false)}}>
      <span>{children}</span>
    </button>
    <span id={uid} ref={tip} role="tooltip" hidden={!show}>{content}</span>
  </span>
}
