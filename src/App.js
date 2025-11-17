import React, { useState } from 'react';
import './App.css';
import Header from './components/Header';
import Login_page from './pages/Login_file';
import Menu_page from './pages/Menu_page';
import Reservation_page from './pages/Reservation_page';
import Myorder_page from './pages/myorder_page';
import EditEmployee_page from './pages/Admin/EditEmployee_page'
import EditTable_page from './pages/Admin/EditTable_page'
function App() {
  // Role can be 'customer' or 'admin'. Default to 'customer' so
  // the app shows the menu for normal users. Admins can be switched
  // later and will default to an admin page instead of the menu.
  const [role, setRole] = useState('admin'); // chinh user
  const [page, setPage] = useState('login');

  let PageComponent = null;
  if (page === 'login') PageComponent = <Login_page />;
  else if (page === 'menu') PageComponent = <Menu_page role={role} />;
  else if (page === 'reservation') PageComponent = <Reservation_page />;
  else if (page === 'my_order') PageComponent = <Myorder_page />;
  else if(page === 'employee') PageComponent =<EditEmployee_page/>
  else if(page === 'table') PageComponent =<EditTable_page/>

  return (
    <div className="App">
        <Header role={role} active={page} onNavigate={setPage} />
      {PageComponent}
    </div>
  );
}

export default App;
