import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import Home from "@/pages/Home";
import Member from "@/pages/Members/Member.jsx";
import AddMember from "@/pages/Members/AddMember.jsx";
import Saving from "@/pages/Saving";
import { Loan } from "@/pages/Loan";
import Accounts from "@/pages/Accounts";
import Settings from "@/pages/Settings";
import Utilities from "@/pages/Utilities";

import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "@/components/Navbar";

function App() {
  return (
    <Router>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/member" element={<Member />} />
        <Route path="/add-member" element={<AddMember />} />
        <Route path="/saving" element={<Saving />} />
        <Route path="/loan" element={<Loan />} />
        <Route path="/account" element={<Accounts />} />
        <Route path="/setting" element={<Settings />} />
        <Route path="/utility" element={<Utilities />} />
      </Routes>
    </Router>
  );
}

export default App;