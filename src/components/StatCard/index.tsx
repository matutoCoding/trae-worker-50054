import React from 'react';
import { View, Text } from '@tarojs/components';
import styles from './index.module.scss';
import classnames from 'classnames';

interface StatCardProps {
  icon: string;
  label: string;
  value: string | number;
  color?: string;
  onClick?: () => void;
}

const StatCard: React.FC<StatCardProps> = ({ icon, label, value, color = '#2E7D32', onClick }) => {
  return (
    <View
      className={classnames(styles.card)}
      style={{ borderTopColor: color }}
      onClick={onClick}
    >
      <View className={styles.iconWrap} style={{ backgroundColor: `${color}15` }}>
        <Text className={styles.icon}>{icon}</Text>
      </View>
      <View className={styles.content}>
        <Text className={styles.value} style={{ color }}>{value}</Text>
        <Text className={styles.label}>{label}</Text>
      </View>
    </View>
  );
};

export default StatCard;
