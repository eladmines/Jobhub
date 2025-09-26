import { legacy_createStore as createStore } from 'redux'

interface AppState {
  sidebarShow: boolean
  theme: string
}

interface Action {
  type: string
  [key: string]: any
}

const initialState: AppState = {
  sidebarShow: true,
  theme: 'light',
}

const changeState = (state: AppState = initialState, action: Action): AppState => {
  switch (action.type) {
    case 'set':
      return { ...state, ...action }
    default:
      return state
  }
}

const store = createStore(changeState)
export default store 