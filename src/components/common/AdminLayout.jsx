import { Outlet } from 'react-router-dom'
import AdminSidebar from './AdminSidebar'
import AdminHeader from './AdminHeader'
import { useSelector } from 'react-redux'

const AdminLayout = () => {
  const { theme } = useSelector((state) => state.ui)

  return (
    <div className={`min-h-screen ${theme === 'dark' ? 'bg-slate-900' : 'bg-slate-50'} transition-colors duration-300`}>
      <AdminSidebar />
      <div className="lg:pl-64">
        <AdminHeader />
        <main className={`p-4 sm:p-6 lg:p-8 ${theme === 'dark' ? 'text-slate-200' : 'text-slate-900'}`}>
          <Outlet />
        </main>
      </div>
    </div>
  )
}

export default AdminLayout