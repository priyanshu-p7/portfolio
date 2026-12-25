import { forwardRef } from 'react'

// Native links keep project URLs shareable, refresh-safe, and browser-history friendly.
export const Link = forwardRef(function RouterLink({ to, children, ...props }, ref) {
  return <a href={to} ref={ref} {...props}>{children}</a>
})
