import {Routes, Route} from "react-router-dom";

import DashboardPage from "../../pages/dashboard/DashboardPage";
import NetworkPage from "../../pages/network/NetworkPage";
import StationsPage from "../../pages/stations/StationsPage";
import TrainsPage from "../../pages/trains/TrainsPage";
import AnalyticsPage from "../../pages/analytics/AnalyticsPage";
import SimulatorPage from "../../pages/simulator/SimulatorPage";
import SettingsPage from "../../pages/settings/SettingsPage";

export default function AppRouter() {

    return(
        <Routes>
            <Route path="/" element={<DashboardPage/>}/>
            <Route path="/network" element={<NetworkPage/>}/>
            <Route path="/stations" element={<StationsPage/>}/>
            <Route path="/trains" element={<TrainsPage/>}/>
            <Route path="/analytics" element={<AnalyticsPage/>}/>
            <Route path="/simulator" element={<SimulatorPage/>}/>
            <Route path="/settings" element={<SettingsPage/>}/>
        </Routes>
    );

}