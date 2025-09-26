import React from 'react'
import CIcon from '@coreui/icons-react'
import {
  cilBell,
  cilPencil,
  cilPuzzle,
  cilSpeedometer,
  cilBriefcase,
  cilCursor
} from '@coreui/icons'
import { CNavItem } from '@coreui/react'

interface NavItem {
  component: React.ComponentType<any>
  name: string | React.ReactNode
  to?: string
  href?: string
  icon?: React.ReactNode
  badge?: {
    color: string
    text: string
  }
  items?: NavItem[]
}

const _nav: NavItem[] = [
  {
    component: CNavItem,
    name: 'Dashboard',
    to: '/dashboard',
    icon: <CIcon icon={cilSpeedometer} customClassName="nav-icon" />,
    badge: {
      color: 'info',
      text: 'NEW',
    },
  },
  {
    component: CNavItem,
    name: 'Jobs',
    to: '/jobs',
    icon: <CIcon icon={cilBriefcase} customClassName="nav-icon" />,
  },
  {
    component: CNavItem,
    name: 'Applications',
    to: '/applications',
    icon: <CIcon icon={cilPencil} customClassName="nav-icon" />,
  },
  {
    component: CNavItem,
    name: 'Connections',
    to: '/connections',
    icon: <CIcon icon={cilPuzzle} customClassName="nav-icon" />,
  },
  {
    component: CNavItem,
    name: 'Tasks',
    to: '/tasks',
    icon: <CIcon icon={cilCursor} customClassName="nav-icon" />,
  },
  {
    component: CNavItem,
    name: 'Meetups',
    to: '/meetups',
    icon: <CIcon icon={cilBell} customClassName="nav-icon" />,
  },
]

export default _nav 