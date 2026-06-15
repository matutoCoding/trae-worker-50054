import React from 'react';
import { View, Text, ScrollView } from '@tarojs/components';
import Taro from '@tarojs/taro';
import styles from './index.module.scss';
import { useAppStore } from '@/store/useAppStore';
import { EmergencyContact, EmergencyProtocol, RetreatRoute } from '@/types';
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
    console.log('[Emergency] Call contact:', contact.name, contact.phone);
    Taro.makePhoneCall({
      phoneNumber: contact.phone.replace(/\D/g, '')
    }).catch(err => {
      console.error('[Emergency] Call error:', err);
      Taro.showToast({ title: '拨号失败', icon: 'none' });
    });
  };

  const handleSOS = () => {
    console.log('[Emergency] SOS button pressed');
    Taro.showModal({
      title: '🚨 紧急救援呼叫',
      content: '即将拨打紧急救援电话 110 + 卫星电话。是否确认发起？',
      confirmText: '确认呼叫',
      cancelText: '取消',
      confirmColor: '#F5222D',
      success: (res) => {
        if (res.confirm) {
          const satelliteContact = emergencyContacts.find(c => c.type === 'satellite');
          if (satelliteContact) {
            Taro.makePhoneCall({
              phoneNumber: satelliteContact.phone.replace(/\D/g, '')
            }).catch(() => {
              Taro.makePhoneCall({ phoneNumber: '110' }).catch(() => {});
            });
          } else {
            Taro.makePhoneCall({ phoneNumber: '110' }).catch(() => {});
          }
        }
      }
    });
  };

  const handleRetreatClick = (route: RetreatRoute) => {
    console.log('[Emergency] Retreat route viewed:', route.id);
    Taro.showModal({
      title: `撤退路线：${route.name}`,
      content: `预计耗时：${route.estimatedTime}\n难度：${route.difficulty}\n\n${route.description}\n\n途经：${route.waypoints.join(' → ')}`,
      confirmText: '知道了',
      showCancel: false
    });
  };

  const getRoleClass = (type: EmergencyContact['type']) => {
    const map: Record<string, string> = {
      satellite: styles.satellite,
      hospital: styles.hospital,
      rescue: styles.rescue,
      admin: styles.admin
    };
    return map[type] || '';
  };

  const getRoleText = (type: EmergencyContact['type']) => {
    const map: Record<string, string> = {
      guide: '首席向导',
      satellite: '卫星电话',
      hospital: '定点医院',
      rescue: '救援队',
      admin: '林草局',
      base: '大本营值班'
    };
    return map[type] || type;
  };

  const getLevelClass = (level: EmergencyProtocol['severity']) => {
    const map: Record<string, string> = {
      mild: styles.mild,
      moderate: styles.moderate,
      severe: styles.severe
    };
    return map[level] || '';
  };

  const getSeverityText = (level: EmergencyProtocol['severity']) => {
    const map: Record<string, string> = {
      mild: '轻度',
      moderate: '中度',
      severe: '重度'
    };
    return map[level] || level;
  };

  const getSeverityIcon = (level: EmergencyProtocol['severity']) => {
    const map: Record<string, string> = {
      mild: 'Ⅰ',
      moderate: 'Ⅱ',
      severe: 'Ⅲ'
    };
    return map[level] || '?';
  };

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
              <Text className={styles.sosTextSub}>同时拨打卫星电话 + 110救援</Text>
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
            <Text className={styles.sectionBadge}>{emergencyContacts.length}个联系人</Text>
          </View>
          <View className={styles.contactList}>
            {emergencyContacts.map((contact, idx) => (
              <View
                key={contact.id}
                className={styles.contactItem}
              >
                <View
                  className={styles.contactAvatar}
                  style={{ background: avatarColors[idx % avatarColors.length] }}
                >
                  {contact.name.charAt(0)}
                </View>
                <View className={styles.contactInfo}>
                  <Text className={styles.contactName}>
                    {contact.name}
                    <Text className={classnames(styles.contactRole, getRoleClass(contact.type))}>
                      {getRoleText(contact.type)}
                    </Text>
                  </Text>
                  <Text className={styles.contactPhone}>
                    {contact.phone}
                    {contact.isSatellite && (
                      <Text className={styles.phoneTypeTag}>卫星</Text>
                    )}
                  </Text>
                </View>
                <View
                  className={styles.callBtn}
                  onClick={() => handleCall(contact)}
                >
                  <Text>📞</Text>
                </View>
              </View>
            ))}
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
            {emergencyProtocols.map(protocol => (
              <View key={protocol.id} className={styles.protocolItem}>
                <View className={styles.protocolHeader}>
                  <View className={classnames(styles.protocolLevel, getLevelClass(protocol.severity))}>
                    {getSeverityIcon(protocol.severity)}
                  </View>
                  <Text className={styles.protocolTitle}>{protocol.name}</Text>
                  <Text className={classnames(styles.protocolSeverity, getLevelClass(protocol.severity))}>
                    {getSeverityText(protocol.severity)}
                  </Text>
                </View>
                <View className={styles.protocolSteps}>
                  {protocol.steps.map((step, i) => (
                    <View key={i} className={styles.stepItem}>
                      <View className={styles.stepNum}>{i + 1}</View>
                      <Text className={styles.stepText}>{step}</Text>
                    </View>
                  ))}
                </View>
              </View>
            ))}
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
            {retreatRoutes.map(route => (
              <View
                key={route.id}
                className={styles.retreatItem}
                onClick={() => handleRetreatClick(route)}
              >
                <View className={styles.retreatHeader}>
                  <View className={styles.retreatIcon}>🚁</View>
                  <Text className={styles.retreatName}>{route.name}</Text>
                  <Text className={styles.retreatTime}>⏱ {route.estimatedTime}</Text>
                </View>
                <Text className={styles.retreatDesc}>{route.description}</Text>
                <View className={styles.retreatMeta}>
                  <Text className={styles.metaTag}>📏 {route.distance}</Text>
                  <Text className={styles.metaTag}>⛰️ {route.maxAltitude}</Text>
                  <Text className={styles.metaTag}>
                    难度：{route.difficulty === 'easy' ? '简单' :
                      route.difficulty === 'medium' ? '中等' : '困难'}
                  </Text>
                </View>
              </View>
            ))}
          </View>
        </View>

        <View style={{ height: 40 }}></View>
      </ScrollView>
    </View>
  );
};

export default EmergencyPage;
