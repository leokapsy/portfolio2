import { useReveal } from '../hooks/useReveal'
import {
  LayoutTemplate,
  PenTool,
  Code2,
  Terminal,
  Server,
  GitBranch,
  Home,
  Wifi,
  CloudLightning,
  MonitorSmartphone,
  Settings
} from 'lucide-react'

const tools = [
  {
    category: 'Design',
    items: [
      { name: 'Figma', icon: <LayoutTemplate size={18} /> },
      { name: 'Adobe XD', icon: <PenTool size={18} /> },
      { name: 'Adobe Photoshop', icon: <PenTool size={18} /> },
      { name: 'Adobe Illustrator', icon: <PenTool size={18} /> },
    ]
  },
  {
    category: 'Development',
    items: [
      { name: 'VS Code', icon: <Code2 size={18} /> },
      { name: 'Terraform', icon: <MonitorSmartphone size={18} /> },
      { name: 'Postman', icon: <Terminal size={18} /> },
    ]
  },
  {
    category: 'DevOps & Flow',
    items: [
      { name: 'Git & GitHub', icon: <GitBranch size={18} /> },
      { name: 'Docker / CI/CD', icon: <Server size={18} /> },
      { name: 'Notion & Slack', icon: <Settings size={18} /> },
    ]
  },
  {
    category: 'Home Automation',
    items: [
      { name: 'Home Assistant', icon: <Home size={18} /> },
      { name: 'Node-RED', icon: <CloudLightning size={18} /> },
      { name: 'IoT / MQTT', icon: <Wifi size={18} /> },
    ]
  }
]

export default function Tools() {
  const headingRef = useReveal<HTMLHeadingElement>()

  return (
    <section id="tools" className="px-6 md:px-16 py-28 md:py-36 border-t border-white/10 relative z-10">
      <div className="flex flex-col gap-2 mb-12">
        <h2 ref={headingRef} className="reveal font-display uppercase text-4xl md:text-5xl tracking-tight">
          Tools I Use
        </h2>
        <p className="font-mono text-[9px] text-white/40 tracking-wider">
          SOFTWARE &middot; FRAMEWORKS &middot; WORKFLOW
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {tools.map((group) => (
          <div key={group.category} className="glass-panel glow-edge glow-shadow rounded-2xl p-6 md:p-8 flex flex-col gap-6 group hover:-translate-y-1 transition-transform duration-500">
            <h3 className="font-mono text-xs tracking-[0.2em] uppercase text-white/50 border-b border-white/10 pb-4">
              {group.category}
            </h3>
            <ul className="flex flex-col gap-4">
              {group.items.map((tool) => (
                <li key={tool.name} className="flex items-center gap-3 font-display text-lg md:text-xl hover:text-cyan transition-colors cursor-default">
                  <span className="text-white/40 group-hover:text-cyan transition-colors">{tool.icon}</span>
                  {tool.name}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
