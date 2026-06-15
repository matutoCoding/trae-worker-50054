import { WeatherAlert, CampCheckIn, ExpeditionLog } from '@/types';

export const weatherAlerts: WeatherAlert[] = [
  {
    id: 'wa001',
    date: '2026-06-16',
    region: '四姑娘山区域',
    altitude: 3500,
    condition: 'sunny',
    temperatureMin: 8,
    temperatureMax: 22,
    windSpeed: 15,
    humidity: 45,
    visibility: 30,
    warningLevel: 'normal',
    advice: '天气良好，适合登山活动，注意防晒和补水'
  },
  {
    id: 'wa002',
    date: '2026-06-16',
    region: '四姑娘山主峰区',
    altitude: 5000,
    condition: 'windy',
    temperatureMin: -5,
    temperatureMax: 5,
    windSpeed: 45,
    humidity: 60,
    visibility: 15,
    warningLevel: 'caution',
    advice: '高海拔区域风力较大，注意保暖和防风，冲顶需评估风力情况'
  },
  {
    id: 'wa003',
    date: '2026-06-17',
    region: '四姑娘山区域',
    altitude: 3500,
    condition: 'cloudy',
    temperatureMin: 6,
    temperatureMax: 18,
    windSpeed: 20,
    humidity: 55,
    visibility: 25,
    warningLevel: 'normal',
    advice: '阴天，准备好雨衣，注意天气变化'
  },
  {
    id: 'wa004',
    date: '2026-06-18',
    region: '四姑娘山区域',
    altitude: 3500,
    condition: 'rain',
    temperatureMin: 5,
    temperatureMax: 15,
    windSpeed: 25,
    humidity: 80,
    visibility: 10,
    warningLevel: 'warning',
    advice: '预计有中雨，不建议登山活动，已在山上的队伍注意安全，可考虑提前下撤'
  },
  {
    id: 'wa005',
    date: '2026-06-16',
    region: '哈巴雪山区域',
    altitude: 4000,
    condition: 'sunny',
    temperatureMin: 5,
    temperatureMax: 20,
    windSpeed: 12,
    humidity: 50,
    visibility: 35,
    warningLevel: 'normal',
    advice: '天气晴好，攀登条件佳'
  },
  {
    id: 'wa006',
    date: '2026-06-16',
    region: '玉珠峰区域',
    altitude: 5500,
    condition: 'snow',
    temperatureMin: -12,
    temperatureMax: -3,
    windSpeed: 35,
    humidity: 70,
    visibility: 5,
    warningLevel: 'warning',
    advice: '高海拔区域降雪，能见度低，建议停止活动，等待天气好转'
  }
];

export const campCheckIns: CampCheckIn[] = [
  {
    id: 'ci001',
    teamId: 't001',
    teamName: '2026端午四姑娘山大峰队',
    campName: '日隆镇',
    altitude: 3200,
    checkInTime: '2026-06-10 16:30',
    weather: '多云转晴',
    memberCount: 5,
    healthReport: '全员到达，状态良好，2人有轻微头痛，已服药',
    progress: '第1天：行程顺利，按时抵达',
    nextDestination: '大峰大本营',
    guideNotes: '今晚早点休息，明天6点出发，全程约6小时'
  },
  {
    id: 'ci002',
    teamId: 't001',
    teamName: '2026端午四姑娘山大峰队',
    campName: '大峰大本营',
    altitude: 4300,
    checkInTime: '2026-06-11 15:00',
    weather: '晴，微风',
    memberCount: 5,
    healthReport: '全员状态良好，血氧在85-92之间',
    progress: '第2天：徒步6小时到达，途中休息4次',
    nextDestination: '冲顶 -> 下撤日隆镇',
    guideNotes: '今晚10点休息，凌晨2点起床准备冲顶'
  },
  {
    id: 'ci003',
    teamId: 't001',
    teamName: '2026端午四姑娘山大峰队',
    campName: '大峰顶峰',
    altitude: 5025,
    checkInTime: '2026-06-12 06:50',
    weather: '晴朗无云，日出绝美',
    memberCount: 5,
    healthReport: '全员登顶成功！1人有轻微高反，已吸氧缓解',
    progress: '第3天：冲顶成功，用时4小时50分',
    nextDestination: '返回日隆镇',
    guideNotes: '顶峰停留30分钟拍照，下撤时注意路滑'
  },
  {
    id: 'ci004',
    teamId: 't004',
    teamName: '2026春季那玛峰队',
    campName: '子梅村',
    altitude: 3400,
    checkInTime: '2026-04-20 17:00',
    weather: '晴朗',
    memberCount: 6,
    healthReport: '全员状态良好',
    progress: '第1天：顺利抵达',
    nextDestination: 'BC大本营',
    guideNotes: '明天早起，徒步到BC约5小时'
  },
  {
    id: 'ci005',
    teamId: 't004',
    teamName: '2026春季那玛峰队',
    campName: 'C1营地',
    altitude: 4800,
    checkInTime: '2026-04-22 14:30',
    weather: '多云',
    memberCount: 6,
    healthReport: '全员状态良好，血氧88-94',
    progress: '第3天：顺利到达C1',
    nextDestination: '冲顶准备',
    guideNotes: '明天在C1休整适应，后天冲顶'
  },
  {
    id: 'ci006',
    teamId: 't004',
    teamName: '2026春季那玛峰队',
    campName: '那玛峰顶峰',
    altitude: 5588,
    checkInTime: '2026-04-24 07:15',
    weather: '晴空万里，贡嘎主峰清晰可见',
    memberCount: 6,
    healthReport: '6人全员登顶，状态良好',
    progress: '第5天：冲顶成功，全程安全',
    nextDestination: '下撤返回成都',
    guideNotes: '全程完美，感谢全队配合'
  }
];

export const expeditionLogs: ExpeditionLog[] = [
  {
    id: 'el001',
    teamId: 't004',
    teamName: '2026春季那玛峰队',
    routeName: '那玛峰攀登',
    startDate: '2026-04-20',
    endDate: '2026-04-25',
    guideName: '陈攀登',
    memberCount: 6,
    success: true,
    summary: '2026年春季那玛峰攀登活动圆满完成，全队6名队员和1名向导成功登顶海拔5588米的那玛峰主峰。整个行程天气良好，队员状态稳定，没有出现严重高原反应或安全事故。',
    highlights: [
      '全队6人100%登顶率',
      '登顶当日天气极佳，清晰看到贡嘎主峰',
      '队员配合默契，团队氛围极佳',
      '全程无重大安全事件'
    ],
    challenges: [
      'C1至冲顶路段有硬冰，需全程佩戴冰爪',
      '部分路段风较大，体感温度偏低',
      '1名队员第2天出现轻微高反，第3天恢复'
    ],
    lessonsLearned: [
      '冲顶日建议提前1小时出发，可避开上午强风',
      'C1营地可多准备一天适应时间，提升登顶率',
      '建议携带便携高压锅，提升营地伙食质量'
    ],
    dailyLogs: [
      { day: 1, date: '2026-04-20', campName: '子梅村', altitude: 3400, weather: '晴', activities: '成都出发，经康定到达子梅村，车程8小时，入住民宿', healthStatus: '全员健康', notes: '车程较长，建议中途多休息' },
      { day: 2, date: '2026-04-21', campName: 'BC大本营', altitude: 4000, weather: '晴间多云', activities: '徒步5小时到达BC，沿途穿越原始森林和高山草甸', healthStatus: '全员良好，1人轻微头痛', incidents: undefined, notes: '森林路段坡度较大，注意保存体力' },
      { day: 3, date: '2026-04-22', campName: 'C1营地', altitude: 4800, weather: '多云', activities: '从BC向C1进发，经过碎石坡路段，约6小时到达', healthStatus: '全员状态可', notes: '碎石坡路段注意落石' },
      { day: 4, date: '2026-04-23', campName: 'C1营地', altitude: 4800, weather: '多云转晴', activities: '在C1附近进行海拔适应，短距离徒步训练，检查装备', healthStatus: '全员适应良好', notes: '多喝热水，注意保暖' },
      { day: 5, date: '2026-04-24', campName: 'C1营地（冲顶后返回）', altitude: 4800, weather: '晴空万里', activities: '凌晨2点出发冲顶，7:15成功登顶，停留30分钟拍照，下午2点返回C1', healthStatus: '全员健康', incidents: '无', notes: '冲顶当日天气完美' },
      { day: 6, date: '2026-04-25', campName: '成都', altitude: 500, weather: '阴', activities: '撤营返回子梅村，换乘车返回成都', healthStatus: '全员健康', notes: '旅程结束，安全返回' }
    ],
    archivedAt: '2026-04-28'
  },
  {
    id: 'el002',
    teamId: 't001',
    teamName: '2026五一四姑娘山二峰队',
    routeName: '四姑娘山二峰攀登',
    startDate: '2026-05-01',
    endDate: '2026-05-04',
    guideName: '李雪峰',
    memberCount: 8,
    success: true,
    summary: '五一小长假四姑娘山二峰攀登活动顺利完成，8名队员中7人成功登顶5276米的二峰主峰。1名队员因高反在大本营休息，其余队员全部安全返回。',
    highlights: [
      '7/8队员登顶，登顶率87.5%',
      '登顶日看到壮丽日出',
      '下撤时遇到小降雪，但及时安全返回'
    ],
    challenges: [
      '冲顶日队伍较多，个别路段拥堵',
      '1名队员高原反应较明显，在BC留守',
      '下撤时遇到小雪，路面稍滑'
    ],
    lessonsLearned: [
      '节假日建议错开高峰出发时间',
      '高反应队员的识别和处置流程需要更细化',
      '降雪天气下撤需增加保护措施'
    ],
    dailyLogs: [
      { day: 1, date: '2026-05-01', campName: '日隆镇', altitude: 3200, weather: '晴', activities: '成都出发到日隆镇', healthStatus: '全员良好' },
      { day: 2, date: '2026-05-02', campName: '二峰大本营', altitude: 4200, weather: '晴间多云', activities: '徒步到达二峰BC', healthStatus: '1人出现高反症状', incidents: '1人高反在BC休息' },
      { day: 3, date: '2026-05-03', campName: '日隆镇', altitude: 3200, weather: '小到中雪', activities: '7人凌晨冲顶成功，下撤途中遇雪', healthStatus: '登顶队员状态良好', notes: '下撤时注意防滑' },
      { day: 4, date: '2026-05-04', campName: '成都', altitude: 500, weather: '阴转晴', activities: '全队安全返回成都', healthStatus: '全员恢复' }
    ],
    archivedAt: '2026-05-07'
  }
];
