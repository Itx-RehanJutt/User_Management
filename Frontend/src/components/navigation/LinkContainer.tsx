import { NavLink } from 'react-router-dom'

interface LinkContainerProps {
  to: string
  label: string
}

export function LinkContainer({ to, label }: LinkContainerProps) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        `nav-link ${isActive ? 'active fw-semibold text-primary' : 'text-dark'}`
      }
    >
      {label}
    </NavLink>
  )
}
