import React, { useState, useMemo } from 'react';
import { View, Text, ScrollView } from '@tarojs/components';
import Taro from '@tarojs/taro';
import styles from './index.module.scss';
import { useAppStore } from '@/store/useAppStore';
import { WeatherAlert, CampCheckIn, ExpeditionLog } from '@/types';
import { getWeatherIcon, getWarningLevelText, getWarningLevelColor } from '@/utils';
import classnames from 'classnames';

type TabKey = 'alert' | 'checkin' | 'log';

const alertLevelMapping = (warningLevel: string) => {
  switch (warningLevel) {
    case 'danger': return { iconClass: styles.severe, levelClass: styles.severe, text: '红色预警' };
    case 'warning': return { iconClass: styles.warning, levelClass: styles.warning, text: '橙色预警' };
    case 'caution': return { iconClass: styles.warning, levelClass: styles.info, text: '黄色注意' };
    case 'normal': return { iconClass: styles.info, levelClass: styles.info, text: '蓝色通知' };
    default: return { iconClass: styles.info, levelClass: styles.info, text: '通知' };
  }
};

const RecordsPage: React.FC = () => {
  const { weatherAlerts, campCheckIns, expeditionLogs } = useAppStore();
  const [activeTab, setActiveTab] = useState<TabKey>('alert');

  const checkedCampsInit = useMemo(() => {
    const initial = new Set<string>();
    if (campCheckIns.length > 0) {
      initial.add(campCheckIns[0].id);
      if (campCheckIns.length > 1) initial.add(campCheckIns[1].id);
    }
    return initial;
  }, [campCheckIns.length ? 'init' : 'empty']);

  const [checkedCamps, setCheckedCamps] = useState<Set<string>>(checkedCampsInit);

  const dangerCount = useMemo(() =>
    weatherAlerts.filter(w => w.warningLevel === 'danger').length,
  [weatherAlerts]);

  const warningCount = useMemo(() =>
    weatherAlerts.filter(w => w.warningLevel === 'warning').length,
  [weatherAlerts]);

  const cautionCount = useMemo(() =>
    weatherAlerts.filter(w => w.warningLevel === 'caution').length,
  [weatherAlerts]);

  const infoCount = weatherAlerts.length - dangerCount - warningCount - cautionCount;

  const handleTabClick = (key: TabKey) => {
    try {
      console.log('[Records] Tab:', key);
      setActiveTab(key);
    } catch (e) {
      console.error('[Records] Tab click error:', e);
    }
  };

  const handleCampCheck = (campId: string) => {
    try {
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
    } catch (e) {
      console.error('[Records] Camp check error:', e);
    }
  };

  const handleAlertClick = (alert: WeatherAlert) => {
    try {
      console.log('[Records] Alert clicked:', alert.id);

      const title = generateAlertTitle(alert);
      const levelText = getWarningLevelText(alert.warningLevel);
      const levelColor = getWarningLevelColor(alert.warningLevel);

      let content = `【预警级别】${levelText}\n\n`;
      content += `【发布时间】${alert.date || '未知'}\n`;
      content += `【影响区域】${alert.region || '未知区域'}\n`;
      content += `【影响海拔】${alert.altitude || 0}m 以上\n\n`;
      content += `【天气状况】${getWeatherConditionText(alert.condition)} · 气温 ${alert.temperatureMin || '-'}°C ~ ${alert.temperatureMax || '-'}°C\n`;
      if (alert.windSpeed) content += `【风力风速】${alert.windSpeed} km/h\n`;
      if (alert.humidity) content += `【相对湿度】${alert.humidity}%\n`;
      if (alert.visibility) content += `【能见度】${alert.visibility} km\n\n`;
      content += `【处置建议】${alert.advice || '请关注天气变化'}`;

      Taro.showModal({
        title,
        content,
        showCancel: false,
        confirmText: '知道了',
        confirmColor: levelColor
      });
    } catch (e) {
      console.error('[Records] Alert click error:', e);
      Taro.showToast({ title: '打开预警详情失败', icon: 'none' });
    }
  };

  const handleLogClick = (log: ExpeditionLog) => {
    try {
      console.log('[Records] Log clicked:', log.id);
      const totalDays = calculateDays(log.startDate, log.endDate);
      const maxAlt = Math.max(...(log.dailyLogs || []).map(d => d.altitude || 0), 0);

      const highlightsText = (log.highlights || []).slice(0, 3).map((s, i) => `· ${s}`).join('\n');
      const challengesText = (log.challenges || []).slice(0, 2).map((s, i) => `· ${s}`).join('\n');
      const successText = log.success ? '✅ 登顶成功' : '⚠️ 未登顶';

      let content = `${successText}\n\n`;
      content += `向导：${log.guideName || '未知'}\n`;
      content += `队员：${log.memberCount || 0}人\n`;
      content += `天数：${totalDays}天\n`;
      content += `最高海拔：${maxAlt > 0 ? maxAlt + 'm' : '未记录'}\n\n`;
      content += `【行程概述】\n${log.summary || '无'}\n\n`;
      if (highlightsText) content += `【活动亮点】\n${highlightsText}\n\n`;

      Taro.showModal({
        title: log.teamName || '探险日志',
        content,
        confirmText: '查看完整日志',
        cancelText: '关闭',
        success: (res) => {
          if (res.confirm) {
            if (log.dailyLogs && log.dailyLogs.length > 0) {
              const dailyText = log.dailyLogs.map(d =>
                `第${d.day}天 (${d.date || ''}) - ${d.campName || ''} ${d.altitude || 0}m\n天气：${d.weather || ''}\n活动：${d.activities || ''}\n状态：${d.healthStatus || ''}${d.notes ? '\n备注：' + d.notes : ''}`
              ).join('\n\n');
              Taro.showModal({
                title: `完整日志 - ${log.teamName || ''}`,
                content: dailyText,
                confirmText: '关闭',
                showCancel: false
              });
            } else {
              Taro.showToast({ title: '日志详情开发中', icon: 'none' });
            }
          }
        }
      });
    } catch (e) {
      console.error('[Records] Log click error:', e);
    }
  };

  const generateAlertTitle = (alert: WeatherAlert): string => {
    const conditionText = getWeatherConditionText(alert.condition);
    const levelText = getWarningLevelText(alert.warningLevel);
    return `${levelText}·${alert.region || ''}${conditionText}`;
  };

  const getWeatherConditionText = (condition: string): string => {
    const map: Record<string, string> = {
      sunny: '晴天',
      cloudy: '阴天',
      rain: '降雨',
      snow: '降雪',
      storm: '暴风雪',
      windy: '大风'
    };
    return map[condition] || '天气变化';
  };

  const calculateDays = (startDate: string, endDate: string): number => {
    try {
      if (!startDate || !endDate) return 0;
      const s = new Date(startDate).getTime();
      const e = new Date(endDate).getTime();
      if (isNaN(s) || isNaN(e)) return 0;
      return Math.max(1, Math.round((e - s) / (1000 * 60 * 60 * 24)) + 1);
    } catch {
      return 0;
    }
  };

  const getWeatherEmojiFromString = (weatherStr: string): string => {
    if (!weatherStr) return '🌤️';
    const s = weatherStr;
    if (s.includes('晴')) return '☀️';
    if (s.includes('雪')) return '❄️';
    if (s.includes('雨')) return '🌧️';
    if (s.includes('云') || s.includes('阴')) return '☁️';
    if (s.includes('风')) return '💨';
    if (s.includes('雾')) return '🌫️';
    return '🌤️';
  };

  const buildCampDayOrder = useMemo(() => {
    const map = new Map<string, number>();
    const teamMap = new Map<string, number>();
    campCheckIns.forEach((camp) => {
      const key = camp.teamId || 'default';
      const counter = teamMap.get(key) || 0;
      teamMap.set(key, counter + 1);
      map.set(camp.id, counter + 1);
    });
    return map;
  }, [campCheckIns]);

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
              weatherAlerts.map(alert => {
                const levelInfo = alertLevelMapping(alert.warningLevel);
                const alertTitle = generateAlertTitle(alert);
                const weatherEmoji = getWeatherIcon(alert.condition);

                return (
                  <View
                    key={alert.id}
                    className={styles.alertCard}
                    onClick={() => handleAlertClick(alert)}
                  >
                    <View className={classnames(styles.alertIcon, levelInfo.iconClass)}>
                      <Text>{weatherEmoji}</Text>
                    </View>
                    <View className={styles.alertContent}>
                      <Text className={styles.alertTitle}>
                        {alertTitle}
                        <Text className={classnames(styles.alertLevel, levelInfo.levelClass)}>
                          {levelInfo.text}
                        </Text>
                      </Text>
                      <Text className={styles.alertDesc}>{alert.advice || '请关注天气变化'}</Text>
                      <View className={styles.alertMeta}>
                        <Text>📅 发布：{alert.date || '未知日期'}</Text>
                        <Text>📍 区域：{alert.region || '未知'}</Text>
                        <Text>🌡️ {alert.temperatureMin || '-'}-{alert.temperatureMax || '-'}°C</Text>
                      </View>
                    </View>
                  </View>
                );
              })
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
                <Text className={styles.sectionTitle}>营地打卡记录</Text>
                <Text className={styles.sectionLink}>
                  {checkedCamps.size}/{campCheckIns.length}已打卡
                </Text>
              </View>

              <View className={styles.timeline}>
                {campCheckIns.map(camp => {
                  const isChecked = checkedCamps.has(camp.id);
                  const dayOrder = buildCampDayOrder.get(camp.id) || 1;
                  const safeCampName = camp.campName || '未知营地';
                  const safeTeamName = camp.teamName || '某登山队';
                  const safeAltitude = camp.altitude || 0;
                  const safeWeather = camp.weather || '天气正常';
                  const safeCheckInTime = camp.checkInTime || '未打卡';
                  const safeMemberCount = camp.memberCount || 0;
                  const safeHealth = camp.healthReport || '全员正常';
                  const safeProgress = camp.progress || '';
                  const safeNext = camp.nextDestination || '';

                  return (
                    <View key={camp.id} className={styles.timelineItem}>
                      <View className={styles.timelineDot}>
                        {isChecked && <Text style={{ fontSize: 20, color: '#2E7D32', fontWeight: 700 }}>✓</Text>}
                      </View>
                      <View className={styles.timelineCard}>
                        <View className={styles.campHeader}>
                          <Text className={styles.campName}>{safeCampName}</Text>
                          <Text className={styles.campDayTag}>Day {dayOrder}</Text>
                        </View>
                        <View className={styles.campMeta}>
                          <Text className={styles.metaItem}>🏔️ 海拔 {safeAltitude}m</Text>
                          <Text className={styles.metaItem}>� 队员 {safeMemberCount}人</Text>
                          <Text className={styles.metaItem}>⏰ {safeCheckInTime}</Text>
                        </View>
                        <View style={{ marginBottom: 16 }}>
                          <Text style={{ fontSize: 22, color: '#4E5969', lineHeight: 1.6 }}>
                            📍 所属团队：{safeTeamName}
                          </Text>
                          {safeProgress && (
                            <Text style={{ fontSize: 22, color: '#4E5969', lineHeight: 1.6, marginTop: 6, display: 'block' }}>
                              🚶 {safeProgress}
                            </Text>
                          )}
                          {safeNext && (
                            <Text style={{ fontSize: 22, color: '#1677FF', lineHeight: 1.6, marginTop: 6, display: 'block' }}>
                              ➡️ 下一目的地：{safeNext}
                            </Text>
                          )}
                        </View>
                        <View className={styles.weatherBox}>
                          <View className={styles.weatherLeft}>
                            <Text className={styles.weatherEmoji}>{getWeatherEmojiFromString(safeWeather)}</Text>
                            <Text className={styles.weatherInfo}>
                              {safeWeather}
                            </Text>
                          </View>
                          <Text className={styles.weatherTemp}>天气良好</Text>
                        </View>
                        <View style={{ marginTop: 12, padding: 12, background: '#F7F8FA', borderRadius: 8 }}>
                          <Text style={{ fontSize: 22, color: '#86909C' }}>💚 健康报告：</Text>
                          <Text style={{ fontSize: 22, color: '#4E5969', marginTop: 4, display: 'block', lineHeight: 1.5 }}>
                            {safeHealth}
                          </Text>
                          {camp.guideNotes && (
                            <Text style={{ fontSize: 22, color: '#FF7A45', marginTop: 8, display: 'block', lineHeight: 1.5 }}>
                              📝 向导备注：{camp.guideNotes}
                            </Text>
                          )}
                        </View>
                        <View
                          className={classnames(styles.campCheckBtn, {
                            [styles.checked]: isChecked
                          })}
                          onClick={() => handleCampCheck(camp.id)}
                        >
                          <Text>{isChecked ? '✓ 已打卡 · ' : '📍 立即打卡 · '}</Text>
                          <Text>{isChecked ? safeCheckInTime : '点击确认打卡'}</Text>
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

            {expeditionLogs.map(log => {
              const totalDays = calculateDays(log.startDate, log.endDate);
              const maxAlt = Math.max(...(log.dailyLogs || []).map(d => d.altitude || 0), 0);
              const checkInCount = log.dailyLogs ? log.dailyLogs.length : 0;
              const safeGuideName = log.guideName || '未知向导';

              return (
                <View
                  key={log.id}
                  className={styles.logCard}
                  onClick={() => handleLogClick(log)}
                >
                  <View className={styles.logHeader}>
                    <View className={styles.logAvatar}>
                      {safeGuideName.charAt(0)}
                    </View>
                    <View className={styles.logInfo}>
                      <Text className={styles.logTitle}>{log.teamName || '未命名团队'}</Text>
                      <Text className={styles.logMeta}>
                        {log.routeName || '未知线路'} · {log.startDate || ''} - {log.endDate || ''}
                      </Text>
                    </View>
                    <Text className={classnames(styles.logStatus, log.success ? styles.statusSuccess : styles.statusFail)}>
                      {log.success ? '✓ 已成功' : '进行中'}
                    </Text>
                  </View>
                  <Text className={styles.logContent}>{log.summary || '暂无摘要'}</Text>
                  <View className={styles.logStats}>
                    <View className={styles.logStatItem}>
                      <Text className={styles.statNum}>{totalDays || '-'}</Text>
                      <Text className={styles.statLabel}>天数</Text>
                    </View>
                    <View className={styles.logStatItem}>
                      <Text className={styles.statNum}>{log.memberCount || '-'}</Text>
                      <Text className={styles.statLabel}>队员</Text>
                    </View>
                    <View className={styles.logStatItem}>
                      <Text className={styles.statNum}>{checkInCount || '-'}</Text>
                      <Text className={styles.statLabel}>打卡</Text>
                    </View>
                    <View className={styles.logStatItem}>
                      <Text className={styles.statNum}>{maxAlt > 0 ? maxAlt + 'm' : '-'}</Text>
                      <Text className={styles.statLabel}>最高海拔</Text>
                    </View>
                  </View>
                </View>
              );
            })}
          </View>
        )}

        <View style={{ height: 40 }}></View>
      </ScrollView>
    </View>
  );
};

export default RecordsPage;
