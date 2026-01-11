
import { BrowserRouter, Routes, Route,Link  } from "react-router-dom";

import Dashboard from "./Pages/Dashboard";
import AttendancePage from "./Pages/AttendancePage";
import NotFound from "./Pages/NotFound";



function App() {
  return (
    <BrowserRouter>
     
        <nav className="mt-2">
          <Link to="/" className="mr-4 hover:underline">Dashboard</Link>
          <Link to="/attendance" className="hover:underline">Attendance</Link>
        </nav>
      <main className="max-w-7xl mx-auto px-4 py-8">
        {/* You can put content here if needed for all pages */}
          </main>
      <Routes>
        {/* Default route */}
        {/* <Route path="/" element={<Navigate to="/dashboard" />} /> */}
        <Route path="/" element={<Dashboard />} />
        <Route path="/attendance" element={<AttendancePage />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    
    </BrowserRouter>
  );
}

export default App;
