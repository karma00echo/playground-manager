import React, { useState, useEffect } from 'react';
import { User } from '../../types';
import { mockService } from '../../services/mockService';
import { StatusBadge } from '../../components/StatusBadge';

export const MyApplications: React.FC<{ user: User }> = ({ user }) => {
  const [activities, setActivities] = useState<any[]>([]);
  const [venueApps, setVenueApps] = useState<any[]>([]);

  useEffect(() => {
    mockService.getActivities(user).then(setActivities);
    mockService.getVenueApps(user).then(setVenueApps);
  }, [user]);

  return (
    <div className="space-y-8">
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-100 bg-gray-50">
          <h3 className="font-bold text-gray-800">活动申请记录 (审批方: 保卫处)</h3>
        </div>
        <table className="w-full text-sm text-left text-gray-600">
          <thead className="bg-white border-b border-gray-100">
            <tr>
              <th className="px-6 py-3">活动名称</th>
              <th className="px-6 py-3">时间段</th>
              <th className="px-6 py-3">提交时间</th>
              <th className="px-6 py-3">状态</th>
              <th className="px-6 py-3">备注</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {activities.map(a => (
              <tr key={a.id}>
                <td className="px-6 py-4 font-medium text-gray-900">{a.activityName}</td>
                <td className="px-6 py-4">{a.timeSlotLabel}</td>
                <td className="px-6 py-4">{new Date(a.createdAt).toLocaleDateString()}</td>
                <td className="px-6 py-4"><StatusBadge status={a.status} /></td>
                <td className="px-6 py-4 text-red-500">{a.rejectReason}</td>
              </tr>
            ))}
            {activities.length === 0 && <tr><td colSpan={5} className="text-center py-4">无记录</td></tr>}
          </tbody>
        </table>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-100 bg-gray-50">
          <h3 className="font-bold text-gray-800">场地申请记录 (审批方: 体育学院)</h3>
        </div>
        <table className="w-full text-sm text-left text-gray-600">
          <thead className="bg-white border-b border-gray-100">
            <tr>
              <th className="px-6 py-3">关联活动</th>
              <th className="px-6 py-3">申请场地</th>
              <th className="px-6 py-3">提交时间</th>
              <th className="px-6 py-3">状态</th>
              <th className="px-6 py-3">备注</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {venueApps.map(v => (
              <tr key={v.id}>
                <td className="px-6 py-4 font-medium text-gray-900">{v.activityName}</td>
                <td className="px-6 py-4">{v.venueArea}</td>
                <td className="px-6 py-4">{new Date(v.createdAt).toLocaleDateString()}</td>
                <td className="px-6 py-4"><StatusBadge status={v.status} /></td>
                <td className="px-6 py-4 text-red-500">{v.rejectReason}</td>
              </tr>
            ))}
            {venueApps.length === 0 && <tr><td colSpan={5} className="text-center py-4">无记录</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  );
};