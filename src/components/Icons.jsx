import {
  Monitor,
  Coffee,
  Cpu,
  Network,
  Database,
  Wrench,
  PanelsTopLeft,
  Leaf,
  ShieldCheck,
  FlaskConical,
  Boxes,
  Cloud,
  Workflow,
  FolderCode,
  MessagesSquare,
} from 'lucide-react'

const icons = {
  monitor: Monitor,
  coffee: Coffee,
  cpu: Cpu,
  network: Network,
  database: Database,
  wrench: Wrench,
  layout: PanelsTopLeft,
  leaf: Leaf,
  shield: ShieldCheck,
  flask: FlaskConical,
  boxes: Boxes,
  cloud: Cloud,
  workflow: Workflow,
  folder: FolderCode,
  messages: MessagesSquare,
}

export function ModuleIcon({ module, small = false }) {
  const Icon = icons[module.icon]
  return (
    <span className={`module-icon ${module.color} ${small ? 'small' : ''}`}>
      <Icon aria-hidden="true" />
    </span>
  )
}
