import { useState, useRef, useEffect } from 'react'

interface Tab {
  id: string
  label: string
  content: React.ReactNode
}

interface TabsProps {
  tabs: Tab[]
  defaultTab?: string
}

export function Tabs({ tabs, defaultTab }: TabsProps) {
  const [active, setActive] = useState(defaultTab || tabs[0]?.id || '')
  const indicatorRef = useRef<HTMLDivElement>(null)
  const tabsRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const activeTab = tabsRef.current?.querySelector(`[data-tab-id="${active}"]`) as HTMLElement
    if (activeTab && indicatorRef.current) {
      indicatorRef.current.style.left = activeTab.offsetLeft + 'px'
      indicatorRef.current.style.width = activeTab.offsetWidth + 'px'
    }
  }, [active])

  return (
    <div>
      <div className="tabs" role="tablist" aria-label="Secciones de estudio" ref={tabsRef}>
        {tabs.map(tab => (
          <button key={tab.id}
            className="tab"
            role="tab"
            data-tab-id={tab.id}
            id={`tab-${tab.id}`}
            aria-selected={active === tab.id}
            aria-controls={`panel-${tab.id}`}
            onClick={() => setActive(tab.id)}>
            {tab.label}
          </button>
        ))}
        <div className="tabs__indicator" ref={indicatorRef} aria-hidden="true" />
      </div>

      {tabs.map(tab => (
        <div key={tab.id}
          id={`panel-${tab.id}`}
          role="tabpanel"
          aria-labelledby={`tab-${tab.id}`}
          hidden={active !== tab.id}>
          {tab.content}
        </div>
      ))}
    </div>
  )
}
