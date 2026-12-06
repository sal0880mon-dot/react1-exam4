
import { createBrowserRouter, RouterProvider } from 'react-router'
import Home from './pages/Home'
import { Suspense } from 'react'
import Layout from './pages/Layout'
import Auth from './pages/Auth'
import Login from './pages/Login'
import TodoListUsers from './pages/TodoListUsers'
import AcynsTodoList from './pages/AcynsTodoList'
import Count from './pages/Count'
import TodoListWithZustand from './pages/TodoListWithZustand'
import AsyncTodoListWithZustand from './pages/AsyncTodoListWithZustand'

const App = () => {

  const router = createBrowserRouter([
    {
      path: '/',
      element: <Layout />,
      children: [
        {
          index: true,
          element: <Home />
        },
        {
          path: 'home',
          element: <Home />
        },
        {
          path: 'auth',
          element: <Auth />
        },
        {
          path: 'login',
          element: <Login />
        },
        {
          path: 'count',
          element: <Count />
        },
        {
          path: 'todozus',
          element: <TodoListWithZustand />
        },
        {
          path: 'asynctodozus',
          element: <AsyncTodoListWithZustand />
        },
        {
          path: 'users',
          element: <Auth><TodoListUsers/></Auth>
        },
        {
          path: 'todoList',
          element: <Auth><AcynsTodoList/></Auth>
        },
        {
          path: '*',
          element: <div>NOT FOUND</div>
        }
      ]
    }
  ])
  return (
    <Suspense fallback={<h1>Loading...</h1>} >
      <RouterProvider router={router} />
    </Suspense>
  )
}

export default App