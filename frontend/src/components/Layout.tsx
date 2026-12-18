
import { useState } from "react";
import Sidebar from "./Sidebar";
import Header from "./Header";

interface LayoutProps {
  children: React.ReactNode;
  activePage: string;
  setActivePage: (page: string) => void;
  search: string;
  setSearch: (value: string) => void;
}

function Layout({
  children,
  activePage,
  setActivePage,
  search,
  setSearch,
}: LayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="app-layout">
      <Sidebar
        activePage={activePage}
        setActivePage={setActivePage}
        open={sidebarOpen}
        closeSidebar={() => setSidebarOpen(false)}
      />

      <main className="main-content">
        <Header
          openSidebar={() => setSidebarOpen(true)}
          search={search}
          setSearch={setSearch}
        />

        <div className="page-content">
          {children}
        </div>
      </main>
    </div>
  );
}

export default Layout;
