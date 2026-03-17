import React from 'react';
import { LayoutDashboard, Database, FolderSearch, Users, ShieldAlert, LogOut, Bell, Search } from 'lucide-react';
import './Layout.css';

const Layout = ({ children, activeTab, setActiveTab }) => {
    return (
        <div className="layout-root">
            {/* Sidebar */}
            <aside className="sidebar glass-panel">
                <div className="sidebar-header">
                    <ShieldAlert className="logo-icon" size={28} />
                    <h2>NEXUS <span>AI</span></h2>
                </div>

                <nav className="sidebar-nav">
                    <button
                        className={`nav-item ${activeTab === 'dashboard' ? 'active' : ''}`}
                        onClick={() => setActiveTab('dashboard')}
                    >
                        <LayoutDashboard size={20} />
                        <span>Dashboard</span>
                    </button>

                    <button
                        className="nav-item disabled"
                        title="Access Restricted"
                    >
                        <FolderSearch size={20} />
                        <span>Active Cases</span>
                    </button>

                    <button
                        className={`nav-item ${activeTab === 'ingestion' ? 'active' : ''}`}
                        onClick={() => setActiveTab('ingestion')}
                    >
                        <Database size={20} />
                        <span>Data Ingestion</span>
                    </button>

                    <button className="nav-item disabled">
                        <Users size={20} />
                        <span>Personnel</span>
                    </button>
                </nav>

                <div className="sidebar-footer">
                    <button className="nav-item logout-btn">
                        <LogOut size={20} />
                        <span>Secure Logout</span>
                    </button>
                </div>
            </aside>

            {/* Main Content Area */}
            <main className="main-content">
                <header className="top-header glass-panel">
                    <div className="search-bar">
                        <Search size={18} className="search-icon" />
                        <input type="text" placeholder="Search entity, case ID, or suspect..." />
                    </div>

                    <div className="header-actions">
                        <span className="status-indicator">
                            <span className="dot pulse"></span>
                            Secure Network
                        </span>
                        <button className="icon-btn">
                            <Bell size={20} />
                        </button>
                        <div className="user-profile">
                            <div className="avatar">JD</div>
                            <div className="user-info">
                                <span className="name">Det. John Doe</span>
                                <span className="rank">Level 4 Clearance</span>
                            </div>
                        </div>
                    </div>
                </header>

                <div className="content-scroll-area">
                    {children}
                </div>
            </main>
        </div>
    );
};

export default Layout;
