import React from 'react';
import ReactDOM from 'react-dom/client';
import { AuthProvider, useAuth } from './context/AuthContext';
import AuthPage from './components/AuthPage';
import Dashboard from './components/Dashboard';
import './style.css';
function App(){const {user,checking}=useAuth();if(checking)return <div className="boot-screen"><span className="brand-mark"><CheckCircle2 size={22}/></span><p>Getting your workspace ready…</p></div>;return user?<Dashboard/>:<AuthPage/>;}
import { CheckCircle2 } from 'lucide-react';
ReactDOM.createRoot(document.getElementById('root')).render(<React.StrictMode><AuthProvider><App/></AuthProvider></React.StrictMode>);
