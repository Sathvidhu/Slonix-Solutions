import { useId } from 'react'

const floors = [115, 191, 267, 343, 419]
const routes = [
  'M 460 93 V 416 Q 460 426 450 426 H 279',
  'M 525 94 V 422 Q 525 432 535 432 H 680',
  ...floors.flatMap(y => [
    `M 460 ${y + 14} Q 460 ${y} 446 ${y} H 293 Q 279 ${y} 279 ${y + 14} v 11`,
    `M 525 ${y + 5} H 660 Q 675 ${y + 5} 675 ${y + 20} v 8`,
  ]),
]
const modules = Array.from({ length: 18 }, (_, index) => ({
  x: 31 + (index % 6) * 62,
  y: -147 + Math.floor(index / 6) * 44,
}))

export default function EngineeringOverlay() {
  const glowId = useId()

  return <svg className="engineering-diagram" viewBox="0 0 960 540" preserveAspectRatio="xMidYMid slice" focusable="false">
    <defs>
      <filter id={glowId} x="-15%" y="-15%" width="130%" height="130%">
        <feGaussianBlur stdDeviation="5"/>
      </filter>
    </defs>
    <g className="diagram-camera">
      <g className="diagram-facade">
        <path className="diagram-building" d="M220 54h507l-18 407-470-9Z"/>
        {[76, 151, 227, 303, 379, 453].map((y, index) =>
          <path key={y} className="diagram-slab" d={`M${220 + index * 3} ${y}h${507 - index * 6}`}/>,
        )}
        {[284, 345, 407, 469, 533, 594, 656].map(x =>
          <path key={x} className="diagram-mullion" d={`M${x} 79v368`}/>,
        )}
      </g>
      <g className="diagram-xray">
        <path className="diagram-cutaway" d="M225 78H722L704 451H243Z"/>
        {floors.map(y => <path key={y} className="diagram-level" d={`M245 ${y + 32}H708`}/>)}
        <g className="diagram-route-glow" filter={`url(#${glowId})`}>
          {routes.map((path, index) =>
            <path key={path} className={index < 2 ? 'route-riser' : 'route-branch'} d={path} pathLength="1"/>,
          )}
        </g>
        <g className="diagram-route-lines">
          {routes.map((path, index) =>
            <path key={path} className={index < 2 ? 'route-riser' : 'route-branch'} d={path} pathLength="1"/>,
          )}
          <g className="diagram-terminals">
            {floors.flatMap(y => [[279, y + 25], [675, y + 28]]).map(([x, y]) =>
              <circle key={`${x}-${y}`} cx={x} cy={y} r="5"/>,
            )}
          </g>
        </g>
      </g>
      <g className="diagram-roof">
        <rect className="diagram-roof-slab" width="508" height="173" y="-173" rx="4"/>
        <path className="diagram-roof-rail" d="M21-154H487V-16H21Z M24-108H403 M24-64H403"/>
        {modules.map(({ x, y }, index) => <g className="diagram-module" key={`${x}-${y}`} style={{ '--module-index': index }}>
          <rect x={x} y={y} width="54" height="36" rx="2"/>
          <path d={`M${x + 18} ${y + 1}v34m18-34v34M${x + 1} ${y + 18}h52`}/>
        </g>)}
        <path className="diagram-circuit" pathLength="1" d="M399-41h23q10 0 10-10v-45q0-10 10-10h15"/>
        <rect className="diagram-inverter" x="457" y="-118" width="21" height="25" rx="3"/>
      </g>
      <path className="diagram-feed" pathLength="1" d="M701 72H678Q668 72 668 82V403q0 11-11 11h-35"/>
    </g>
  </svg>
}
