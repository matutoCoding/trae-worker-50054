import React, { useState, useMemo } from 'react';
import { View, Text, ScrollView } from '@tarojs/components';
import Taro from '@tarojs/taro';
import styles from './index.module.scss';
import { useAppStore } from '@/store/useAppStore';
import TeamCard from '@/components/TeamCard';
import StatusTag from '@/components/StatusTag';
import { TeamMember, TeamStatus } from '@/types';
import { getTeamStatusColor, getTeamStatusText } from '@/utils';
import classnames from 'classnames';

type TabKey = 'all' | 'recruiting' | 'reviewing' | 'ongoing' | 'completed';

const tabs: { key: TabKey; label: string; status?: TeamStatus }[] = [
  { key: 'all', label: '全部' },
  { key: 'recruiting', label: '招募中', status: 'recruiting' },
  { key: 'reviewing', label: '审核中', status: 'reviewing' },
  { key: 'ongoing', label: '进行中', status: 'ongoing' },
  { key: 'completed', label: '已完成', status: 'completed' }
];

const TeamsPage: React.FC = () => {
  const { teams, updateMemberReview } = useAppStore();
  const [activeTab, setActiveTab] = useState<TabKey>('all');
  const [selectedMember, setSelectedMember] = useState<{ teamId: string; member: TeamMember } | null>(null);

  const stats = useMemo(() => {
    const totalTeams = teams.length;
    const totalMembers = teams.reduce((sum, t) => sum + t.currentSize, 0);
    const pendingReview = teams.reduce(
      (sum, t) => sum + t.members.filter(m => m.reviewStatus === 'pending').length,
      0
    );
    const ongoingTeams = teams.filter(t => t.status === 'ongoing' || t.status === 'confirmed').length;
    return { totalTeams, totalMembers, pendingReview, ongoingTeams };
  }, [teams]);

  const filteredTeams = useMemo(() => {
    if (activeTab === 'all') return teams;
    const tab = tabs.find(t => t.key === activeTab);
    if (!tab?.status) return teams;
    return teams.filter(t => t.status === tab.status);
  }, [teams, activeTab]);

  const pendingTeams = useMemo(() => {
    return teams
      .map(t => ({
        team: t,
        pendingMembers: t.members.filter(m => m.reviewStatus === 'pending')
      }))
      .filter(t => t.pendingMembers.length > 0);
  }, [teams]);

  const handleTabChange = (key: TabKey) => {
    console.log('[Teams] Tab changed:', key);
    setActiveTab(key);
  };

  const handleTeamClick = (teamId: string) => {
    console.log('[Teams] Team clicked:', teamId);
    // 后续可扩展跳转到团队详情页
    Taro.showToast({ title: '团队详情开发中', icon: 'none' });
  };

  const handleMemberClick = (teamId: string, member: TeamMember, e) => {
    e.stopPropagation?.();
    console.log('[Teams] Open member review:', member.name);
    setSelectedMember({ teamId, member });
  };

  const handleReview = (status: 'approved' | 'rejected') => {
    if (!selectedMember) return;
    const { teamId, member } = selectedMember;
    console.log('[Teams] Review member:', member.name, 'status:', status);
    updateMemberReview(teamId, member.id, status);
    Taro.showToast({
      title: status === 'approved' ? '已通过审核' : '已拒绝',
      icon: 'success'
    });
    setSelectedMember(null);
  ];

  const getFitnessColor = (score?: number) => {
    if (!score) return '#86909C';
    if (score >= 80) return '#52C41A';
    if (score >= 60) return '#FAAD14';
    return '#F5222D';
  };

  return (
    <View className={styles.container}>
      <View className={styles.header}>
        <Text className={styles.headerTitle}>👥 团队报名管理</Text>
        <Text className={styles.headerSubtitle}>团队招募、队员审核、体能评估一站式管理</Text>
      </View>

      <View className={styles.statsGrid}>
        <View className={styles.statBox}>
          <Text className={styles.statValue} style={{ color: '#2E7D32' }}>{stats.totalTeams}</Text>
          <Text className={styles.statLabel}>团队总数</Text>
        </View>
        <View className={styles.statBox}>
          <Text className={styles.statValue} style={{ color: '#FF8A50' }}>{stats.totalMembers}</Text>
          <Text className={styles.statLabel}>队员总数</Text>
        </View>
        <View className={styles.statBox}>
          <Text className={styles.statValue} style={{ color: '#FAAD14' }}>{stats.pendingReview}</Text>
          <Text className={styles.statLabel}>待审核</Text>
        </View>
        <View className={styles.statBox}>
          <Text className={styles.statValue} style={{ color: '#1677FF' }}>{stats.ongoingTeams}</Text>
          <Text className={styles.statLabel}>进行中</Text>
        </View>
      </View>

      <View className={styles.content}>
        {stats.pendingReview > 0 && (
          <View className={styles.pendingNotice}>
            <Text className={styles.noticeIcon}>⏰</Text>
            <Text className={styles.noticeText}>
              您有 <Text className={styles.noticeCount}>{stats.pendingReview}</Text> 名队员等待审核
            </Text>
          </View>
        )}

        <View className={styles.tabs}>
          {tabs.map(tab => (
            <View
              key={tab.key}
              className={classnames(styles.tabItem, {
                [styles.tabActive]: activeTab === tab.key
              })}
              onClick={() => handleTabChange(tab.key)}
            >
              {tab.label}
            </View>
          ))}
        </View>

        {filteredTeams.length > 0 ? (
          <ScrollView scrollY enhanced showScrollbar={false}>
            {filteredTeams.map(team => (
              <View key={team.id} onClick={() => handleTeamClick(team.id)}>
                <TeamCard team={team} />
                {team.members.filter(m => m.reviewStatus === 'pending').length > 0 && (
                  <View style={{ marginTop: '-16rpx', marginBottom: '24rpx', padding: '16rpx 24rpx', background: '#fff', borderRadius: '0 0 16rpx 16rpx', boxShadow: '0 2rpx 12rpx rgba(0,0,0,0.08)' }}>
                    <Text style={{ fontSize: '24rpx', color: '#86909C', display: 'block', marginBottom: '12rpx' }}>待审核队员（点击审核）：</Text>
                    <View style={{ display: 'flex', flexWrap: 'wrap', gap: '12rpx' }}>
                      {team.members.filter(m => m.reviewStatus === 'pending').map(member => (
                        <View
                          key={member.id}
                          onClick={(e) => handleMemberClick(team.id, member, e)}
                          style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '8rpx',
                            padding: '8rpx 20rpx',
                            background: 'rgba(250, 173, 20, 0.12)',
                            borderRadius: '48rpx',
                            border: '2rpx solid rgba(250, 173, 20, 0.3)'
                          }}
                        >
                          <Text style={{ fontSize: '24rpx', color: '#FAAD14', fontWeight: '500' }}>
                            {member.name}（{member.age}岁{member.gender === 'male' ? '男' : '女'}）
                          </Text>
                          <Text style={{ fontSize: '20rpx', color: '#FAAD14' }}>待审</Text>
                        </View>
                      ))}
                    </View>
                  </View>
                )}
              </View>
            ))}
          </ScrollView>
        ) : (
          <View className={styles.emptyState}>
            <Text className={styles.emptyIcon}>📋</Text>
            <Text className={styles.emptyText}>暂无符合条件的团队</Text>
          </View>
        )}
      </View>

      {selectedMember && (
        <View className={styles.memberReviewModal} onClick={() => setSelectedMember(null)}>
          <View className={styles.modalContent} onClick={e => e.stopPropagation?.()}>
            <View className={styles.modalHeader}>
              <Text className={styles.modalTitle}>队员资质审核</Text>
              <Text className={styles.modalClose} onClick={() => setSelectedMember(null)}>✕</Text>
            </View>
            <ScrollView className={styles.modalBody} scrollY enhanced>
              <View className={styles.reviewCard}>
                <View className={styles.reviewHeader}>
                  <View className={styles.memberInfo}>
                    <View className={styles.memberAvatar}>
                      {selectedMember.member.name.charAt(selectedMember.member.name.length - 1)}
                    </View>
                    <View className={styles.memberMeta}>
                      <Text className={styles.memberName}>{selectedMember.member.name}</Text>
                      <Text className={styles.memberSub}>
                        {selectedMember.member.age}岁 · {selectedMember.member.gender === 'male' ? '男' : '女'} · {selectedMember.member.phone}
                      </Text>
                    </View>
                  </View>
                  <StatusTag text="待审核" color="#FAAD14" size="sm" />
                </View>

                <View className={styles.infoGrid}>
                  <View className={styles.infoItem}>
                    <Text className={styles.infoLabel}>身份证号</Text>
                    <Text className={styles.infoValue}>{selectedMember.member.idCard}</Text>
                  </View>
                  <View className={styles.infoItem}>
                    <Text className={styles.infoLabel}>紧急联系人</Text>
                    <Text className={styles.infoValue}>
                      {selectedMember.member.emergencyContact}（{selectedMember.member.emergencyPhone}）
                    </Text>
                  </View>
                  <View className={styles.infoItem}>
                    <Text className={styles.infoLabel}>登山经验</Text>
                    <Text className={styles.infoValue}>
                      {selectedMember.member.hasExperience
                        ? `${selectedMember.member.experienceYears || 0}年 · 最高${selectedMember.member.highestAltitude || 0}米`
                        : '无经验'}
                    </Text>
                  </View>
                  <View className={styles.infoItem}>
                    <Text className={styles.infoLabel}>健康状况</Text>
                    <Text className={styles.infoValue}>
                      {selectedMember.member.healthStatus === 'good' ? '良好' :
                        selectedMember.member.healthStatus === 'normal' ? '一般' : '需关注'}
                    </Text>
                  </View>
                </View>

                {selectedMember.member.medicalHistory && (
                  <View className={styles.infoItem} style={{ marginBottom: '24rpx' }}>
                    <Text className={styles.infoLabel}>既往病史</Text>
                    <Text className={styles.infoValue}>{selectedMember.member.medicalHistory}</Text>
                  </View>
                )}

                <View className={styles.fitnessSection}>
                  <Text className={styles.fitnessTitle}>体能评估得分</Text>
                  <View className={styles.fitnessBar}>
                    <View
                      className={styles.fitnessFill}
                      style={{
                        width: `${selectedMember.member.fitnessScore || 0}%`,
                        background: `linear-gradient(90deg, ${getFitnessColor(selectedMember.member.fitnessScore)} 0%, ${getFitnessColor(selectedMember.member.fitnessScore)}dd 100%)`
                      }}
                    ></View>
                  </View>
                  <Text className={styles.fitnessText}>
                    {selectedMember.member.fitnessScore || 0}/100
                    {selectedMember.member.fitnessScore
                      ? selectedMember.member.fitnessScore >= 80 ? '（优秀，适合高海拔登山）'
                        : selectedMember.member.fitnessScore >= 60 ? '（合格，建议加强训练）'
                          : '（不合格，不建议参加）'
                      : '（暂无数据）'}
                  </Text>
                </View>

                <View className={styles.reviewActions}>
                  <View
                    className={styles.rejectBtn}
                    onClick={() => handleReview('rejected')}
                  >
                    拒绝报名
                  </View>
                  <View
                    className={styles.approveBtn}
                    onClick={() => handleReview('approved')}
                  >
                    通过审核
                  </View>
                </View>
              </View>
            </ScrollView>
          </View>
        </View>
      )}
    </View>
  );
};

export default TeamsPage;
