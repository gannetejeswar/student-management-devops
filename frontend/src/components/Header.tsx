
import { Bell, Menu, Search, ChevronDown } from "lucide-react";

interface HeaderProps {
  openSidebar: () => void;
  search: string;
  setSearch: (value: string) => void;
}

function Header({
  openSidebar,
  search,
  setSearch,
}: HeaderProps) {
  return (
    <header className="header">
      <div className="header-left">
        <button className="menu-button" onClick={openSidebar}>
          <Menu size={23} />
        </button>

        <div className="search-box">
          <Search size={19} />

          <input
            type="text"
            placeholder="Search students..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      <div className="header-right">
        <button className="notification-button">
          <Bell size={21} />
          <span className="notification-dot"></span>
        </button>

        <div className="admin-profile">
          <div className="admin-avatar">AD</div>

          <span>Admin</span>

          <ChevronDown size={16} />
        </div>
      </div>
    </header>
  );
}

export default Header;
