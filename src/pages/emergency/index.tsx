import React, { useState, useMemo } from 'react';
import { View, Text, ScrollView } from '@tarojs/components';
import Taro from '@tarojs/taro';
import styles from './index.module.scss';
import { useAppStore } from '@/store/useAppStore';
import { EmergencyContact, EmergencyProtocol, RetreatRoute } from '@/types';
import { getDifficultyText } from '@/utils';
import classnames from 'classnames';
import dayjs from 'dayjs';

const avatarColors = [
  'linear-gradient(135deg, #2E7D32 0%, #66BB6A 100%)',
  'linear-gradient(135deg, #1677FF 0%, #4096FF 100%)',
  'linear-gradient(135deg, #722ED1 0%, #9254DE 100%)',
  'linear-gradient(135deg, #FA8C16 0%, #FFC53D 100%)',
  'linear-gradient(135deg, #F5222D 0%, #FF7875 100%)',
  'linear-gradient(135deg, #13C2C2 0%, #36CFC9 100%)',
];

interface DrillRecord {
  id: string;
  drillTime: string;
  contactName: string;
  contactPhone: string;
  isSatellite: boolean;
  result: 'success' | 'partial' | 'cancelled';
  resultText: string;
  note: string;
}

const STORAGE_DRILL_KEY = 'emergency_sos_drill_records';

const EmergencyPage: React.FC = () => {
  const { emergencyContacts, emergencyProtocols, retreatRoutes } = useAppStore();

  const loadDrillRecords = (): DrillRecord[] => {
    try {
      const raw = Taro.getStorageSync(STORAGE_DRILL_KEY);
      if (raw && typeof raw === 'string') return JSON.parse(raw) as DrillRecord[];
      if (Array.isArray(raw)) return raw as DrillRecord[];
      return [];
    } catch {
      return [];
    }
  };

  const saveDrillRecords = (records: DrillRecord[]) => {
    try {
      Taro.setStorageSync(STORAGE_DRILL_KEY, JSON.stringify(records));
    } catch (e) {
      console.error('[Emergency] Save drill records failed:', e);
    }
  };

  const [drillRecords, setDrillRecords] = useState<DrillRecord[]>(() => loadDrillRecords());
  const [showDrillHistory, setShowDrillHistory] = useState(false);

  const altitudeProtocols = useMemo(() => {
    const list = (emergencyProtocols || []).filter(p => p.category === 'altitude');
    const severityOrder: Record<string, number> = { mild: 1, moderate: 2, severe: 3, critical: 4 };
    return list.sort((a, b) => (severityOrder[a.severity] || 0) - (severityOrder[b.severity] || 0));
  }, [emergencyProtocols]);

  const altitudeBySeverity = useMemo(() => {
    const groups: Record<string, EmergencyProtocol[]> = {};
    altitudeProtocols.forEach(p => {
      if (!groups[p.severity]) groups[p.severity] = [];
      groups[p.severity].push(p);
    });
    return groups;
  }, [altitudeProtocols]);

  const otherProtocols = useMemo(() => {
    return (emergencyProtocols || []).filter(p => p.category !== 'altitude');
  }, [emergencyProtocols]);

  const otherByCategory = useMemo(() => {
    const groups: Record<string, { label: string; icon: string; color: string; list: EmergencyProtocol[] }> = {
      injury: { label: '外伤/摔伤', icon: '🩹', color: '#1677FF', list: [] },
      weather: { label: '天气相关', icon: '🌨️', color: '#13C2C2', list: [] },
      equipment: { label: '装备故障', icon: '🛠️', color: '#722ED1', list: [] },
      navigation: { label: '迷路/导航', icon: '🧭', color: '#FA8C16', list: [] }
    };
    otherProtocols.forEach(p => {
      if (groups[p.category]) {
        groups[p.category].list.push(p);
      } else {
        if (!groups['_other']) {
          groups['_other'] = { label: '其他应急', icon: '⚠️', color: '#86909C', list: [] };
        }
        groups['_other'].list.push(p);
      }
    });
    return groups;
  }, [otherProtocols]);

  const sortedContacts = useMemo(() => {
    return [...(emergencyContacts || [])].sort((a, b) => (a.priority || 99) - (b.priority || 99));
  }, [emergencyContacts]);

  const satelliteContact = useMemo(
    () => sortedContacts.find(c => c.satellitePhone && c.satellitePhone.trim().length > 0),
    [sortedContacts]
  );

  const handleCall = (contact: EmergencyContact) => {
    try {
      console.log('[Emergency] Call contact:', contact.name, contact.phone);
      const cleanPhone = (contact.phone || '').replace(/\D/g, '');
      if (!cleanPhone) {
        Taro.showToast({ title: '电话号码无效', icon: 'none' });
        return;
      }
      Taro.makePhoneCall({
        phoneNumber: cleanPhone
      }).catch(err => {
        console.error('[Emergency] Call error:', err);
        Taro.showToast({ title: '拨号失败', icon: 'none' });
      });
    } catch (e) {
      console.error('[Emergency] Call exception:', e);
    }
  };

  const handleSatelliteCall = (contact: EmergencyContact) => {
    try {
      const satPhone = (contact.satellitePhone || '').replace(/[^\d+]/g, '');
      if (!satPhone) {
        Taro.showToast({ title: '卫星电话无效', icon: 'none' });
        return;
      }
      console.log('[Emergency] Call satellite:', contact.name, satPhone);
      Taro.makePhoneCall({
        phoneNumber: satPhone
      }).catch(err => {
        console.error('[Emergency] Satellite call error:', err);
        Taro.showToast({ title: '卫星电话拨号失败', icon: 'none' });
      });
    } catch (e) {
      console.error('[Emergency] Satellite call exception:', e);
    }
  };

  const addDrillRecord = (record: Omit<DrillRecord, 'id'>) => {
    const newRec: DrillRecord = {
      ...record,
      id: `drill_${Date.now()}`
    };
    const next = [newRec, ...drillRecords].slice(0, 50);
    setDrillRecords(next);
    saveDrillRecords(next);
  };

  const executeDrill = (contact: EmergencyContact | null) => {
    try {
      const target = contact || satelliteContact || sortedContacts[0];
      if (!target) {
        Taro.showToast({ title: '无可用联系人', icon: 'none' });
        return;
      }
      const isSat = !!(target.satellitePhone && target.satellitePhone.trim().length > 0);
      const phoneUsed = isSat ? target.satellitePhone! : target.phone;
      const phoneDisplay = isSat ? `卫星电话 ${phoneUsed}` : `电话 ${phoneUsed}`;

      Taro.showLoading({ title: '模拟呼叫中...', mask: true });

      setTimeout(() => {
        Taro.hideLoading();
        Taro.showToast({ title: '模拟呼叫完成', icon: 'success', duration: 2000 });

        addDrillRecord({
          drillTime: dayjs().format('YYYY-MM-DD HH:mm:ss'),
          contactName: target.name || '未知联系人',
          contactPhone: phoneUsed,
          isSatellite: isSat,
          result: 'success',
          resultText: `模拟呼叫${phoneDisplay}成功，联系人响应正常`,
          note: '演练模式：未真实拨号，流程验证通过'
        });

        Taro.showModal({
          title: '✅ 演练记录已保存',
          content: `【演练时间】${dayjs().format('YYYY-MM-DD HH:mm:ss')}\n【模拟联系】${target.name || '未知'}（${isSat ? '卫星电话' : '普通电话'}）\n【呼叫号码】${phoneUsed}\n【演练结果】模拟成功，响应流程正常\n\n可点击底部"演练记录"查看历史`,
          confirmText: '查看历史',
          cancelText: '关闭',
          success: (res) => {
            if (res.confirm) setShowDrillHistory(true);
          }
        });
      }, 2500);
    } catch (e) {
      Taro.hideLoading();
      console.error('[Emergency] Drill error:', e);
    }
  };

  const handleSOS = () => {
    try {
      console.log('[Emergency] SOS button pressed');

      const satName = satelliteContact ? satelliteContact.name : '无卫星联系人';
      const satPhoneDisplay = satelliteContact ? satelliteContact.satellitePhone : '—';

      Taro.showActionSheet({
        itemList: [
          '🔴 真实紧急呼叫（拨打卫星电话）',
          '🎓 演练模式（模拟呼叫，记录存档）',
          '📋 查看演练记录历史'
        ],
        success: (res) => {
          if (res.tapIndex === 0) {
            Taro.showModal({
              title: '🚨 【真实】紧急救援呼叫',
              content: satelliteContact
                ? `即将优先拨打卫星电话：\n📡 ${satName} - ${satPhoneDisplay}\n\n如有需要可后续拨打普通电话或110。是否确认发起？`
                : '未找到卫星电话联系人，将拨打110报警电话。是否确认？',
              confirmText: '确认呼叫',
              cancelText: '取消',
              confirmColor: '#F5222D',
              success: (modalRes) => {
                if (modalRes.confirm) {
                  if (satelliteContact && satelliteContact.satellitePhone) {
                    const cleanSat = satelliteContact.satellitePhone.replace(/[^\d+]/g, '');
                    Taro.makePhoneCall({
                      phoneNumber: cleanSat
                    }).catch(() => {
                      Taro.showToast({ title: '卫星电话无法接通，尝试备用电话', icon: 'none' });
                      const cleanMain = (satelliteContact!.phone || '110').replace(/\D/g, '');
                      Taro.makePhoneCall({ phoneNumber: cleanMain }).catch(() => {
                        Taro.makePhoneCall({ phoneNumber: '110' }).catch(() => {});
                      });
                    });
                  } else {
                    Taro.makePhoneCall({ phoneNumber: '110' }).catch(() => {});
                  }
                }
              }
            });
          } else if (res.tapIndex === 1) {
            Taro.showActionSheet({
              itemList: [
                satelliteContact
                  ? `📡 模拟卫星电话（${satelliteContact.name}）`
                  : '📡 卫星电话联系人（暂无）',
                `📞 模拟主联系人（${sortedContacts[0]?.name || '无'}）`,
                '📋 模拟110报警电话'
              ],
              success: (drillRes) => {
                if (drillRes.tapIndex === 0) {
                  if (satelliteContact) {
                    executeDrill(satelliteContact);
                  } else {
                    Taro.showToast({ title: '无卫星电话联系人', icon: 'none' });
                  }
                } else if (drillRes.tapIndex === 1) {
                  executeDrill(sortedContacts[0] || null);
                } else if (drillRes.tapIndex === 2) {
                  addDrillRecord({
                    drillTime: dayjs().format('YYYY-MM-DD HH:mm:ss'),
                    contactName: '110报警中心',
                    contactPhone: '110',
                    isSatellite: false,
                    result: 'success',
                    resultText: '模拟拨打110成功，警情描述流程正常',
                    note: '演练模式：模拟110报警流程'
                  });
                  Taro.showLoading({ title: '模拟呼叫110...', mask: true });
                  setTimeout(() => {
                    Taro.hideLoading();
                    Taro.showToast({ title: '演练记录已保存', icon: 'success' });
                  }, 2500);
                }
              }
            });
          } else if (res.tapIndex === 2) {
            setShowDrillHistory(true);
          }
        }
      });
    } catch (e) {
      console.error('[Emergency] SOS exception:', e);
      Taro.showToast({ title: 'SOS操作失败', icon: 'none' });
    }
  };

  const handleRetreatClick = (route: RetreatRoute) => {
    try {
      console.log('[Emergency] Retreat route viewed:', route.id);
      const altitudeInfo = `从 ${route.fromAltitude}m 下降至 ${route.toAltitude}m`;
      const hazardsText = (route.hazards && route.hazards.length > 0)
        ? `\n\n⚠️ 潜在风险：\n${route.hazards.map(h => '· ' + h).join('\n')}`
        : '';
      Taro.showModal({
        title: `撤退路线：${route.name || '未命名路线'}`,
        content: `预计耗时：${route.estimatedTime || '未知'}\n难度：${getDifficultyText(route.difficulty)}\n海拔变化：${altitudeInfo}\n总距离：${(route.distance || 0).toFixed(1)}km\n\n${route.description || ''}\n\n途经点：\n${(route.waypoints || []).join('\n')}${hazardsText}`,
        confirmText: '知道了',
        showCancel: false
      });
    } catch (e) {
      console.error('[Emergency] Retreat click error:', e);
    }
  };

  const handleProtocolClick = (protocol: EmergencyProtocol) => {
    try {
      const severityText = getSeverityText(protocol.severity);
      const categoryText = getCategoryText(protocol.category);
      const symptomText = (protocol.symptoms || []).join('、');
      const immediateText = (protocol.immediateActions || []).map((s, i) => `${i + 1}. ${s}`).join('\n');
      const followText = (protocol.followUpActions || []).map((s, i) => `${i + 1}. ${s}`).join('\n');
      const evacuateText = (protocol.evacuationCriteria || []).map((s, i) => `· ${s}`).join('\n');
      const medText = (protocol.medications || []).join('、');

      let content = `【预案类型】${categoryText}\n【严重程度】${severityText}\n\n`;
      content += `【典型症状】${symptomText || '无'}\n\n`;
      content += `【立即处置】\n${immediateText || '无'}\n\n`;
      if (followText) content += `【后续措施】\n${followText}\n\n`;
      if (evacuateText) content += `【撤离指征】\n${evacuateText}\n\n`;
      if (medText) content += `【推荐药物】${medText}`;

      Taro.showModal({
        title: protocol.title || '应急预案',
        content,
        confirmText: '我知道了',
        showCancel: false
      });
    } catch (e) {
      console.error('[Emergency] Protocol click error:', e);
    }
  };

  const getRoleClassByPriority = (priority: number, hasSatellite: boolean) => {
    if (hasSatellite) return styles.satellite;
    const map: Record<number, string> = {
      1: styles.rescue,
      2: styles.hospital,
      3: styles.admin
    };
    return map[priority] || '';
  };

  const getLevelClass = (level: EmergencyProtocol['severity']) => {
    const map: Record<string, string> = {
      mild: styles.mild,
      moderate: styles.moderate,
      severe: styles.severe,
      critical: styles.severe
    };
    return map[level] || styles.mild;
  };

  const getSeverityText = (level: EmergencyProtocol['severity']) => {
    const map: Record<string, string> = {
      mild: '轻度（Ⅰ级）',
      moderate: '中度（Ⅱ级）',
      severe: '重度（Ⅲ级）',
      critical: '危重（Ⅳ级·危及生命）'
    };
    return map[level] || '未知';
  };

  const getSeverityShortText = (level: EmergencyProtocol['severity']) => {
    const map: Record<string, string> = {
      mild: '轻度',
      moderate: '中度',
      severe: '重度',
      critical: '危重'
    };
    return map[level] || '未知';
  };

  const getSeverityIcon = (level: EmergencyProtocol['severity']) => {
    const map: Record<string, string> = {
      mild: 'Ⅰ',
      moderate: 'Ⅱ',
      severe: 'Ⅲ',
      critical: 'Ⅳ'
    };
    return map[level] || '?';
  };

  const getSeverityColor = (level: EmergencyProtocol['severity']) => {
    const map: Record<string, string> = {
      mild: '#52C41A',
      moderate: '#FAAD14',
      severe: '#FF7A45',
      critical: '#F5222D'
    };
    return map[level] || '#86909C';
  };

  const getCategoryText = (category: EmergencyProtocol['category']) => {
    const map: Record<string, string> = {
      altitude: '高原反应',
      injury: '外伤/摔伤',
      weather: '天气相关',
      equipment: '装备故障',
      navigation: '迷路/导航'
    };
    return map[category] || '其他应急';
  };

  const renderProtocolCard = (protocol: EmergencyProtocol) => {
    const severityColor = getSeverityColor(protocol.severity);
    return (
      <View
        key={protocol.id}
        className={styles.protocolItem}
        onClick={() => handleProtocolClick(protocol)}
      >
        <View className={styles.protocolHeader}>
          <View
            className={classnames(styles.protocolLevel, getLevelClass(protocol.severity))}
            style={{ borderColor: severityColor, color: severityColor }}
          >
            {getSeverityIcon(protocol.severity)}
          </View>
          <Text className={styles.protocolTitle}>{protocol.title || '未命名预案'}</Text>
          <Text
            className={classnames(styles.protocolSeverity, getLevelClass(protocol.severity))}
            style={{ color: severityColor, borderColor: severityColor }}
          >
            {getSeverityShortText(protocol.severity)}
          </Text>
        </View>
        <View className={styles.protocolSymptoms}>
          <Text className={styles.symptomLabel}>典型症状：</Text>
          <Text className={styles.symptomText}>
            {(protocol.symptoms || []).slice(0, 4).join('、') || '无'}
          </Text>
        </View>
        <View className={styles.protocolSteps}>
          {(protocol.immediateActions || []).slice(0, 3).map((step, i) => (
            <View key={i} className={styles.stepItem}>
              <View className={styles.stepNum} style={{ background: severityColor + '30', color: severityColor }}>{i + 1}</View>
              <Text className={styles.stepText}>{step}</Text>
            </View>
          ))}
        </View>
        <View className={styles.protocolMore}>
          <Text className={styles.moreText}>👉 点击查看完整步骤（含后续措施、撤离指征、用药建议）</Text>
        </View>
      </View>
    );
  };

  const renderDrillHistory = () => (
    <View className={styles.drillModalMask} onClick={() => setShowDrillHistory(false)}>
      <View className={styles.drillModal} onClick={(e) => e.stopPropagation && e.stopPropagation()}>
        <View className={styles.drillModalHeader}>
          <Text className={styles.drillModalTitle}>🎓 演练记录历史</Text>
          <View
            className={styles.drillModalClose}
            onClick={() => setShowDrillHistory(false)}
          >
            ✕
          </View>
        </View>
        <ScrollView scrollY enhanced showScrollbar={false} style={{ height: 700 }}>
          {drillRecords.length > 0 ? (
            drillRecords.map(rec => (
              <View key={rec.id} className={styles.drillCard}>
                <View className={styles.drillCardHeader}>
                  <Text className={styles.drillTime}>{rec.drillTime}</Text>
                  <Text className={classnames(styles.drillResult, rec.result === 'success' ? styles.drillSuccess : styles.drillPartial)}>
                    {rec.result === 'success' ? '✓ 演练成功' : '部分完成'}
                  </Text>
                </View>
                <View style={{ padding: '0 8rpx 8rpx' }}>
                  <Text className={styles.drillContact}>
                    {rec.isSatellite ? '📡' : '📞'} {rec.contactName}
                    <Text style={{ color: '#86909C', fontSize: 22, marginLeft: 12 }}>
                      {rec.contactPhone}
                    </Text>
                  </Text>
                  <Text className={styles.drillNote}>{rec.resultText}</Text>
                  <Text className={styles.drillNote2}>{rec.note}</Text>
                </View>
              </View>
            ))
          ) : (
            <View style={{ padding: 80, textAlign: 'center' }}>
              <Text style={{ fontSize: 80 }}>📋</Text>
              <Text style={{ fontSize: 26, color: '#86909C', marginTop: 16, display: 'block' }}>
                暂无演练记录
              </Text>
              <Text style={{ fontSize: 22, color: '#C9CDD4', marginTop: 10, display: 'block', lineHeight: 1.6 }}>
                点击SOS按钮选择"演练模式"即可启动模拟呼叫
              </Text>
            </View>
          )}
        </ScrollView>
      </View>
    </View>
  );

  return (
    <View className={styles.container}>
      <View className={styles.emergencyHeader}>
        <Text className={styles.headerTitle}>
          <Text>🚨</Text>
          应急联络中心
        </Text>
        <Text className={styles.headerSubtitle}>安全第一 · 预防为主 · 快速响应</Text>

        <View className={styles.sosButton} onClick={handleSOS}>
          <View className={styles.sosBtnInner}>
            <View className={styles.sosIcon}>🆘</View>
            <View>
              <Text className={styles.sosTextMain}>一键紧急求救</Text>
              <Text className={styles.sosTextSub}>真实呼叫 / 演练模式 / 历史记录</Text>
            </View>
          </View>
        </View>
      </View>

      <ScrollView className={styles.content} scrollY enhanced showScrollbar={false}>
        <View className={styles.section}>
          <View className={styles.sectionHeader}>
            <View className={styles.sectionIcon} style={{ background: 'linear-gradient(135deg, #52C41A20 0%, #73D13D20 100%)' }}>
              <Text>📞</Text>
            </View>
            <Text className={styles.sectionTitle}>应急联络表</Text>
            <Text className={styles.sectionBadge}>{sortedContacts.length}个联系人</Text>
          </View>
          <View className={styles.contactList}>
            {sortedContacts.map((contact, idx) => {
              const hasSatellite = !!(contact.satellitePhone && contact.satellitePhone.trim().length > 0);
              const safeName = contact.name || '未知联系人';
              return (
                <View
                  key={contact.id}
                  className={styles.contactItem}
                >
                  <View
                    className={styles.contactAvatar}
                    style={{ background: avatarColors[idx % avatarColors.length] }}
                  >
                    {safeName.charAt(0)}
                  </View>
                  <View className={styles.contactInfo}>
                    <Text className={styles.contactName}>
                      {safeName}
                      <Text className={classnames(styles.contactRole, getRoleClassByPriority(contact.priority || 3, hasSatellite))}>
                        {contact.role || '联络人'}
                      </Text>
                    </Text>
                    <Text className={styles.contactPhone}>
                      {contact.phone || '暂无电话'}
                      {hasSatellite && (
                        <Text className={styles.phoneTypeTag}>卫星</Text>
                      )}
                    </Text>
                    <Text className={styles.contactSub}>
                      {contact.organization || ''}
                      {contact.location ? ` · ${contact.location}` : ''}
                      {contact.availableHours ? ` · ${contact.availableHours}` : ''}
                    </Text>
                  </View>
                  <View style={{ display: 'flex', flexDirection: 'column', gap: '8rpx' }}>
                    <View
                      className={styles.callBtn}
                      onClick={() => handleCall(contact)}
                    >
                      <Text>📞</Text>
                    </View>
                    {hasSatellite && (
                      <View
                        className={classnames(styles.callBtn, styles.satelliteBtn)}
                        onClick={() => handleSatelliteCall(contact)}
                      >
                        <Text>📡</Text>
                      </View>
                    )}
                  </View>
                </View>
              );
            })}
          </View>
        </View>

        <View className={styles.section}>
          <View className={styles.sectionHeader}>
            <View className={styles.sectionIcon} style={{ background: 'linear-gradient(135deg, #FF787520 0%, #FFA39E20 100%)' }}>
              <Text>⛰️</Text>
            </View>
            <Text className={styles.sectionTitle}>高原反应应急预案</Text>
            <Text className={styles.sectionBadge} style={{ background: '#FFF1F0', color: '#F5222D' }}>
              按病情程度分级
            </Text>
          </View>

          {altitudeProtocols.length > 0 ? (
            <View>
              {(['mild', 'moderate', 'severe', 'critical'] as const).map(sev => {
                const list = altitudeBySeverity[sev];
                if (!list || list.length === 0) return null;
                const sevColor = getSeverityColor(sev);
                const sevLabels: Record<string, { full: string; short: string; hint: string }> = {
                  mild: { full: '轻度（Ⅰ级）', short: '轻度', hint: '可保守处理，密切观察' },
                  moderate: { full: '中度（Ⅱ级）', short: '中度', hint: '需要干预，暂缓前进' },
                  severe: { full: '重度（Ⅲ级）', short: '重度', hint: '立即下撤，准备药物' },
                  critical: { full: '危重（Ⅳ级）', short: '危重', hint: '危及生命，紧急撤退+救援' }
                };
                const label = sevLabels[sev];
                return (
                  <View key={sev} style={{ marginBottom: 24 }}>
                    <View className={styles.severityGroupHeader} style={{ borderLeftColor: sevColor }}>
                      <View style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                        <Text className={styles.severityGroupNum} style={{ color: sevColor, borderColor: sevColor }}>
                          {getSeverityIcon(sev)}
                        </Text>
                        <View>
                          <Text className={styles.severityGroupTitle}>{label.full} - 处置步骤</Text>
                          <Text className={styles.severityGroupHint}>{label.hint}</Text>
                        </View>
                      </View>
                      <Text style={{ fontSize: 22, color: '#86909C' }}>{list.length}个预案</Text>
                    </View>
                    {list.map(p => renderProtocolCard(p))}
                  </View>
                );
              })}
            </View>
          ) : (
            <View style={{ padding: 60, textAlign: 'center', background: '#fff', borderRadius: 16 }}>
              <Text style={{ fontSize: 60 }}>⛰️</Text>
              <Text style={{ fontSize: 26, color: '#86909C', marginTop: 16, display: 'block' }}>
                暂无高反预案数据
              </Text>
            </View>
          )}
        </View>

        <View className={styles.section}>
          <View className={styles.sectionHeader}>
            <View className={styles.sectionIcon} style={{ background: 'linear-gradient(135deg, #1677FF20 0%, #4096FF20 100%)' }}>
              <Text>📦</Text>
            </View>
            <Text className={styles.sectionTitle}>其他应急预案</Text>
            <Text className={styles.sectionBadge}>含{otherProtocols.length}个预案</Text>
          </View>

          {otherProtocols.length > 0 ? (
            Object.keys(otherByCategory).map(catKey => {
              const cat = otherByCategory[catKey];
              if (!cat || !cat.list || cat.list.length === 0) return null;
              return (
                <View key={catKey} style={{ marginBottom: 24 }}>
                  <View className={styles.categoryGroupHeader}>
                    <Text style={{ fontSize: 26, color: cat.color, marginRight: 8 }}>{cat.icon}</Text>
                    <Text className={styles.categoryGroupTitle}>{cat.label}</Text>
                    <Text style={{ fontSize: 22, color: '#86909C', marginLeft: 'auto' }}>{cat.list.length}个预案</Text>
                  </View>
                  {cat.list.map(p => renderProtocolCard(p))}
                </View>
              );
            })
          ) : (
            <View style={{ padding: 60, textAlign: 'center', background: '#fff', borderRadius: 16 }}>
              <Text style={{ fontSize: 60 }}>📦</Text>
              <Text style={{ fontSize: 26, color: '#86909C', marginTop: 16, display: 'block' }}>
                暂无其他应急类预案
              </Text>
            </View>
          )}
        </View>

        <View className={styles.section}>
          <View className={styles.sectionHeader}>
            <View className={styles.sectionIcon} style={{ background: 'linear-gradient(135deg, #1677FF20 0%, #4096FF20 100%)' }}>
              <Text>🛤️</Text>
            </View>
            <Text className={styles.sectionTitle}>紧急撤退路线</Text>
          </View>
          <View>
            {(retreatRoutes || []).map(route => {
              const safeName = route.name || '未命名路线';
              const fromAlt = route.fromAltitude || 0;
              const toAlt = route.toAltitude || 0;
              const dist = route.distance || 0;
              return (
                <View
                  key={route.id}
                  className={styles.retreatItem}
                  onClick={() => handleRetreatClick(route)}
                >
                  <View className={styles.retreatHeader}>
                    <View className={styles.retreatIcon}>🚁</View>
                    <Text className={styles.retreatName}>{safeName}</Text>
                    <Text className={styles.retreatTime}>⏱ {route.estimatedTime || '未知'}</Text>
                  </View>
                  <Text className={styles.retreatDesc}>{route.description || '暂无描述'}</Text>
                  <View className={styles.retreatMeta}>
                    <Text className={styles.metaTag}>📏 {dist.toFixed(1)}km</Text>
                    <Text className={styles.metaTag}>⛰️ {fromAlt}m → {toAlt}m</Text>
                    <Text className={styles.metaTag}>
                      难度：{getDifficultyText(route.difficulty)}
                    </Text>
                    {(route.hazards && route.hazards.length > 0) && (
                      <Text className={styles.metaTag} style={{ color: '#F5222D' }}>⚠️ 注意风险</Text>
                    )}
                  </View>
                </View>
              );
            })}
          </View>
        </View>

        <View className={styles.section}>
          <View className={styles.sectionHeader} onClick={() => setShowDrillHistory(true)} style={{ cursor: 'pointer' }}>
            <View className={styles.sectionIcon} style={{ background: 'linear-gradient(135deg, #722ED120 0%, #9254DE20 100%)' }}>
              <Text>🎓</Text>
            </View>
            <Text className={styles.sectionTitle}>演练记录</Text>
            <Text className={styles.sectionBadge} style={{ background: '#F9F0FF', color: '#722ED1' }}>
              共{drillRecords.length}次 · 点击查看
            </Text>
          </View>
          {drillRecords.length > 0 && (
            <View className={styles.drillPreview}>
              <Text className={styles.drillPreviewTime}>{drillRecords[0].drillTime}</Text>
              <Text className={styles.drillPreviewText}>
                {drillRecords[0].isSatellite ? '📡' : '📞'} {drillRecords[0].contactName} · {drillRecords[0].result === 'success' ? '演练成功' : '部分完成'}
              </Text>
            </View>
          )}
        </View>

        <View style={{ height: 40 }}></View>
      </ScrollView>

      {showDrillHistory && renderDrillHistory()}
    </View>
  );
};

export default EmergencyPage;
