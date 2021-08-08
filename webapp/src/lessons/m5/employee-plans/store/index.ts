import { createStore, applyMiddleware, combineReducers, Reducer } from 'redux'
import { composeWithDevTools } from 'redux-devtools-extension'
import thunk from 'redux-thunk'

import { employeeReducer as employees } from './employees/reducers'

export const rootReducer = combineReducers({
  employees
})

export type AppState = typeof rootReducer extends Reducer<infer R> ? R : never

declare module 'react-redux' {
  interface DefaultRootState extends AppState {}
}

export const getStore = () => {
  const middlewares = [thunk]

  const store = createStore(rootReducer, composeWithDevTools({
    name: 'Employee Plans'
  })(
    applyMiddleware(...middlewares)
  ))

  return store
}
