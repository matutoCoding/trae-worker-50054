import React, { useState, useMemo } from 'react';
import { View, Text, ScrollView } from '@tarojs/components';
import Taro from '@tarojs/taro';
import styles from './index.module.scss';
import { useAppStore } from '@/store/useAppStore';
import { Guide, ScheduleItem as ScheduleItemType } from '@/types';
import { getCertificationText, getGuideStatusText, getGuideStatusColor, getShiftTypeText } from '@/utils';
import classnames from 'classnames';

const SchedulePage: React.FC = () => {
  const { guides, schedules } = useAppStore();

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

  const findFirstScheduleIndex = useMemo(() => {
    for (let i = 0; i < weekDates.length; i++) {
      if (schedules.some(s => s.date === weekDates[i].fullDate)) {
        return i;
      }
    }
    return 0;
  }, [weekDates, schedules]);

  const [selectedDate, setSelectedDate] = useState(findFirstScheduleIndex);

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
    });
  }, [guides, filteredSchedules]);

  const handleDateClick = (key: number) => {
    try {
      console.log('[Schedule] Date selected:', weekDates[key]?.fullDate);
      setSelectedDate(key);
    } catch (e) {
      console.error('[Schedule] Date click error:', e);
    }
  };

  const getShiftTimeRange = (shiftType: string): { start: string; end: string } => {
    const map: Record<string, { start: string; end: string }> = {
      fullDay: { start: '08:00', end: '20:00' },
      halfDayAM: { start: '08:00', end: '12:00' },
      halfDayPM: { start: '13:00', end: '18:00' },
      onCall: { start: '全天', end: '待命' }
    };
    return map[shiftType] || { start: '08:00', end: '20:00' };
  };

  const getShiftClass = (shiftType: string) => {
    const map: Record<string, string> = {
      fullDay: styles.climbing,
      halfDayAM: styles.training,
      halfDayPM: styles.preparation,
      onCall: styles.rest
    };
    return map[shiftType] || '';
  };

  const getShiftTitleText = (s: ScheduleItemType) => {
    const shiftText = getShiftTypeText(s.shiftType);
    if (s.shiftType === 'onCall') {
      return `${shiftText} · ${s.notes || '随时候命'}`;
    }
    const taskName = s.teamName || '未分配团队';
    return `${shiftText} · ${taskName}`;
  };

  const getCertClass = (level: string) => {
    const map: Record<string, string> = {
      national: styles.senior,
      provincial: styles.intermediate,
      local: styles.junior
    };
    return map[level] || '';
  };

  const estimateAge = (experienceYears: number) => {
    return 22 + experienceYears;
  };

  const handleScheduleClick = (schedule: ScheduleItemType, guide: Guide) => {
    try {
      console.log('[Schedule] Schedule clicked:', schedule.id);
      Taro.showActionSheet({
        itemList: [
          `联系向导：${guide.phone}`,
          schedule.teamId ? '查看团队详情' : (schedule.shiftType === 'onCall' ? '派遣任务' : '查看任务'),
          '调整排班',
          '添加备注'
        ],
        success: (res) => {
          try {
            if (res.tapIndex === 0) {
              Taro.makePhoneCall({ phoneNumber: guide.phone }).catch(() => {});
            } else {
              Taro.showToast({ title: '功能开发中', icon: 'none' });
            }
          } catch (innerErr) {
            console.error('[Schedule] ActionSheet inner error:', innerErr);
            Taro.showToast({ title: '操作失败', icon: 'none' });
          }
        },
        fail: (err) => {
          console.warn('[Schedule] ActionSheet cancelled:', err);
        }
      });
    } catch (e) {
      console.error('[Schedule] Schedule click error:', e);
      Taro.showToast({ title: '操作失败，请重试', icon: 'none' });
    }
  };

  const handleIdleCardClick = (guide: Guide) => {
    try {
      Taro.showActionSheet({
        itemList: [
          `联系向导：${guide.phone}`,
          '安排排班任务',
          '查看向导信息'
        ],
        success: (res) => {
          if (res.tapIndex === 0) {
            Taro.makePhoneCall({ phoneNumber: guide.phone }).catch(() => {});
          } else {
            Taro.showToast({ title: '功能开发中', icon: 'none' });
          }
        }
      });
    } catch (e) {
      console.error('[Schedule] Idle click error:', e);
    }
  };

  const renderStars = (rating: number) => {
    const safeRating = isNaN(rating) ? 4.5 : rating;
    const full = Math.floor(safeRating);
    return '★'.repeat(full) + '☆'.repeat(Math.max(0, 5 - full));
  };

  const dateStr = weekDates[selectedDate]?.dateStr || '今日';
  const fullDate = weekDates[selectedDate]?.fullDate || '';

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
        <Text className={styles.sectionTitle}>排班详情 · {dateStr}</Text>

        {guidesWithSchedules.length > 0 ? (
          guidesWithSchedules.map(({ guide, schedules: guideSchedules }) => {
            const certText = getCertificationText(guide.certificationLevel);
            const age = estimateAge(guide.experienceYears || 0);
            const safeRating = isNaN(guide.rating) ? 4.5 : guide.rating;
            const statusText = getGuideStatusText(guide.status);
            const statusColor = getGuideStatusColor(guide.status);

            return (
              <View key={guide.id} className={styles.guideCard}>
                <View className={styles.guideHeader}>
                  <View className={styles.guideAvatar}>
                    {guide.name ? guide.name.charAt(0) : '向'}
                  </View>
                  <View className={styles.guideInfo}>
                    <View className={styles.guideNameRow}>
                      <Text className={styles.guideName}>{guide.name || '未知向导'}</Text>
                      <Text className={classnames(styles.guideLevel, getCertClass(guide.certificationLevel))}>
                        {certText}
                      </Text>
                    </View>
                    <Text className={styles.guideMeta}>
                      {guide.certificationNumber || '暂无资质编号'} · {guide.experienceYears || 0}年经验 · {age}岁
                    </Text>
                  </View>
                  <View className={styles.ratingScore}>
                    <Text className={styles.ratingNum}>{safeRating.toFixed(1)}</Text>
                    <Text className={styles.ratingStars}>{renderStars(safeRating)}</Text>
                  </View>
                </View>

                <View className={styles.guideTags}>
                  {(guide.specialties || []).slice(0, 4).map((sp, i) => (
                    <View key={i} className={styles.skillTag}>
                      <Text>✓ {sp}</Text>
                    </View>
                  ))}
                  <View className={styles.skillTag}>
                    📞 {guide.phone || '暂无电话'}
                  </View>
                  <View className={styles.skillTag} style={{ borderColor: statusColor, color: statusColor }}>
                    ● {statusText}
                  </View>
                </View>

                <View className={styles.scheduleList}>
                  {guideSchedules.length > 0 ? (
                    guideSchedules.map(s => {
                      const timeRange = getShiftTimeRange(s.shiftType);
                      const timeDisplay = s.shiftType === 'onCall' ? '全天待命' : `${timeRange.start} - ${timeRange.end}`;
                      return (
                        <View
                          key={s.id}
                          className={classnames(styles.scheduleItem, getShiftClass(s.shiftType))}
                          onClick={() => handleScheduleClick(s, guide)}
                        >
                          <Text className={styles.scheduleTime}>
                            {timeDisplay}
                          </Text>
                          <View className={styles.scheduleContent}>
                            <Text className={styles.scheduleTitle}>
                              {getShiftTitleText(s)}
                            </Text>
                            <Text className={styles.scheduleSub}>
                              {s.location ? `📍 ${s.location}` : (s.notes || '无备注')}
                              {s.location && s.notes && s.shiftType !== 'onCall' ? ` · ${s.notes}` : ''}
                            </Text>
                          </View>
                          <Text className={classnames(styles.scheduleStatus, styles.confirmed)}>
                            已确认
                          </Text>
                        </View>
                      );
                    })
                  ) : (
                    <View
                      className={styles.scheduleItem}
                      style={{ borderLeftColor: '#C9CDD4', background: '#FAFBFC' }}
                      onClick={() => handleIdleCardClick(guide)}
                    >
                      <Text className={styles.scheduleTime} style={{ color: '#86909C' }}>
                        全天
                      </Text>
                      <View className={styles.scheduleContent}>
                        <Text className={styles.scheduleTitle} style={{ color: '#86909C' }}>暂无排班</Text>
                        <Text className={styles.scheduleSub}>
                          当前状态：{statusText} · 可安排新任务或安排休息
                        </Text>
                      </View>
                      <Text className={classnames(styles.scheduleStatus, getShiftClass('onCall'))}>
                        空闲
                      </Text>
                    </View>
                  )}
                </View>
              </View>
            );
          })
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
