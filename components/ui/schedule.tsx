'use client'

import { useState } from 'react'
import { RotateCcw, Timer } from 'lucide-react'
import { Button } from './button'
import { cn } from '@/lib/utils'

const operations = [
  { machine: 'CNC 01', name: 'A1 · Cut', start: 0, length: 2, delay: 2 },
  { machine: 'Mill 02', name: 'A2 · Finish', start: 2, length: 2, delay: 2 },
  { machine: 'Press 03', name: 'B1 · Form', start: 1, length: 2, delay: 0 },
]

export function Schedule() {
  const [delayed, setDelayed] = useState(false)

  return <figure className="schedule" aria-labelledby="schedule-caption">
    <figcaption id="schedule-caption" className="diagram-caption"><span className="status-dot" />Illustrative schedule</figcaption>
    <div className="schedule-axis" aria-hidden="true"><span>Machine</span><div>{Array.from({ length: 7 }, (_, hour) => <span key={hour}>{hour}h</span>)}</div></div>
    <div className="schedule-rows">
      {operations.map(operation => {
        const start = operation.start + (delayed ? operation.delay : 0)
        return <div key={operation.machine} className="schedule-row">
          <span>{operation.machine}</span>
          <div className="schedule-track">
            <span className={cn('operation', !operation.delay && 'operation-independent')} style={{ gridColumn: `${start + 1} / span ${operation.length}` }}>
              {operation.name}<span className="sr-only">, hour {start} to {start + operation.length}</span>
            </span>
          </div>
        </div>
      })}
    </div>
    <p className="schedule-note" aria-live="polite">{delayed ? 'A1 moves to hour 2. A2 follows at hour 4. The independent B1 operation stays at hour 1.' : 'A1 starts at hour 0. A2 follows at hour 2. The independent B1 operation starts at hour 1.'}</p>
    <div className="actions">
      <Button variant="outline" disabled={delayed} onClick={() => setDelayed(true)}><Timer aria-hidden="true" />Delay one operation</Button>
      <Button variant="ghost" disabled={!delayed} onClick={() => setDelayed(false)}><RotateCcw aria-hidden="true" />Reset</Button>
    </div>
  </figure>
}
