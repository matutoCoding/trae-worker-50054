import React, { useState, useMemo } from 'react';
import { View, Text, ScrollView } from '@tarojs/components';
import Taro from '@tarojs/taro';
import styles from './index.module.scss';
import { useAppStore } from '@/store/useAppStore';
import { Guide, ScheduleItem as ScheduleItemType } from '@/types';
import { getGuideLevelText, getGuideStatusText } from '@/utils';
import classnames from 'classnames';

const SchedulePage: React.FC = () => {
  const { guides, schedules } = useAppStore();
  const [selectedDate, setSelectedDate] = useState(0);

  const weekDates = useMemo(() => {
    const dates = [];
    const today = new Date();
    const weekdays = ['日', '一', '二', '三', '四', '五', '六'];
    for (let i = 0; i < 14; i++) {
      const d = new Date(today);
      d.setDate(today.getDate() + i);
      dates.push({
        key: i,
        day: d.getDate(),
        weekday: weekdays[d.getDay()],
        dateStr: `${d.getMonth() + 1}月${d.getDate()}日`,
        fullDate: `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
      });
    }
    return dates;
  }, []);

  const currentWeekLabel = useMemo(() => {
    const start = weekDates[0];
    const end = weekDates[6];
    return `${start.dateStr} - ${end.dateStr}`;
  }, [weekDates]);

  const filteredSchedules = useMemo(() => {
    const currentDate = weekDates[selectedDate]?.fullDate || '';
    return schedules.filter(s => s.date === currentDate);
  }, [schedules, selectedDate, weekDates]);

  const guidesWithSchedules = useMemo(() => {
    return guides.map(guide => {
      const guideSchedules = filteredSchedules.filter(s => s.guideId === guide.id);
      return {
        guide,
        schedules: guideSchedules
      };
    }).filter(g => g.schedules.length > 0).concat(
      guides.map(guide => {
        const guideSchedules = filteredSchedules.filter(s => s.guideId === guide.id);
        return { guide, schedules: guideSchedules };
      }).filter(g => g.schedules.length === 0)
    );
  }, [guides, filteredSchedules]);

  const handleDateClick = (key: number) => {
    console.log('[Schedule] Date selected:', weekDates[key]?.fullDate);
    setSelectedDate(key);
  };

  const handleScheduleClick = (schedule: ScheduleItemType, guide: Guide) => {
    console.log('[Schedule] Schedule clicked:', schedule.id);
    Taro.showActionSheet({
      itemList: [
        `联系向导：${guide.phone}`,
        '查看团队详情',
        '调整排班',
        '添加备注'
      ],
      success: (res) => {
        if (res.tapIndex === 0) {
          Taro.makePhoneCall({ phoneNumber: guide.phone }).catch(() => {});
        } else {
          Taro.showToast({ title: '功能开发中', icon: 'none' });
        }
      }
    });
  };

  const getScheduleTypeClass = (type: string) => {
    const map: Record<string, string> = {
      climbing: styles.climbing,
      training: styles.training,
      rest: styles.rest,
      preparation: styles.preparation
    };
    return map[type] || '';
  };

  const getScheduleStatusClass = (status: string) => {
    const map: Record<string, string> = {
      confirmed: styles.confirmed,
      pending: styles.pending,
      finished: styles.finished
    };
    return map[status] || '';
  };

  const getScheduleTypeText = (type: string) => {
    const map: Record<string, string> = {
      climbing: '登山带队',
      training: '培训教学',
      rest: '调休',
      preparation: '行前准备'
    };
    return map[type] || type;
  };

  const getLevelClass = (level: string) => {
    const map: Record<string, string> = {
      senior: styles.senior,
      intermediate: styles.intermediate,
      junior: styles.junior
    };
    return map[level] || '';
  };

  const renderStars = (rating: number) => {
    const full = Math.floor(rating);
    return '★'.repeat(full) + '☆'.repeat(5 - full);
  };

  return (
    <View className={styles.container}>
      <View className={styles.header}>
        <Text className={styles.headerTitle}>👨‍🚀 向导排班调度</Text>
        <Text className={styles.headerSubtitle}>专业向导团队 · 资质认证 · 科学排班</Text>
        <View className={styles.weekSelector}>
          <View className={styles.weekArrow} onClick={() => setSelectedDate(Math.max(0, selectedDate - 1))}>
            <Text>‹</Text>
          </View>
          <Text className={styles.weekLabel}>{currentWeekLabel}</Text>
          <View className={styles.weekArrow} onClick={() => setSelectedDate(Math.min(13, selectedDate + 1))}>
            <Text>›</Text>
          </View>
        </View>
      </View>

      <ScrollView scrollX enhanced showScrollbar={false} className={styles.dateStrip}>
        {weekDates.map(date => {
          const hasSchedule = schedules.some(s => s.date === date.fullDate);
          return (
            <View
              key={date.key}
              className={classnames(styles.dateItem, {
                [styles.active]: selectedDate === date.key
              })}
              onClick={() => handleDateClick(date.key)}
            >
              <Text className={styles.dateWeekday}>周{date.weekday}</Text>
              <Text className={styles.dateDay}>{date.day}</Text>
              {hasSchedule && <View className={styles.dateDot}></View>}
            </View>
          );
        })}
      </ScrollView>

      <ScrollView className={styles.content} scrollY enhanced showScrollbar={false}>
        <Text className={styles.sectionTitle}>今日排班 · {weekDates[selectedDate]?.dateStr}</Text>

        {guidesWithSchedules.length > 0 ? (
          guidesWithSchedules.map(({ guide, schedules: guideSchedules }) => (
            <View key={guide.id} className={styles.guideCard}>
              <View className={styles.guideHeader}>
                <View className={styles.guideAvatar}>
                  {guide.name.charAt(0)}
                </View>
                <View className={styles.guideInfo}>
                  <View className={styles.guideNameRow}>
                    <Text className={styles.guideName}>{guide.name}</Text>
                    <Text className={classnames(styles.guideLevel, getLevelClass(guide.level))}>
                      {getGuideLevelText(guide.level)}
                    </Text>
                  </View>
                  <Text className={styles.guideMeta}>
                    {guide.certifications[0]} · {guide.experienceYears}年经验 · {guide.age}岁
                  </Text>
                </View>
                <View className={styles.ratingScore}>
                  <Text className={styles.ratingNum}>{guide.rating.toFixed(1)}</Text>
                  <Text className={styles.ratingStars}>{renderStars(guide.rating)}</Text>
                </View>
              </View>

              <View className={styles.guideTags}>
                {guide.specialties.slice(0, 4).map((sp, i) => (
                  <View key={i} className={styles.skillTag}>
                    <Text>✓ {sp}</Text>
                  </View>
                ))}
                <View className={styles.skillTag}>
                  📞 {guide.phone}
                </View>
              </View>

              <View className={styles.scheduleList}>
                {guideSchedules.length > 0 ? (
                  guideSchedules.map(s => (
                    <View
                      key={s.id}
                      className={classnames(styles.scheduleItem, getScheduleTypeClass(s.type))}
                      onClick={() => handleScheduleClick(s, guide)}
                    >
                      <Text className={styles.scheduleTime}>
                        {s.startTime.slice(0, 5)} - {s.endTime.slice(0, 5)}
                      </Text>
                      <View className={styles.scheduleContent}>
                        <Text className={styles.scheduleTitle}>
                          {getScheduleTypeText(s.type)} · {s.teamName || s.routeName || '未分配'}
                        </Text>
                        <Text className={styles.scheduleSub}>{s.notes || '无备注'}</Text>
                      </View>
                      <Text className={classnames(styles.scheduleStatus, getScheduleStatusClass(s.status))}>
                        {getGuideStatusText(s.status)}
                      </Text>
                    </View>
                  ))
                ) : (
                  <View className={styles.scheduleItem} style={{ borderLeftColor: '#C9CDD4', background: '#FAFBFC' }}>
                    <Text className={styles.scheduleTime} style={{ color: '#86909C' }}>
                      全天
                    </Text>
                    <View className={styles.scheduleContent}>
                      <Text className={styles.scheduleTitle} style={{ color: '#86909C' }}>暂无排班</Text>
                      <Text className={styles.scheduleSub}>可安排新任务或安排休息</Text>
                    </View>
                    <Text className={classnames(styles.scheduleStatus, getScheduleStatusClass('rest'))}>
                      空闲
                    </Text>
                  </View>
                )}
              </View>
            </View>
          ))
        ) : (
          <View className={styles.emptyState}>
            <Text className={styles.emptyIcon}>📅</Text>
            <Text className={styles.emptyText}>当日暂无排班安排</Text>
          </View>
        )}

        <View style={{ height: 40 }}></View>
      </ScrollView>
    </View>
  );
};

export default SchedulePage;
