import { Outlet } from 'react-router-dom'
import Navbar from './Navbar'
import Footer from './Footer'

const MainLayout = () => {
  return (
    <>
      <Navbar />
      <main>
        <Outlet />  {/* This is where child routes render */}
      </main>
      <Footer />
    </>
  )
}

export default MainLayout