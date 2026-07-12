export type IconName =
  | 'mail'
  | 'lock'
  | 'google'
  | 'search'
  | 'chevron-down'
  | 'gateway'
  | 'device'
  | 'trash'
  | 'sign-out'
  | 'close'
  | 'location-pin'
  | 'locate'

export interface IconProps {
  name: IconName
  size?: number | string
  className?: string
  title?: string
}

const iconViewBoxes: Record<IconName, string> = {
  mail: '0 0 24 24',
  lock: '0 0 24 24',
  google: '0 0 24 24',
  search: '0 0 24 24',
  'chevron-down': '0 0 12 8',
  gateway: '0 0 24 24',
  device: '0 0 24 24',
  trash: '0 0 24 24',
  'sign-out': '0 0 24 24',
  close: '0 0 24 24',
  'location-pin': '0 0 24 24',
  locate: '0 0 24 24',
}

function IconPaths({ name }: { name: IconName }) {
  switch (name) {
    case 'mail':
      return (
        <>
          <path
            d="M4 6.5C4 5.67 4.67 5 5.5 5h13c.83 0 1.5.67 1.5 1.5v11c0 .83-.67 1.5-1.5 1.5h-13A1.5 1.5 0 0 1 4 17.5v-11Z"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <path
            d="M5.5 7.5 12 12.25 18.5 7.5"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </>
      )
    case 'lock':
      return (
        <>
          <rect x="5" y="10" width="14" height="10" rx="2" stroke="currentColor" strokeWidth="1.5" />
          <path d="M8 10V8a4 4 0 1 1 8 0v2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </>
      )
    case 'google':
      return (
        <>
          <path
            fill="#4285F4"
            d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z"
          />
          <path
            fill="#34A853"
            d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
          />
          <path
            fill="#FBBC05"
            d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
          />
          <path
            fill="#EA4335"
            d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
          />
        </>
      )
    case 'search':
      return (
        <>
          <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="1.5" />
          <path d="M16.5 16.5L21 21" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </>
      )
    case 'chevron-down':
      return <path d="M1 1.5L6 6.5L11 1.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    case 'gateway':
      return (
        <>
          <path
            d="M4 18h16M7 18V11l5-4 5 4v7M9.5 14h5"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path d="M12 7v2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </>
      )
    case 'device':
      return (
        <>
          <rect x="5" y="9" width="14" height="9" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
          <path d="M8 9V7.5A4 4 0 0 1 16 7.5V9" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="12" cy="13.5" r="1.25" fill="currentColor" />
          <path d="M9.5 18v1.5M14.5 18v1.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </>
      )
    case 'trash':
      return (
        <path
          d="M6 7h12M9 7V5h6v2M10 11v6M14 11v6M8 7l1 14h6l1-14"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      )
    case 'sign-out':
      return (
        <path
          d="M10 17l5-5-5-5M15 12H4M20 4v16"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      )
    case 'close':
      return <path d="M6 6l12 12M18 6 6 18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    case 'location-pin':
      return (
        <>
          <path
            d="M12 21s6-5.2 6-10a6 6 0 1 0-12 0c0 4.8 6 10 6 10Z"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <circle cx="12" cy="11" r="2.5" stroke="currentColor" strokeWidth="1.5" />
        </>
      )
    case 'locate':
      return (
        <>
          <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="1.5" />
          <path d="M12 2v3M12 19v3M2 12h3M19 12h3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </>
      )
    default:
      return null
  }
}

function Icon({ name, size = 24, className, title }: IconProps) {
  return (
    <svg
      viewBox={iconViewBoxes[name]}
      width={size}
      height={size}
      fill="none"
      className={className}
      aria-hidden={title ? undefined : true}
      role={title ? 'img' : undefined}
      aria-label={title}
    >
      <IconPaths name={name} />
    </svg>
  )
}

export default Icon
