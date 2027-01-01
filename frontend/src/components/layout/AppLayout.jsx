import { NavLink, Outlet } from "react-router-dom";
import { LayoutDashboard, Ticket, Settings } from "lucide-react";

function AppLayout() {
    return (
        <div className="app-layout">
            <aside className="sidebar">
                <h2>AI HelpDesk</h2>

                <nav>
                    <NavLink to="/">
                        <LayoutDashboard size={18} />
                        Dashboard
                    </NavLink>
                    <NavLink to="/tickets">
                        <Ticket size={18} />
                        Tickets
                    </NavLink>
                    <NavLink to="/settings">
                        <Settings size={18} />
                        Settings
                    </NavLink>
                </nav>
            </aside>

            <div className="main-content">
                <header className="topbar">
                    <span>Support Management</span>
                    <span>Development Environment</span>
                </header>

                <Outlet />
            </div>
        </div>
    );
}

export default AppLayout;