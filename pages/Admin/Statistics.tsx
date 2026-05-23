import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

export const Statistics: React.FC = () => {
  // Mock Data for visualization
  const activityData = [
    { name: '体育类', count: 12 },
    { name: '文艺类', count: 8 },
    { name: '学术类', count: 5 },
    { name: '其他', count: 3 },
  ];

  const approvalData = [
    { name: '已通过', value: 20 },
    { name: '已驳回', value: 4 },
    { name: '待审批', value: 6 },
  ];

  const COLORS = ['#10B981', '#EF4444', '#F59E0B'];

  return (
    <div className="space-y-8">
      <h2 className="text-2xl font-bold text-gray-900">数据统计中心</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        
        {/* Activity Type Distribution */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <h3 className="text-lg font-semibold mb-6 text-gray-800">活动类型分布</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={activityData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="name" />
                <YAxis allowDecimals={false} />
                <Tooltip />
                <Bar dataKey="count" fill="#3B82F6" radius={[4, 4, 0, 0]} name="活动数量" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Approval Status */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <h3 className="text-lg font-semibold mb-6 text-gray-800">本月审批概况</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={approvalData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {approvalData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Mock Stats Cards */}
        <div className="col-span-1 md:col-span-2 grid grid-cols-4 gap-4">
          <div className="bg-blue-50 p-4 rounded-lg text-center">
             <div className="text-2xl font-bold text-blue-700">35</div>
             <div className="text-sm text-blue-500">本月申请总数</div>
          </div>
          <div className="bg-green-50 p-4 rounded-lg text-center">
             <div className="text-2xl font-bold text-green-700">85%</div>
             <div className="text-sm text-green-500">场地利用率</div>
          </div>
          <div className="bg-purple-50 p-4 rounded-lg text-center">
             <div className="text-2xl font-bold text-purple-700">1,204</div>
             <div className="text-sm text-purple-500">参与学生人次</div>
          </div>
           <div className="bg-orange-50 p-4 rounded-lg text-center">
             <div className="text-2xl font-bold text-orange-700">4.8</div>
             <div className="text-sm text-orange-500">活动满意度</div>
          </div>
        </div>

      </div>
    </div>
  );
};