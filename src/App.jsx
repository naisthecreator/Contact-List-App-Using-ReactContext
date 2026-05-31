import { Routes, Route, Navigate } from "react-router-dom";
import Contact from "./views/Contact.jsx";
import AddContact from "./views/AddContact.jsx";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Contact />} />
      <Route path="/add" element={<AddContact />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
