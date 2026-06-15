import React from 'react';
import { View, Text } from '@tarojs/components';
import styles from './index.module.scss';
import { Team } from '@/types';
import StatusTag from '@/components/StatusTag';
import { getTeamStatusText, getTeamStatusColor, formatPrice } from '@/utils';

interface TeamCardProps {
  team: Team;
  onClick?: () => void;
}

const TeamCard: React.FC<TeamCardProps> = ({ team, onClick }) => {
  const pendingCount = team.members.filter(m => m.reviewStatus === 'pending').length;

  return (
    <View className={styles.card} onClick={onClick}>
      <View className={styles.header}>
        <Text className={styles.name}>{team.name}</Text>
        <StatusTag
          text={getTeamStatusText(team.status)}
          color={getTeamStatusColor(team.status)}
          size="sm"
        />
      </View>
      <View className={styles.routeRow}>
        <Text className={styles.routeLabel}>路线：</Text>
        <Text className={styles.routeName}>{team.routeName}</Text>
      </View>
      <View className={styles.infoRow}>
        <View className={styles.infoItem}>
          <Text className={styles.infoIcon}>📅</Text>
          <Text className={styles.infoText}>{team.startDate} ~ {team.endDate}</Text>
        </View>
      </View>
      <View className={styles.infoRow}>
        <View className={styles.infoItem}>
          <Text className={styles.infoIcon}>👤</Text>
          <Text className={styles.infoText}>队长：{team.leaderName}</Text>
        </View>
        <View className={styles.infoItem}>
          <Text className={styles.infoIcon}>🧭</Text>
          <Text className={styles.infoText}>向导：{team.guideName || '待分配'}</Text>
        </View>
      </View>
      <View className={styles.footer}>
        <View className={styles.memberInfo}>
          <View className={styles.progressWrap}>
            <View
              className={styles.progressBar}
              style={{ width: `${(team.currentSize / team.maxSize) * 100}%` }}
            ></View>
          </View>
          <Text className={styles.memberText}>
            队员 {team.currentSize}/{team.maxSize}人
            {pendingCount > 0 && (
              <Text className={styles.pendingBadge}>（{pendingCount}待审核）</Text>
            )}
          </Text>
        </View>
        <View className={styles.depositInfo}>
          <Text className={styles.depositLabel}>定金</Text>
          <Text className={styles.depositValue}>{formatPrice(team.depositAmount)}</Text>
        </View>
      </View>
    </View>
  );
};

export default TeamCard;
