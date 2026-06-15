import React, { useMemo } from 'react';
import { View, Text } from '@tarojs/components';
import Taro from '@tarojs/taro';
import styles from './index.module.scss';
import { useAppStore } from '@/store/useAppStore';

interface QuickEntry {
  id: string;
  name: string;
  desc: string;
  icon: string;
  color: string;
  path: string;
  badge?: number;
}

const MinePage: React.FC = () => {
  const { guides, reports, weatherAlerts, teams, expeditionLogs } = useAppStore();

  const stats = useMemo(() => {
    const pendingReports = reports.filter(r => r.status === 'pending').length;
    const activeGuides = guides.filter(g => g.status === 'available').length;
    const activeTeams = teams.filter(t => t.status === 'ongoing' || t.status === 'confirmed').length;
    const totalLogs = expeditionLogs.length;
    return { pendingReports, activeGuides, activeTeams, totalLogs };
  }, [reports, guides, teams, expeditionLogs]);

  const quickEntries: QuickEntry[] = [
    {
      id: 'equipment',
      name: '装备清单',
      desc: '检查登山装备准备',
      icon: '🎒',
      color: 'green',
      path: '/pages/equipment/index'
    },
    {
      id: 'schedule',
      name: '向导排班',
      desc: '向导与协作调度',
      icon: '👨‍🚀',
      color: 'orange',
      path: '/pages/schedule/index',
      badge: stats.activeGuides
    },
    {
      id: 'emergency',
      name: '应急联络',
      desc: '高反预案与撤退路线',
      icon: '🚨',
      color: 'red',
      path: '/pages/emergency/index'
    },
    {
      id: 'records',
      name: '行程记录',
      desc: '打卡、日志、预警',
      icon: '📔',
      color: 'blue',
      path: '/pages/records/index',
      badge: weatherAlerts.filter(w => w.level === 'severe').length
    }
  ];

  const handleQuickClick = (entry: QuickEntry) => {
    console.log('[Mine] Quick entry clicked:', entry.id);
    Taro.navigateTo({ url: entry.path }).catch(err => {
      console.error('[Mine] Navigate error:', err);
      Taro.showToast({ title: '页面开发中', icon: 'none' });
    });
  };

  const handleMenuClick = (action: string) => {
    console.log('[Mine] Menu clicked:', action);
    Taro.showToast({ title: `${action}功能开发中`, icon: 'none' });
  };

  const getIconClass = (color: string) => {
    const map: Record<string, string> = {
      green: '',
      orange: styles.orange,
      blue: styles.blue,
      red: styles.red,
      purple: styles.purple,
      cyan: styles.cyan
    };
    return map[color] || '';
  };

  return (
    <View className={styles.container}>
      <View className={styles.profileHeader}>
        <View className={styles.profileInfo}>
          <View className={styles.avatar}>李</View>
          <View className={styles.userMeta}>
            <Text className={styles.userName}>李明远</Text>
            <Text className={styles.userRole}>🏔️ 资深登山向导 · 国家高级户外指导员</Text>
          </View>
        </View>

        <View className={styles.quickStats}>
          <View className={styles.quickStatItem}>
            <Text className={styles.statNum}>{stats.activeTeams}</Text>
            <Text className={styles.statLabel}>进行中团队</Text>
          </View>
          <View className={styles.quickStatItem}>
            <Text className={styles.statNum}>{stats.activeGuides}</Text>
            <Text className={styles.statLabel}>在岗向导</Text>
          </View>
          <View className={styles.quickStatItem}>
            <Text className={styles.statNum}>{stats.pendingReports}</Text>
            <Text className={styles.statLabel}>待报备</Text>
          </View>
          <View className={styles.quickStatItem}>
            <Text className={styles.statNum}>{stats.totalLogs}</Text>
            <Text className={styles.statLabel}>探险日志</Text>
          </View>
        </View>
      </View>

      <View className={styles.contentSection}>
        <View className={styles.quickEntryCard}>
          <Text className={styles.sectionTitle}>快捷入口</Text>
          <View className={styles.quickGrid}>
            {quickEntries.map(entry => (
              <View
                key={entry.id}
                className={styles.quickItem}
                onClick={() => handleQuickClick(entry)}
              >
                <View className={`${styles.quickIcon} ${getIconClass(entry.color)}`}>
                  <Text>{entry.icon}</Text>
                </View>
                <View className={styles.quickText}>
                  <Text className={styles.quickName}>
                    {entry.name}
                    {entry.badge && entry.badge > 0 && (
                      <Text className={styles.noticeBadge}>{entry.badge}</Text>
                    )}
                  </Text>
                  <Text className={styles.quickDesc}>{entry.desc}</Text>
                </View>
              </View>
            ))}
          </View>
        </View>

        <View className={styles.menuCard}>
          <View className={styles.menuItem} onClick={() => handleMenuClick('资质管理')}>
            <View className={styles.menuIcon}>📜</View>
            <Text className={styles.menuText}>资质证书管理</Text>
            <Text className={styles.menuArrow}>›</Text>
          </View>
          <View className={styles.menuItem} onClick={() => handleMenuClick('客户档案')}>
            <View className={styles.menuIcon}>👥</View>
            <Text className={styles.menuText}>客户档案</Text>
            <Text className={styles.menuArrow}>›</Text>
          </View>
          <View className={styles.menuItem} onClick={() => handleMenuClick('数据分析')}>
            <View className={styles.menuIcon}>📊</View>
            <Text className={styles.menuText}>运营数据统计</Text>
            <Text className={styles.menuArrow}>›</Text>
          </View>
        </View>

        <View className={styles.menuCard}>
          <View className={styles.menuItem} onClick={() => handleMenuClick('消息通知')}>
            <View className={styles.menuIcon}>🔔</View>
            <Text className={styles.menuText}>消息通知设置</Text>
            <Text className={styles.menuArrow}>›</Text>
          </View>
          <View className={styles.menuItem} onClick={() => handleMenuClick('系统设置')}>
            <View className={styles.menuIcon}>⚙️</View>
            <Text className={styles.menuText}>系统设置</Text>
            <Text className={styles.menuArrow}>›</Text>
          </View>
          <View className={styles.menuItem} onClick={() => handleMenuClick('关于我们')}>
            <View className={styles.menuIcon}>ℹ️</View>
            <Text className={styles.menuText}>关于巅峰探险</Text>
            <Text className={styles.menuArrow}>›</Text>
          </View>
        </View>

        <View className={styles.footer}>
          巅峰探险向导系统 v1.0.0
          {'\n'}安全第一 · 科学登山 · 专业向导
        </View>
      </View>
    </View>
  );
};

export default MinePage;
