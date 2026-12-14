import { BrowserRouter, Routes, Route } from "react-router-dom";    
import TicketDetails from "./pages/TicketDetails";
import Sidebar from "./components/Sidebar";
import Dashboard from "./pages/Dashboard";
import Tickets from "./pages/Tickets";
import CreateTicket from "./pages/CreateTicket";

import "./App.css"

function App(){
  return (
    <BrowserRouter>
      <div className="app-layout">
        <Sidebar/>
          <main className="main-content">
            <Routes>
              <Route path="/" element={<Dashboard/>}/>
              <Route path="/tickets" element={<Tickets/>}/>
              <Route path="/tickets/create" element={<CreateTicket/>}/>
              <Route path="/tickets/:id" element={<TicketDetails />} />
            </Routes>
          </main>
      </div>
    </BrowserRouter>
  );
}

export default App;