import { Outlet } from 'react-router-dom'


import Navbar from '../Navbar/Navbar'
import Sidebar from '../Sidebar/Sidebar'

function MainLayout() {
    return (
        <div className="flex min-h-screen flex-col">
            <Navbar />
            <div className="flex flex-1">
                <Sidebar />
                <Outlet />
            </div>
        </div>
    )
}

export default MainLayout
