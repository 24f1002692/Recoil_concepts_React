import { NavIcon } from "./NavIcons";
import { FaHome, FaBriefcase, FaEnvelope, FaBell, FaUserFriends, FaUser } from "react-icons/fa";

export function Navbar({network, jobs, messages, notifications, totalNotifications}){
    return (
        <div className="flex justify-center itens-center p-2">
            <nav className="p-3 flex justify-between bg-gray-100 w-240 rounded-lg">
                <NavIcon btnName='Home' icon={FaHome}></NavIcon>
                <NavIcon btnName='Networks' value={network} icon={FaUserFriends}></NavIcon>
                <NavIcon btnName='New Jobs' value={jobs} icon={FaBriefcase}></NavIcon>
                <NavIcon btnName='Messages' value={messages} icon={FaEnvelope}></NavIcon>
                <NavIcon btnName='Notifications' value={notifications} icon={FaBell}></NavIcon>
                <NavIcon btnName='Profile' value={totalNotifications} icon={FaUser}></NavIcon> 
            </nav>
        </div>
    )
}