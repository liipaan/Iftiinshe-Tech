import { Outlet } from "react-router-dom"
import SideBar from "../../components/SideBar"
const Dashboard = () => {
  return (
    <div className="flex relative">
    <div>
     <SideBar/>
    </div>
    <div className="flex-1 p-8">
    <Outlet/>
    </div>
    </div>
  )
}

export default Dashboard
