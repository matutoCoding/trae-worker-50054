import { create } from 'zustand';
import { Route, Team, Guide, Report, EquipmentCategory, ScheduleItem, EmergencyContact, EmergencyProtocol, RetreatRoute, WeatherAlert, CampCheckIn, ExpeditionLog } from '@/types';
import { routesData } from '@/data/routes';
import { teamsData } from '@/data/teams';
import { guidesData, schedulesData, emergencyContacts, emergencyProtocols, retreatRoutes, reportsData } from '@/data/schedules';
import { equipmentCategories } from '@/data/equipment';
import { weatherAlerts, campCheckIns, expeditionLogs } from '@/data/records';

interface AppState {
  routes: Route[];
  teams: Team[];
  guides: Guide[];
  reports: Report[];
  equipmentCategories: EquipmentCategory[];
  schedules: ScheduleItem[];
  emergencyContacts: EmergencyContact[];
  emergencyProtocols: EmergencyProtocol[];
  retreatRoutes: RetreatRoute[];
  weatherAlerts: WeatherAlert[];
  campCheckIns: CampCheckIn[];
  expeditionLogs: ExpeditionLog[];
  currentTeamId: string | null;
  setCurrentTeamId: (id: string | null) => void;
  getTeamById: (id: string) => Team | undefined;
  getRouteById: (id: string) => Route | undefined;
  getGuideById: (id: string) => Guide | undefined;
  updateMemberReview: (teamId: string, memberId: string, status: 'approved' | 'rejected', notes?: string) => void;
}

export const useAppStore = create<AppState>((set, get) => ({
  routes: routesData,
  teams: teamsData,
  guides: guidesData,
  reports: reportsData,
  equipmentCategories: equipmentCategories,
  schedules: schedulesData,
  emergencyContacts: emergencyContacts,
  emergencyProtocols: emergencyProtocols,
  retreatRoutes: retreatRoutes,
  weatherAlerts: weatherAlerts,
  campCheckIns: campCheckIns,
  expeditionLogs: expeditionLogs,
  currentTeamId: null,
  setCurrentTeamId: (id) => set({ currentTeamId: id }),
  getTeamById: (id) => get().teams.find(t => t.id === id),
  getRouteById: (id) => get().routes.find(r => r.id === id),
  getGuideById: (id) => get().guides.find(g => g.id === id),
  updateMemberReview: (teamId, memberId, status, notes) => {
    set(state => ({
      teams: state.teams.map(team => {
        if (team.id === teamId) {
          return {
            ...team,
            members: team.members.map(member => {
              if (member.id === memberId) {
                return { ...member, reviewStatus: status, reviewNotes: notes };
              }
              return member;
            })
          };
        }
        return team;
      })
    }));
  }
}));
