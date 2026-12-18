
import {
  LayoutDashboard,
  Users,
  UserPlus,
  BookOpen,
  ChartNoAxesCombined,
  Settings,
  GraduationCap,
  X,
} from "lucide-react";

interface SidebarProps {
  activePage: string;
  setActivePage: (page: string) => void;
  open: boolean;
  closeSidebar: () => void;
}

const menuItems = [
  { name: "Dashboard", icon: LayoutDashboard },
  { name: "Students", icon: Users },
  { name: "Add Student", icon: UserPlus },
  { name: "Courses", icon: BookOpen },
  { name: "Reports", icon: ChartNoAxesCombined },
  { name: "Settings", icon: Settings },
];

function Sidebar({
  activePage,
  setActivePage,
  open,
  closeSidebar,
}: SidebarProps) {
  return (
    <>
      {open && (
        <div
          className="sidebar-overlay"
          onClick={closeSidebar}
        />
      )}

      <aside className={`sidebar ${open ? "sidebar-open" : ""}`}>
        <div className="brand">
          <GraduationCap size={30} />
          <div>
            <h2>CampusFlow</h2>
            <span>Student Management</span>
          </div>

          <button className="close-sidebar" onClick={closeSidebar}>
            <X size={20} />
          </button>
        </div>

        <p className="menu-title">WORKSPACE</p>

        <nav>
          {menuItems.map((item) => {
            const Icon = item.icon;

            return (
              <button
                key={item.name}
                className={`nav-item ${
                  activePage === item.name ? "active" : ""
                }`}
                onClick={() => {
                  setActivePage(item.name);
                  closeSidebar();
                }}
              >
                <Icon size={20} />
                <span>{item.name}</span>
              </button>
            );
          })}
        </nav>

        <div className="sidebar-footer">
          <p>CampusFlow © 2026</p>
          <span>Student Administration</span>
        </div>
      </aside>
    </>
  );
}

export default Sidebar;
