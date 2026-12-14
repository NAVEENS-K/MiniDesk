
import {NavLink} from "react-router-dom";

function Sidebar(){
    return (
        <aside className="sidebar">
            <h2>MiniDesk</h2>

            <nav>
                <NavLink to="/">Dashboard</NavLink>
                <NavLink to="/tickets">Tickets</NavLink>
                <NavLink to="/tickets/create">Create Ticket</NavLink>
            </nav>
        </aside>
    );
}

export default Sidebar;