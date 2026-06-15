import React, { useState, useMemo } from 'react';
import { View, Text, ScrollView } from '@tarojs/components';
import Taro from '@tarojs/taro';
import styles from './index.module.scss';
import { useAppStore } from '@/store/useAppStore';
import { Equipment, EquipmentCategory } from '@/types';
import { getImportanceText, getImportanceColor } from '@/utils';
import classnames from 'classnames';

type TabKey = 'all' | 'personal' | 'public' | 'emergency';

const tabs: { key: TabKey; label: string }[] = [
  { key: 'all', label: '全部装备' },
  { key: 'personal', label: '个人装备' },
  { key: 'public', label: '公共装备' },
  { key: 'emergency', label: '应急装备' }
];

const categoryIconColors: Record<string, string> = {
  ec001: 'linear-gradient(135deg, #E3F2FD 0%, #BBDEFB 100%)',
  ec002: 'linear-gradient(135deg, #FFF3E0 0%, #FFE0B2 100%)',
  ec003: 'linear-gradient(135deg, #E8F5E9 0%, #C8E6C9 100%)',
  ec004: 'linear-gradient(135deg, #F3E5F5 0%, #E1BEE7 100%)',
  ec005: 'linear-gradient(135deg, #E0F7FA 0%, #B2EBF2 100%)',
  ec006: 'linear-gradient(135deg, #FFEBEE 0%, #FFCDD2 100%)'
};

const EquipmentPage: React.FC = () => {
  const { equipmentCategories } = useAppStore();
  const [activeTab, setActiveTab] = useState<TabKey>('all');
  const [checkedItems, setCheckedItems] = useState<Set<string>>(new Set());

  const allEquipments = useMemo(() => {
    return equipmentCategories.flatMap(cat => cat.items);
  }, [equipmentCategories]);

  const totalStats = useMemo(() => {
    const totalItems = allEquipments.length;
    const totalQuantity = allEquipments.reduce((sum, e) => sum + (e.quantity || 0), 0);
    const readyQuantity = allEquipments.reduce((sum, e) => sum + (e.prepared || 0), 0);
    const requiredItems = allEquipments.filter(e => e.importance === 'essential').length;
    const progress = totalQuantity > 0 ? Math.round((readyQuantity / totalQuantity) * 100) : 0;
    return { totalItems, totalQuantity, readyQuantity, requiredItems, progress };
  }, [allEquipments]);

  const filteredCategories = useMemo(() => {
    if (activeTab === 'all') return equipmentCategories || [];
    const filtered: EquipmentCategory[] = [];
    (equipmentCategories || []).forEach(cat => {
      const matchedItems = (cat.items || []).filter(item => item.category === activeTab);
      if (matchedItems.length > 0) {
        filtered.push({
          ...cat,
          items: matchedItems
        });
      }
    });
    return filtered;
  }, [equipmentCategories, activeTab]);

  const currentTabLabel = useMemo(() => {
    const matched = tabs.find(t => t.key === activeTab);
    return matched ? matched.label : '装备';
  }, [activeTab]);

  const toggleCheck = (equipId: string) => {
    setCheckedItems(prev => {
      const next = new Set(prev);
      if (next.has(equipId)) {
        next.delete(equipId);
      } else {
        next.add(equipId);
      }
      return next;
    });
  };

  const getCategoryProgress = (category: EquipmentCategory) => {
    const total = category.items.reduce((s, i) => s + (i.quantity || 0), 0);
    const ready = category.items.reduce((s, i) => s + (i.prepared || 0), 0);
    const percent = total > 0 ? Math.round((ready / total) * 100) : 0;
    return { total, ready, percent };
  };

  const getCountClass = (equip: Equipment) => {
    if (equip.prepared >= equip.quantity) return styles.complete;
    if (equip.prepared > 0) return styles.partial;
    return styles.none;
  };

  const getImportanceClass = (importance: Equipment['importance']) => {
    const map: Record<string, string> = {
      essential: styles.required,
      recommended: styles.recommended,
      optional: styles.optional
    };
    return map[importance] || styles.optional;
  };

  const handleReset = () => {
    console.log('[Equipment] Reset checklist');
    setCheckedItems(new Set());
    Taro.showToast({ title: '已重置检查清单', icon: 'none' });
  };

  const handleConfirm = () => {
    console.log('[Equipment] Confirm checklist, checked:', checkedItems.size);
    Taro.showModal({
      title: '装备检查确认',
      content: `共检查 ${totalStats.readyQuantity}/${totalStats.totalQuantity} 件装备，确认完成度 ${totalStats.progress}%`,
      confirmText: '确认提交',
      cancelText: '继续检查',
      success: (res) => {
        if (res.confirm) {
          Taro.showToast({ title: '装备检查已归档', icon: 'success' });
        }
      }
    });
  };

  return (
    <View className={styles.container}>
      <View className={styles.header}>
        <Text className={styles.headerTitle}>🎒 登山装备清单</Text>
        <Text className={styles.headerSubtitle}>四姑娘山大峰 · 2026端午攀登队</Text>
        <View className={styles.progressWrap}>
          <View className={styles.progressHeader}>
            <Text className={styles.progressLabel}>装备准备进度</Text>
            <Text className={styles.progressPercent}>{totalStats.progress}%</Text>
          </View>
          <View className={styles.progressBar}>
            <View
              className={styles.progressFill}
              style={{ width: `${totalStats.progress}%` }}
            ></View>
          </View>
        </View>
      </View>

      <View className={styles.statRow}>
        <View className={styles.statBox}>
          <Text className={styles.statBoxNum} style={{ color: '#2E7D32' }}>{totalStats.totalItems}</Text>
          <Text className={styles.statBoxLabel}>装备种类</Text>
        </View>
        <View className={styles.statBox}>
          <Text className={styles.statBoxNum} style={{ color: '#1677FF' }}>{totalStats.totalQuantity}</Text>
          <Text className={styles.statBoxLabel}>总件数</Text>
        </View>
        <View className={styles.statBox}>
          <Text className={styles.statBoxNum} style={{ color: '#FF8A50' }}>{totalStats.readyQuantity}</Text>
          <Text className={styles.statBoxLabel}>已备齐</Text>
        </View>
        <View className={styles.statBox}>
          <Text className={styles.statBoxNum} style={{ color: '#F5222D' }}>{totalStats.requiredItems}</Text>
          <Text className={styles.statBoxLabel}>必备项</Text>
        </View>
      </View>

      <View className={styles.content}>
        <ScrollView scrollX enhanced showScrollbar={false} className={styles.tabs}>
          {tabs.map(tab => (
            <View
              key={tab.key}
              className={classnames(styles.tabItem, {
                [styles.tabActive]: activeTab === tab.key
              })}
              onClick={() => {
                console.log('[Equipment] Tab:', tab.key);
                setActiveTab(tab.key);
              }}
            >
              {tab.label}
            </View>
          ))}
        </ScrollView>

        {filteredCategories.length > 0 ? (
          filteredCategories.map(category => {
            const catProgress = getCategoryProgress(category);
            const safeItems = category.items || [];
            return (
              <View key={category.id || Math.random().toString(36)} className={styles.categoryCard}>
                <View className={styles.categoryHeader}>
                  <View
                    className={styles.categoryIcon}
                    style={{ background: categoryIconColors[category.id] || 'linear-gradient(135deg, #F2F3F5 0%, #E5E6EB 100%)' }}
                  >
                    <Text>{category.icon || '📦'}</Text>
                  </View>
                  <View className={styles.categoryInfo}>
                    <Text className={styles.categoryName}>{category.name || '未命名分类'}</Text>
                    <Text className={styles.categoryProgress}>
                      已备 {catProgress.ready}/{catProgress.total} 件
                      {safeItems.length === 0 && ' · 分类为空'}
                    </Text>
                  </View>
                  <Text className={styles.categoryPercent} style={{
                    color: safeItems.length === 0 ? '#C9CDD4' :
                      catProgress.percent >= 100 ? '#2E7D32' :
                      catProgress.percent >= 60 ? '#FAAD14' : '#F5222D'
                  }}>
                    {safeItems.length === 0 ? '—' : `${catProgress.percent}%`}
                  </Text>
                </View>
                {safeItems.length > 0 ? (
                  <View className={styles.equipList}>
                    {safeItems.map(equip => {
                      const isChecked = checkedItems.has(equip.id);
                      const importanceColor = getImportanceColor(equip.importance);
                      return (
                        <View
                          key={equip.id || `${category.id}-${equip.name}`}
                          className={styles.equipItem}
                          onClick={() => equip.id && toggleCheck(equip.id)}
                        >
                          <View className={classnames(styles.checkBox, {
                            [styles.checked]: isChecked || (equip.prepared || 0) >= (equip.quantity || 0)
                          })}>
                            {(isChecked || (equip.prepared || 0) >= (equip.quantity || 0)) && (
                              <Text className={styles.checkIcon}>✓</Text>
                            )}
                          </View>
                          <View className={styles.equipInfo}>
                            <Text className={styles.equipName}>
                              {equip.name || '未命名装备'}
                              <Text
                                className={classnames(styles.importanceTag, getImportanceClass(equip.importance))}
                                style={!styles[equip.importance] ? { background: `${importanceColor}15`, color: importanceColor } : undefined}
                              >
                                {getImportanceText(equip.importance)}
                              </Text>
                            </Text>
                            <Text className={styles.equipDesc}>
                              {equip.notes || equip.subCategory || '标准装备'}
                              {equip.weight ? ` · ${equip.weight}kg` : ''}
                            </Text>
                          </View>
                          <View className={styles.equipCount}>
                            <Text className={classnames(styles.countReady, getCountClass(equip))}>
                              {equip.prepared || 0}
                            </Text>
                            <Text className={styles.countTotal}>/{equip.quantity || 1}件</Text>
                          </View>
                        </View>
                      );
                    })}
                  </View>
                ) : (
                  <View className={styles.catEmpty}>
                    <Text className={styles.catEmptyIcon}>📭</Text>
                    <Text className={styles.catEmptyText}>该分类暂无装备数据</Text>
                    <Text className={styles.catEmptySub}>后续添加后将自动展示</Text>
                  </View>
                )}
              </View>
            );
          })
        ) : (
          <View className={styles.pageEmpty}>
            <Text className={styles.pageEmptyIcon}>🎒</Text>
            <Text className={styles.pageEmptyTitle}>暂无{currentTabLabel}</Text>
            <Text className={styles.pageEmptyDesc}>当前「{currentTabLabel}」分类下还没有装备</Text>
            <Text className={styles.pageEmptyHint}>📌 可以切换到其他分类查看，或后续在该分类下添加装备</Text>
            <View className={styles.tabChips}>
              {tabs.map(t => (
                <View
                  key={t.key}
                  className={classnames(styles.chip, { [styles.chipActive]: activeTab === t.key })}
                  onClick={() => setActiveTab(t.key)}
                >
                  查看{t.label}
                </View>
              ))}
            </View>
          </View>
        )}

        <View style={{ height: 40 }}></View>
      </View>

      <View className={styles.bottomBar}>
        <View className={styles.btnOutline} onClick={handleReset}>
          重置清单
        </View>
        <View className={styles.btnPrimary} onClick={handleConfirm}>
          确认装备检查
        </View>
      </View>
    </View>
  );
};

export default EquipmentPage;
