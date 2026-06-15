import { DifficultyLevel, TeamStatus, ReportStatus } from '@/types';

export const getDifficultyText = (level: DifficultyLevel): string => {
  const map: Record<DifficultyLevel, string> = {
    easy: '初级',
    medium: '中级',
    hard: '高级',
    extreme: '极限'
  };
  return map[level];
};

export const getDifficultyColor = (level: DifficultyLevel): string => {
  const map: Record<DifficultyLevel, string> = {
    easy: '#52C41A',
    medium: '#FAAD14',
    hard: '#FF7A45',
    extreme: '#F5222D'
  };
  return map[level];
};

export const getTeamStatusText = (status: TeamStatus): string => {
  const map: Record<TeamStatus, string> = {
    recruiting: '招募中',
    reviewing: '审核中',
    confirmed: '已确认',
    ongoing: '进行中',
    completed: '已完成',
    cancelled: '已取消'
  };
  return map[status];
};

export const getTeamStatusColor = (status: TeamStatus): string => {
  const map: Record<TeamStatus, string> = {
    recruiting: '#1677FF',
    reviewing: '#FAAD14',
    confirmed: '#52C41A',
    ongoing: '#2E7D32',
    completed: '#86909C',
    cancelled: '#F53F3F'
  };
  return map[status];
};

export const getReportStatusText = (status: ReportStatus): string => {
  const map: Record<ReportStatus, string> = {
    draft: '草稿',
    submitted: '已提交',
    approved: '已通过',
    rejected: '已驳回'
  };
  return map[status];
};

export const getReportStatusColor = (status: ReportStatus): string => {
  const map: Record<ReportStatus, string> = {
    draft: '#86909C',
    submitted: '#FAAD14',
    approved: '#52C41A',
    rejected: '#F53F3F'
  };
  return map[status];
};

export const formatAltitude = (meters: number): string => {
  if (meters >= 1000) {
    return `${(meters / 1000).toFixed(1)}km`;
  }
  return `${meters}m`;
};

export const formatDistance = (km: number): string => {
  return `${km.toFixed(1)}km`;
};

export const formatPrice = (price: number): string => {
  return `¥${price.toLocaleString()}`;
};

export const getWeatherIcon = (condition: string): string => {
  const map: Record<string, string> = {
    sunny: '☀️',
    cloudy: '☁️',
    rain: '🌧️',
    snow: '❄️',
    storm: '⛈️',
    windy: '💨'
  };
  return map[condition] || '🌤️';
};

export const getWarningLevelText = (level: string): string => {
  const map: Record<string, string> = {
    normal: '正常',
    caution: '注意',
    warning: '警告',
    danger: '危险'
  };
  return map[level] || '正常';
};

export const getWarningLevelColor = (level: string): string => {
  const map: Record<string, string> = {
    normal: '#52C41A',
    caution: '#FAAD14',
    warning: '#FF7A45',
    danger: '#F5222D'
  };
  return map[level] || '#52C41A';
};

export const generateReportNumber = (): string => {
  const date = new Date();
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  const random = Math.floor(Math.random() * 9000 + 1000);
  return `DS${year}${month}${day}${random}`;
};

export const getCertificationText = (level: string): string => {
  const map: Record<string, string> = {
    national: '国家级',
    provincial: '省级',
    local: '地方级'
  };
  return map[level] || level;
};

export const getGuideStatusText = (status: string): string => {
  const map: Record<string, string> = {
    available: '可排班',
    onDuty: '执行任务',
    leave: '休假',
    training: '培训中'
  };
  return map[status] || status;
};

export const getGuideStatusColor = (status: string): string => {
  const map: Record<string, string> = {
    available: '#52C41A',
    onDuty: '#2E7D32',
    leave: '#86909C',
    training: '#1677FF'
  };
  return map[status] || '#86909C';
};

export const getShiftTypeText = (type: string): string => {
  const map: Record<string, string> = {
    fullDay: '全天',
    halfDayAM: '上午',
    halfDayPM: '下午',
    onCall: '待命'
  };
  return map[type] || type;
};

export const getEquipmentCategoryText = (category: string): string => {
  const map: Record<string, string> = {
    personal: '个人装备',
    public: '公共装备',
    emergency: '应急装备'
  };
  return map[category] || category;
};

export const getEquipmentStatusText = (status: string): string => {
  const map: Record<string, string> = {
    ready: '已备齐',
    pending: '待准备',
    repairing: '维修中'
  };
  return map[status] || status;
};

export const getEquipmentStatusColor = (status: string): string => {
  const map: Record<string, string> = {
    ready: '#52C41A',
    pending: '#FAAD14',
    repairing: '#F53F3F'
  };
  return map[status] || '#86909C';
};

export const getImportanceText = (importance: string): string => {
  const map: Record<string, string> = {
    essential: '必备',
    recommended: '建议',
    optional: '可选'
  };
  return map[importance] || importance;
};

export const getImportanceColor = (importance: string): string => {
  const map: Record<string, string> = {
    essential: '#F5222D',
    recommended: '#FAAD14',
    optional: '#52C41A'
  };
  return map[importance] || '#86909C';
};
