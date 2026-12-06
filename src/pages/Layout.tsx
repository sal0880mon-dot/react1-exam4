import { Link, Outlet } from 'react-router'

function Layout() {
    return (
        <div>
            <Link to="/">Home</Link>
            <Link to="users">users</Link>
            <Link to="todoList">todoList</Link>
            <Link to="count">count</Link>
            <Link to="todozus">go to todo</Link>
            <Link to="asynctodozus">go to async todo</Link>
            <Outlet />
        </div>
    )
}

export default Layout