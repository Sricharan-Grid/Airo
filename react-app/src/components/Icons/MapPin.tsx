export const MAP_PIN_WIDTH = 36
export const MAP_PIN_HEIGHT = 52

const MAP_PIN_PATH =
  'M18 52C18 52 36 34.8302 36 18.1509C36 8.12645 27.9411 0 18 0C8.05887 0 0 8.12645 0 18.1509C0 34.8302 18 52 18 52ZM18 30C24.6274 30 30 24.6274 30 18C30 11.3726 24.6274 6 18 6C11.3726 6 6 11.3726 6 18C6 24.6274 11.3726 30 18 30Z'

function getGradientDefs(gradientId: string): string {
  return `
    <defs>
      <linearGradient id="${gradientId}" x1="18" y1="0" x2="18" y2="52" gradientUnits="userSpaceOnUse">
        <stop stop-color="#ACF254"/>
        <stop offset="1" stop-color="#20944E"/>
      </linearGradient>
    </defs>
  `
}

export function getMapPinMarkerHtml(markerId: string): string {
  const gradientId = `map-pin-gradient-${markerId}`

  return `
    <svg
      width="${MAP_PIN_WIDTH}"
      height="${MAP_PIN_HEIGHT}"
      viewBox="0 0 36 52"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      class="map-marker__svg"
      aria-hidden="true"
    >
      <path
        opacity="0.5"
        fill-rule="evenodd"
        clip-rule="evenodd"
        d="${MAP_PIN_PATH}"
        fill="url(#${gradientId})"
      />
      ${getGradientDefs(gradientId)}
    </svg>
  `
}

interface MapPinProps {
  width?: number
  height?: number
  className?: string
  gradientId?: string
}

export function MapPin({ width = MAP_PIN_WIDTH, height = MAP_PIN_HEIGHT, className, gradientId = 'map-pin-gradient' }: MapPinProps) {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 36 52"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        opacity="0.5"
        fillRule="evenodd"
        clipRule="evenodd"
        d={MAP_PIN_PATH}
        fill={`url(#${gradientId})`}
      />
      <defs>
        <linearGradient id={gradientId} x1="18" y1="0" x2="18" y2="52" gradientUnits="userSpaceOnUse">
          <stop stopColor="#ACF254" />
          <stop offset="1" stopColor="#20944E" />
        </linearGradient>
      </defs>
    </svg>
  )
}
