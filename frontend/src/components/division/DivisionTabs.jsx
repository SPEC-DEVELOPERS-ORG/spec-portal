import { useRef } from 'react'

export default function DivisionTabs({ tabs, activeTab, onChange }) {
  const tabRefs = useRef({})

  const handleKeyDown = (e, index) => {
    let nextIndex = null
    if (e.key === 'ArrowRight') nextIndex = (index + 1) % tabs.length
    else if (e.key === 'ArrowLeft') nextIndex = (index - 1 + tabs.length) % tabs.length
    else if (e.key === 'Home') nextIndex = 0
    else if (e.key === 'End') nextIndex = tabs.length - 1

    if (nextIndex !== null) {
      e.preventDefault()
      const nextTab = tabs[nextIndex]
      onChange(nextTab.id)
      tabRefs.current[nextTab.id]?.focus()
    }
  }

  return (
    <div
      role="tablist"
      aria-label="Division sections"
      className="flex gap-1.5 overflow-x-auto rounded-2xl border border-line bg-page p-1.5"
    >
      {tabs.map((tab, index) => {
        const active = tab.id === activeTab
        const Icon = tab.icon
        return (
          <button
            key={tab.id}
            ref={(el) => {
              tabRefs.current[tab.id] = el
            }}
            type="button"
            role="tab"
            id={`tab-${tab.id}`}
            aria-selected={active}
            aria-controls={`panel-${tab.id}`}
            tabIndex={active ? 0 : -1}
            onClick={() => onChange(tab.id)}
            onKeyDown={(e) => handleKeyDown(e, index)}
            className={`inline-flex flex-none cursor-pointer items-center gap-2 whitespace-nowrap rounded-xl px-4 py-2.5 text-sm font-medium transition focus-visible:outline-2 focus-visible:outline-spec ${
              active
                ? 'bg-spec text-white shadow-sm'
                : 'text-mute hover:bg-tint hover:text-ink'
            }`}
          >
            <Icon className="h-4 w-4 flex-none" />
            <span>{tab.label}</span>
          </button>
        )
      })}
    </div>
  )
}
