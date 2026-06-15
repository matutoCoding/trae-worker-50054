import { Guide, ScheduleItem, EmergencyContact, EmergencyProtocol, RetreatRoute, Report } from '@/types';

export const guidesData: Guide[] = [
  {
    id: 'g001',
    name: '李雪峰',
    avatar: 'https://picsum.photos/id/91/200/200',
    phone: '13900001001',
    certificationLevel: 'national',
    certificationNumber: 'NG-2020-00123',
    experienceYears: 8,
    specialties: ['高海拔攀登', '冰雪技术', '救援指挥'],
    languages: ['中文', '英语'],
    status: 'onDuty',
    rating: 4.9,
    totalTrips: 86,
    emergencyContact: '13900002001'
  },
  {
    id: 'g002',
    name: '王雪山',
    avatar: 'https://picsum.photos/id/64/200/200',
    phone: '13900001002',
    certificationLevel: 'national',
    certificationNumber: 'NG-2019-00087',
    experienceYears: 10,
    specialties: ['云南诸峰', '哈巴雪山专家', '户外摄影'],
    languages: ['中文', '藏语'],
    status: 'available',
    rating: 4.8,
    totalTrips: 112,
    emergencyContact: '13900002002'
  },
  {
    id: 'g003',
    name: '陈攀登',
    avatar: 'https://picsum.photos/id/177/200/200',
    phone: '13900001003',
    certificationLevel: 'provincial',
    certificationNumber: 'SC-2021-00456',
    experienceYears: 5,
    specialties: ['贡嘎山区', '技术攀登', '路线规划'],
    languages: ['中文'],
    status: 'available',
    rating: 4.7,
    totalTrips: 54,
    emergencyContact: '13900002003'
  },
  {
    id: 'g004',
    name: '张凌云',
    avatar: 'https://picsum.photos/id/338/200/200',
    phone: '13900001004',
    certificationLevel: 'national',
    certificationNumber: 'NG-2018-00056',
    experienceYears: 12,
    specialties: ['7000米级攀登', '慕士塔格专家', '高反预防'],
    languages: ['中文', '英语', '俄语'],
    status: 'training',
    rating: 5.0,
    totalTrips: 145,
    emergencyContact: '13900002004'
  },
  {
    id: 'g005',
    name: '刘协作',
    avatar: 'https://picsum.photos/id/1027/200/200',
    phone: '13900001005',
    certificationLevel: 'local',
    certificationNumber: 'AB-2022-00123',
    experienceYears: 3,
    specialties: ['协作保障', '营地管理', '物资运输'],
    languages: ['中文', '藏语'],
    status: 'leave',
    rating: 4.6,
    totalTrips: 32,
    emergencyContact: '13900002005'
  },
  {
    id: 'g006',
    name: '赵登山',
    avatar: 'https://picsum.photos/id/237/200/200',
    phone: '13900001006',
    certificationLevel: 'provincial',
    certificationNumber: 'XJ-2020-00234',
    experienceYears: 6,
    specialties: ['昆仑山区', '玉珠峰专家', '路线铺设'],
    languages: ['中文'],
    status: 'available',
    rating: 4.7,
    totalTrips: 68,
    emergencyContact: '13900002006'
  }
];

export const schedulesData: ScheduleItem[] = [
  {
    id: 's001',
    guideId: 'g001',
    guideName: '李雪峰',
    teamId: 't001',
    teamName: '2026端午四姑娘山大峰队',
    date: '2026-06-10',
    shiftType: 'fullDay',
    location: '四姑娘山'
  },
  {
    id: 's002',
    guideId: 'g001',
    guideName: '李雪峰',
    teamId: 't001',
    teamName: '2026端午四姑娘山大峰队',
    date: '2026-06-11',
    shiftType: 'fullDay',
    location: '四姑娘山'
  },
  {
    id: 's003',
    guideId: 'g001',
    guideName: '李雪峰',
    teamId: 't001',
    teamName: '2026端午四姑娘山大峰队',
    date: '2026-06-12',
    shiftType: 'fullDay',
    location: '四姑娘山'
  },
  {
    id: 's004',
    guideId: 'g001',
    guideName: '李雪峰',
    teamId: 't001',
    teamName: '2026端午四姑娘山大峰队',
    date: '2026-06-13',
    shiftType: 'fullDay',
    location: '四姑娘山'
  },
  {
    id: 's005',
    guideId: 'g002',
    guideName: '王雪山',
    teamId: 't002',
    teamName: '2026暑期哈巴雪山队',
    date: '2026-07-15',
    shiftType: 'fullDay',
    location: '哈巴雪山'
  },
  {
    id: 's006',
    guideId: 'g002',
    guideName: '王雪山',
    teamId: 't002',
    teamName: '2026暑期哈巴雪山队',
    date: '2026-07-16',
    shiftType: 'fullDay',
    location: '哈巴雪山'
  },
  {
    id: 's007',
    guideId: 'g002',
    guideName: '王雪山',
    teamId: 't002',
    teamName: '2026暑期哈巴雪山队',
    date: '2026-07-17',
    shiftType: 'fullDay',
    location: '哈巴雪山'
  },
  {
    id: 's008',
    guideId: 'g002',
    guideName: '王雪山',
    teamId: 't002',
    teamName: '2026暑期哈巴雪山队',
    date: '2026-07-18',
    shiftType: 'fullDay',
    location: '哈巴雪山'
  },
  {
    id: 's009',
    guideId: 'g002',
    guideName: '王雪山',
    teamId: 't002',
    teamName: '2026暑期哈巴雪山队',
    date: '2026-07-19',
    shiftType: 'fullDay',
    location: '哈巴雪山'
  },
  {
    id: 's010',
    guideId: 'g006',
    guideName: '赵登山',
    teamId: 't005',
    teamName: '2026夏玉珠峰适应队',
    date: '2026-07-20',
    shiftType: 'fullDay',
    location: '玉珠峰'
  },
  {
    id: 's011',
    guideId: 'g006',
    guideName: '赵登山',
    date: '2026-06-20',
    shiftType: 'onCall',
    notes: '周末待命，如有紧急任务可派遣'
  },
  {
    id: 's012',
    guideId: 'g003',
    guideName: '陈攀登',
    date: '2026-06-21',
    shiftType: 'onCall',
    notes: '周末待命'
  }
];

export const emergencyContacts: EmergencyContact[] = [
  {
    id: 'ec001',
    name: '张队长',
    role: '高山救援队队长',
    phone: '138-0000-9999',
    satellitePhone: '8816-123-456-789',
    organization: '四姑娘山高山救援队',
    altitude: 3200,
    location: '日隆镇',
    availableHours: '24小时',
    priority: 1
  },
  {
    id: 'ec002',
    name: '李医生',
    role: '高原病专家',
    phone: '138-0000-8888',
    satellitePhone: '8816-123-456-788',
    organization: '阿坝州高原病医疗中心',
    altitude: 3200,
    location: '日隆镇卫生院',
    availableHours: '24小时',
    priority: 1
  },
  {
    id: 'ec003',
    name: '四姑娘山景区管理局',
    role: '管理机构',
    phone: '0837-2791-999',
    organization: '四姑娘山风景名胜区管理局',
    altitude: 3100,
    location: '日隆镇',
    availableHours: '08:00-18:00',
    priority: 2
  },
  {
    id: 'ec004',
    name: '哈巴村联络点',
    role: '地方联络',
    phone: '139-0000-7777',
    satellitePhone: '8816-123-456-777',
    organization: '哈巴雪山登山协会',
    altitude: 2700,
    location: '哈巴村',
    availableHours: '24小时',
    priority: 2
  },
  {
    id: 'ec005',
    name: '香格里拉人民医院',
    role: '医疗机构',
    phone: '0887-8222-120',
    organization: '迪庆州香格里拉市人民医院',
    altitude: 3300,
    location: '香格里拉市',
    availableHours: '24小时',
    priority: 2
  },
  {
    id: 'ec006',
    name: '格尔木高原病医院',
    role: '专科医疗',
    phone: '0979-8492-120',
    organization: '格尔木市高原病专科医院',
    altitude: 2800,
    location: '格尔木市',
    availableHours: '24小时',
    priority: 2
  },
  {
    id: 'ec007',
    name: '公司应急指挥部',
    role: '内部协调',
    phone: '138-0000-0001',
    satellitePhone: '8816-123-456-001',
    organization: '巅峰探险公司总部',
    altitude: 500,
    location: '成都市',
    availableHours: '24小时',
    priority: 3
  },
  {
    id: 'ec008',
    name: '全国登山救援热线',
    role: '官方救援',
    phone: '400-600-9999',
    organization: '中国登山协会',
    location: '北京市',
    availableHours: '24小时',
    priority: 3
  }
];

export const emergencyProtocols: EmergencyProtocol[] = [
  {
    id: 'ep001',
    title: '急性高原反应（AMS）',
    category: 'altitude',
    severity: 'mild',
    symptoms: ['头痛', '恶心', '头晕', '失眠', '食欲减退'],
    immediateActions: [
      '立即停止上升，原地休息',
      '补充水分和碳水化合物',
      '服用布洛芬缓解头痛',
      '监测血氧饱和度和心率',
      '如症状加重，考虑下降海拔'
    ],
    followUpActions: [
      '24小时后症状无改善则下降300-500米',
      '必要时服用高原安或红景天',
      '记录症状变化，每2小时评估',
      '通知向导和医疗顾问'
    ],
    evacuationCriteria: ['出现共济失调', '意识模糊', '症状持续加重超过24小时', '静息血氧低于80%'],
    medications: ['布洛芬', '高原安', '红景天', '乙酰唑胺（备用）']
  },
  {
    id: 'ep002',
    title: '高原肺水肿（HAPE）',
    category: 'altitude',
    severity: 'severe',
    symptoms: ['持续干咳', '呼吸困难', '胸闷胸痛', '咳粉色泡沫痰', '静息时呼吸急促', '血氧显著下降'],
    immediateActions: [
      '立即坐位休息，绝对禁止继续上升',
      '保持身体温暖，避免寒冷',
      '高流量吸氧（4-6L/分钟）',
      '服用硝苯地平缓释片',
      '立即联系救援准备下撤'
    ],
    followUpActions: [
      '尽快下降海拔至少1000米',
      '持续吸氧维持血氧90%以上',
      '每30分钟监测生命体征',
      '准备便携式担架转移',
      '联系最近医疗机构'
    ],
    evacuationCriteria: ['吸氧后血氧仍低于85%', '出现意识障碍', '呼吸频率>30次/分', '咳大量粉色泡沫痰'],
    medications: ['硝苯地平', '地塞米松', '氧气', '沙丁胺醇气雾剂']
  },
  {
    id: 'ep003',
    title: '高原脑水肿（HACE）',
    category: 'altitude',
    severity: 'critical',
    symptoms: ['剧烈头痛', '共济失调（走路不稳）', '意识模糊', '幻觉', '昏迷', '视神经乳头水肿'],
    immediateActions: [
      '立即停止一切活动，绝对卧床',
      '高流量吸氧（6-8L/分钟）',
      '静脉注射地塞米松',
      '立即启动紧急下撤程序',
      '呼叫直升机救援（如条件允许）'
    ],
    followUpActions: [
      '必须在2小时内开始下降',
      '目标：下降至少1500米',
      '途中持续吸氧和监测',
      '保持呼吸道通畅',
      '预防吸入性肺炎'
    ],
    evacuationCriteria: ['出现HACE任何症状即需紧急撤离', '意识水平下降', '不能完成简单指令'],
    medications: ['地塞米松', '甘露醇（需医疗人员）', '高流量氧气']
  },
  {
    id: 'ep004',
    title: '失温症',
    category: 'weather',
    severity: 'severe',
    symptoms: ['剧烈寒战', '意识模糊', '动作不协调', '脉搏微弱', '体温<35°C'],
    immediateActions: [
      '立即转移到避风处',
      '更换干衣物，包裹睡袋',
      '躯干核心加温（暖水袋放腋下、腹股沟）',
      '给予温热含糖饮料（清醒时）',
      '禁止按摩四肢和饮酒'
    ],
    followUpActions: [
      '持续监测核心体温',
      '必要时下撤到低海拔温暖地区',
      '严重失温需主动外部加温',
      '预防"复温休克"'
    ],
    evacuationCriteria: ['中度以上失温（体温<32°C）', '意识丧失', '心律失常'],
    medications: ['温热葡萄糖水']
  },
  {
    id: 'ep005',
    title: '滑坠/摔伤',
    category: 'injury',
    severity: 'moderate',
    symptoms: ['局部疼痛肿胀', '畸形', '活动受限', '出血', '皮肤破损'],
    immediateActions: [
      '立即制动，不要强行活动',
      '检查是否有骨折或脊柱损伤',
      '如有出血，立即压迫止血',
      '开放性伤口用干净敷料覆盖',
      '固定可疑骨折部位'
    ],
    followUpActions: [
      '脊柱损伤：绝对禁止搬动，等待专业救援',
      '四肢骨折：使用树枝/登山杖临时固定',
      '每15分钟检查末梢循环',
      '记录受伤时间和情况'
    ],
    evacuationCriteria: ['可疑脊柱或骨盆骨折', '开放性骨折', '无法自行活动', '大量出血不止'],
    medications: ['碘伏', '无菌敷料', '弹性绷带', '夹板', '止痛药']
  }
];

export const retreatRoutes: RetreatRoute[] = [
  {
    id: 'rr001',
    name: '四姑娘山大峰 - 紧急撤营路线',
    fromCamp: '大峰大本营',
    toCamp: '日隆镇',
    fromAltitude: 4300,
    toAltitude: 3200,
    distance: 16,
    estimatedTime: '5-6小时',
    difficulty: 'easy',
    description: '从大本营沿常规登山路线下撤，经打尖包保护站到达日隆镇。路线成熟，沿途有补给点和通讯信号。',
    waypoints: ['大峰大本营 4300m', '碎石坡下段 4000m', '打尖包保护站 3800m', '海子沟步道 3500m', '日隆镇 3200m'],
    hazards: ['雨天碎石坡路滑', '清晨结冰路段', '个别路段有落石风险']
  },
  {
    id: 'rr002',
    name: '四姑娘山大峰C1 - 快速撤退',
    fromCamp: 'C1营地',
    toCamp: '打尖包保护站',
    fromAltitude: 4800,
    toAltitude: 3800,
    distance: 8,
    estimatedTime: '3-4小时',
    difficulty: 'medium',
    description: '从C1营地沿雪坡下撤至大本营再转至打尖包。雪坡路段需注意防滑，建议结组下撤。',
    waypoints: ['C1营地 4800m', '雪坡中段 4500m', '大峰大本营 4300m', '碎石坡 4000m', '打尖包保护站 3800m'],
    hazards: ['雪坡打滑风险', '冰裂缝区域', '天气突变导致路线模糊']
  },
  {
    id: 'rr003',
    name: '哈巴雪山 - 西线撤退',
    fromCamp: 'C1营地',
    toCamp: '哈巴村',
    fromAltitude: 4900,
    toAltitude: 2700,
    distance: 22,
    estimatedTime: '8-10小时',
    difficulty: 'medium',
    description: '经大本营沿杜鹃林西线步道下撤至哈巴村。此路线较为平缓，适合伤病员转移。',
    waypoints: ['C1营地 4900m', '碎石坡 4500m', '大本营 4100m', '杜鹃林 3500m', '哈巴村 2700m'],
    hazards: ['雨季泥滑', '野生动物出没', '部分路段有落石']
  },
  {
    id: 'rr004',
    name: '玉珠峰 - 紧急医疗撤退',
    fromCamp: 'C1营地',
    toCamp: '西大滩',
    fromAltitude: 5600,
    toAltitude: 4100,
    distance: 18,
    estimatedTime: '4-5小时',
    difficulty: 'easy',
    description: '玉珠峰路线坡度平缓，可使用雪地摩托或越野车接应到C1，再换乘越野车直接到达西大滩。',
    waypoints: ['C1营地 5600m', '冰川末端 5400m', 'BC 5050m', '简易公路 4500m', '西大滩 4100m'],
    hazards: ['强风吹袭', '暴风雪导致能见度低', '冰裂缝隐藏在雪下']
  }
];

export const reportsData: Report[] = [
  {
    id: 'rp001',
    teamId: 't001',
    teamName: '2026端午四姑娘山大峰队',
    routeName: '四姑娘山大峰攀登',
    reportNumber: 'DS202606054821',
    submitDate: '2026-06-05',
    startDate: '2026-06-10',
    endDate: '2026-06-13',
    memberCount: 5,
    guideName: '李雪峰',
    localAuthority: '四姑娘山风景名胜区管理局',
    contactPerson: '王主任',
    contactPhone: '0837-2791-999',
    status: 'approved',
    approvalDate: '2026-06-06',
    insuranceProvider: '平安户外保险',
    insurancePolicy: 'PA20260605001234'
  },
  {
    id: 'rp002',
    teamId: 't002',
    teamName: '2026暑期哈巴雪山队',
    routeName: '哈巴雪山攀登',
    reportNumber: 'DS202606102356',
    submitDate: '2026-06-10',
    startDate: '2026-07-15',
    endDate: '2026-07-19',
    memberCount: 3,
    guideName: '王雪山',
    localAuthority: '香格里拉市体育局',
    contactPerson: '李科长',
    contactPhone: '0887-8222-456',
    status: 'submitted'
  },
  {
    id: 'rp003',
    teamId: 't004',
    teamName: '2026春季那玛峰队',
    routeName: '那玛峰攀登',
    reportNumber: 'DS202604105678',
    submitDate: '2026-04-10',
    startDate: '2026-04-20',
    endDate: '2026-04-25',
    memberCount: 6,
    guideName: '陈攀登',
    localAuthority: '甘孜州户外运动管理中心',
    contactPerson: '张主任',
    contactPhone: '0836-2832-789',
    status: 'approved',
    approvalDate: '2026-04-12',
    insuranceProvider: '太平洋户外保险',
    insurancePolicy: 'PC20260410005678'
  },
  {
    id: 'rp004',
    teamId: 't003',
    teamName: '2026国庆半脊峰技术队',
    routeName: '半脊峰攀登',
    reportNumber: 'DS202606018901',
    submitDate: '2026-06-01',
    startDate: '2026-10-01',
    endDate: '2026-10-06',
    memberCount: 2,
    guideName: '待分配',
    localAuthority: '阿坝州户外运动协会',
    contactPerson: '刘秘书长',
    contactPhone: '0837-8822-345',
    status: 'draft'
  }
];
