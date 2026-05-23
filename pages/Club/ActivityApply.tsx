import React, { useState, useEffect } from 'react';
import { User, ActivityType, TimeSlot, ApprovalStatus } from '../../types';
import { mockService } from '../../services/mockService';
import { useNavigate } from 'react-router-dom';

export const ActivityApply: React.FC<{ user: User }> = ({ user }) => {
  const navigate = useNavigate();
  const [slots, setSlots] = useState<TimeSlot[]>([]);
  const [loading, setLoading] = useState(false);
  
  const [formData, setFormData] = useState({
    activityName: '',
    activityType: ActivityType.SPORTS,
    description: '',
    participantsEstimate: 10,
    timeSlotId: '',
  });

  useEffect(() => {
    mockService.getAvailableSlots().then(setSlots);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.timeSlotId) return alert('请选择时间段');
    setLoading(true);
    
    const selectedSlot = slots.find(s => s.id === formData.timeSlotId);

    try {
      await mockService.submitActivity({
        id: `ACT${Date.now()}`,
        clubId: user.id,
        clubName: user.department || '未知社团',
        activityName: formData.activityName,
        activityType: formData.activityType,
        description: formData.description,
        participantsEstimate: formData.participantsEstimate,
        timeSlotId: formData.timeSlotId,
        timeSlotLabel: selectedSlot ? `${selectedSlot.date} ${selectedSlot.startTime}-${selectedSlot.endTime}` : '',
        status: ApprovalStatus.PENDING,
        createdAt: new Date().toISOString()
      });
      alert('活动申请已提交，请等待保卫处审批');
      navigate('/club/my-applications');
    } catch (error) {
      alert('提交失败');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8 max-w-3xl mx-auto">
      <div className="mb-6 border-b border-gray-100 pb-4">
        <h2 className="text-xl font-bold text-gray-900">提交活动申请</h2>
        <p className="text-sm text-gray-500">第1步：申请活动许可（需保卫处审批）</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">社团名称</label>
            <input type="text" disabled value={user.department} className="w-full px-4 py-2 bg-gray-50 border border-gray-300 rounded-lg text-gray-500" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">活动名称</label>
            <input 
              type="text" 
              required
              value={formData.activityName}
              onChange={e => setFormData({...formData, activityName: e.target.value})}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" 
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">活动类型</label>
            <select 
              value={formData.activityType}
              onChange={e => setFormData({...formData, activityType: e.target.value as ActivityType})}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
            >
              {Object.values(ActivityType).map(t => <option key={t} value={t}>{t}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">预计人数</label>
            <input 
              type="number" 
              min="1"
              required
              value={formData.participantsEstimate}
              onChange={e => setFormData({...formData, participantsEstimate: parseInt(e.target.value)})}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" 
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">预约时间段</label>
          <select 
            required
            value={formData.timeSlotId}
            onChange={e => setFormData({...formData, timeSlotId: e.target.value})}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
          >
            <option value="">-- 请选择时间 --</option>
            {slots.map(s => (
              <option key={s.id} value={s.id}>
                {s.date} {s.startTime} - {s.endTime}
              </option>
            ))}
          </select>
          {slots.length === 0 && <p className="text-xs text-red-500 mt-1">当前没有可预约的时间段</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">活动内容描述</label>
          <textarea 
            required
            rows={4}
            value={formData.description}
            onChange={e => setFormData({...formData, description: e.target.value})}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
            placeholder="请详细描述活动流程..."
          />
        </div>

        <div className="flex justify-end gap-4">
          <button 
            type="button" 
            onClick={() => navigate('/')}
            className="px-6 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
          >
            取消
          </button>
          <button 
            type="submit" 
            disabled={loading}
            className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50"
          >
            提交申请
          </button>
        </div>
      </form>
    </div>
  );
};