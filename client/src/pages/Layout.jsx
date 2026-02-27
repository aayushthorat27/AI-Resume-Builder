import { Outlet } from "react-router-dom"


const Layout = () => {
  return (
    <div>
        <h1>Layout Page</h1>
        <div>
            <Outlet />  {/* This is where the child routes will be rendered */}
        </div>
    </div>
  )
}

export default Layout