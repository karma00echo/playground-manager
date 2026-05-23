import React from 'react';
import { ApprovalStatus } from '../types';

export const StatusBadge: React.FC<{ status: ApprovalStatus }> = ({ status }) => {
  const styles = {
    [ApprovalStatus.PENDING]: 'bg-yellow-100 text-yellow-800 border-yellow-200',
    [ApprovalStatus.APPROVED]: 'bg-green-100 text-green-800 border-green-200',
    [ApprovalStatus.REJECTED]: 'bg-red-100 text-red-800 border-red-200',
  };

  const labels = {
    [ApprovalStatus.PENDING]: '待审批',
    [ApprovalStatus.APPROVED]: '已通过',
    [ApprovalStatus.REJECTED]: '已驳回',
  };

  return (
    <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium border ${styles[status]}`}>
      {labels[status]}
    </span>
  );
};