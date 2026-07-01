import {
    MdToday,
    MdStar,
    MdEvent,
    MdList,
    MdCheckCircle,
    MdSettings,
} from "react-icons/md"

function Sidebar() {
    return (
        <div className="sidebar">
            <h2 className="logo">
                Task manager
            </h2>
            <ul className="menu">
                <li>
                    <MdToday className="menu" />
                    <span className="text">My Day</span>
                </li>
                <li>
                    <MdStar className="active" />
                    <span className="text">Important</span>
                </li>
                <li>
                    <MdEvent  />
                    planned
                </li>
                <li>
                    <MdList />All Tasks
                </li>
                <li>
                    <MdCheckCircle />
                    Completed
                </li>
                
            </ul>
            <button className="new-btn">+New List</button>
            <div className="settings">
                <MdSettings />
                Settings
            </div>
        </div>
    )
}
   
export default Sidebar




        