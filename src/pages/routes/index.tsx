import React, { useState, useMemo } from 'react';
import { View, Text, Input, ScrollView } from '@tarojs/components';
import Taro from '@tarojs/taro';
import styles from './index.module.scss';
import { useAppStore } from '@/store/useAppStore';
import RouteCard from '@/components/RouteCard';
import StatCard from '@/components/StatCard';
import { DifficultyLevel } from '@/types';
import classnames from 'classnames';

interface FilterOption {
  key: string;
  label: string;
  value?: DifficultyLevel;
}

const filterOptions: FilterOption[] = [
  { key: 'all', label: '全部路线' },
  { key: 'easy', label: '初级', value: 'easy' },
  { key: 'medium', label: '中级', value: 'medium' },
  { key: 'hard', label: '高级', value: 'hard' },
  { key: 'extreme', label: '极限', value: 'extreme' }
];

const RoutesPage: React.FC = () => {
  const routes = useAppStore(state => state.routes);
  const [searchKeyword, setSearchKeyword] = useState('');
  const [activeFilter, setActiveFilter] = useState('all');

  const filteredRoutes = useMemo(() => {
    let result = routes;
    if (activeFilter !== 'all') {
      result = result.filter(r => r.difficulty === activeFilter);
    }
    if (searchKeyword.trim()) {
      const keyword = searchKeyword.toLowerCase();
      result = result.filter(r =>
        r.name.toLowerCase().includes(keyword) ||
        r.mountainName.toLowerCase().includes(keyword) ||
        r.summary.toLowerCase().includes(keyword)
      );
    }
    return result;
  }, [routes, searchKeyword, activeFilter]);

  const stats = useMemo(() => {
    const totalRoutes = routes.length;
    const easyCount = routes.filter(r => r.difficulty === 'easy').length;
    const mediumCount = routes.filter(r => r.difficulty === 'medium').length;
    const hardCount = routes.filter(r => r.difficulty === 'hard' || r.difficulty === 'extreme').length;
    const avgPrice = Math.round(routes.reduce((sum, r) => sum + r.price, 0) / routes.length);
    return { totalRoutes, easyCount, mediumCount, hardCount, avgPrice };
  }, [routes]);

  const handleRouteClick = (routeId: string) => {
    console.log('[Routes] Navigate to route detail:', routeId);
    Taro.navigateTo({
      url: `/pages/routeDetail/index?id=${routeId}`
    });
  };

  const handleFilterChange = (key: string) => {
    console.log('[Routes] Filter changed:', key);
    setActiveFilter(key);
  };

  return (
    <View className={styles.container}>
      <View className={styles.header}>
        <Text className={styles.headerTitle}>🏔️ 登山线路库</Text>
        <Text className={styles.headerSubtitle}>精选国内外经典登山线路，专业向导全程保障</Text>
        <View className={styles.searchBar}>
          <Text className={styles.searchIcon}>🔍</Text>
          <Input
            className={styles.searchInput}
            placeholder="搜索线路名称、山峰..."
            placeholderClass={styles.searchInput}
            value={searchKeyword}
            onInput={e => setSearchKeyword(e.detail.value)}
          />
        </View>
      </View>

      <View className={styles.content}>
        <View className={styles.statsRow}>
          <StatCard icon="🗺️" label="精选线路" value={stats.totalRoutes} color="#2E7D32" />
          <StatCard icon="💰" label="人均参考" value={`¥${stats.avgPrice.toLocaleString()}`} color="#FF8A50" />
        </View>

        <View className={styles.filterSection}>
          <ScrollView scrollX enhanced showScrollbar={false} className={styles.filterScroll}>
            {filterOptions.map(option => (
              <View
                key={option.key}
                className={classnames(styles.filterItem, {
                  [styles.filterActive]: activeFilter === option.key
                })}
                onClick={() => handleFilterChange(option.key)}
              >
                {option.label}
              </View>
            ))}
          </ScrollView>
        </View>

        <View className={styles.listSection}>
          <View className={styles.sectionHeader}>
            <Text className={styles.sectionTitle}>
              <Text className={styles.sectionIcon}>🧗</Text>
              {activeFilter === 'all' ? '全部线路' : `${filterOptions.find(f => f.key === activeFilter)?.label || ''}线路`}
              <Text style={{ color: '#86909C', fontWeight: 'normal', fontSize: '24rpx', marginLeft: '8rpx' }}>
                （{filteredRoutes.length}条）
              </Text>
            </Text>
          </View>

          {filteredRoutes.length > 0 ? (
            filteredRoutes.map(route => (
              <RouteCard
                key={route.id}
                route={route}
                onClick={() => handleRouteClick(route.id)}
              />
            ))
          ) : (
            <View className={styles.emptyState}>
              <Text className={styles.emptyIcon}>🔍</Text>
              <Text className={styles.emptyText}>暂无符合条件的线路</Text>
            </View>
          )}
        </View>
      </View>
    </View>
  );
};

export default RoutesPage;
