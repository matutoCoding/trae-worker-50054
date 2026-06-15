import React from 'react';
import { View, Text, Image } from '@tarojs/components';
import styles from './index.module.scss';
import { Route } from '@/types';
import DifficultyBadge from '@/components/DifficultyBadge';
import { formatAltitude, formatDistance, formatPrice } from '@/utils';

interface RouteCardProps {
  route: Route;
  onClick?: () => void;
}

const RouteCard: React.FC<RouteCardProps> = ({ route, onClick }) => {
  return (
    <View className={styles.card} onClick={onClick}>
      <View className={styles.imageWrap}>
        <Image
          className={styles.image}
          src={route.image}
          mode="aspectFill"
          lazyLoad
        />
        <View className={styles.badgeWrap}>
          <DifficultyBadge level={route.difficulty} size="sm" />
        </View>
        <View className={styles.priceTag}>
          <Text className={styles.price}>{formatPrice(route.price)}</Text>
          <Text className={styles.priceUnit}>/人</Text>
        </View>
      </View>
      <View className={styles.content}>
        <Text className={styles.name}>{route.name}</Text>
        <Text className={styles.summary}>{route.summary}</Text>
        <View className={styles.stats}>
          <View className={styles.statItem}>
            <Text className={styles.statIcon}>🏔️</Text>
            <Text className={styles.statText}>{formatAltitude(route.maxAltitude)}</Text>
          </View>
          <View className={styles.statItem}>
            <Text className={styles.statIcon}>📏</Text>
            <Text className={styles.statText}>{formatDistance(route.distance)}</Text>
          </View>
          <View className={styles.statItem}>
            <Text className={styles.statIcon}>📅</Text>
            <Text className={styles.statText}>{route.duration}天</Text>
          </View>
          <View className={styles.statItem}>
            <Text className={styles.statIcon}>👥</Text>
            <Text className={styles.statText}>{route.minTeamSize}-{route.maxTeamSize}人</Text>
          </View>
        </View>
      </View>
    </View>
  );
};

export default RouteCard;
