"use client"

import type { ComponentType, SVGProps } from "react"
import * as H from "@heroicons/react/20/solid"
import type { IconComponent, IconComponentProps, IconName } from "@/lib/icon-context"

type Hero = ComponentType<SVGProps<SVGSVGElement>>

const wrap = (Icon: Hero): IconComponent =>
  function HeroIcon({ size = 16, className }: IconComponentProps) {
    return <Icon width={size} height={size} className={className} aria-hidden="true" />
  }

const Disc: Hero = (p) => (
  <svg viewBox="0 0 20 20" fill="currentColor" {...p}><circle cx="10" cy="10" r="3" /></svg>
)
const Ring: Hero = (p) => (
  <svg viewBox="0 0 20 20" fill="currentColor" {...p}><circle cx="10" cy="10" r="7" /></svg>
)

const map: Record<IconName, Hero> = {
  "chevron-right": H.ChevronRightIcon,
  "chevron-down": H.ChevronDownIcon,
  x: H.XMarkIcon,
  copy: H.DocumentDuplicateIcon,
  menu: H.Bars3Icon,
  dot: Disc,
  monitor: H.ComputerDesktopIcon,
  sun: H.SunIcon,
  moon: H.MoonIcon,
  "rectangle-horizontal": H.RectangleGroupIcon,
  circle: Ring,
  square: H.StopIcon,
  "square-library": H.RectangleStackIcon,
  clock: H.ClockIcon,
  star: H.StarIcon,
  settings: H.Cog6ToothIcon,
  plus: H.PlusIcon,
  "arrow-left": H.ArrowLeftIcon,
  "arrow-right": H.ArrowRightIcon,
  "arrow-up": H.ArrowUpIcon,
  "arrow-down": H.ArrowDownIcon,
  search: H.MagnifyingGlassIcon,
  loader: H.ArrowPathIcon,
  users: H.UsersIcon,
  lock: H.LockClosedIcon,
  mail: H.EnvelopeIcon,
  bell: H.BellIcon,
  shield: H.ShieldCheckIcon,
  palette: H.SwatchIcon,
  lightbulb: H.LightBulbIcon,
  rocket: H.RocketLaunchIcon,
  heart: H.HeartIcon,
  paintbrush: H.PaintBrushIcon,
  brain: H.CpuChipIcon,
  globe: H.GlobeAltIcon,
  user: H.UserIcon,
  image: H.PhotoIcon,
  link: H.LinkIcon,
  check: H.CheckIcon,
  "rotate-ccw": H.ArrowUturnLeftIcon,
  play: H.PlayIcon,
  pause: H.PauseIcon,
  pipette: H.EyeDropperIcon,
  home: H.HomeIcon,
  "message-circle": H.ChatBubbleOvalLeftIcon,
  inbox: H.InboxIcon,
  pencil: H.PencilIcon,
  scaling: H.ArrowsPointingOutIcon,
  "skip-forward": H.ForwardIcon,
  "corner-down-right": H.ArrowTurnDownRightIcon,
  "corner-down-left": H.ArrowTurnDownLeftIcon,
  "panel-left": H.ViewColumnsIcon,
  "panel-right": H.ViewColumnsIcon,
  "chevrons-up-down": H.ChevronUpDownIcon,
  "more-horizontal": H.EllipsisHorizontalIcon,
  "more-vertical": H.EllipsisVerticalIcon,
  calendar: H.CalendarIcon,
  folder: H.FolderIcon,
  "sliders-horizontal": H.AdjustmentsHorizontalIcon,
  info: H.InformationCircleIcon,
  "circle-alert": H.ExclamationCircleIcon,
  file: H.DocumentIcon,
  minus: H.MinusIcon,
  maximize: H.ArrowsPointingOutIcon,
  minimize: H.ArrowsPointingInIcon,
  "grip-vertical": H.EllipsisVerticalIcon,
  tag: H.TagIcon,
  filter: H.FunnelIcon,
}

export const heroIcons = Object.fromEntries(
  Object.entries(map).map(([k, v]) => [k, wrap(v)]),
) as Record<IconName, IconComponent>
