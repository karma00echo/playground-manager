import React, { useState, useEffect } from 'react';
import { User, ActivityApplication, ApprovalStatus } from '../../types';
import { mockService } from '../../services/mockService';
import { Calendar, UserPlus, Users } from 'lucide-react';

export const Schedule: React.FC<{ user: User }> = ({ user }) => {
  const [activities, setActivities] = useState<(ActivityApplication & { registeredCount: number })[]>([]);
  const [registeredIds, setRegisteredIds] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const loadData = async () => {
    setLoading(true);
    const data = await mockService.getScheduledActivities();
    setActivities(data);
    
    // Check what the user already registered for (simulate)
    // In a real app, backend would tell us this status
    setLoading(false);
  };

  const handleRegister = async (actId: string, actName: string) => {
    if (!confirm(`确定要报名参加 "${actName}" 吗？`)) return;
    
    const success = await mockService.registerStudent(actId, user.id, user.name);
    if (success) {
      alert('报名成功！');
      setRegisteredIds([...registeredIds, actId]);
      loadData(); // Refresh counts
    } else {
      alert('您已经报名过该活动。');
    }
  };

  if (loading) return <div className="text-center p-8">加载活动安排中...</div>;

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">副操场活动安排表</h2>
          <p className="text-gray-500 mt-1">查看近期已获批的活动并报名参加</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {activities.map((act) => {
          const isRegistered = registeredIds.includes(act.id);
          
          return (
            <div key={act.id} className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden flex flex-col h-full">
              <div className="h-32 bg-gradient-to-r from-blue-500 to-indigo-600 p-6 text-white relative">
                 <div className="absolute top-4 right-4 bg-white/20 backdrop-blur-sm px-2 py-1 rounded text-xs">
                   {act.activityType}
                 </div>
                 <h3 className="text-xl font-bold mt-2">{act.activityName}</h3>
                 <p className="text-blue-100 text-sm">{act.clubName}</p>
              </div>
              
              <div className="p-6 flex-1 flex flex-col">
                <div className="space-y-3 mb-6 flex-1">
                  <div className="flex items-center text-sm text-gray-600 gap-2">
                    <Calendar size={16} className="text-gray-400" />
                    <span>{act.timeSlotLabel}</span>
                  </div>
                  <div className="flex items-center text-sm text-gray-600 gap-2">
                    <Users size={16} className="text-gray-400" />
                    <span>{act.registeredCount} / {act.participantsEstimate} 已报名</span>
                  </div>
                  <p className="text-sm text-gray-500 leading-relaxed">
                    {act.description}
                  </p>
                </div>

                <button
                  onClick={() => handleRegister(act.id, act.activityName)}
                  disabled={isRegistered}
                  className={`w-full py-2.5 rounded-lg font-medium flex items-center justify-center gap-2 transition-colors ${
                    isRegistered
                      ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                      : 'bg-blue-600 text-white hover:bg-blue-700 shadow-sm'
                  }`}
                >
                  <UserPlus size={18} />
                  {isRegistered ? '已报名' : '立即报名'}
                </button>
              </div>
            </div>
          );
        })}

        {activities.length === 0 && (
          <div className="col-span-full text-center py-16 bg-white rounded-xl border border-dashed border-gray-300">
            <Calendar size={48} className="mx-auto text-gray-300 mb-4" />
            <p className="text-gray-500">近期暂无已安排的活动</p>
          </div>
        )}
      </div>
    </div>
  );
};