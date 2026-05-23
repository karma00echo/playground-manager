import React, { useState, useEffect } from 'react';
import { User, ActivityApplication, VenueApplication, ApprovalStatus, UserRole } from '../../types';
import { mockService } from '../../services/mockService';
import { Check, X } from 'lucide-react';
import { StatusBadge } from '../../components/StatusBadge';

interface ApprovalListProps {
  user: User;
  type: 'ACTIVITY' | 'VENUE';
}

export const ApprovalList: React.FC<ApprovalListProps> = ({ user, type }) => {
  const [activityApps, setActivityApps] = useState<ActivityApplication[]>([]);
  const [venueApps, setVenueApps] = useState<VenueApplication[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchData = async () => {
    setLoading(true);
    if (type === 'ACTIVITY') {
      const data = await mockService.getActivities(user);
      setActivityApps(data);
    } else {
      const data = await mockService.getVenueApps(user);
      setVenueApps(data);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user, type]);

  const handleAction = async (id: string, status: ApprovalStatus) => {
    const reason = status === ApprovalStatus.REJECTED ? prompt('请输入驳回原因:') : undefined;
    if (status === ApprovalStatus.REJECTED && !reason) return;

    if (type === 'ACTIVITY') {
      await mockService.updateActivityStatus(id, status, reason || undefined);
    } else {
      await mockService.updateVenueStatus(id, status, reason || undefined);
    }
    fetchData(); // Refresh
  };

  if (loading) return <div className="p-8 text-center text-gray-500">加载中...</div>;

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
      <div className="p-6 border-b border-gray-100 flex justify-between items-center">
        <h2 className="text-xl font-bold text-gray-900">
          {type === 'ACTIVITY' ? '活动申请审批 (保卫处)' : '场地申请审批 (体育学院)'}
        </h2>
        <span className="text-sm bg-blue-50 text-blue-700 px-3 py-1 rounded-full">
          待处理: {type === 'ACTIVITY' ? activityApps.length : venueApps.length}
        </span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-gray-600">
          <thead className="bg-gray-50 text-gray-900 font-semibold border-b border-gray-200">
            <tr>
              <th className="px-6 py-4">申请编号</th>
              <th className="px-6 py-4">社团名称</th>
              <th className="px-6 py-4">活动名称</th>
              <th className="px-6 py-4">详情</th>
              {type === 'VENUE' && <th className="px-6 py-4">证明材料</th>}
              <th className="px-6 py-4">申请时间</th>
              <th className="px-6 py-4">状态</th>
              <th className="px-6 py-4 text-right">操作</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {(type === 'ACTIVITY' ? activityApps : venueApps).map((item: any) => (
              <tr key={item.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 font-mono">{item.id}</td>
                <td className="px-6 py-4">{item.clubName}</td>
                <td className="px-6 py-4 font-medium text-gray-900">{item.activityName}</td>
                <td className="px-6 py-4 max-w-xs truncate">
                  <div title={type === 'ACTIVITY' ? item.description : item.applyReason}>
                    {type === 'ACTIVITY' ? item.description : item.applyReason}
                  </div>
                  {type === 'ACTIVITY' && <div className="text-xs text-gray-400 mt-1">{item.timeSlotLabel}</div>}
                  {type === 'VENUE' && <div className="text-xs text-gray-400 mt-1">{item.venueArea}</div>}
                </td>
                {type === 'VENUE' && (
                  <td className="px-6 py-4">
                    <span className="text-blue-600 underline cursor-pointer">查看截图</span>
                  </td>
                )}
                <td className="px-6 py-4">{new Date(item.createdAt).toLocaleDateString()}</td>
                <td className="px-6 py-4"><StatusBadge status={item.status} /></td>
                <td className="px-6 py-4 text-right">
                  {item.status === ApprovalStatus.PENDING && (
                    <div className="flex justify-end gap-2">
                      <button 
                        onClick={() => handleAction(item.id, ApprovalStatus.APPROVED)}
                        className="p-1.5 bg-green-100 text-green-700 rounded hover:bg-green-200"
                        title="通过"
                      >
                        <Check size={16} />
                      </button>
                      <button 
                        onClick={() => handleAction(item.id, ApprovalStatus.REJECTED)}
                        className="p-1.5 bg-red-100 text-red-700 rounded hover:bg-red-200"
                        title="驳回"
                      >
                        <X size={16} />
                      </button>
                    </div>
                  )}
                </td>
              </tr>
            ))}
            {(type === 'ACTIVITY' ? activityApps : venueApps).length === 0 && (
              <tr>
                <td colSpan={8} className="px-6 py-12 text-center text-gray-400">
                  当前没有待审批的申请
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};