import React, { useState, useEffect } from 'react';
import { User, ActivityApplication, ApprovalStatus } from '../../types';
import { mockService } from '../../services/mockService';
import { useNavigate } from 'react-router-dom';

export const VenueApply: React.FC<{ user: User }> = ({ user }) => {
  const navigate = useNavigate();
  const [approvedActivities, setApprovedActivities] = useState<ActivityApplication[]>([]);
  const [loading, setLoading] = useState(false);
  const [selectedActivityId, setSelectedActivityId] = useState('');
  
  const [formData, setFormData] = useState({
    venueArea: '副操场中心区域',
    applyReason: '',
    proofImage: null as File | null
  });

  useEffect(() => {
    // Logic: Fetch activities that are APPROVED but don't have a Venue Application yet (simplified for demo)
    mockService.getActivities(user).then(activities => {
      // In a real app we'd filter out ones that already have venue apps
      setApprovedActivities(activities.filter(a => a.status === ApprovalStatus.APPROVED));
    });
  }, [user]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedActivityId) return alert('请选择关联的活动');
    if (!formData.proofImage) return alert('请上传活动审批截图');

    setLoading(true);
    const activity = approvedActivities.find(a => a.id === selectedActivityId);

    try {
      await mockService.submitVenueApp({
        id: `VEN${Date.now()}`,
        activityAppId: selectedActivityId,
        clubName: user.department || '未知',
        activityName: activity?.activityName || '',
        venueArea: formData.venueArea,
        applyReason: formData.applyReason,
        status: ApprovalStatus.PENDING,
        createdAt: new Date().toISOString(),
        proofImageUrl: 'mock-url-to-image.png' // Mock upload
      });
      alert('场地申请已提交，请等待体育学院审批');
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
        <h2 className="text-xl font-bold text-gray-900">提交场地申请</h2>
        <p className="text-sm text-gray-500">第2步：基于已通过的活动申请场地（需体育学院审批）</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">选择已通过的活动</label>
          <select 
            required
            value={selectedActivityId}
            onChange={e => setSelectedActivityId(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
          >
            <option value="">-- 请选择活动 --</option>
            {approvedActivities.map(a => (
              <option key={a.id} value={a.id}>
                {a.activityName} ({a.timeSlotLabel})
              </option>
            ))}
          </select>
          {approvedActivities.length === 0 && (
            <p className="text-sm text-yellow-600 mt-2 bg-yellow-50 p-2 rounded">
              暂无已通过审批的活动。请先进行活动申请并等待保卫处通过。
            </p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">申请场地</label>
          <input 
            type="text" 
            value={formData.venueArea}
            readOnly
            className="w-full px-4 py-2 bg-gray-50 border border-gray-300 rounded-lg text-gray-500" 
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">场地申请理由</label>
          <textarea 
            required
            rows={3}
            value={formData.applyReason}
            onChange={e => setFormData({...formData, applyReason: e.target.value})}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
            placeholder="说明使用该场地的必要性..."
          />
        </div>

        <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
          <label className="block text-sm font-medium text-gray-700 mb-2">上传活动审批通过截图</label>
          <input 
            type="file" 
            accept="image/*"
            required
            onChange={e => setFormData({...formData, proofImage: e.target.files ? e.target.files[0] : null})}
            className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
          />
          <p className="text-xs text-gray-400 mt-2">支持 JPG, PNG 格式</p>
        </div>

        <div className="flex justify-end gap-4 pt-4">
           <button 
            type="button" 
            onClick={() => navigate('/')}
            className="px-6 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
          >
            取消
          </button>
          <button 
            type="submit" 
            disabled={loading || !selectedActivityId}
            className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50"
          >
            提交场地申请
          </button>
        </div>
      </form>
    </div>
  );
};