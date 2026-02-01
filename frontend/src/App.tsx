import React, { useState } from 'react';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import Properties from './pages/Properties';
import Units from './pages/Units';
import Tenants from './pages/Tenants';
import Payments from './pages/Payments';

function App() {
  const [page, setPage] = useState('dashboard');

  const renderPage = () => {
    switch (page) {
      case 'dashboard':
        return <Dashboard />;
      case 'properties':
        return <Properties />;
      case 'units':
        return <Units />;
      case 'tenants':
        return <Tenants />;
      case 'payments':
        return <Payments />;
      case 'service':
        return (
          <div style={{ padding: 20 }}>
            <h2>קריאות שירות - בבנייה</h2>
          </div>
        );
      default:
        return <Dashboard />;
    }
  };

  return <Layout onNavigate={setPage}>{renderPage()}</Layout>;
}

export default App;
