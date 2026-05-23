import React from 'react';
import { User, UserRole } from '../types';
import { useNavigate } from 'react-router-dom';
import { Calendar, FileText, CheckCircle, Activity } from 'lucide-react';

interface DashboardProps {
  user: User;
}

export const Dashboard: React.FC<DashboardProps> = ({ user }) => {
  const navigate = useNavigate();

  const Card = ({ title, desc, icon: Icon, color, onClick }: any) => (
    <div 
      onClick={onClick}
      className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-all cursor-pointer group"
    >
      <div className={`w-12 h-12 ${color} rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
        <Icon className="text-white" size={24} />
      </div>
      <h3 className="text-lg font-semibold text-gray-900 mb-1">{title}</h3>
      <p className="text-sm text-gray-500">{desc}</p>
    </div>
  );

  return (
    <div className="space-y-6">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900">欢迎回来, {user.name}</h2>
        <p className="text-gray-500">今日概览与快捷操作</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        
        {/* Student View */}
        {user.role === UserRole.STUDENT && (
          <Card 
            title="浏览活动安排" 
            desc="查看近期副操场活动并报名参与" 
            icon={Calendar} 
            color="bg-blue-500"
            onClick={() => navigate('/student/schedule')}
          />
        )}

        {/* Club Leader View */}
        {user.role === UserRole.CLUB_LEADER && (
          <>
            <Card 
              title="发起活动申请" 
              desc="提交新的社团活动计划" 
              icon={FileText} 
              color="bg-indigo-500"
              onClick={() => navigate('/club/apply-activity')}
            />
            <Card 
              title="场地申请" 
              desc="为已通过的活动申请场地" 
              icon={CheckCircle} 
              color="bg-green-500"
              onClick={() => navigate('/club/apply-venue')}
            />
            <Card 
              title="我的申请" 
              desc="查看审批进度" 
              icon={Activity} 
              color="bg-orange-500"
              onClick={() => navigate('/club/my-applications')}
            />
          </>
        )}

        {/* Security View */}
        {user.role === UserRole.SECURITY && (
          <Card 
            title="活动审批" 
            desc="审核社团提交的活动申请" 
            icon={CheckCircle} 
            color="bg-purple-500"
            onClick={() => navigate('/security/approvals')}
          />
        )}

        {/* PE School View */}
        {user.role === UserRole.PE_SCHOOL && (
          <>
            <Card 
              title="场地审批" 
              desc="审核场地使用申请" 
              icon={CheckCircle} 
              color="bg-teal-500"
              onClick={() => navigate('/pe/approvals')}
            />
            <Card 
              title="时间段管理" 
              desc="设置可预约的时间段" 
              icon={Calendar} 
              color="bg-blue-500"
              onClick={() => navigate('/pe/slots')}
            />
          </>
        )}
        
        {/* Admin View */}
        {user.role === UserRole.ADMIN && (
          <Card 
            title="全站统计" 
            desc="查看活动与场地利用率数据" 
            icon={Activity} 
            color="bg-slate-700"
            onClick={() => navigate('/admin/stats')}
          />
        )}
      </div>

      {/* Common Info Section */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 mt-8">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">系统公告</h3>
        <div className="space-y-3">
          <div className="flex items-start gap-3 p-3 bg-blue-50 rounded-lg">
            <div className="w-2 h-2 rounded-full bg-blue-500 mt-2"></div>
            <div>
              <p className="text-sm font-medium text-blue-900">关于副操场维护通知</p>
              <p className="text-xs text-blue-700 mt-1">本周六上午副操场将进行草坪维护，期间暂停开放。</p>
            </div>
          </div>
          <div className="flex items-start gap-3 p-3 bg-yellow-50 rounded-lg">
            <div className="w-2 h-2 rounded-full bg-yellow-500 mt-2"></div>
            <div>
              <p className="text-sm font-medium text-yellow-900">审批流程更新</p>
              <p className="text-xs text-yellow-700 mt-1">即日起，超过200人的活动需提前一周提交申请。</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};