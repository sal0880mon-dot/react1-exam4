import { Link, Outlet } from 'react-router'

function Layout() {
    return (
        <div>
            <Link to="/">Home</Link>
            <Link to="users">users</Link>
            <Outlet />
        </div>
    )
}

export default Layout