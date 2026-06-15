import React from 'react';
import { View, Text } from '@tarojs/components';
import styles from './index.module.scss';
import { DifficultyLevel } from '@/types';
import { getDifficultyText, getDifficultyColor } from '@/utils';
import classnames from 'classnames';

interface DifficultyBadgeProps {
  level: DifficultyLevel;
  size?: 'sm' | 'md' | 'lg';
}

const DifficultyBadge: React.FC<DifficultyBadgeProps> = ({ level, size = 'md' }) => {
  const color = getDifficultyColor(level);
  const text = getDifficultyText(level);

  return (
    <View
      className={classnames(styles.badge, styles[`size${size.charAt(0).toUpperCase() + size.slice(1)}`])}
      style={{
        backgroundColor: `${color}15`,
        borderColor: `${color}40`,
        color: color
      }}
    >
      <Text className={styles.dot} style={{ backgroundColor: color }}></Text>
      <Text className={styles.text}>{text}</Text>
    </View>
  );
};

export default DifficultyBadge;
