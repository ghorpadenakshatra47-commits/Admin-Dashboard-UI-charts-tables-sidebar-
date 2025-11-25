import React from 'react';
import Card from '../components/Card';

const Dashboard = () => {
  return (
    <div className="dashboard-content">
      <h2>Dashboard Overview</h2>
      <div className="cards-container">
        <Card title="Total Users" value="1,234" />
        <Card title="Total Orders" value="567" />
        <Card title="Revenue" value="$12,345" />
      </div>
    </div>
  );
};

export default Dashboard;
