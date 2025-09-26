import React from 'react'
import { RouteObject } from 'react-router-dom'

const Dashboard = React.lazy(() => import('./pages/Dashboard'))

// Empty Pages
const Jobs = React.lazy(() => import('./pages/Jobs'))
const Applications = React.lazy(() => import('./pages/Applications'))
const Connections = React.lazy(() => import('./pages/Connections'))
const Tasks = React.lazy(() => import('./pages/Tasks'))
const Meetups = React.lazy(() => import('./pages/Meetups'))

// Change interface to type
export type AppRoute = RouteObject & { name?: string }

const routes: AppRoute[] = [
  { path: '/', name: 'Home' },
  {
    path: '/dashboard',
    name: 'Dashboard',
    element: (
      <React.Suspense fallback={<div>Loading...</div>}>
        <Dashboard />
      </React.Suspense>
    ),
  },
  {
    path: '/jobs',
    name: 'Jobs',
    element: (
      <React.Suspense fallback={<div>Loading...</div>}>
        <Jobs />
      </React.Suspense>
    ),
  },
  {
    path: '/applications',
    name: 'Applications',
    element: (
      <React.Suspense fallback={<div>Loading...</div>}>
        <Applications />
      </React.Suspense>
    ),
  },
  {
    path: '/connections',
    name: 'Connections',
    element: (
      <React.Suspense fallback={<div>Loading...</div>}>
        <Connections />
      </React.Suspense>
    ),
  },
  {
    path: '/tasks',
    name: 'Tasks',
    element: (
      <React.Suspense fallback={<div>Loading...</div>}>
        <Tasks />
      </React.Suspense>
    ),
  },
  {
    path: '/meetups',
    name: 'Meetups',
    element: (
      <React.Suspense fallback={<div>Loading...</div>}>
        <Meetups />
      </React.Suspense>
    ),
  },
]

export default routes
