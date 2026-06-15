import React, { useMemo } from 'react';
import { View, Text, ScrollView } from '@tarojs/components';
import Taro from '@tarojs/taro';
import styles from './index.module.scss';
import { useAppStore } from '@/store/useAppStore';
import StatusTag from '@/components/StatusTag';
import StatCard from '@/components/StatCard';
import { getReportStatusText, getReportStatusColor, getWarningLevelText, getWarningLevelColor, getWeatherIcon } from '@/utils';

const ReportsPage: React.FC = () => {
  const { reports, weatherAlerts } = useAppStore();

  const stats = useMemo(() => {
    const totalReports = reports.length;
    const approvedCount = reports.filter(r => r.status === 'approved').length;
    const pendingCount = reports.filter(r => r.status === 'submitted' || r.status === 'draft').length;
    return { totalReports, approvedCount, pendingCount };
  }, [reports]);

  const activeWeatherAlerts = useMemo(() => {
    return weatherAlerts.filter(a => a.warningLevel !== 'normal').slice(0, 3);
  }, [weatherAlerts]);

  const handleCreateReport = () => {
    console.log('[Reports] Create new report');
    Taro.showToast({ title: '新建报备开发中', icon: 'none' });
  };

  const handleReportClick = (reportId: string) => {
    console.log('[Reports] View report:', reportId);
    Taro.showToast({ title: '报备详情开发中', icon: 'none' });
  };

  const handleCallContact = (phone: string, name: string, e) => {
    e.stopPropagation?.();
    console.log('[Reports] Call contact:', name, phone);
    Taro.makePhoneCall({ phoneNumber: phone.replace(/\D/g, '') }).catch(err => {
      console.error('[Reports] Call failed:', err);
    });
  };

  return (
    <View className={styles.container}>
      <View className={styles.header}>
        <Text className={styles.headerTitle}>📋 行程报备中心</Text>
        <Text className={styles.headerSubtitle}>向当地管理部门报备行程，确保进山合规与安全</Text>
      </View>

      <View className={styles.statsRow}>
        <StatCard icon="📝" label="报备总数" value={stats.totalReports} color="#2196F3" />
        <StatCard icon="✅" label="已通过" value={stats.approvedCount} color="#52C41A" />
        <StatCard icon="⏳" label="待处理" value={stats.pendingCount} color="#FAAD14" />
      </View>

      <View className={styles.content}>
        {activeWeatherAlerts.length > 0 && (
          <View>
            {activeWeatherAlerts.map(alert => (
              <View key={alert.id} className={styles.weatherAlert}>
                <Text className={styles.alertIcon}>{getWeatherIcon(alert.condition)}</Text>
                <View className={styles.alertContent}>
                  <Text className={styles.alertTitle}>
                    {alert.region} · {getWarningLevelText(alert.warningLevel)}预警
                  </Text>
                  <Text className={styles.alertDesc}>{alert.advice}</Text>
                </View>
                <StatusTag
                  text={getWarningLevelText(alert.warningLevel)}
                  color={getWarningLevelColor(alert.warningLevel)}
                  size="sm"
                />
              </View>
            ))}
          </View>
        )}

        {reports.length > 0 ? (
          <ScrollView scrollY enhanced showScrollbar={false}>
            {reports.map(report => (
              <View
                key={report.id}
                className={styles.reportCard}
                onClick={() => handleReportClick(report.id)}
              >
                <View className={styles.cardHeader}>
                  <View className={styles.cardTitleGroup}>
                    <Text className={styles.reportNumber}>报备编号：{report.reportNumber}</Text>
                    <Text className={styles.teamName}>{report.teamName}</Text>
                  </View>
                  <StatusTag
                    text={getReportStatusText(report.status)}
                    color={getReportStatusColor(report.status)}
                    size="sm"
                  />
                </View>

                <View className={styles.routeInfo}>
                  <Text className={styles.routeLabel}>登山路线：</Text>
                  <Text className={styles.routeName}>{report.routeName}</Text>
                </View>

                <View className={styles.infoGrid}>
                  <View className={styles.infoRow}>
                    <Text className={styles.infoIcon}>📅</Text>
                    <Text className={styles.infoLabel}>行程：</Text>
                    <Text className={styles.infoValue}>{report.startDate} ~ {report.endDate}</Text>
                  </View>
                  <View className={styles.infoRow}>
                    <Text className={styles.infoIcon}>👥</Text>
                    <Text className={styles.infoLabel}>人数：</Text>
                    <Text className={styles.infoValue}>{report.memberCount}人</Text>
                  </View>
                  <View className={styles.infoRow}>
                    <Text className={styles.infoIcon}>🧭</Text>
                    <Text className={styles.infoLabel}>向导：</Text>
                    <Text className={styles.infoValue}>{report.guideName}</Text>
                  </View>
                  <View className={styles.infoRow}>
                    <Text className={styles.infoIcon}>📤</Text>
                    <Text className={styles.infoLabel}>提交：</Text>
                    <Text className={styles.infoValue}>{report.submitDate}</Text>
                  </View>
                </View>

                <View className={styles.cardFooter}>
                  <View className={styles.authorityInfo}>
                    <Text className={styles.authorityLabel}>报备部门</Text>
                    <Text className={styles.authorityName}>
                      {report.localAuthority} · {report.contactPerson}
                    </Text>
                  </View>
                  <View
                    className={styles.actionBtn}
                    onClick={(e) => handleCallContact(report.contactPhone, report.contactPerson, e)}
                  >
                    📞 联系
                  </View>
                </View>
              </View>
            ))}
          </ScrollView>
        ) : (
          <View className={styles.emptyState}>
            <Text className={styles.emptyIcon}>📋</Text>
            <Text className={styles.emptyTitle}>暂无行程报备</Text>
            <Text className={styles.emptyText}>点击右下角按钮创建新的行程报备</Text>
          </View>
        )}
      </View>

      <View className={styles.createFab} onClick={handleCreateReport}>
        <Text className={styles.fabIcon}>+</Text>
      </View>
    </View>
  );
};

export default ReportsPage;
