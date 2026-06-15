import React, { useMemo } from 'react';
import { View, Text, ScrollView } from '@tarojs/components';
import Taro, { useRouter } from '@tarojs/taro';
import styles from './index.module.scss';
import { useAppStore } from '@/store/useAppStore';
import DifficultyBadge from '@/components/DifficultyBadge';
import { formatAltitude, formatDistance, formatPrice } from '@/utils';
import classnames from 'classnames';

const RouteDetailPage: React.FC = () => {
  const router = useRouter();
  const routeId = router.params.id || 'r001';
  const { getRouteById, teams, guides } = useAppStore();

  const route = useMemo(() => {
    let r = getRouteById(routeId);
    if (!r) {
      const { routes } = useAppStore.getState();
      r = routes[0];
    }
    return r;
  }, [getRouteById, routeId]);

  const relatedTeams = useMemo(() => {
    if (!route) return [];
    return teams.filter(t => t.routeId === route.id).slice(0, 2);
  }, [route, teams]);

  const inProgressTeamsCount = useMemo(() => {
    if (!route) return 0;
    return teams.filter(t => t.routeId === route.id && (t.status === 'recruiting' || t.status === 'ongoing' || t.status === 'confirmed')).length;
  }, [route, teams]);

  const assignedGuide = useMemo(() => {
    if (!route) return null;
    const teamWithGuide = teams.find(t => t.routeId === route!.id && t.guideId);
    if (teamWithGuide?.guideId) {
      return guides.find(g => g.id === teamWithGuide.guideId) || null;
    }
    return guides.find(g => g.status === 'available') || null;
  }, [route, teams, guides]);

  if (!route) {
    return (
      <View className={styles.container}>
        <View style={{ padding: 100, textAlign: 'center' }}>
          <Text style={{ fontSize: 30, color: '#86909C' }}>线路不存在</Text>
        </View>
      </View>
    );
  }

  const locationText = (() => {
    const name = route.mountainName || route.name;
    if (name.includes('四姑娘山')) return '四川·阿坝';
    if (name.includes('哈巴')) return '云南·香格里拉';
    if (name.includes('半脊')) return '四川·理县';
    if (name.includes('慕士塔格')) return '新疆·喀什';
    if (name.includes('那玛')) return '四川·甘孜';
    if (name.includes('玉珠')) return '青海·格尔木';
    return '中国西部山区';
  })();

  const mountainRange = (() => {
    const name = route.mountainName || route.name;
    if (name.includes('四姑娘山')) return '邛崃山脉';
    if (name.includes('哈巴')) return '横断山脉';
    if (name.includes('半脊')) return '邛崃山脉';
    if (name.includes('慕士塔格')) return '帕米尔高原';
    if (name.includes('那玛')) return '横断山脉';
    if (name.includes('玉珠')) return '昆仑山脉';
    return '西部山脉';
  })();

  const depositPercent = Math.round(route.price * 0.3 / 100) * 100 / route.price * 100;

  const handleBook = () => {
    console.log('[RouteDetail] Book route:', route.id);
    Taro.showModal({
      title: '确认报名',
      content: `线路：${route.name}\n价格：¥${route.price.toLocaleString()}/人\n成团人数：${route.minTeamSize}-${route.maxTeamSize}人\n\n是否确认发起团队报名申请？`,
      confirmText: '确认报名',
      cancelText: '再想想',
      success: (res) => {
        if (res.confirm) {
          Taro.showToast({ title: '已发起团队报名申请', icon: 'success' });
        }
      }
    });
  };

  const handleContact = () => {
    console.log('[RouteDetail] Contact guide');
    const phone = assignedGuide?.phone || '13800001001';
    Taro.makePhoneCall({ phoneNumber: phone }).catch(() => {
      Taro.showToast({ title: '拨号失败，请稍后重试', icon: 'none' });
    });
  };

  const getCardValueClass = (key: string) => {
    const classMap: Record<string, string> = {
      altitude: '',
      days: styles.orange,
      distance: styles.blue,
      price: styles.purple
    };
    return classMap[key] || '';
  };

  return (
    <View className={styles.container}>
      <View className={styles.routeBanner}>
        <View className={styles.bannerOverlay}>
          <View className={styles.bannerTitle}>
            <Text>{route.name}</Text>
            <DifficultyBadge level={route.difficulty} size="md" />
          </View>
          <Text className={styles.bannerSubtitle}>📍 {locationText} · {mountainRange}</Text>
        </View>
      </View>

      <View className={styles.infoCards}>
        <View className={styles.infoCard}>
          <Text className={classnames(styles.infoCardValue, getCardValueClass('altitude'))}>
            {formatAltitude(route.maxAltitude)}
          </Text>
          <Text className={styles.infoCardLabel}>最高海拔</Text>
        </View>
        <View className={styles.infoCard}>
          <Text className={classnames(styles.infoCardValue, getCardValueClass('days'))}>
            {route.duration}天
          </Text>
          <Text className={styles.infoCardLabel}>行程天数</Text>
        </View>
        <View className={styles.infoCard}>
          <Text className={classnames(styles.infoCardValue, getCardValueClass('distance'))}>
            {formatDistance(route.distance)}
          </Text>
          <Text className={styles.infoCardLabel}>总里程</Text>
        </View>
        <View className={styles.infoCard}>
          <Text className={classnames(styles.infoCardValue, getCardValueClass('price'))}>
            {inProgressTeamsCount || 1}
          </Text>
          <Text className={styles.infoCardLabel}>在发团队</Text>
        </View>
      </View>

      <ScrollView className={styles.content} scrollY enhanced showScrollbar={false}>
        <View className={styles.section}>
          <View className={styles.sectionHeader}>
            <View className={styles.sectionIcon}>📖</View>
            <Text className={styles.sectionTitle}>线路介绍</Text>
          </View>
          <Text className={styles.descText}>{route.description}</Text>
        </View>

        <View className={styles.section}>
          <View className={styles.sectionHeader}>
            <View className={styles.sectionIcon}>⭐</View>
            <Text className={styles.sectionTitle}>线路亮点</Text>
          </View>
          <View className={styles.highlightList}>
            {route.highlights.map((h, i) => (
              <View key={i} className={styles.highlightTag}>
                <Text>✓</Text>
                <Text>{h}</Text>
              </View>
            ))}
          </View>
        </View>

        <View className={styles.section}>
          <View className={styles.sectionHeader}>
            <View className={styles.sectionIcon}>📅</View>
            <Text className={styles.sectionTitle}>详细行程</Text>
          </View>
          <View className={styles.itineraryList}>
            {route.itinerary.map((day, idx) => (
              <View key={day.day} className={styles.itineraryItem}>
                <View className={styles.timelineDot}>{idx + 1}</View>
                <View className={styles.timelineLine}></View>
                <View className={styles.dayHeader}>
                  <Text className={styles.dayTitle}>Day {day.day} · {day.title}</Text>
                  {day.altitude && (
                    <Text className={styles.dayAltitude}>🏔️ {formatAltitude(day.altitude)}</Text>
                  )}
                </View>
                <Text className={styles.dayContent}>{day.description}</Text>
              </View>
            ))}
          </View>
        </View>

        <View className={styles.section}>
          <View className={styles.sectionHeader}>
            <View className={styles.sectionIcon}>💰</View>
            <Text className={styles.sectionTitle}>费用说明</Text>
          </View>
          <View className={styles.feeGrid}>
            <View className={styles.feeItem}>
              <Text className={styles.feeItemLabel}>报名费用</Text>
              <Text className={styles.feeItemValue}>{formatPrice(route.price)}/人</Text>
            </View>
            <View className={styles.feeItem}>
              <Text className={styles.feeItemLabel}>定金比例</Text>
              <Text className={styles.feeItemValue}>{Math.round(depositPercent)}%</Text>
            </View>
            <View className={styles.feeItem}>
              <Text className={styles.feeItemLabel}>成团人数</Text>
              <Text className={styles.feeItemValue}>{route.minTeamSize}-{route.maxTeamSize}人</Text>
            </View>
            <View className={styles.feeItem}>
              <Text className={styles.feeItemLabel}>最佳季节</Text>
              <Text className={styles.feeItemValue}>{route.bestSeason}</Text>
            </View>
          </View>
        </View>

        <View className={styles.section}>
          <View className={styles.sectionHeader}>
            <View className={styles.sectionIcon}>⚠️</View>
            <Text className={styles.sectionTitle}>报名要求</Text>
          </View>
          {route.requirements.map((req, i) => (
            <View key={i} className={styles.requirementItem}>
              <View className={styles.requirementIcon}>!</View>
              <Text className={styles.requirementText}>{req}</Text>
            </View>
          ))}
        </View>

        <View style={{ height: 40 }}></View>
      </ScrollView>

      <View className={styles.bottomBar}>
        <View className={styles.priceInfo}>
          <Text className={styles.priceLabel}>参考价</Text>
          <View>
            <Text className={styles.priceValue}>¥{route.price}</Text>
            <Text className={styles.priceUnit}>/人起</Text>
          </View>
        </View>
        <View className={styles.btnSecondary} onClick={handleContact}>
          咨询向导
        </View>
        <View className={styles.btnPrimary} onClick={handleBook}>
          立即报名
        </View>
      </View>
    </View>
  );
};

export default RouteDetailPage;
