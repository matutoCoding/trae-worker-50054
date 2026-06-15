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
  const routeId = router.params.id || 'r1';
  const { getRouteById, teams } = useAppStore();

  const route = useMemo(() => getRouteById(routeId), [getRouteById, routeId]);

  const relatedTeams = useMemo(() => {
    if (!route) return [];
    return teams.filter(t => t.routeId === route.id).slice(0, 2);
  }, [route, teams]);

  if (!route) {
    return (
      <View className={styles.container}>
        <View style={{ padding: 100, textAlign: 'center' }}>
          <Text style={{ fontSize: 30, color: '#86909C' }}>线路不存在</Text>
        </View>
      </View>
    );
  }

  const handleBook = () => {
    console.log('[RouteDetail] Book route:', route.id);
    Taro.showToast({ title: '已发起团队报名申请', icon: 'success' });
  };

  const handleContact = () => {
    console.log('[RouteDetail] Contact guide');
    Taro.makePhoneCall({ phoneNumber: '13800138000' }).catch(() => {});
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
          <Text className={styles.bannerSubtitle}>📍 {route.location} · {route.mountainRange}</Text>
        </View>
      </View>

      <View className={styles.infoCards}>
        <View className={styles.infoCard}>
          <Text className={classnames(styles.infoCardValue, getCardValueClass('altitude'))}>
            {formatAltitude(route.summitAltitude)}
          </Text>
          <Text className={styles.infoCardLabel}>最高海拔</Text>
        </View>
        <View className={styles.infoCard}>
          <Text className={classnames(styles.infoCardValue, getCardValueClass('days'))}>
            {route.durationDays}天
          </Text>
          <Text className={styles.infoCardLabel}>行程天数</Text>
        </View>
        <View className={styles.infoCard}>
          <Text className={classnames(styles.infoCardValue, getCardValueClass('distance'))}>
            {formatDistance(route.totalDistance)}
          </Text>
          <Text className={styles.infoCardLabel}>总里程</Text>
        </View>
        <View className={styles.infoCard}>
          <Text className={classnames(styles.infoCardValue, getCardValueClass('price'))}>
            {route.teamsCount}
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
              <Text className={styles.feeItemValue}>{route.depositPercent}%</Text>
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
