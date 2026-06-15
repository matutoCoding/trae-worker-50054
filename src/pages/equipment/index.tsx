import React, { useState, useMemo } from 'react';
import { View, Text, ScrollView } from '@tarojs/components';
import Taro from '@tarojs/taro';
import styles from './index.module.scss';
import { useAppStore } from '@/store/useAppStore';
import { Equipment, EquipmentCategory } from '@/types';
import classnames from 'classnames';

type TabKey = 'all' | 'personal' | 'public' | 'emergency';

const tabs: { key: TabKey; label: string }[] = [
  { key: 'all', label: '全部装备' },
  { key: 'personal', label: '个人装备' },
  { key: 'public', label: '公共装备' },
  { key: 'emergency', label: '应急装备' }
];

const categoryIconColors: Record<string, string> = {
  clothing: 'linear-gradient(135deg, #E3F2FD 0%, #BBDEFB 100%)',
  footwear: 'linear-gradient(135deg, #FFF3E0 0%, #FFE0B2 100%)',
  gear: 'linear-gradient(135deg, #E8F5E9 0%, #C8E6C9 100%)',
  protection: 'linear-gradient(135deg, #F3E5F5 0%, #E1BEE7 100%)',
  public: 'linear-gradient(135deg, #E0F7FA 0%, #B2EBF2 100%)',
  emergency: 'linear-gradient(135deg, #FFEBEE 0%, #FFCDD2 100%)'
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
    const totalQuantity = allEquipments.reduce((sum, e) => sum + e.quantity, 0);
    const readyQuantity = allEquipments.reduce((sum, e) => sum + e.readyQuantity, 0);
    const requiredItems = allEquipments.filter(e => e.importance === 'required').length;
    const progress = totalQuantity > 0 ? Math.round((readyQuantity / totalQuantity) * 100) : 0;
    return { totalItems, totalQuantity, readyQuantity, requiredItems, progress };
  }, [allEquipments]);

  const filteredCategories = useMemo(() => {
    let cats = equipmentCategories;
    if (activeTab === 'personal') {
      cats = cats.filter(c => c.type === 'personal');
    } else if (activeTab === 'public') {
      cats = cats.filter(c => c.type === 'public');
    } else if (activeTab === 'emergency') {
      cats = cats.filter(c => c.type === 'emergency');
    }
    return cats;
  }, [equipmentCategories, activeTab]);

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
    const total = category.items.reduce((s, i) => s + i.quantity, 0);
    const ready = category.items.reduce((s, i) => s + i.readyQuantity, 0);
    const percent = total > 0 ? Math.round((ready / total) * 100) : 0;
    return { total, ready, percent };
  };

  const getCountClass = (equip: Equipment) => {
    if (equip.readyQuantity >= equip.quantity) return styles.complete;
    if (equip.readyQuantity > 0) return styles.partial;
    return styles.none;
  };

  const getImportanceClass = (importance: Equipment['importance']) => {
    const map: Record<string, string> = {
      required: styles.required,
      recommended: styles.recommended,
      optional: styles.optional
    };
    return map[importance] || '';
  };

  const getImportanceText = (importance: Equipment['importance']) => {
    const map: Record<string, string> = {
      required: '必备',
      recommended: '建议',
      optional: '可选'
    };
    return map[importance] || '';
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
        <Text className={styles.headerSubtitle}>四姑娘山大峰 · 2024冬季攀登队</Text>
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

        {filteredCategories.map(category => {
          const catProgress = getCategoryProgress(category);
          return (
            <View key={category.id} className={styles.categoryCard}>
              <View className={styles.categoryHeader}>
                <View
                  className={styles.categoryIcon}
                  style={{ background: categoryIconColors[category.id] || '#F2F3F5' }}
                >
                  <Text>{category.icon}</Text>
                </View>
                <View className={styles.categoryInfo}>
                  <Text className={styles.categoryName}>{category.name}</Text>
                  <Text className={styles.categoryProgress}>
                    已备 {catProgress.ready}/{catProgress.total} 件
                  </Text>
                </View>
                <Text className={styles.categoryPercent} style={{
                  color: catProgress.percent >= 100 ? '#2E7D32' :
                    catProgress.percent >= 60 ? '#FAAD14' : '#F5222D'
                }}>
                  {catProgress.percent}%
                </Text>
              </View>
              <View className={styles.equipList}>
                {category.items.map(equip => {
                  const isChecked = checkedItems.has(equip.id);
                  return (
                    <View
                      key={equip.id}
                      className={styles.equipItem}
                      onClick={() => toggleCheck(equip.id)}
                    >
                      <View className={classnames(styles.checkBox, {
                        [styles.checked]: isChecked || equip.readyQuantity >= equip.quantity
                      })}>
                        {(isChecked || equip.readyQuantity >= equip.quantity) && (
                          <Text className={styles.checkIcon}>✓</Text>
                        )}
                      </View>
                      <View className={styles.equipInfo}>
                        <Text className={styles.equipName}>
                          {equip.name}
                          <Text className={classnames(styles.importanceTag, getImportanceClass(equip.importance))}>
                            {getImportanceText(equip.importance)}
                          </Text>
                        </Text>
                        <Text className={styles.equipDesc}>{equip.specification}</Text>
                      </View>
                      <View className={styles.equipCount}>
                        <Text className={classnames(styles.countReady, getCountClass(equip))}>
                          {equip.readyQuantity}
                        </Text>
                        <Text className={styles.countTotal}>/{equip.quantity}件</Text>
                      </View>
                    </View>
                  );
                })}
              </View>
            </View>
          );
        })}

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
