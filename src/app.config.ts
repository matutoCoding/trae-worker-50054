export default defineAppConfig({
  pages: [
    'pages/routes/index',
    'pages/teams/index',
    'pages/reports/index',
    'pages/mine/index',
    'pages/equipment/index',
    'pages/schedule/index',
    'pages/emergency/index',
    'pages/records/index',
    'pages/routeDetail/index'
  ],
  window: {
    backgroundTextStyle: 'light',
    navigationBarBackgroundColor: '#2E7D32',
    navigationBarTitleText: '巅峰探险向导系统',
    navigationBarTextStyle: 'white',
    backgroundColor: '#F5F7F3'
  },
  tabBar: {
    color: '#86909C',
    selectedColor: '#2E7D32',
    backgroundColor: '#FFFFFF',
    borderStyle: 'white',
    list: [
      {
        pagePath: 'pages/routes/index',
        text: '线路库'
      },
      {
        pagePath: 'pages/teams/index',
        text: '团队报名'
      },
      {
        pagePath: 'pages/reports/index',
        text: '行程报备'
      },
      {
        pagePath: 'pages/mine/index',
        text: '我的'
      }
    ]
  }
});
