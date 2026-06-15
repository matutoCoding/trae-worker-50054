import React, { useState, useMemo } from 'react';
import { View, Text, ScrollView } from '@tarojs/components';
import Taro from '@tarojs/taro';
import styles from './index.module.scss';
import { useAppStore } from '@/store/useAppStore';
import { WeatherAlert, CampCheckIn, ExpeditionLog } from '@/types';
import { getWeatherIcon } from '@/utils';
import classnames from 'classnames';

type TabKey = 'alert' | 'checkin' | 'log';

const RecordsPage: React.FC = () => {
  const { weatherAlerts, campCheckIns, expeditionLogs } = useAppStore();
  const [activeTab, setActiveTab] = useState<TabKey>('alert');
  const [checkedCamps, setCheckedCamps] = useState<Set<string>>(new Set(['c1', 'c2']));

  const severeCount = useMemo(() =>
    weatherAlerts.filter(w => w.level === 'severe').length,
  [weatherAlerts]);

  const warningCount = useMemo(() =>
    weatherAlerts.filter(w => w.level === 'warning').length,
  [weatherAlerts]);

  const infoCount = weatherAlerts.length - severeCount - warningCount;

  const handleTabClick = (key: TabKey) => {
    console.log('[Records] Tab:', key);
    setActiveTab(key);
  };

  const handleCampCheck = (campId: string) => {
    if (checkedCamps.has(campId)) {
      Taro.showToast({ title: '该营地已打卡', icon: 'none' });
      return;
    }
    Taro.showModal({
      title: '营地打卡确认',
      content: '确认在当前营地完成打卡？打卡后将记录您的位置和时间',
      confirmText: '确认打卡',
      success: (res) => {
        if (res.confirm) {
          setCheckedCamps(prev => new Set([...prev, campId]));
          Taro.showToast({ title: '打卡成功！', icon: 'success' });
          console.log('[Records] Camp check-in:', campId);
        }
      }
    });
  };

  const handleAlertClick = (alert: WeatherAlert) => {
    console.log('[Records] Alert clicked:', alert.id);
    Taro.showModal({
      title: alert.title,
      content: `${alert.description}\n\n发布时间：${alert.issuedAt}\n有效时间：${alert.validUntil}\n建议措施：${alert.suggestion}`,
      showCancel: false,
      confirmText: '知道了'
    });
  };

  const handleLogClick = (log: ExpeditionLog) => {
    console.log('[Records] Log clicked:', log.id);
    Taro.showModal({
      title: log.teamName,
      content: `向导：${log.guideName}\n队员：${log.memberCount}人\n天数：${log.totalDays}天\n打卡点：${log.checkInCount}个\n\n探险日志已归档，可导出PDF报告`,
      confirmText: '查看详情',
      cancelText: '关闭',
      success: (res) => {
        if (res.confirm) {
          Taro.showToast({ title: '日志详情开发中', icon: 'none' });
        }
      }
    });
  };

  const getAlertIconClass = (level: WeatherAlert['level']) => {
    const map: Record<string, string> = {
      severe: styles.severe,
      warning: styles.warning,
      info: styles.info
    };
    return map[level] || '';
  };

  const getAlertLevelClass = (level: WeatherAlert['level']) => {
    const map: Record<string, string> = {
      severe: styles.severe,
      warning: styles.warning,
      info: styles.info
    };
    return map[level] || '';
  };

  const getAlertLevelText = (level: WeatherAlert['level']) => {
    const map: Record<string, string> = {
      severe: '红色预警',
      warning: '黄色预警',
      info: '蓝色通知'
    };
    return map[level] || level;
  };

  return (
    <View className={styles.container}>
      <View className={styles.header}>
        <Text className={styles.headerTitle}>📔 行程记录中心</Text>
        <Text className={styles.headerSubtitle}>营地打卡 · 天气预警 · 探险日志归档</Text>
      </View>

      <View className={styles.tabs}>
        <View
          className={classnames(styles.tabItem, { [styles.active]: activeTab === 'alert' })}
          onClick={() => handleTabClick('alert')}
        >
          <Text className={styles.tabNum}>{weatherAlerts.length}</Text>
          <Text className={styles.tabLabel}>天气预警</Text>
        </View>
        <View
          className={classnames(styles.tabItem, { [styles.active]: activeTab === 'checkin' })}
          onClick={() => handleTabClick('checkin')}
        >
          <Text className={styles.tabNum}>{campCheckIns.length}</Text>
          <Text className={styles.tabLabel}>营地打卡</Text>
        </View>
        <View
          className={classnames(styles.tabItem, { [styles.active]: activeTab === 'log' })}
          onClick={() => handleTabClick('log')}
        >
          <Text className={styles.tabNum}>{expeditionLogs.length}</Text>
          <Text className={styles.tabLabel}>探险日志</Text>
        </View>
      </View>

      <ScrollView className={styles.content} scrollY enhanced showScrollbar={false}>
        {activeTab === 'alert' && (
          <View className={styles.alertSection}>
            {weatherAlerts.length > 0 ? (
              weatherAlerts.map(alert => (
                <View
                  key={alert.id}
                  className={styles.alertCard}
                  onClick={() => handleAlertClick(alert)}
                >
                  <View className={classnames(styles.alertIcon, getAlertIconClass(alert.level))}>
                    <Text>{alert.type === 'storm' ? '⛈️' :
                      alert.type === 'wind' ? '💨' :
                        alert.type === 'snow' ? '❄️' :
                          alert.type === 'temperature' ? '🌡️' : '📢'}</Text>
                  </View>
                  <View className={styles.alertContent}>
                    <Text className={styles.alertTitle}>
                      {alert.title}
                      <Text className={classnames(styles.alertLevel, getAlertLevelClass(alert.level))}>
                        {getAlertLevelText(alert.level)}
                      </Text>
                    </Text>
                    <Text className={styles.alertDesc}>{alert.description}</Text>
                    <View className={styles.alertMeta}>
                      <Text>📅 {alert.issuedAt}</Text>
                      <Text>📍 {alert.affectedArea}</Text>
                    </View>
                  </View>
                </View>
              ))
            ) : (
              <View style={{ padding: 80, textAlign: 'center' }}>
                <Text style={{ fontSize: 80 }}>☀️</Text>
                <Text style={{ fontSize: 26, color: '#86909C', marginTop: 16 }}>
                  当前无天气预警
                </Text>
              </View>
            )}
          </View>
        )}

        {activeTab === 'checkin' && (
          <View>
            <View className={styles.checkInSection}>
              <View className={styles.sectionHeader}>
                <View className={styles.sectionIcon}>📍</View>
                <Text className={styles.sectionTitle}>四姑娘山大峰 · 行程打卡</Text>
                <Text className={styles.sectionLink}>
                  {checkedCamps.size}/{campCheckIns.length}已打卡
                </Text>
              </View>

              <View className={styles.timeline}>
                {campCheckIns.map(camp => {
                  const isChecked = checkedCamps.has(camp.id);
                  return (
                    <View key={camp.id} className={styles.timelineItem}>
                      <View className={styles.timelineDot}>
                        {isChecked && <Text style={{ fontSize: 20, color: '#2E7D32', fontWeight: 700 }}>✓</Text>}
                      </View>
                      <View className={styles.timelineCard}>
                        <View className={styles.campHeader}>
                          <Text className={styles.campName}>{camp.campName}</Text>
                          <Text className={styles.campDayTag}>Day {camp.dayOrder}</Text>
                        </View>
                        <View className={styles.campMeta}>
                          <Text className={styles.metaItem}>🏔️ {camp.altitude}</Text>
                          <Text className={styles.metaItem}>📍 {camp.location}</Text>
                          <Text className={styles.metaItem}>⏰ {camp.plannedTime}</Text>
                        </View>
                        <View className={styles.weatherBox}>
                          <View className={styles.weatherLeft}>
                            <Text className={styles.weatherEmoji}>{getWeatherIcon(camp.weatherType)}</Text>
                            <Text className={styles.weatherInfo}>
                              {camp.weatherDesc}
                              {'\n'}风力：{camp.windLevel}
                            </Text>
                          </View>
                          <Text className={styles.weatherTemp}>{camp.temperature}</Text>
                        </View>
                        <View
                          className={classnames(styles.campCheckBtn, {
                            [styles.checked]: isChecked
                          })}
                          onClick={() => handleCampCheck(camp.id)}
                        >
                          <Text>{isChecked ? '✓ 已打卡 · ' : '📍 立即打卡 · '}</Text>
                          <Text>{camp.actualTime || '点击打卡'}</Text>
                        </View>
                      </View>
                    </View>
                  );
                })}
              </View>
            </View>
          </View>
        )}

        {activeTab === 'log' && (
          <View className={styles.logSection}>
            <View className={styles.sectionHeader}>
              <View className={styles.sectionIcon} style={{ background: 'linear-gradient(135deg, #722ED1 0%, #9254DE 100%)' }}>📚</View>
              <Text className={styles.sectionTitle}>探险日志归档</Text>
              <Text className={styles.sectionLink}>全部</Text>
            </View>

            {expeditionLogs.map(log => (
              <View
                key={log.id}
                className={styles.logCard}
                onClick={() => handleLogClick(log)}
              >
                <View className={styles.logHeader}>
                  <View className={styles.logAvatar}>
                    {log.guideName.charAt(0)}
                  </View>
                  <View className={styles.logInfo}>
                    <Text className={styles.logTitle}>{log.teamName}</Text>
                    <Text className={styles.logMeta}>
                      {log.routeName} · {log.startDate} - {log.endDate}
                    </Text>
                  </View>
                  <Text className={styles.logStatus}>已归档</Text>
                </View>
                <Text className={styles.logContent}>{log.summary}</Text>
                <View className={styles.logStats}>
                  <View className={styles.logStatItem}>
                    <Text className={styles.statNum}>{log.totalDays}</Text>
                    <Text className={styles.statLabel}>天数</Text>
                  </View>
                  <View className={styles.logStatItem}>
                    <Text className={styles.statNum}>{log.memberCount}</Text>
                    <Text className={styles.statLabel}>队员</Text>
                  </View>
                  <View className={styles.logStatItem}>
                    <Text className={styles.statNum}>{log.checkInCount}</Text>
                    <Text className={styles.statLabel}>打卡</Text>
                  </View>
                  <View className={styles.logStatItem}>
                    <Text className={styles.statNum}>{log.maxAltitude}</Text>
                    <Text className={styles.statLabel}>最高海拔</Text>
                  </View>
                </View>
              </View>
            ))}
          </View>
        )}

        <View style={{ height: 40 }}></View>
      </ScrollView>
    </View>
  );
};

export default RecordsPage;
