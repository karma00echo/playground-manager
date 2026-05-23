import React, { useState } from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import { User } from './types';
import { Layout } from './components/Layout';
import { Login } from './pages/Login';
import { Dashboard } from './pages/Dashboard';
import { ActivityApply } from './pages/Club/ActivityApply';
import { VenueApply } from './pages/Club/VenueApply';
import { MyApplications } from './pages/Club/MyApplications';
import { ApprovalList } from './pages/Approval/ApprovalList';
import { Schedule } from './pages/Student/Schedule';
import { Statistics } from './pages/Admin/Statistics';

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);

  const handleLogout = () => {
    setUser(null);
  };

  if (!user) {
    return (
      <HashRouter>
        <Routes>
          <Route path="*" element={<Login onLogin={setUser} />} />
        </Routes>
      </HashRouter>
    );
  }

  return (
    <HashRouter>
      <Layout user={user} onLogout={handleLogout}>
        <Routes>
          <Route path="/" element={<Dashboard user={user} />} />
          
          {/* Student Routes */}
          <Route path="/student/schedule" element={<Schedule user={user} />} />

          {/* Club Routes */}
          <Route path="/club/apply-activity" element={<ActivityApply user={user} />} />
          <Route path="/club/apply-venue" element={<VenueApply user={user} />} />
          <Route path="/club/my-applications" element={<MyApplications user={user} />} />

          {/* Security Routes */}
          <Route path="/security/approvals" element={<ApprovalList user={user} type="ACTIVITY" />} />

          {/* PE Routes */}
          <Route path="/pe/approvals" element={<ApprovalList user={user} type="VENUE" />} />
          <Route path="/pe/slots" element={<div className="p-8 text-center text-gray-500">时间段管理功能开发中 (使用模拟数据)</div>} />

          {/* Admin Routes */}
          <Route path="/admin/stats" element={<Statistics />} />
          <Route path="/admin/users" element={<div className="p-8 text-center text-gray-500">用户管理功能开发中</div>} />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Layout>
    </HashRouter>
  );
};

export default App;