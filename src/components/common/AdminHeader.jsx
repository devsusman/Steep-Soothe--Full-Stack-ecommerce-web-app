// src/components/common/AdminHeader.jsx
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { 
  Bell, 
  Search, 
  Menu, 
  LogOut, 
  User, 
  Settings,
  ChevronDown,
  Sun,
  Moon
} from 'lucide-react'
import { toggleTheme } from '../../redux/slices/uiSlice'
import { logoutUser } from '../../redux/slices/authSlice'

const AdminHeader = () => {
  const [isProfileOpen, setIsProfileOpen] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { user } = useSelector((state) => state.auth)
  const { theme } = useSelector((state) => state.ui)

  const handleLogout = async () => {
    setIsProfileOpen(false)
    await dispatch(logoutUser())
    navigate('/login', { replace: true })
  }

  return (
    <header className={`sticky top-0 z-30 h-16 border-b ${theme === 'dark' ? 'border-slate-700 bg-slate-900' : 'border-slate-200 bg-white'} shadow-sm transition-colors duration-300`}>
      <div className="flex h-full items-center justify-between px-4 lg:px-8">
        {/* Left: Mobile Menu Toggle + Search */}
        <div className="flex items-center gap-4">
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className={`rounded-lg p-2 ${theme === 'dark' ? 'text-slate-400 hover:bg-slate-800' : 'text-slate-500 hover:bg-slate-100'} lg:hidden`}
          >
            <Menu className="h-5 w-5" />
          </button>

          <div className="relative hidden md:block">
            <Search className={`absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 ${theme === 'dark' ? 'text-slate-500' : 'text-slate-400'}`} />
            <input
              type="text"
              placeholder="Search orders, products..."
              className={`h-10 w-64 rounded-lg border ${theme === 'dark' ? 'border-slate-700 bg-slate-800 text-slate-200 placeholder-slate-500 focus:border-indigo-500 focus:bg-slate-700' : 'border-slate-200 bg-slate-50 text-slate-700 placeholder-slate-400 focus:border-indigo-500 focus:bg-white'} pl-10 pr-4 text-sm outline-none transition-all focus:ring-2 focus:ring-indigo-100`}
            />
          </div>
        </div>

        {/* Right: Notifications + Profile */}
        <div className="flex items-center gap-3">
          {/* Theme Toggle */}
          <button
            onClick={() => dispatch(toggleTheme())}
            className={`rounded-lg p-2 ${theme === 'dark' ? 'text-slate-400 hover:bg-slate-800' : 'text-slate-500 hover:bg-slate-100'}`}
          >
            {theme === 'dark' ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
          </button>

          {/* Notifications */}
          <button className={`relative rounded-lg p-2 ${theme === 'dark' ? 'text-slate-400 hover:bg-slate-800' : 'text-slate-500 hover:bg-slate-100'}`}>
            <Bell className="h-5 w-5" />
            <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-red-500 ring-2 ring-white dark:ring-slate-900" />
          </button>

          {/* Profile Dropdown */}
          <div className="relative">
            <button
              onClick={() => setIsProfileOpen(!isProfileOpen)}
              className={`flex items-center gap-3 rounded-lg border ${theme === 'dark' ? 'border-slate-700 bg-slate-800 hover:bg-slate-700' : 'border-slate-200 bg-white hover:bg-slate-50'} px-3 py-2`}
            >
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-indigo-100 text-sm font-bold text-indigo-600">
                {user?.displayName?.charAt(0).toUpperCase() || 'A'}
              </div>
              <div className="hidden text-left md:block">
                <p className={`text-sm font-semibold ${theme === 'dark' ? 'text-slate-200' : 'text-slate-700'}`}>
                  {user?.displayName || 'Admin User'}
                </p>
                <p className={`text-xs ${theme === 'dark' ? 'text-slate-400' : 'text-slate-500'}`}>Administrator</p>
              </div>
              <ChevronDown className={`h-4 w-4 ${theme === 'dark' ? 'text-slate-400' : 'text-slate-400'} transition-transform ${isProfileOpen ? 'rotate-180' : ''}`} />
            </button>

            {/* Dropdown Menu */}
            {isProfileOpen && (
              <>
                <div 
                  className="fixed inset-0 z-10" 
                  onClick={() => setIsProfileOpen(false)} 
                />
                <div className={`absolute right-0 z-20 mt-2 w-56 rounded-xl border ${theme === 'dark' ? 'border-slate-700 bg-slate-800' : 'border-slate-200 bg-white'} py-2 shadow-xl`}>
                  <div className={`border-b ${theme === 'dark' ? 'border-slate-700' : 'border-slate-100'} px-4 py-3`}>
                    <p className={`text-sm font-semibold ${theme === 'dark' ? 'text-slate-200' : 'text-slate-800'}`}>
                      {user?.displayName || 'Admin User'}
                    </p>
                    <p className={`text-xs ${theme === 'dark' ? 'text-slate-400' : 'text-slate-500'}`}>{user?.email || 'admin@store.com'}</p>
                  </div>
                  
                  <button
                    onClick={() => {
                      navigate('/profile')
                      setIsProfileOpen(false)
                    }}
                    className={`flex w-full items-center gap-2 px-4 py-2.5 text-sm ${theme === 'dark' ? 'text-slate-300 hover:bg-slate-700' : 'text-slate-600 hover:bg-slate-50'}`}
                  >
                    <User className="h-4 w-4" />
                    My Profile
                  </button>
                  
                  <button
                    onClick={() => {
                      navigate('/admin/settings')
                      setIsProfileOpen(false)
                    }}
                    className={`flex w-full items-center gap-2 px-4 py-2.5 text-sm ${theme === 'dark' ? 'text-slate-300 hover:bg-slate-700' : 'text-slate-600 hover:bg-slate-50'}`}
                  >
                    <Settings className="h-4 w-4" />
                    Settings
                  </button>
                  
                  <div className={`my-1 border-t ${theme === 'dark' ? 'border-slate-700' : 'border-slate-100'}`} />
                  
                  <button
                    onClick={handleLogout}
                    className="flex w-full items-center gap-2 px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 dark:hover:bg-red-900/30 dark:text-red-400"
                  >
                    <LogOut className="h-4 w-4" />
                    Sign Out
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  )
}

export default AdminHeader