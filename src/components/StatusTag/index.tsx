import React from 'react';
import { View, Text } from '@tarojs/components';
import styles from './index.module.scss';
import classnames from 'classnames';

interface StatusTagProps {
  text: string;
  color: string;
  size?: 'sm' | 'md';
}

const StatusTag: React.FC<StatusTagProps> = ({ text, color, size = 'md' }) => {
  return (
    <View
      className={classnames(styles.tag, styles[`size${size.charAt(0).toUpperCase() + size.slice(1)}`])}
      style={{
        backgroundColor: `${color}15`,
        color: color
      }}
    >
      <Text className={styles.text}>{text}</Text>
    </View>
  );
};

export default StatusTag;
