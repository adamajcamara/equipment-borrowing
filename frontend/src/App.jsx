
import { Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Register from './pages/Register';
import Items from './pages/Items';
import Requests from './pages/Requests';
import ItemForm from './pages/ItemForm';
import ItemDetails from './pages/ItemDetails';
import RequestDetails from './pages/RequestDetails';

const Protected = ({ children }) =>
  localStorage.getItem('token') ? children : <Navigate to="/login" />;

const AdminOnly = ({ children }) =>
  JSON.parse(localStorage.getItem('user'))?.role === 'admin' ? children : <Navigate to="/" />;
export default function App() {
  return (

    <Routes> 
     <Route path="/login" element={<Login />} /> 
     <Route path="/register" element={<Register />} />
     <Route path="/" element={<Protected><Items /></Protected>} />
     <Route path="/requests" element={<Protected><Requests /></Protected>} />
     <Route path="/items/new" element={<Protected><AdminOnly><ItemForm /></AdminOnly></Protected>} />
     <Route path="/items/:id/edit" element={<Protected><AdminOnly><ItemForm /></AdminOnly></Protected>} />
     <Route path="/items/:id" element={<Protected><ItemDetails /></Protected>} />
     <Route path="/requests/:id" element={<Protected><RequestDetails /></Protected>} />
    </Routes>
  );
}