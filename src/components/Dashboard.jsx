import React from 'react';
import { Activity, Database, Target, Brain, FileWarning, Fingerprint, MapPin } from 'lucide-react';
import './Dashboard.css';

const StatCard = ({ title, value, subtext, icon: Icon, trend }) => (
    <div className="stat-card glass-panel animate-fade-in">
        <div className="stat-header">
            <div className="stat-icon pulse">
                <Icon size={24} />
            </div>
            {trend && <span className={`trend ${trend > 0 ? 'up' : 'down'}`}>{trend > 0 ? '+' : ''}{trend}%</span>}
        </div>
        <div className="stat-body">
            <h3>{value}</h3>
            <p>{title}</p>
            <span>{subtext}</span>
        </div>
    </div>
);

const CaseItem = ({ id, title, type, location, severity }) => (
    <div className="case-item">
        <div className="case-icon">
            {type === 'Cyber' ? <Database size={20} /> : type === 'Homicide' ? <FileWarning size={20} /> : <Fingerprint size={20} />}
        </div>
        <div className="case-details">
            <div className="case-id">{id}</div>
            <div className="case-title">{title}</div>
            <div className="case-meta">
                <span className="location"><MapPin size={12} /> {location}</span>
                <span className={`severity ${severity.toLowerCase()}`}>{severity}</span>
            </div>
        </div>
    </div>
);

const Dashboard = () => {
    return (
        <div className="dashboard-root">
            <div className="dashboard-header animate-fade-in">
                <h2>System Overview</h2>
                <p>Real-time analytics and active investigations</p>
            </div>

            <div className="stats-grid">
                <StatCard
                    title="Active Investigations"
                    value="142"
                    subtext="Across 4 bureaus"
                    icon={Target}
                    trend={12}
                />
                <StatCard
                    title="Entities Tracked"
                    value="8,941"
                    subtext="Last 30 days"
                    icon={Fingerprint}
                    trend={4}
                />
                <StatCard
                    title="AI Insights Generated"
                    value="3,204"
                    subtext="Cross-referenced data points"
                    icon={Brain}
                    trend={23}
                />
                <StatCard
                    title="Critical Alerts"
                    value="14"
                    subtext="Requires immediate attention"
                    icon={FileWarning}
                    trend={-2}
                />
            </div>

            <div className="dashboard-grid animate-fade-in" style={{ animationDelay: '0.2s' }}>
                {/* Active Cases Panel */}
                <div className="panel glass-panel">
                    <div className="panel-header">
                        <h3>Priority Cases</h3>
                        <button className="view-all">View All</button>
                    </div>
                    <div className="panel-body list">
                        <CaseItem
                            id="OP-2026-X1"
                            title="Syndicate Money Laundering Ring"
                            type="Cyber"
                            location="Sector 4 Financial District"
                            severity="Critical"
                        />
                        <CaseItem
                            id="HM-2026-B9"
                            title="Unidentified Jane Doe"
                            type="Homicide"
                            location="Downtown Industrial Park"
                            severity="High"
                        />
                        <CaseItem
                            id="FR-2026-K4"
                            title="Identity Theft Ring"
                            type="Fraud"
                            location="Multiple Districts"
                            severity="Medium"
                        />
                    </div>
                </div>

                {/* AI Analysis Feed */}
                <div className="panel glass-panel focus-panel">
                    <div className="panel-header">
                        <h3>NEXUS AI Analysis Feed</h3>
                        <span className="live-tag">LIVE</span>
                    </div>
                    <div className="panel-body feed">
                        <div className="feed-item new">
                            <span className="time">15:04:22</span>
                            <p>Match found between <strong>OP-2026-X1</strong> suspect vehicle and traffic cam footage in Sector 7.</p>
                        </div>
                        <div className="feed-item">
                            <span className="time">14:20:11</span>
                            <p>LLM completed parsing 2,400 financial records. Identified 3 shell companies tied to <strong>FR-2026-K4</strong>.</p>
                        </div>
                        <div className="feed-item">
                            <span className="time">12:35:05</span>
                            <p>Facial recognition scan complete. No match found for alias "Ghost".</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
