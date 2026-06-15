import { EquipmentCategory } from '@/types';

export const equipmentCategories: EquipmentCategory[] = [
  {
    id: 'ec001',
    name: '服装类',
    icon: '👕',
    items: [
      {
        id: 'e001',
        name: '冲锋衣（硬壳',
        category: 'personal',
        subCategory: '服装类',
        quantity: 1,
        prepared: 1,
        status: 'ready',
        weight: 0.6,
        importance: 'essential',
        notes: '防水透气级别要求'
      },
      {
        id: 'e002',
        name: '冲锋裤',
        category: 'personal',
        subCategory: '服装类',
        quantity: 1,
        prepared: 1,
        status: 'ready',
        weight: 0.5,
        importance: 'essential'
      },
      {
        id: 'e003',
        name: '抓绒衣',
        category: 'personal',
        subCategory: '服装类',
        quantity: 1,
        prepared: 1,
        status: 'ready',
        weight: 0.4,
        importance: 'essential'
      },
      {
        id: 'e004',
        name: '羽绒服（800蓬以上）',
        category: 'personal',
        subCategory: '服装类',
        quantity: 1,
        prepared: 0,
        status: 'pending',
        weight: 0.8,
        importance: 'essential',
        notes: '冲顶日必备'
      },
      {
        id: 'e005',
        name: '速干内衣裤',
        category: 'personal',
        subCategory: '服装类',
        quantity: 3,
        prepared: 3,
        status: 'ready',
        weight: 0.6,
        importance: 'essential',
        notes: '禁止使用棉质内衣'
      },
      {
        id: 'e006',
        name: '保暖帽',
        category: 'personal',
        subCategory: '服装类',
        quantity: 1,
        prepared: 1,
        status: 'ready',
        weight: 0.1,
        importance: 'essential'
      }
    ]
  },
  {
    id: 'ec002',
    name: '鞋靴类',
    icon: '🥾',
    items: [
      {
        id: 'e010',
        name: '高帮登山靴',
        category: 'personal',
        subCategory: '鞋靴类',
        quantity: 1,
        prepared: 1,
        status: 'ready',
        weight: 2.0,
        importance: 'essential',
        notes: '建议至少提前磨合1个月'
      },
      {
        id: 'e011',
        name: '营地鞋/拖鞋',
        category: 'personal',
        subCategory: '鞋靴类',
        quantity: 1,
        prepared: 1,
        status: 'ready',
        weight: 0.4,
        importance: 'recommended'
      },
      {
        id: 'e012',
        name: '防水雪套',
        category: 'personal',
        subCategory: '鞋靴类',
        quantity: 1,
        prepared: 0,
        status: 'pending',
        weight: 0.2,
        importance: 'essential'
      },
      {
        id: 'e013',
        name: '登山袜（美利奴羊毛',
        category: 'personal',
        subCategory: '鞋靴类',
        quantity: 4,
        prepared: 4,
        status: 'ready',
        weight: 0.4,
        importance: 'essential'
      }
    ]
  },
  {
    id: 'ec003',
    name: '装备类',
    icon: '🎒',
    items: [
      {
        id: 'e020',
        name: '登山包（60L以上）',
        category: 'personal',
        subCategory: '装备类',
        quantity: 1,
        prepared: 1,
        status: 'ready',
        weight: 2.5,
        importance: 'essential'
      },
      {
        id: 'e021',
        name: '冲顶包（30L）',
        category: 'personal',
        subCategory: '装备类',
        quantity: 1,
        prepared: 1,
        status: 'ready',
        weight: 1.0,
        importance: 'recommended'
      },
      {
        id: 'e022',
        name: '登山杖（双杖）',
        category: 'personal',
        subCategory: '装备类',
        quantity: 1,
        prepared: 1,
        status: 'ready',
        weight: 0.6,
        importance: 'essential'
      },
      {
        id: 'e023',
        name: '冰爪（12齿以上）',
        category: 'personal',
        subCategory: '装备类',
        quantity: 1,
        prepared: 0,
        status: 'pending',
        weight: 0.8,
        importance: 'essential',
        notes: '根据线路要求'
      },
      {
        id: 'e024',
        name: '冰镐（技术型）',
        category: 'personal',
        subCategory: '装备类',
        quantity: 1,
        prepared: 0,
        status: 'pending',
        weight: 0.6,
        importance: 'essential'
      },
      {
        id: 'e025',
        name: '头灯+备用电池',
        category: 'personal',
        subCategory: '装备类',
        quantity: 1,
        prepared: 1,
        status: 'ready',
        weight: 0.2,
        importance: 'essential',
        notes: '建议2组备用电池'
      },
      {
        id: 'e026',
        name: '护目镜/太阳镜',
        category: 'personal',
        subCategory: '装备类',
        quantity: 1,
        prepared: 1,
        status: 'ready',
        weight: 0.1,
        importance: 'essential',
        notes: '防紫外线级别'
      },
      {
        id: 'e027',
        name: '睡袋（-15度舒适）',
        category: 'personal',
        subCategory: '装备类',
        quantity: 1,
        prepared: 1,
        status: 'ready',
        weight: 1.5,
        importance: 'essential'
      },
      {
        id: 'e028',
        name: '防潮垫',
        category: 'personal',
        subCategory: '装备类',
        quantity: 1,
        prepared: 1,
        status: 'ready',
        weight: 0.7,
        importance: 'essential'
      }
    ]
  },
  {
    id: 'ec004',
    name: '防护用品',
    icon: '🧤',
    items: [
      {
        id: 'e030',
        name: '保暖手套（防水）',
        category: 'personal',
        subCategory: '防护用品',
        quantity: 1,
        prepared: 1,
        status: 'ready',
        weight: 0.2,
        importance: 'essential'
      },
      {
        id: 'e031',
        name: '抓绒手套',
        category: 'personal',
        subCategory: '装备类',
        quantity: 1,
        prepared: 1,
        status: 'ready',
        weight: 0.1,
        importance: 'recommended'
      },
      {
        id: 'e032',
        name: '防晒霜（SPF50+）',
        category: 'personal',
        subCategory: '防护用品',
        quantity: 1,
        prepared: 1,
        status: 'ready',
        weight: 0.1,
        importance: 'essential'
      },
      {
        id: 'e033',
        name: '唇膏',
        category: 'personal',
        subCategory: '防护用品',
        quantity: 1,
        prepared: 1,
        status: 'ready',
        weight: 0.05,
        importance: 'recommended'
      },
      {
        id: 'e034',
        name: '魔术头巾/面罩',
        category: 'personal',
        subCategory: '装备类',
        quantity: 2,
        prepared: 2,
        status: 'ready',
        weight: 0.1,
        importance: 'essential'
      }
    ]
  },
  {
    id: 'ec005',
    name: '公共装备',
    icon: '⛺',
    items: [
      {
        id: 'e040',
        name: '帐篷（高山帐）',
        category: 'public',
        subCategory: '公共装备',
        quantity: 3,
        prepared: 3,
        status: 'ready',
        weight: 9.0,
        importance: 'essential',
        notes: '4人帐'
      },
      {
        id: 'e041',
        name: '炉具+气罐',
        category: 'public',
        subCategory: '公共装备',
        quantity: 2,
        prepared: 2,
        status: 'ready',
        weight: 3.0,
        importance: 'essential'
      },
      {
        id: 'e042',
        name: '套锅餐具',
        category: 'public',
        subCategory: '公共装备',
        quantity: 2,
        prepared: 2,
        status: 'ready',
        weight: 2.0,
        importance: 'essential'
      },
      {
        id: 'e043',
        name: '主绳（70mm 50m）',
        category: 'public',
        subCategory: '公共装备',
        quantity: 2,
        prepared: 1,
        status: 'repairing',
        weight: 6.0,
        importance: 'essential',
        notes: '其中一条在检查中'
      },
      {
        id: 'e044',
        name: '路绳',
        category: 'public',
        subCategory: '公共装备',
        quantity: 200,
        prepared: 200,
        status: 'ready',
        weight: 14.0,
        importance: 'essential',
        notes: '单位：米'
      },
      {
        id: 'e045',
        name: '对讲机',
        category: 'public',
        subCategory: '公共装备',
        quantity: 5,
        prepared: 5,
        status: 'ready',
        weight: 1.5,
        importance: 'essential'
      },
      {
        id: 'e046',
        name: '卫星电话',
        category: 'public',
        subCategory: '公共装备',
        quantity: 1,
        prepared: 1,
        status: 'ready',
        weight: 0.3,
        importance: 'essential'
      }
    ]
  },
  {
    id: 'ec006',
    name: '应急装备',
    icon: '🏥',
    items: [
      {
        id: 'e050',
        name: '急救包（综合）',
        category: 'emergency',
        subCategory: '应急装备',
        quantity: 2,
        prepared: 2,
        status: 'ready',
        weight: 1.5,
        importance: 'essential',
        notes: '含常用药品'
      },
      {
        id: 'e051',
        name: '高原药箱',
        category: 'emergency',
        subCategory: '应急装备',
        quantity: 1,
        prepared: 1,
        status: 'ready',
        weight: 1.0,
        importance: 'essential',
        notes: '含红景天、高原安、氧气瓶等'
      },
      {
        id: 'e052',
        name: '便携式氧气瓶',
        category: 'emergency',
        subCategory: '应急装备',
        quantity: 10,
        prepared: 8,
        status: 'pending',
        weight: 15.0,
        importance: 'essential',
        notes: '还差2个'
      },
      {
        id: 'e053',
        name: '血氧仪',
        category: 'emergency',
        subCategory: '应急装备',
        quantity: 2,
        prepared: 2,
        status: 'ready',
        weight: 0.2,
        importance: 'essential'
      },
      {
        id: 'e054',
        name: '担架',
        category: 'emergency',
        subCategory: '应急装备',
        quantity: 1,
        prepared: 1,
        status: 'ready',
        weight: 5.0,
        importance: 'essential'
      }
    ]
  }
];
