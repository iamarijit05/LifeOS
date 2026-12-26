import {
    LayoutDashboard,
    Repeat,
    Target,
    Brain,
    Timer,
    ChartNoAxesCombined,
    Award,
    Settings
} from "lucide-react"

function Sidebar() {
    const menuItems = [
        { name: "Dashboard", icon: LayoutDashboard },
        { name: "Habits", icon: Repeat },
        { name: "Goals", icon: Target },
        { name: "Mood & Journal", icon: Brain },
        { name: "Focus", icon: Timer },
        { name: "Analytics", icon: ChartNoAxesCombined },
        { name: "Achievements", icon: Award },
        { name: "Settings", icon: Settings }
    ];

    return (
        <aside className="sidebar">
            <div className="logo">
                <div className="logo-icon">L</div>
                <h2>LifeOS</h2>
            </div>
            <p className="menu-label">MENU</p>
            <nav className="sidebar-menu">
                {menuItems.map( (item, index) => {
                    const Icon = item.icon

                    return (
                        <div className = {`menu-item ${index === 0 ? "active" : ""}`}>
                            <Icon size={19} />
                            <span>{item.name}</span>
                        </div>
                    )
                } )}
            </nav>
            
            <div className="sidebar-footer">
                <p>Make every day count</p>
                <span>LifeOS v1.0</span>
            </div>
        </aside>
    );
}

export default Sidebar