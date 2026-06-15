export type DifficultyLevel = 'easy' | 'medium' | 'hard' | 'extreme';

export type TeamStatus = 'recruiting' | 'reviewing' | 'confirmed' | 'ongoing' | 'completed' | 'cancelled';

export type ReportStatus = 'draft' | 'submitted' | 'approved' | 'rejected';

export type EquipmentStatus = 'ready' | 'pending' | 'repairing';

export interface Route {
  id: string;
  name: string;
  mountainName: string;
  difficulty: DifficultyLevel;
  maxAltitude: number;
  distance: number;
  duration: number;
  ascents: number;
  descents: number;
  summary: string;
  description: string;
  highlights: string[];
  itinerary: DayPlan[];
  price: number;
  minTeamSize: number;
  maxTeamSize: number;
  bestSeason: string;
  image: string;
  requirements: string[];
}

export interface DayPlan {
  day: number;
  title: string;
  altitude: number;
  accommodation: string;
  meals: string;
  description: string;
}

export interface Team {
  id: string;
  name: string;
  routeId: string;
  routeName: string;
  startDate: string;
  endDate: string;
  leaderName: string;
  leaderPhone: string;
  guideId?: string;
  guideName?: string;
  members: TeamMember[];
  currentSize: number;
  maxSize: number;
  status: TeamStatus;
  depositAmount: number;
  notes?: string;
  createdAt: string;
}

export interface TeamMember {
  id: string;
  name: string;
  phone: string;
  idCard: string;
  age: number;
  gender: 'male' | 'female';
  emergencyContact: string;
  emergencyPhone: string;
  hasExperience: boolean;
  experienceYears?: number;
  highestAltitude?: number;
  healthStatus: 'good' | 'normal' | 'needAttention';
  medicalHistory?: string;
  fitnessScore?: number;
  reviewStatus: 'pending' | 'approved' | 'rejected';
  reviewNotes?: string;
}

export interface FitnessQuestionnaire {
  memberId: string;
  exerciseFrequency: 'none' | 'occasional' | 'regular' | 'frequent';
  cardioAbility: number;
  strengthAbility: number;
  flexibilityAbility: number;
  hasHikingExperience: boolean;
  highestMountainClimbed?: number;
  recentIllness: boolean;
  illnessDetails?: string;
  takingMedication: boolean;
  medicationDetails?: string;
  allergies: boolean;
  allergyDetails?: string;
  smoker: boolean;
  drinker: boolean;
  canCarryBackpack: boolean;
  estimatedWeight: number;
  additionalNotes?: string;
}

export interface Equipment {
  id: string;
  name: string;
  category: 'personal' | 'public' | 'emergency';
  subCategory: string;
  quantity: number;
  prepared: number;
  status: EquipmentStatus;
  weight: number;
  importance: 'essential' | 'recommended' | 'optional';
  notes?: string;
}

export interface EquipmentCategory {
  id: string;
  name: string;
  icon: string;
  items: Equipment[];
}

export interface Report {
  id: string;
  teamId: string;
  teamName: string;
  routeName: string;
  reportNumber: string;
  submitDate: string;
  startDate: string;
  endDate: string;
  memberCount: number;
  guideName: string;
  localAuthority: string;
  contactPerson: string;
  contactPhone: string;
  status: ReportStatus;
  approvalDate?: string;
  rejectionReason?: string;
  insuranceProvider?: string;
  insurancePolicy?: string;
}

export interface Guide {
  id: string;
  name: string;
  avatar: string;
  phone: string;
  certificationLevel: 'national' | 'provincial' | 'local';
  certificationNumber: string;
  experienceYears: number;
  specialties: string[];
  languages: string[];
  status: 'available' | 'onDuty' | 'leave' | 'training';
  rating: number;
  totalTrips: number;
  emergencyContact: string;
}

export interface ScheduleItem {
  id: string;
  guideId: string;
  guideName: string;
  teamId?: string;
  teamName?: string;
  date: string;
  shiftType: 'fullDay' | 'halfDayAM' | 'halfDayPM' | 'onCall';
  location?: string;
  notes?: string;
}

export interface EmergencyContact {
  id: string;
  name: string;
  role: string;
  phone: string;
  satellitePhone?: string;
  organization: string;
  altitude?: number;
  location: string;
  availableHours: string;
  priority: number;
}

export interface EmergencyProtocol {
  id: string;
  title: string;
  category: 'altitude' | 'weather' | 'injury' | 'equipment' | 'navigation';
  severity: 'mild' | 'moderate' | 'severe' | 'critical';
  symptoms: string[];
  immediateActions: string[];
  followUpActions: string[];
  evacuationCriteria: string[];
  medications?: string[];
}

export interface RetreatRoute {
  id: string;
  name: string;
  fromCamp: string;
  toCamp: string;
  fromAltitude: number;
  toAltitude: number;
  distance: number;
  estimatedTime: string;
  difficulty: DifficultyLevel;
  description: string;
  waypoints: string[];
  hazards: string[];
}

export interface WeatherAlert {
  id: string;
  date: string;
  region: string;
  altitude: number;
  condition: 'sunny' | 'cloudy' | 'rain' | 'snow' | 'storm' | 'windy';
  temperatureMin: number;
  temperatureMax: number;
  windSpeed: number;
  humidity: number;
  visibility: number;
  warningLevel: 'normal' | 'caution' | 'warning' | 'danger';
  advice: string;
}

export interface CampCheckIn {
  id: string;
  teamId: string;
  teamName: string;
  campName: string;
  altitude: number;
  checkInTime: string;
  weather: string;
  memberCount: number;
  healthReport: string;
  progress: string;
  nextDestination: string;
  guideNotes?: string;
  images?: string[];
}

export interface ExpeditionLog {
  id: string;
  teamId: string;
  teamName: string;
  routeName: string;
  startDate: string;
  endDate: string;
  guideName: string;
  memberCount: number;
  success: boolean;
  summary: string;
  highlights: string[];
  challenges: string[];
  lessonsLearned: string[];
  dailyLogs: DailyLog[];
  photos?: string[];
  archivedAt: string;
}

export interface DailyLog {
  day: number;
  date: string;
  campName: string;
  altitude: number;
  weather: string;
  activities: string;
  healthStatus: string;
  incidents?: string;
  notes?: string;
}

export interface QuickEntry {
  key: string;
  label: string;
  color: string;
  page: string;
}
