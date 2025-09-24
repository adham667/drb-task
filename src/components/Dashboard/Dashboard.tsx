
import React, { useState } from 'react';
import type { Driver } from '../../interfaces/driver';
import type { Route } from '../../interfaces/route';
import './Dashboard.css';

interface DashboardProps {
    drivers: Driver[];
    routes: Route[];
    onAssign: (routeId: number, driverName: string) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ drivers, routes, onAssign }) => {
    const [assigningRoute, setAssigningRoute] = useState<Route | null>(null);
    const [selectedDriver, setSelectedDriver] = useState<string>('');
    const [routeFilter, setRouteFilter] = useState<'all' | 'unassigned'>('all');
    // Set default date to today
    const today = new Date().toISOString().slice(0, 10);
    const [selectedDate, setSelectedDate] = useState<string>(today);
    const [toast, setToast] = useState<string | null>(null);

    const handleAssign = () => {
        if (assigningRoute && selectedDriver) {
            onAssign(assigningRoute.id, selectedDriver);
            setAssigningRoute(null);
            setToast(`Assigned ${selectedDriver} to ${assigningRoute.name}`);
            setSelectedDriver('');
            setTimeout(() => setToast(null), 2500);
        }
    };

    const filteredRoutes = routes.filter(route =>
        routeFilter === 'all' ? true : route.assignedTo === null
    );
    // No filtering, show all drivers
    const allDrivers = drivers;

    return (
        <div className="dashboard-modern-container">
            {toast && <div className="dashboard-toast">{toast}</div>}
            <h2 className="dashboard-title-main">Driver Scheduling Dashboard</h2>
            <div className="dashboard-sections">
                {/* Routes Section */}
                <div className="dashboard-card">
                    <div className="dashboard-card-header">Routes</div>
                    <div className="dashboard-filter-row">
                        <label className="dashboard-filter-label">
                            <input
                                type="radio"
                                checked={routeFilter === 'all'}
                                onChange={() => setRouteFilter('all')}
                            /> All
                        </label>
                        <label className="dashboard-filter-label">
                            <input
                                type="radio"
                                checked={routeFilter === 'unassigned'}
                                onChange={() => setRouteFilter('unassigned')}
                            /> Unassigned Only
                        </label>
                    </div>
                    <table className="dashboard-table">
                        <thead>
                            <tr>
                                <th>Route</th>
                                <th>Date</th>
                                <th>Status</th>
                                <th>Assign</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredRoutes.length > 0 ? filteredRoutes.map((route) => (
                                <tr key={route.id}>
                                    <td>{route.name}</td>
                                    <td>{route.date}</td>
                                    <td>
                                        {route.assignedTo ? (
                                            <span className="assigned">Assigned to {route.assignedTo}</span>
                                        ) : (
                                            <span className="unassigned">Unassigned</span>
                                        )}
                                    </td>
                                    <td>
                                        {!route.assignedTo ? (
                                            <div className="dashboard-assign-row">
                                                <button
                                                    className="dashboard-assign-btn"
                                                    onClick={() => {
                                                        setAssigningRoute(route);
                                                        setSelectedDriver('');
                                                    }}
                                                >
                                                    Assign
                                                </button>
                                            </div>
                                        ) : (
                                            <span className="assigned-placeholder">—</span>
                                        )}
                                        {/* Modal for assigning driver */}
                                        {assigningRoute && (
                                            <div className="dashboard-modal-overlay">
                                                <div className="dashboard-modal">
                                                    <h3>Assign Driver to {assigningRoute.name}</h3>
                                                    <select
                                                        className="assign-dropdown"
                                                        value={selectedDriver}
                                                        onChange={e => setSelectedDriver(e.target.value)}
                                                        title="Select driver"
                                                    >
                                                        <option value="">Select driver...</option>
                                                        {drivers.filter(driver => {
                                                            if (!assigningRoute) return false;
                                                            // Only show drivers available for this route's date
                                                            const unavailable = (driver.unavailableDates || []).includes(assigningRoute.date);
                                                            const alreadyAssigned = routes.some(r => r.date === assigningRoute.date && r.assignedTo === driver.name);
                                                            return !unavailable && !alreadyAssigned;
                                                        }).map(driver => (
                                                            <option key={driver.name} value={driver.name}>{driver.name}</option>
                                                        ))}
                                                    </select>
                                                    <div className="dashboard-modal-btn-row">
                                                        <button
                                                            className="dashboard-assign-btn"
                                                            disabled={!selectedDriver}
                                                            onClick={handleAssign}
                                                        >
                                                            Assign
                                                        </button>
                                                        <button
                                                            className="dashboard-assign-btn dashboard-assign-cancel"
                                                            onClick={() => { setAssigningRoute(null); setSelectedDriver(''); }}
                                                        >
                                                            Cancel
                                                        </button>
                                                    </div>
                                                </div>
                                                <div className="dashboard-modal-backdrop" onClick={() => { setAssigningRoute(null); setSelectedDriver(''); }} />
                                            </div>
                                        )}
                                    </td>
                                </tr>
                            )) : (
                                <tr>
                                    <td colSpan={4} style={{ textAlign: 'center', padding: '20px', color: '#777' }}>
                                        No routes available
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
                {/* Drivers Section */}
                <div className="dashboard-card dashboard-card-drivers">
                    <div className="dashboard-card-header">Drivers</div>
                    <div className="dashboard-filter-row">
                        <label className="dashboard-date-label" style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                            <span style={{ fontWeight: 500, color: '#22304a' }}>Date:</span>
                            <input
                                type="date"
                                value={selectedDate}
                                onChange={e => setSelectedDate(e.target.value)}
                                style={{ marginLeft: 0 }}
                                placeholder="Filter by date"
                            />
                        </label>
                    </div>
                    <table className="dashboard-table">
                        <thead>
                            <tr>
                                <th>Driver</th>
                                <th>Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {allDrivers.length > 0 ? allDrivers.map(driver => {
                                const unavailable = (driver.unavailableDates || []).includes(selectedDate);
                                const alreadyAssigned = routes.some(r => r.date === selectedDate && r.assignedTo === driver.name);
                                const isAvailable = !unavailable && !alreadyAssigned;
                                return (
                                    <tr key={driver.id}>
                                        <td>{driver.name}</td>
                                        <td>
                                            <span className={isAvailable ? 'driver-status-available' : 'driver-status-unavailable'}>
                                                {isAvailable ? 'Available' : 'Unavailable'}
                                            </span>
                                        </td>
                                    </tr>
                                );
                            }) : (
                                <tr>
                                    <td style={{ textAlign: 'center', padding: '20px', color: '#777' }} colSpan={2}>
                                        No drivers available
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
