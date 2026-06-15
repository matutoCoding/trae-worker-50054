import React, { useMemo } from 'react';
import { View, Text, ScrollView } from '@tarojs/components';
import Taro from '@tarojs/taro';
import styles from './index.module.scss';
import { useAppStore } from '@/store/useAppStore';
import { EmergencyContact, EmergencyProtocol, RetreatRoute } from '@/types';
import { getDifficultyText } from '@/utils';
import classnames from 'classnames';

const avatarColors = [
  'linear-gradient(135deg, #2E7D32 0%, #66BB6A 100%)',
  'linear-gradient(135deg, #1677FF 0%, #4096FF 100%)',
  'linear-gradient(135deg, #722ED1 0%, #9254DE 100%)',
  'linear-gradient(135deg, #FA8C16 0%, #FFC53D 100%)',
  'linear-gradient(135deg, #F5222D 0%, #FF7875 100%)',
  'linear-gradient(135deg, #13C2C2 0%, #36CFC9 100%)',
];

const EmergencyPage: React.FC = () => {
  const { emergencyContacts, emergencyProtocols, retreatRoutes } = useAppStore();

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

  const handleSOS = () => {
    try {
      console.log('[Emergency] SOS button pressed');

      const satelliteContact = emergencyContacts.find(c => c.satellitePhone && c.satellitePhone.trim().length > 0);
      const satPhoneDisplay = satelliteContact ? satelliteContact.satellitePhone : '暂无卫星电话';
      const mainPhoneDisplay = satelliteContact ? satelliteContact.phone : '110';

      Taro.showModal({
        title: '🚨 紧急救援呼叫',
        content: satelliteContact
          ? `即将优先拨打卫星电话：\n📡 ${satelliteContact.name} - ${satPhoneDisplay}\n\n如有需要可后续拨打普通电话或110。是否确认发起？`
          : '未找到卫星电话联系人，将拨打110报警电话。是否确认？',
        confirmText: '确认呼叫',
        cancelText: '取消',
        confirmColor: '#F5222D',
        success: (res) => {
          if (res.confirm) {
            if (satelliteContact && satelliteContact.satellitePhone) {
              const cleanSat = satelliteContact.satellitePhone.replace(/[^\d+]/g, '');
              Taro.makePhoneCall({
                phoneNumber: cleanSat
              }).catch(() => {
                Taro.showToast({ title: '卫星电话无法接通，尝试备用电话', icon: 'none' });
                const cleanMain = (satelliteContact.phone || '110').replace(/\D/g, '');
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
    } catch (e) {
      console.error('[Emergency] SOS exception:', e);
      Taro.showToast({ title: 'SOS操作失败', icon: 'none' });
    }
  };

  const handleRetreatClick = (route: RetreatRoute) => {
    try {
      console.log('[Emergency] Retreat route viewed:', route.id);
      const altitudeInfo = `从 ${route.fromAltitude}m 下降至 ${route.toAltitude}m`;
      Taro.showModal({
        title: `撤退路线：${route.name || '未命名路线'}`,
        content: `预计耗时：${route.estimatedTime || '未知'}\n难度：${getDifficultyText(route.difficulty)}\n海拔变化：${altitudeInfo}\n总距离：${(route.distance || 0).toFixed(1)}km\n\n${route.description || ''}\n\n途经点：\n${(route.waypoints || []).join('\n')}`,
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
      const symptomText = (protocol.symptoms || []).join('、');
      const immediateText = (protocol.immediateActions || []).map((s, i) => `${i + 1}. ${s}`).join('\n');
      const followText = (protocol.followUpActions || []).map((s, i) => `${i + 1}. ${s}`).join('\n');
      const evacuateText = (protocol.evacuationCriteria || []).map((s, i) => `· ${s}`).join('\n');
      const medText = (protocol.medications || []).join('、');

      let content = `【严重程度】${severityText}\n\n`;
      content += `【典型症状】${symptomText || '无'}\n\n`;
      content += `【立即处置】\n${immediateText || '无'}\n\n`;
      if (followText) {
        content += `【后续措施】\n${followText}\n\n`;
      }
      if (evacuateText) {
        content += `【撤离指征】\n${evacuateText}\n\n`;
      }
      if (medText) {
        content += `【推荐药物】${medText}`;
      }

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

  const sortedProtocols = useMemo(() => {
    const severityOrder: Record<string, number> = {
      mild: 1,
      moderate: 2,
      severe: 3,
      critical: 4
    };
    return [...emergencyProtocols].sort((a, b) => (severityOrder[a.severity] || 0) - (severityOrder[b.severity] || 0));
  }, [emergencyProtocols]);

  const sortedContacts = useMemo(() => {
    return [...emergencyContacts].sort((a, b) => (a.priority || 99) - (b.priority || 99));
  }, [emergencyContacts]);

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
              <Text className={styles.sosTextSub}>优先拨打卫星电话 · 备用110</Text>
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
                      <Text className={classnames(styles.contactRole, getRoleClassByPriority(contact.priority || 3, hasSatellite)}>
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
          </View>
          <View>
            {sortedProtocols.map(protocol => {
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
        })}
          </View>
        </View>

        <View className={styles.section}>
          <View className={styles.sectionHeader}>
            <View className={styles.sectionIcon} style={{ background: 'linear-gradient(135deg, #1677FF20 0%, #4096FF20 100%)' }}>
              <Text>🛤️</Text>
            </View>
            <Text className={styles.sectionTitle}>紧急撤退路线</Text>
          </View>
          <View>
            {retreatRoutes.map(route => {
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

        <View style={{ height: 40 }}></View>
      </ScrollView>
    </View>
  );
};

export default EmergencyPage;
