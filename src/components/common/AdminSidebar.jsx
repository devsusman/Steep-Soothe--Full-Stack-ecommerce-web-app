// // src/components/common/AdminSidebar.jsx
// import { useState } from 'react'
// import { NavLink, useLocation } from 'react-router-dom'
// import { 
//   LayoutDashboard, 
//   ShoppingBag, 
//   ClipboardList, 
//   Users, 
//   ChevronLeft,
//   Store,
//   Menu,
//   X
// } from 'lucide-react'

// const menuItems = [
//   { path: '/admin/dashboard', label: 'Dashboard', icon: LayoutDashboard },
//   { path: '/admin/products', label: 'Products', icon: ShoppingBag },
//   { path: '/admin/orders', label: 'Orders', icon: ClipboardList },
//   { path: '/admin/users', label: 'Users', icon: Users },
// ]

// const AdminSidebar = () => {
//   const location = useLocation()
//   const [isMobileOpen, setIsMobileOpen] = useState(false)

//   const toggleMobileSidebar = () => {
//     setIsMobileOpen(!isMobileOpen)
//   }

//   const closeMobileSidebar = () => {
//     setIsMobileOpen(false)
//   }

//   return (
//     <>
//       {/* Mobile Menu Button */}
//       <button
//         onClick={toggleMobileSidebar}
//         className="fixed left-4 top-4 z-50 rounded-lg bg-slate-900 p-2 text-white lg:hidden"
//       >
//         {isMobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
//       </button>

//       {/* Overlay for mobile */}
//       {isMobileOpen && (
//         <div
//           className="fixed inset-0 z-40 bg-black/50 lg:hidden"
//           onClick={closeMobileSidebar}
//         />
//       )}

//       {/* Sidebar */}
//       <aside
//         className={`fixed left-0 top-0 z-40 h-screen w-64 bg-slate-900 text-white transition-transform duration-300 ${
//           isMobileOpen ? 'translate-x-0' : '-translate-x-full'
//         } lg:translate-x-0`}
//       >
//         {/* Logo */}
//         <div className="flex h-16 items-center justify-between border-b border-slate-700 px-6">
//           <div className="flex items-center">
//             <Store className="h-6 w-6 text-indigo-400" />
//             <span className="ml-3 text-lg font-bold tracking-tight">Admin Panel</span>
//           </div>
//           <button
//             onClick={closeMobileSidebar}
//             className="rounded-lg p-1 hover:bg-slate-800 lg:hidden"
//           >
//             <X className="h-5 w-5 text-slate-400" />
//           </button>
//         </div>

//         {/* Navigation */}
//         <nav className="space-y-1 px-3 py-4">
//           {menuItems.map((item) => {
//             const isActive = location.pathname === item.path
//             const Icon = item.icon
            
//             return (
//               <NavLink
//                 key={item.path}
//                 to={item.path}
//                 onClick={closeMobileSidebar}
//                 className={({ isActive }) =>
//                   `flex items-center rounded-lg px-4 py-3 text-sm font-medium transition-all duration-200 ${
//                     isActive
//                       ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/25'
//                       : 'text-slate-300 hover:bg-slate-800 hover:text-white'
//                   }`
//                 }
//               >
//                 <Icon className={`h-5 w-5 ${isActive ? 'text-white' : 'text-slate-400'}`} />
//                 <span className="ml-3">{item.label}</span>
//                 {isActive && (
//                   <ChevronLeft className="ml-auto h-4 w-4 text-indigo-200" />
//                 )}
//               </NavLink>
//             )
//           })}
//         </nav>

//         {/* Bottom Section */}
//         <div className="absolute bottom-0 w-full border-t border-slate-700 p-4">
//           <div className="rounded-lg bg-slate-800 p-4">
//             <p className="text-xs text-slate-400">Logged in as</p>
//             <p className="mt-1 text-sm font-semibold text-white">Administrator</p>
//           </div>
//         </div>
//       </aside>
//     </>
//   )
// }

// export default AdminSidebar 

import { useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { 
  LayoutDashboard, 
  ShoppingBag, 
  ClipboardList, 
  Users, 
  ChevronLeft,
  Store,
  Menu,
  X
} from 'lucide-react'

const menuItems = [
  { path: '/admin/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { path: '/admin/products', label: 'Products', icon: ShoppingBag },
  { path: '/admin/orders', label: 'Orders', icon: ClipboardList },
  { path: '/admin/users', label: 'Users', icon: Users },
]

const AdminSidebar = () => {
  const location = useLocation()
  const [isMobileOpen, setIsMobileOpen] = useState(false)

  const toggleMobileSidebar = () => {
    setIsMobileOpen(!isMobileOpen)
  }

  const closeMobileSidebar = () => {
    setIsMobileOpen(false)
  }

  return (
    <>
      {/* Mobile Menu Button */}
      <button
        onClick={toggleMobileSidebar}
        className="fixed left-4 top-4 z-50 rounded-lg bg-slate-900 p-2 text-white lg:hidden"
      >
        {isMobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
      </button>

      {/* Overlay for mobile */}
      {isMobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
          onClick={closeMobileSidebar}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed left-0 top-0 z-40 h-screen w-64 bg-slate-900 text-white transition-transform duration-300 ${
          isMobileOpen ? 'translate-x-0' : '-translate-x-full'
        } lg:translate-x-0`}
      >
        {/* Logo */}
        <div className="flex h-16 items-center justify-between border-b border-slate-700 px-6">
          <div className="flex items-center">
            <Store className="h-6 w-6 text-indigo-400" />
            <span className="ml-3 text-lg font-bold tracking-tight">Admin Panel</span>
          </div>
          <button
            onClick={closeMobileSidebar}
            className="rounded-lg p-1 hover:bg-slate-800 lg:hidden"
          >
            <X className="h-5 w-5 text-slate-400" />
          </button>
        </div>

        {/* Navigation */}
        <nav className="space-y-1 px-3 py-4">
          {menuItems.map((item) => {
            const isActive = location.pathname === item.path
            const Icon = item.icon
            
            return (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={closeMobileSidebar}
                className={({ isActive }) =>
                  `flex items-center rounded-lg px-4 py-3 text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/25'
                      : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                  }`
                }
              >
                <Icon className={`h-5 w-5 ${isActive ? 'text-white' : 'text-slate-400'}`} />
                <span className="ml-3">{item.label}</span>
                {isActive && (
                  <ChevronLeft className="ml-auto h-4 w-4 text-indigo-200" />
                )}
              </NavLink>
            )
          })}
        </nav>

        {/* Bottom Section */}
        <div className="absolute bottom-0 w-full border-t border-slate-700 p-4">
          <div className="rounded-lg bg-slate-800 p-4">
            <p className="text-xs text-slate-400">Logged in as</p>
            <p className="mt-1 text-sm font-semibold text-white">Administrator</p>
          </div>
        </div>
      </aside>
    </>
  )
}

export default AdminSidebar