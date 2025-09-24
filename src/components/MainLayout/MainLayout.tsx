
import React, { useState } from 'react';
import type { Driver } from '../../interfaces/driver';
import type { Route } from '../../interfaces/route';
import Dashboard from '../Dashboard/Dashboard';
import AddDriver from '../AddDriver/AddDriver';
import AddRoute from '../AddRoute/AddRoute';
import Calendar from '../Calendar/Calendar';
import './MainLayout.css';

const NAV_ITEMS = [
    { key: 'dashboard', label: 'Dashboard' },
    { key: 'add-driver', label: 'Add Driver' },
    { key: 'add-route', label: 'Add Route' },
    { key: 'calendar', label: 'Calendar' },
];


const initialDrivers: Driver[] = [
    { id: 1, name: 'Alice', unavailableDates: ['2025-09-23'] },
    { id: 2, name: 'Bob', unavailableDates: ['2025-09-22', '2025-09-24'] },
    { id: 3, name: 'Charlie', unavailableDates: [] },
];
const initialRoutes: Route[] = [
    { id: 1, name: 'Route 1', assignedTo: 'Alice', date: '2025-09-22' },
    { id: 2, name: 'Route 2', assignedTo: null, date: '2025-09-23' },
    { id: 3, name: 'Route 3', assignedTo: 'Bob', date: '2025-09-24' },
];

const MainLayout: React.FC = () => {
    const [selected, setSelected] = useState('dashboard');
    const [drivers, setDrivers] = useState<Driver[]>(initialDrivers);
    const [routes, setRoutes] = useState<Route[]>(initialRoutes);
    const [routeIdCounter, setRouteIdCounter] = useState(initialRoutes.length + 1);
    const [driverIdCounter, setDriverIdCounter] = useState(initialDrivers.length + 1);
    // Add driver
    const handleAddDriver = (name: string) => {
        setDrivers(prev => [...prev, { id: driverIdCounter, name, unavailableDates: [] }]);
        setDriverIdCounter(id => id + 1);
    };

    // Add route (now takes name and date)
    const handleAddRoute = (name: string, date: string) => {
        setRoutes(prev => [...prev, { id: routeIdCounter, name, assignedTo: null, date }]);
        setRouteIdCounter(id => id + 1);
    };

    // Assign driver to route (only if available for that date) - keep drivers/routes in sync
    const handleAssign = (routeId: number, driverName: string) => {
        setRoutes(prevRoutes => {
            const updatedRoutes = prevRoutes.map(route => {
                if (route.id !== routeId) return route;
                // Check if driver is available for this date
                const driver = drivers.find(d => d.name === driverName);
                if (!driver) return route;
                const isUnavailable = (driver.unavailableDates || []).includes(route.date);
                const alreadyAssigned = prevRoutes.some(r => r.date === route.date && r.assignedTo === driverName);
                if (isUnavailable || alreadyAssigned) {
                    alert(`${driverName} is not available on ${route.date}`);
                    return route;
                }
                return { ...route, assignedTo: driverName };
            });
            // After updating routes, update drivers in the callback to ensure sync
            const updatedRoute = updatedRoutes.find(r => r.id === routeId);
            if (updatedRoute && updatedRoute.assignedTo === driverName) {
                setDrivers(prevDrivers => prevDrivers.map(driver => {
                    if (driver.name !== driverName) return driver;
                    // Only add date if not already present
                    if ((driver.unavailableDates || []).includes(updatedRoute.date)) return driver;
                    // Only add if not already assigned to another route that day
                    const alreadyAssigned = updatedRoutes.some(r => r.date === updatedRoute.date && r.assignedTo === driverName);
                    if (alreadyAssigned) return driver;
                    return { ...driver, unavailableDates: [...(driver.unavailableDates || []), updatedRoute.date] };
                }));
            }
            return updatedRoutes;
        });
    };

    return (
        <div className="layout-root">
            {/* Header */}
            <header className="layout-header">
                <div className="layout-header-title">Driver Scheduling Dashboard</div>
            </header>
            <div className="layout-main">
                {/* Sidebar */}
                <nav className="layout-sidebar">
                    <ul>
                        {NAV_ITEMS.map(item => (
                            <li
                                key={item.key}
                                className={selected === item.key ? 'active' : ''}
                                onClick={() => setSelected(item.key)}
                            >
                                {item.label}
                            </li>
                        ))}
                    </ul>
                </nav>
                {/* Main Content */}
                <main className="layout-content">
                    {selected === 'dashboard' && (
                        <Dashboard
                            drivers={drivers}
                            routes={routes}
                            onAssign={handleAssign}
                        />
                    )}
                    {selected === 'add-driver' && <AddDriver onAdd={handleAddDriver} />}
                    {selected === 'add-route' && <AddRoute onAdd={handleAddRoute} />}
                    {selected === 'calendar' && <Calendar routes={routes} drivers={drivers} />}
                </main>
            </div>
        </div>
    );
};

export default MainLayout;
