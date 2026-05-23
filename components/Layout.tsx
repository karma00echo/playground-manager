import React from 'react';
import { User, UserRole } from '../types';
import { useNavigate, useLocation } from 'react-router-dom';
import { 
  LogOut, 
  LayoutDashboard, 
  Calendar, 
  FileText, 
  MapPin, 
  CheckSquare, 
  BarChart3,
  Users
} from 'lucide-react';

interface LayoutProps {
  user: User;
  children: React.ReactNode;
  onLogout: () => void;
}

export const Layout: React.FC<LayoutProps> = ({ user, children, onLogout }) => {
  const navigate = useNavigate();
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  const NavItem = ({ path, icon: Icon, label }: { path: string; icon: any; label: string }) => (
    <button
      onClick={() => navigate(path)}
      className={`w-full flex items-center gap-3 px-4 py-3 text-sm font-medium transition-colors ${
        isActive(path)
          ? 'bg-blue-600 text-white'
          : 'text-gray-600 hover:bg-blue-50 hover:text-blue-600'
      }`}
    >
      <Icon size={18} />
      {label}
    </button>
  );

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-gray-200 flex-shrink-0 fixed h-full z-10">
        <div className="p-6 border-b border-gray-100">
          <h1 className="text-xl font-bold text-blue-700">副操场管理系统</h1>
          <p className="text-xs text-gray-500 mt-1">武汉理工大学</p>
        </div>

        <div className="p-4">
          <div className="bg-blue-50 p-3 rounded-lg mb-6">
            <p className="text-sm font-semibold text-blue-900">{user.name}</p>
            <p className="text-xs text-blue-600 mt-0.5">
              {user.department ? `${user.department} - ` : ''}
              {getRoleName(user.role)}
            </p>
          </div>

          <nav className="space-y-1">
            <NavItem path="/" icon={LayoutDashboard} label="首页概览" />

            {/* Student Menu */}
            {user.role === UserRole.STUDENT && (
              <NavItem path="/student/schedule" icon={Calendar} label="活动报名" />
            )}

            {/* Club Leader Menu */}
            {user.role === UserRole.CLUB_LEADER && (
              <>
                <NavItem path="/club/apply-activity" icon={FileText} label="活动申请" />
                <NavItem path="/club/apply-venue" icon={MapPin} label="场地申请" />
                <NavItem path="/club/my-applications" icon={CheckSquare} label="我的申请记录" />
              </>
            )}

            {/* Security Menu */}
            {user.role === UserRole.SECURITY && (
              <NavItem path="/security/approvals" icon={FileText} label="活动审批" />
            )}

            {/* PE School Menu */}
            {user.role === UserRole.PE_SCHOOL && (
              <>
                <NavItem path="/pe/approvals" icon={MapPin} label="场地审批" />
                <NavItem path="/pe/slots" icon={Calendar} label="时间段管理" />
              </>
            )}

            {/* Admin Menu */}
            {user.role === UserRole.ADMIN && (
              <>
                <NavItem path="/admin/stats" icon={BarChart3} label="数据统计" />
                <NavItem path="/admin/users" icon={Users} label="用户管理" />
              </>
            )}
          </nav>
        </div>

        <div className="absolute bottom-0 w-full p-4 border-t border-gray-100">
          <button
            onClick={onLogout}
            className="w-full flex items-center justify-center gap-2 px-4 py-2 text-sm text-red-600 hover:bg-red-50 rounded-lg transition-colors"
          >
            <LogOut size={16} />
            退出登录
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 ml-64 p-8">
        <div className="max-w-7xl mx-auto">
          {children}
        </div>
      </main>
    </div>
  );
};

function getRoleName(role: UserRole): string {
  switch (role) {
    case UserRole.STUDENT: return '学生';
    case UserRole.CLUB_LEADER: return '社团负责人';
    case UserRole.SECURITY: return '保卫处';
    case UserRole.PE_SCHOOL: return '体育学院';
    case UserRole.ADMIN: return '管理员';
    default: return '用户';
  }
}