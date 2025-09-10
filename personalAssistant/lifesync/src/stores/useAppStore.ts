import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { 
  Habit, 
  HabitCategory,
  Note, 
  TodoItem,
  TodoCategory,
  Project, 
  JournalEntry, 
  ShoppingItem, 
  Recipe, 
  FinancialRecord, 
  Budget,
  CalendarEvent,
  Calendar,
  FocusSession,
  MoodEntry,
  Goal,
  Milestone,
  Achievement,
  UserStats,
  Dream,
  DreamVisual,
  StreakEntry,
  RelationshipGoal,
  BucketListItem,
  LoveLanguage,
  ConflictResolution,
  SharedItem,
  GiftIdea,
  RecurringPattern,
  PeriodCycle,
  PeriodSettings,
  PeriodPrediction,
  PeriodInsights,
  HealthSyncStatus,
  NationalPark,
  TravelTrip,
  TravelItineraryItem,
  CreditCardTrip,
  PTOEntry,
  Country,
  USState,
  IndiaState
} from '../types';

interface AppState {
  // Habit Categories
  habitCategories: HabitCategory[];
  addHabitCategory: (category: Omit<HabitCategory, 'id' | 'createdAt' | 'habits'>) => void;
  updateHabitCategory: (id: string, updates: Partial<HabitCategory>) => void;
  deleteHabitCategory: (id: string) => void;
  toggleCategoryCollapse: (id: string) => void;
  
  // Habits
  habits: Habit[];
  addHabit: (habit: Omit<Habit, 'id' | 'createdAt' | 'completions'>) => void;
  updateHabit: (id: string, updates: Partial<Habit>) => void;
  deleteHabit: (id: string) => void;
  completeHabit: (habitId: string, notes?: string) => void;
  reorderHabits: (newOrder: Habit[]) => void;
  reorderHabitsInCategory: (categoryId: string, newOrder: Habit[]) => void;

  // Notes
  notes: Note[];
  addNote: (note: Omit<Note, 'id' | 'createdAt' | 'updatedAt'>) => void;
  updateNote: (id: string, updates: Partial<Note>) => void;
  deleteNote: (id: string) => void;

  // Todo Categories
  todoCategories: TodoCategory[];
  addTodoCategory: (category: Omit<TodoCategory, 'id' | 'createdAt' | 'todos'>) => void;
  updateTodoCategory: (id: string, updates: Partial<TodoCategory>) => void;
  deleteTodoCategory: (id: string) => void;

  // Todos
  todos: TodoItem[];
  addTodo: (todo: Omit<TodoItem, 'id' | 'createdAt' | 'updatedAt'>) => void;
  updateTodo: (id: string, updates: Partial<TodoItem>) => void;
  deleteTodo: (id: string) => void;
  toggleTodo: (id: string) => void;
  moveTodoToStatus: (id: string, newStatus: TodoItem['status']) => void;
  reorderTodos: (newOrder: TodoItem[]) => void;

  // Projects
  projects: Project[];
  addProject: (project: Omit<Project, 'id' | 'createdAt' | 'todos' | 'progress'>) => void;
  updateProject: (id: string, updates: Partial<Project>) => void;
  deleteProject: (id: string) => void;

  // Journal
  journalEntries: JournalEntry[];
  addJournalEntry: (entry: Omit<JournalEntry, 'id' | 'createdAt'>) => void;
  updateJournalEntry: (id: string, updates: Partial<JournalEntry>) => void;
  deleteJournalEntry: (id: string) => void;

  // Goals & Achievements
  goals: Goal[];
  userStats: UserStats;
  achievements: Achievement[];
  stackedGoals: string[]; // Array of goal IDs in sequence
  addGoal: (goal: Omit<Goal, 'id' | 'createdAt' | 'lastUpdated' | 'progress' | 'streakDays' | 'streakHistory' | 'longestStreak' | 'currentStreak'>) => void;
  updateGoal: (id: string, updates: Partial<Goal>) => void;
  deleteGoal: (id: string) => void;
  updateGoalProgress: (id: string, progress: number, currentValue?: number) => void;
  completeGoal: (id: string) => void;
  addMilestone: (goalId: string, milestone: Omit<Milestone, 'id'>) => void;
  completeMilestone: (goalId: string, milestoneId: string) => void;
  unlockAchievement: (achievementId: string) => void;
  
  // Goal Stacking
  addGoalToStack: (goalId: string, afterGoalId?: string) => void;
  removeGoalFromStack: (goalId: string) => void;
  reorderStackedGoals: (newOrder: string[]) => void;
  isGoalLocked: (goalId: string) => boolean;
  
  // Goal Streaks
  updateGoalStreak: (goalId: string, completed: boolean, value?: number, notes?: string) => void;
  enableGoalStreak: (goalId: string, frequency: Goal['streakFrequency'], target?: number) => void;
  disableGoalStreak: (goalId: string) => void;
  getGoalStreakStatus: (goalId: string) => { current: number; longest: number; lastUpdate?: Date; isActiveToday: boolean };

  // Dreams
  dreams: Dream[];
  addDream: (dream: Omit<Dream, 'id' | 'createdAt' | 'lastUpdated'>) => void;
  updateDream: (id: string, updates: Partial<Dream>) => void;
  deleteDream: (id: string) => void;
  achieveDream: (id: string) => void;
  addDreamVisual: (dreamId: string, visual: Omit<DreamVisual, 'id' | 'addedAt'>) => void;
  removeDreamVisual: (dreamId: string, visualId: string) => void;

  // Shopping
  shoppingItems: ShoppingItem[];
  addShoppingItem: (item: Omit<ShoppingItem, 'id' | 'createdAt'>) => void;
  updateShoppingItem: (id: string, updates: Partial<ShoppingItem>) => void;
  deleteShoppingItem: (id: string) => void;
  toggleShoppingItem: (id: string) => void;

  // Recipes
  recipes: Recipe[];
  addRecipe: (recipe: Omit<Recipe, 'id' | 'createdAt'>) => void;
  updateRecipe: (id: string, updates: Partial<Recipe>) => void;
  deleteRecipe: (id: string) => void;

  // Finances
  financialRecords: FinancialRecord[];
  budgets: Budget[];
  addFinancialRecord: (record: Omit<FinancialRecord, 'id'>) => void;
  updateFinancialRecord: (id: string, updates: Partial<FinancialRecord>) => void;
  deleteFinancialRecord: (id: string) => void;
  addBudget: (budget: Omit<Budget, 'id'>) => void;
  updateBudget: (id: string, updates: Partial<Budget>) => void;
  deleteBudget: (id: string) => void;

  // Calendar & Events
  calendars: Calendar[];
  calendarEvents: CalendarEvent[];
  addCalendar: (calendar: Omit<Calendar, 'id'>) => void;
  updateCalendar: (id: string, updates: Partial<Calendar>) => void;
  deleteCalendar: (id: string) => void;
  addCalendarEvent: (event: Omit<CalendarEvent, 'id'>) => void;
  updateCalendarEvent: (id: string, updates: Partial<CalendarEvent>) => void;
  deleteCalendarEvent: (id: string) => void;
  generateRecurringEvents: (eventId: string) => void;

  // Focus & Productivity
  focusSessions: FocusSession[];
  activeFocusSession: FocusSession | null;
  addFocusSession: (session: Omit<FocusSession, 'id' | 'startTime'>) => void;
  startFocusSession: (session: Omit<FocusSession, 'id' | 'startTime'>) => void;
  pauseFocusSession: () => void;
  resumeFocusSession: () => void;
  completeFocusSession: (notes?: string, interruptions?: number) => void;
  updateFocusSession: (id: string, updates: Partial<FocusSession>) => void;

  // Mood Tracking
  moodEntries: MoodEntry[];
  addMoodEntry: (entry: Omit<MoodEntry, 'id'>) => void;
  updateMoodEntry: (id: string, updates: Partial<MoodEntry>) => void;
  deleteMoodEntry: (id: string) => void;
  getTodayMood: () => MoodEntry | null;

  // Relationship & Personal
  relationshipGoals: RelationshipGoal[];
  bucketList: BucketListItem[];
  loveLanguages: LoveLanguage;
  conflictResolutions: ConflictResolution[];
  sharedItems: SharedItem[];
  giftIdeas: GiftIdea[];
  
  addRelationshipGoal: (goal: Omit<RelationshipGoal, 'id'>) => void;
  updateRelationshipGoal: (id: string, updates: Partial<RelationshipGoal>) => void;
  deleteRelationshipGoal: (id: string) => void;
  completeRelationshipGoal: (id: string) => void;
  
  addBucketListItem: (item: Omit<BucketListItem, 'id'>) => void;
  updateBucketListItem: (id: string, updates: Partial<BucketListItem>) => void;
  deleteBucketListItem: (id: string) => void;
  completeBucketListItem: (id: string) => void;
  
  updateLoveLanguages: (languages: Partial<LoveLanguage>) => void;
  
  addConflictResolution: (resolution: Omit<ConflictResolution, 'id'>) => void;
  updateConflictResolution: (id: string, updates: Partial<ConflictResolution>) => void;
  deleteConflictResolution: (id: string) => void;
  
  addSharedItem: (item: Omit<SharedItem, 'id' | 'dateAdded'>) => void;
  updateSharedItem: (id: string, updates: Partial<SharedItem>) => void;
  deleteSharedItem: (id: string) => void;
  completeSharedItem: (id: string, rating?: number, review?: string) => void;
  
  addGiftIdea: (idea: Omit<GiftIdea, 'id'>) => void;
  updateGiftIdea: (id: string, updates: Partial<GiftIdea>) => void;
  deleteGiftIdea: (id: string) => void;
  purchaseGiftIdea: (id: string) => void;

  // Sub-tasks
  addSubtask: (parentId: string, subtask: Omit<TodoItem, 'id' | 'createdAt' | 'updatedAt' | 'parentId'>) => void;
  updateSubtask: (id: string, updates: Partial<TodoItem>) => void;
  deleteSubtask: (id: string) => void;
  toggleSubtask: (id: string) => void;

  // Recurring Tasks
  createRecurringTodo: (todo: Omit<TodoItem, 'id' | 'createdAt' | 'updatedAt'>, pattern: RecurringPattern) => void;
  generateRecurringTodos: () => void;

  // Period Tracking
  periodCycles: PeriodCycle[];
  periodSettings: PeriodSettings;
  periodPredictions: PeriodPrediction[];
  periodInsights: PeriodInsights | null;
  healthSyncStatus: HealthSyncStatus | null;
  
  addPeriodCycle: (cycle: Omit<PeriodCycle, 'id' | 'createdAt' | 'updatedAt'>) => void;
  updatePeriodCycle: (id: string, updates: Partial<PeriodCycle>) => void;
  deletePeriodCycle: (id: string) => void;
  updatePeriodSettings: (settings: Partial<PeriodSettings>) => void;
  syncWithAppleHealth: () => Promise<void>;
  generatePeriodPredictions: () => void;
  calculatePeriodInsights: () => void;

  // Travel & National Parks
  nationalParks: NationalPark[];
  travelTrips: TravelTrip[];
  creditCardTrips: CreditCardTrip[];
  ptoEntries: PTOEntry[];
  
  addTravelTrip: (trip: Omit<TravelTrip, 'id'>) => void;
  updateTravelTrip: (id: string, updates: Partial<TravelTrip>) => void;
  deleteTravelTrip: (id: string) => void;
  
  updateNationalPark: (id: string, updates: Partial<NationalPark>) => void;
  markParkAsVisited: (id: string, visitData: { visitDate: Date; rating?: number; notes?: string; photos?: string[] }) => void;
  markParkAsUnvisited: (id: string) => void;
  
  addCreditCardTrip: (cardTrip: Omit<CreditCardTrip, 'id'>) => void;
  updateCreditCardTrip: (id: string, updates: Partial<CreditCardTrip>) => void;
  deleteCreditCardTrip: (id: string) => void;
  
  addPTOEntry: (pto: Omit<PTOEntry, 'id'>) => void;
  updatePTOEntry: (id: string, updates: Partial<PTOEntry>) => void;
  deletePTOEntry: (id: string) => void;

  // World Travel Tracking
  countries: Country[];
  usStates: USState[];
  indiaStates: IndiaState[];
  
  // Country actions
  markCountryAsVisited: (id: string, visitData: { visitDate: Date; rating?: number; notes?: string; photos?: string[] }) => void;
  markCountryAsUnvisited: (id: string) => void;
  updateCountry: (id: string, updates: Partial<Country>) => void;
  
  // US State actions
  markUSStateAsVisited: (id: string, visitData: { visitDate: Date; rating?: number; notes?: string; photos?: string[] }) => void;
  markUSStateAsUnvisited: (id: string) => void;
  updateUSState: (id: string, updates: Partial<USState>) => void;
  
  // India State actions
  markIndiaStateAsVisited: (id: string, visitData: { visitDate: Date; rating?: number; notes?: string; photos?: string[] }) => void;
  markIndiaStateAsUnvisited: (id: string) => void;
  updateIndiaState: (id: string, updates: Partial<IndiaState>) => void;

  // UI State
  activeView: 'dashboard' | 'habits' | 'notes' | 'todos' | 'projects' | 'journal' | 'personal' | 'calendar' | 'focus' | 'mood' | 'goals' | 'shared' | 'period' | 'shopping' | 'meals' | 'travel' | 'finances';
  setActiveView: (view: AppState['activeView']) => void;
  sidebarCollapsed: boolean;
  setSidebarCollapsed: (collapsed: boolean) => void;
}

const generateId = () => Math.random().toString(36).substr(2, 9);

const INITIAL_NATIONAL_PARKS: NationalPark[] = [
  { id: '1', name: 'Yellowstone', state: 'WY', visited: false, coordinates: { lat: 44.4280, lng: -110.5885 } },
  { id: '2', name: 'Grand Canyon', state: 'AZ', visited: false, coordinates: { lat: 36.1069, lng: -112.1129 } },
  { id: '3', name: 'Yosemite', state: 'CA', visited: false, coordinates: { lat: 37.8651, lng: -119.5383 } },
  { id: '4', name: 'Great Smoky Mountains', state: 'TN', visited: false, coordinates: { lat: 35.6118, lng: -83.4895 } },
  { id: '5', name: 'Zion', state: 'UT', visited: false, coordinates: { lat: 37.2982, lng: -113.0263 } },
  { id: '6', name: 'Rocky Mountain', state: 'CO', visited: false, coordinates: { lat: 40.3428, lng: -105.6836 } },
  { id: '7', name: 'Acadia', state: 'ME', visited: false, coordinates: { lat: 44.3386, lng: -68.2733 } },
  { id: '8', name: 'Grand Teton', state: 'WY', visited: false, coordinates: { lat: 43.7904, lng: -110.6818 } },
  { id: '9', name: 'Olympic', state: 'WA', visited: false, coordinates: { lat: 47.8021, lng: -123.6044 } },
  { id: '10', name: 'Glacier', state: 'MT', visited: false, coordinates: { lat: 48.7596, lng: -113.7870 } },
  { id: '11', name: 'Joshua Tree', state: 'CA', visited: false, coordinates: { lat: 33.8734, lng: -115.9010 } },
  { id: '12', name: 'Bryce Canyon', state: 'UT', visited: false, coordinates: { lat: 37.5930, lng: -112.1871 } },
  { id: '13', name: 'Arches', state: 'UT', visited: false, coordinates: { lat: 38.7331, lng: -109.5925 } },
  { id: '14', name: 'Canyonlands', state: 'UT', visited: false, coordinates: { lat: 38.2619, lng: -109.9215 } },
  { id: '15', name: 'Death Valley', state: 'CA', visited: false, coordinates: { lat: 36.5054, lng: -117.0794 } },
  { id: '16', name: 'Sequoia', state: 'CA', visited: false, coordinates: { lat: 36.4864, lng: -118.5658 } },
  { id: '17', name: 'Kings Canyon', state: 'CA', visited: false, coordinates: { lat: 36.8879, lng: -118.5551 } },
  { id: '18', name: 'Crater Lake', state: 'OR', visited: false, coordinates: { lat: 42.8684, lng: -122.1685 } },
  { id: '19', name: 'Mount Rainier', state: 'WA', visited: false, coordinates: { lat: 46.8523, lng: -121.7603 } },
  { id: '20', name: 'North Cascades', state: 'WA', visited: false, coordinates: { lat: 48.7718, lng: -121.2985 } },
  { id: '21', name: 'Redwood', state: 'CA', visited: false, coordinates: { lat: 41.2132, lng: -124.0046 } },
  { id: '22', name: 'Lassen Volcanic', state: 'CA', visited: false, coordinates: { lat: 40.4977, lng: -121.4207 } },
  { id: '23', name: 'Channel Islands', state: 'CA', visited: false, coordinates: { lat: 34.0069, lng: -119.7785 } },
  { id: '24', name: 'Pinnacles', state: 'CA', visited: false, coordinates: { lat: 36.4906, lng: -121.1825 } },
  { id: '25', name: 'Big Bend', state: 'TX', visited: false, coordinates: { lat: 29.1275, lng: -103.2425 } },
  { id: '26', name: 'Guadalupe Mountains', state: 'TX', visited: false, coordinates: { lat: 31.9233, lng: -104.8606 } },
  { id: '27', name: 'Hot Springs', state: 'AR', visited: false, coordinates: { lat: 34.5117, lng: -93.0517 } },
  { id: '28', name: 'Mammoth Cave', state: 'KY', visited: false, coordinates: { lat: 37.1861, lng: -86.1003 } },
  { id: '29', name: 'Gateway Arch', state: 'MO', visited: false, coordinates: { lat: 38.6247, lng: -90.1848 } },
  { id: '30', name: 'Indiana Dunes', state: 'IN', visited: false, coordinates: { lat: 41.6533, lng: -87.0524 } },
  { id: '31', name: 'Cuyahoga Valley', state: 'OH', visited: false, coordinates: { lat: 41.2808, lng: -81.5678 } },
  { id: '32', name: 'New River Gorge', state: 'WV', visited: false, coordinates: { lat: 37.9393, lng: -81.0677 } },
  { id: '33', name: 'Shenandoah', state: 'VA', visited: false, coordinates: { lat: 38.2928, lng: -78.6795 } },
  { id: '34', name: 'Congaree', state: 'SC', visited: false, coordinates: { lat: 33.7948, lng: -80.7821 } },
  { id: '35', name: 'Everglades', state: 'FL', visited: false, coordinates: { lat: 25.2866, lng: -80.8987 } },
  { id: '36', name: 'Biscayne', state: 'FL', visited: false, coordinates: { lat: 25.4900, lng: -80.2100 } },
  { id: '37', name: 'Dry Tortugas', state: 'FL', visited: false, coordinates: { lat: 24.6286, lng: -82.8732 } },
  { id: '38', name: 'Virgin Islands', state: 'VI', visited: false, coordinates: { lat: 18.3381, lng: -64.8941 } },
  { id: '39', name: 'Haleakala', state: 'HI', visited: false, coordinates: { lat: 20.7201, lng: -156.2539 } },
  { id: '40', name: 'Hawaii Volcanoes', state: 'HI', visited: false, coordinates: { lat: 19.4194, lng: -155.2885 } },
  { id: '41', name: 'Denali', state: 'AK', visited: false, coordinates: { lat: 63.1148, lng: -151.1926 } },
  { id: '42', name: 'Gates of the Arctic', state: 'AK', visited: false, coordinates: { lat: 67.7880, lng: -153.2944 } },
  { id: '43', name: 'Glacier Bay', state: 'AK', visited: false, coordinates: { lat: 58.5395, lng: -137.0198 } },
  { id: '44', name: 'Katmai', state: 'AK', visited: false, coordinates: { lat: 58.5969, lng: -155.0063 } },
  { id: '45', name: 'Kenai Fjords', state: 'AK', visited: false, coordinates: { lat: 59.8169, lng: -149.6500 } },
  { id: '46', name: 'Kobuk Valley', state: 'AK', visited: false, coordinates: { lat: 67.3552, lng: -159.2086 } },
  { id: '47', name: 'Lake Clark', state: 'AK', visited: false, coordinates: { lat: 60.9661, lng: -153.4175 } },
  { id: '48', name: 'Wrangell-St Elias', state: 'AK', visited: false, coordinates: { lat: 61.7101, lng: -142.9856 } },
  { id: '49', name: 'American Samoa', state: 'AS', visited: false, coordinates: { lat: -14.2581, lng: -170.6840 } },
  { id: '50', name: 'Isle Royale', state: 'MI', visited: false, coordinates: { lat: 48.0063, lng: -88.5543 } },
  { id: '51', name: 'Voyageurs', state: 'MN', visited: false, coordinates: { lat: 48.4839, lng: -92.8386 } },
  { id: '52', name: 'Theodore Roosevelt', state: 'ND', visited: false, coordinates: { lat: 47.1751, lng: -103.4544 } },
  { id: '53', name: 'Badlands', state: 'SD', visited: false, coordinates: { lat: 43.8554, lng: -101.9777 } },
  { id: '54', name: 'Wind Cave', state: 'SD', visited: false, coordinates: { lat: 43.5579, lng: -103.4655 } },
  { id: '55', name: 'Mesa Verde', state: 'CO', visited: false, coordinates: { lat: 37.2308, lng: -108.4618 } },
  { id: '56', name: 'Black Canyon of the Gunnison', state: 'CO', visited: false, coordinates: { lat: 38.5753, lng: -107.7018 } },
  { id: '57', name: 'Great Sand Dunes', state: 'CO', visited: false, coordinates: { lat: 37.7916, lng: -105.5943 } },
  { id: '58', name: 'Capitol Reef', state: 'UT', visited: false, coordinates: { lat: 38.2021, lng: -111.2615 } },
  { id: '59', name: 'Great Basin', state: 'NV', visited: false, coordinates: { lat: 39.0057, lng: -114.2579 } },
  { id: '60', name: 'Carlsbad Caverns', state: 'NM', visited: false, coordinates: { lat: 32.1479, lng: -104.5567 } },
  { id: '61', name: 'White Sands', state: 'NM', visited: false, coordinates: { lat: 32.7872, lng: -106.3256 } },
  { id: '62', name: 'Petrified Forest', state: 'AZ', visited: false, coordinates: { lat: 34.9099, lng: -109.8068 } },
  { id: '63', name: 'Saguaro', state: 'AZ', visited: false, coordinates: { lat: 32.2967, lng: -110.7574 } }
];

const INITIAL_COUNTRIES: Country[] = [
  { id: 'US', name: 'United States', code: 'US', continent: 'North America', visited: false, tripCount: 0 },
  { id: 'CA', name: 'Canada', code: 'CA', continent: 'North America', visited: false, tripCount: 0 },
  { id: 'MX', name: 'Mexico', code: 'MX', continent: 'North America', visited: false, tripCount: 0 },
  { id: 'GB', name: 'United Kingdom', code: 'GB', continent: 'Europe', visited: false, tripCount: 0 },
  { id: 'FR', name: 'France', code: 'FR', continent: 'Europe', visited: false, tripCount: 0 },
  { id: 'DE', name: 'Germany', code: 'DE', continent: 'Europe', visited: false, tripCount: 0 },
  { id: 'IT', name: 'Italy', code: 'IT', continent: 'Europe', visited: false, tripCount: 0 },
  { id: 'ES', name: 'Spain', code: 'ES', continent: 'Europe', visited: false, tripCount: 0 },
  { id: 'JP', name: 'Japan', code: 'JP', continent: 'Asia', visited: false, tripCount: 0 },
  { id: 'CN', name: 'China', code: 'CN', continent: 'Asia', visited: false, tripCount: 0 },
  { id: 'IN', name: 'India', code: 'IN', continent: 'Asia', visited: false, tripCount: 0 },
  { id: 'AU', name: 'Australia', code: 'AU', continent: 'Oceania', visited: false, tripCount: 0 },
  { id: 'BR', name: 'Brazil', code: 'BR', continent: 'South America', visited: false, tripCount: 0 },
  { id: 'ZA', name: 'South Africa', code: 'ZA', continent: 'Africa', visited: false, tripCount: 0 },
  // Add more countries as needed
];

const INITIAL_US_STATES: USState[] = [
  { id: 'AL', name: 'Alabama', code: 'AL', visited: false, tripCount: 0 },
  { id: 'AK', name: 'Alaska', code: 'AK', visited: false, tripCount: 0, nationalParks: ['41', '42', '43', '44', '45', '46', '47', '48'] },
  { id: 'AZ', name: 'Arizona', code: 'AZ', visited: false, tripCount: 0, nationalParks: ['2', '62', '63'] },
  { id: 'AR', name: 'Arkansas', code: 'AR', visited: false, tripCount: 0, nationalParks: ['27'] },
  { id: 'CA', name: 'California', code: 'CA', visited: false, tripCount: 0, nationalParks: ['3', '11', '15', '16', '17', '21', '22', '23', '24'] },
  { id: 'CO', name: 'Colorado', code: 'CO', visited: false, tripCount: 0, nationalParks: ['6', '55', '56', '57'] },
  { id: 'CT', name: 'Connecticut', code: 'CT', visited: false, tripCount: 0 },
  { id: 'DE', name: 'Delaware', code: 'DE', visited: false, tripCount: 0 },
  { id: 'FL', name: 'Florida', code: 'FL', visited: false, tripCount: 0, nationalParks: ['35', '36', '37'] },
  { id: 'GA', name: 'Georgia', code: 'GA', visited: false, tripCount: 0 },
  { id: 'HI', name: 'Hawaii', code: 'HI', visited: false, tripCount: 0, nationalParks: ['39', '40'] },
  { id: 'ID', name: 'Idaho', code: 'ID', visited: false, tripCount: 0 },
  { id: 'IL', name: 'Illinois', code: 'IL', visited: false, tripCount: 0 },
  { id: 'IN', name: 'Indiana', code: 'IN', visited: false, tripCount: 0, nationalParks: ['30'] },
  { id: 'IA', name: 'Iowa', code: 'IA', visited: false, tripCount: 0 },
  { id: 'KS', name: 'Kansas', code: 'KS', visited: false, tripCount: 0 },
  { id: 'KY', name: 'Kentucky', code: 'KY', visited: false, tripCount: 0, nationalParks: ['28'] },
  { id: 'LA', name: 'Louisiana', code: 'LA', visited: false, tripCount: 0 },
  { id: 'ME', name: 'Maine', code: 'ME', visited: false, tripCount: 0, nationalParks: ['7'] },
  { id: 'MD', name: 'Maryland', code: 'MD', visited: false, tripCount: 0 },
  { id: 'MA', name: 'Massachusetts', code: 'MA', visited: false, tripCount: 0 },
  { id: 'MI', name: 'Michigan', code: 'MI', visited: false, tripCount: 0, nationalParks: ['50'] },
  { id: 'MN', name: 'Minnesota', code: 'MN', visited: false, tripCount: 0, nationalParks: ['51'] },
  { id: 'MS', name: 'Mississippi', code: 'MS', visited: false, tripCount: 0 },
  { id: 'MO', name: 'Missouri', code: 'MO', visited: false, tripCount: 0, nationalParks: ['29'] },
  { id: 'MT', name: 'Montana', code: 'MT', visited: false, tripCount: 0, nationalParks: ['10'] },
  { id: 'NE', name: 'Nebraska', code: 'NE', visited: false, tripCount: 0 },
  { id: 'NV', name: 'Nevada', code: 'NV', visited: false, tripCount: 0, nationalParks: ['59'] },
  { id: 'NH', name: 'New Hampshire', code: 'NH', visited: false, tripCount: 0 },
  { id: 'NJ', name: 'New Jersey', code: 'NJ', visited: false, tripCount: 0 },
  { id: 'NM', name: 'New Mexico', code: 'NM', visited: false, tripCount: 0, nationalParks: ['60', '61'] },
  { id: 'NY', name: 'New York', code: 'NY', visited: false, tripCount: 0 },
  { id: 'NC', name: 'North Carolina', code: 'NC', visited: false, tripCount: 0 },
  { id: 'ND', name: 'North Dakota', code: 'ND', visited: false, tripCount: 0, nationalParks: ['52'] },
  { id: 'OH', name: 'Ohio', code: 'OH', visited: false, tripCount: 0, nationalParks: ['31'] },
  { id: 'OK', name: 'Oklahoma', code: 'OK', visited: false, tripCount: 0 },
  { id: 'OR', name: 'Oregon', code: 'OR', visited: false, tripCount: 0, nationalParks: ['18'] },
  { id: 'PA', name: 'Pennsylvania', code: 'PA', visited: false, tripCount: 0 },
  { id: 'RI', name: 'Rhode Island', code: 'RI', visited: false, tripCount: 0 },
  { id: 'SC', name: 'South Carolina', code: 'SC', visited: false, tripCount: 0, nationalParks: ['34'] },
  { id: 'SD', name: 'South Dakota', code: 'SD', visited: false, tripCount: 0, nationalParks: ['53', '54'] },
  { id: 'TN', name: 'Tennessee', code: 'TN', visited: false, tripCount: 0, nationalParks: ['4'] },
  { id: 'TX', name: 'Texas', code: 'TX', visited: false, tripCount: 0, nationalParks: ['25', '26'] },
  { id: 'UT', name: 'Utah', code: 'UT', visited: false, tripCount: 0, nationalParks: ['5', '12', '13', '14', '58'] },
  { id: 'VT', name: 'Vermont', code: 'VT', visited: false, tripCount: 0 },
  { id: 'VA', name: 'Virginia', code: 'VA', visited: false, tripCount: 0, nationalParks: ['33'] },
  { id: 'WA', name: 'Washington', code: 'WA', visited: false, tripCount: 0, nationalParks: ['9', '19', '20'] },
  { id: 'WV', name: 'West Virginia', code: 'WV', visited: false, tripCount: 0, nationalParks: ['32'] },
  { id: 'WI', name: 'Wisconsin', code: 'WI', visited: false, tripCount: 0 },
  { id: 'WY', name: 'Wyoming', code: 'WY', visited: false, tripCount: 0, nationalParks: ['1', '8'] },
];

const INITIAL_INDIA_STATES: IndiaState[] = [
  { id: 'AP', name: 'Andhra Pradesh', code: 'AP', visited: false, tripCount: 0, capital: 'Amaravati' },
  { id: 'AR', name: 'Arunachal Pradesh', code: 'AR', visited: false, tripCount: 0, capital: 'Itanagar' },
  { id: 'AS', name: 'Assam', code: 'AS', visited: false, tripCount: 0, capital: 'Dispur' },
  { id: 'BR', name: 'Bihar', code: 'BR', visited: false, tripCount: 0, capital: 'Patna' },
  { id: 'CT', name: 'Chhattisgarh', code: 'CT', visited: false, tripCount: 0, capital: 'Raipur' },
  { id: 'GA', name: 'Goa', code: 'GA', visited: false, tripCount: 0, capital: 'Panaji' },
  { id: 'GJ', name: 'Gujarat', code: 'GJ', visited: false, tripCount: 0, capital: 'Gandhinagar' },
  { id: 'HR', name: 'Haryana', code: 'HR', visited: false, tripCount: 0, capital: 'Chandigarh' },
  { id: 'HP', name: 'Himachal Pradesh', code: 'HP', visited: false, tripCount: 0, capital: 'Shimla' },
  { id: 'JH', name: 'Jharkhand', code: 'JH', visited: false, tripCount: 0, capital: 'Ranchi' },
  { id: 'KA', name: 'Karnataka', code: 'KA', visited: false, tripCount: 0, capital: 'Bangalore' },
  { id: 'KL', name: 'Kerala', code: 'KL', visited: false, tripCount: 0, capital: 'Thiruvananthapuram' },
  { id: 'MP', name: 'Madhya Pradesh', code: 'MP', visited: false, tripCount: 0, capital: 'Bhopal' },
  { id: 'MH', name: 'Maharashtra', code: 'MH', visited: false, tripCount: 0, capital: 'Mumbai' },
  { id: 'MN', name: 'Manipur', code: 'MN', visited: false, tripCount: 0, capital: 'Imphal' },
  { id: 'ML', name: 'Meghalaya', code: 'ML', visited: false, tripCount: 0, capital: 'Shillong' },
  { id: 'MZ', name: 'Mizoram', code: 'MZ', visited: false, tripCount: 0, capital: 'Aizawl' },
  { id: 'NL', name: 'Nagaland', code: 'NL', visited: false, tripCount: 0, capital: 'Kohima' },
  { id: 'OR', name: 'Odisha', code: 'OR', visited: false, tripCount: 0, capital: 'Bhubaneswar' },
  { id: 'PB', name: 'Punjab', code: 'PB', visited: false, tripCount: 0, capital: 'Chandigarh' },
  { id: 'RJ', name: 'Rajasthan', code: 'RJ', visited: false, tripCount: 0, capital: 'Jaipur' },
  { id: 'SK', name: 'Sikkim', code: 'SK', visited: false, tripCount: 0, capital: 'Gangtok' },
  { id: 'TN', name: 'Tamil Nadu', code: 'TN', visited: false, tripCount: 0, capital: 'Chennai' },
  { id: 'TG', name: 'Telangana', code: 'TG', visited: false, tripCount: 0, capital: 'Hyderabad' },
  { id: 'TR', name: 'Tripura', code: 'TR', visited: false, tripCount: 0, capital: 'Agartala' },
  { id: 'UP', name: 'Uttar Pradesh', code: 'UP', visited: false, tripCount: 0, capital: 'Lucknow' },
  { id: 'UT', name: 'Uttarakhand', code: 'UT', visited: false, tripCount: 0, capital: 'Dehradun' },
  { id: 'WB', name: 'West Bengal', code: 'WB', visited: false, tripCount: 0, capital: 'Kolkata' },
  // Union Territories
  { id: 'AN', name: 'Andaman and Nicobar Islands', code: 'AN', visited: false, tripCount: 0, capital: 'Port Blair' },
  { id: 'CH', name: 'Chandigarh', code: 'CH', visited: false, tripCount: 0, capital: 'Chandigarh' },
  { id: 'DN', name: 'Dadra and Nagar Haveli and Daman and Diu', code: 'DN', visited: false, tripCount: 0, capital: 'Daman' },
  { id: 'DL', name: 'Delhi', code: 'DL', visited: false, tripCount: 0, capital: 'New Delhi' },
  { id: 'JK', name: 'Jammu and Kashmir', code: 'JK', visited: false, tripCount: 0, capital: 'Srinagar' },
  { id: 'LA', name: 'Ladakh', code: 'LA', visited: false, tripCount: 0, capital: 'Leh' },
  { id: 'LD', name: 'Lakshadweep', code: 'LD', visited: false, tripCount: 0, capital: 'Kavaratti' },
  { id: 'PY', name: 'Puducherry', code: 'PY', visited: false, tripCount: 0, capital: 'Puducherry' },
];

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      // Initial state
      habitCategories: [
        {
          id: 'supplements',
          name: 'Supplements',
          description: 'Daily and weekly vitamin supplements',
          color: '#22c55e',
          icon: '💊',
          habits: [],
          collapsed: false,
          createdAt: new Date()
        },
        {
          id: 'workouts',
          name: 'Workouts',
          description: 'Physical exercise and fitness routines',
          color: '#f59e0b',
          icon: '💪',
          habits: [],
          collapsed: false,
          createdAt: new Date()
        },
        {
          id: 'reading',
          name: 'Reading',
          description: 'Books, articles, and learning materials',
          color: '#3b82f6',
          icon: '📚',
          habits: [],
          collapsed: false,
          createdAt: new Date()
        }
      ],
      todoCategories: [
        {
          id: 'personal',
          name: 'Personal',
          description: 'Personal tasks and activities',
          color: '#3b82f6',
          icon: '👤',
          todos: [],
          createdAt: new Date()
        },
        {
          id: 'household',
          name: 'Household',
          description: 'Home and family related tasks',
          color: '#10b981',
          icon: '🏠',
          todos: [],
          createdAt: new Date()
        },
        {
          id: 'work',
          name: 'Work',
          description: 'Professional and career tasks',
          color: '#f59e0b',
          icon: '💼',
          todos: [],
          createdAt: new Date()
        }
      ],
      habits: [],
      notes: [],
      todos: [],
      projects: [],
      journalEntries: [],
      
      // Goals & Achievements
      goals: [],
      stackedGoals: [],
      userStats: {
        level: 1,
        xp: 0,
        xpToNextLevel: 1000,
        totalGoalsCompleted: 0,
        totalDreamsCompleted: 0,
        currentStreak: 0,
        longestStreak: 0,
        achievements: [],
        totalXpEarned: 0
      },
      achievements: [],
      
      // Dreams
      dreams: [],
      
      shoppingItems: [],
      recipes: [],
      financialRecords: [],
      budgets: [],
      
      // Calendar & Events
      calendars: [
        {
          id: 'default',
          name: 'Personal Calendar',
          description: 'Default personal calendar',
          color: '#3b82f6',
          source: 'internal',
          syncEnabled: false,
          isDefault: true
        }
      ],
      calendarEvents: [],
      
      // Focus & Productivity
      focusSessions: [],
      activeFocusSession: null,
      
      // Mood Tracking
      moodEntries: [],
      
      // Relationship & Personal
      relationshipGoals: [],
      bucketList: [],
      loveLanguages: {
        primary: 'quality-time',
        preferences: {
          'quality-time': ['One-on-one conversations', 'Shared activities', 'Undivided attention'],
          'words-of-affirmation': ['Verbal appreciation', 'Written notes', 'Public recognition'],
          'acts-of-service': ['Help with tasks', 'Thoughtful gestures', 'Taking care of responsibilities'],
          'receiving-gifts': ['Thoughtful presents', 'Surprise gifts', 'Meaningful tokens'],
          'physical-touch': ['Hugs', 'Hand-holding', 'Affectionate gestures']
        },
        reminders: {
          frequency: 'weekly',
          suggestions: []
        }
      },
      conflictResolutions: [],
      sharedItems: [],
      giftIdeas: [],
      
      // Period tracking initial state
      periodCycles: [],
      periodSettings: {
        trackingEnabled: false,
        appleHealthSyncEnabled: false,
        googleFitSyncEnabled: false,
        notificationsEnabled: true,
        reminderDays: 2,
        averageCycleLength: 28,
        averagePeriodLength: 5,
        privacyMode: false
      },
      periodPredictions: [],
      periodInsights: null,
      healthSyncStatus: null,
      
      // Travel & National Parks initial state
      nationalParks: INITIAL_NATIONAL_PARKS,
      travelTrips: [],
      creditCardTrips: [],
      ptoEntries: [],
      
      // World Travel Tracking initial state
      countries: INITIAL_COUNTRIES,
      usStates: INITIAL_US_STATES,
      indiaStates: INITIAL_INDIA_STATES,
      
      activeView: 'dashboard',
      sidebarCollapsed: false,

      // Habit Categories actions
      addHabitCategory: (category) => set((state) => ({
        habitCategories: [...state.habitCategories, {
          ...category,
          id: generateId(),
          createdAt: new Date(),
          habits: []
        }]
      })),

      updateHabitCategory: (id, updates) => set((state) => ({
        habitCategories: state.habitCategories.map(category => 
          category.id === id ? { ...category, ...updates } : category
        )
      })),

      deleteHabitCategory: (id) => set((state) => ({
        habitCategories: state.habitCategories.filter(category => category.id !== id),
        habits: state.habits.filter(habit => habit.categoryId !== id)
      })),

      toggleCategoryCollapse: (id) => set((state) => ({
        habitCategories: state.habitCategories.map(category => 
          category.id === id ? { ...category, collapsed: !category.collapsed } : category
        )
      })),

      // Habits actions
      addHabit: (habit) => set((state) => ({
        habits: [...state.habits, {
          ...habit,
          id: generateId(),
          createdAt: new Date(),
          completions: []
        }]
      })),

      updateHabit: (id, updates) => set((state) => ({
        habits: state.habits.map(habit => 
          habit.id === id ? { ...habit, ...updates } : habit
        )
      })),

      deleteHabit: (id) => set((state) => ({
        habits: state.habits.filter(habit => habit.id !== id)
      })),

      completeHabit: (habitId, notes) => set((state) => ({
        habits: state.habits.map(habit => 
          habit.id === habitId 
            ? {
                ...habit,
                completions: [...habit.completions, {
                  id: generateId(),
                  habitId,
                  completedAt: new Date(),
                  notes
                }]
              }
            : habit
        )
      })),

      reorderHabits: (newOrder) => set({ habits: newOrder }),

      reorderHabitsInCategory: (categoryId, newOrder) => set((state) => ({
        habits: [
          ...state.habits.filter(habit => habit.categoryId !== categoryId),
          ...newOrder
        ]
      })),

      // Notes actions
      addNote: (note) => set((state) => ({
        notes: [...state.notes, {
          ...note,
          id: generateId(),
          createdAt: new Date(),
          updatedAt: new Date()
        }]
      })),

      updateNote: (id, updates) => set((state) => ({
        notes: state.notes.map(note => 
          note.id === id 
            ? { ...note, ...updates, updatedAt: new Date() } 
            : note
        )
      })),

      deleteNote: (id) => set((state) => ({
        notes: state.notes.filter(note => note.id !== id)
      })),

      // Todo Categories actions
      addTodoCategory: (category) => set((state) => ({
        todoCategories: [...state.todoCategories, {
          ...category,
          id: generateId(),
          createdAt: new Date(),
          todos: []
        }]
      })),

      updateTodoCategory: (id, updates) => set((state) => ({
        todoCategories: state.todoCategories.map(category => 
          category.id === id ? { ...category, ...updates } : category
        )
      })),

      deleteTodoCategory: (id) => set((state) => ({
        todoCategories: state.todoCategories.filter(category => category.id !== id),
        todos: state.todos.filter(todo => todo.categoryId !== id)
      })),

      // Todos actions
      addTodo: (todo) => set((state) => ({
        todos: [...state.todos, {
          ...todo,
          id: generateId(),
          createdAt: new Date(),
          updatedAt: new Date()
        }]
      })),

      updateTodo: (id, updates) => set((state) => ({
        todos: state.todos.map(todo => 
          todo.id === id 
            ? { ...todo, ...updates, updatedAt: new Date() } 
            : todo
        )
      })),

      deleteTodo: (id) => set((state) => ({
        todos: state.todos.filter(todo => todo.id !== id)
      })),

      toggleTodo: (id) => set((state) => ({
        todos: state.todos.map(todo => 
          todo.id === id 
            ? { 
                ...todo, 
                completed: !todo.completed, 
                status: !todo.completed ? 'done' : 'need-to-start',
                completedAt: !todo.completed ? new Date() : undefined,
                updatedAt: new Date() 
              } 
            : todo
        )
      })),

      moveTodoToStatus: (id, newStatus) => set((state) => ({
        todos: state.todos.map(todo => 
          todo.id === id 
            ? { 
                ...todo, 
                status: newStatus,
                completed: newStatus === 'done',
                completedAt: newStatus === 'done' ? new Date() : undefined,
                updatedAt: new Date() 
              } 
            : todo
        )
      })),

      reorderTodos: (newOrder) => set({ todos: newOrder }),

      // Projects actions
      addProject: (project) => set((state) => ({
        projects: [...state.projects, {
          ...project,
          id: generateId(),
          createdAt: new Date(),
          todos: [],
          progress: 0
        }]
      })),

      updateProject: (id, updates) => set((state) => ({
        projects: state.projects.map(project => 
          project.id === id ? { ...project, ...updates } : project
        )
      })),

      deleteProject: (id) => set((state) => ({
        projects: state.projects.filter(project => project.id !== id),
        todos: state.todos.filter(todo => todo.projectId !== id)
      })),

      // Journal actions
      addJournalEntry: (entry) => set((state) => ({
        journalEntries: [...state.journalEntries, {
          ...entry,
          id: generateId(),
          createdAt: new Date()
        }]
      })),

      updateJournalEntry: (id, updates) => set((state) => ({
        journalEntries: state.journalEntries.map(entry => 
          entry.id === id ? { ...entry, ...updates } : entry
        )
      })),

      deleteJournalEntry: (id) => set((state) => ({
        journalEntries: state.journalEntries.filter(entry => entry.id !== id)
      })),

      // Goals & Achievements actions
      addGoal: (goal) => set((state) => ({
        goals: [...state.goals, {
          ...goal,
          id: generateId(),
          createdAt: new Date(),
          lastUpdated: new Date(),
          progress: 0,
          streakDays: 0,
          streakHistory: [],
          longestStreak: 0,
          currentStreak: 0
        }]
      })),

      updateGoal: (id, updates) => set((state) => ({
        goals: state.goals.map(goal => 
          goal.id === id ? { ...goal, ...updates, lastUpdated: new Date() } : goal
        )
      })),

      deleteGoal: (id) => set((state) => ({
        goals: state.goals.filter(goal => goal.id !== id)
      })),

      updateGoalProgress: (id, progress, currentValue) => set((state) => {
        const goal = state.goals.find(g => g.id === id);
        if (!goal) return state;

        const updates: Partial<Goal> = {
          progress: Math.min(100, Math.max(0, progress)),
          currentValue: currentValue ?? goal.currentValue,
          lastUpdated: new Date()
        };

        // Check if goal is completed
        if (updates.progress === 100 && goal.status !== 'completed') {
          updates.status = 'completed';
          updates.completedDate = new Date();
          
          // Award XP and update user stats
          const newXp = state.userStats.xp + goal.xpReward;
          const newLevel = Math.floor(newXp / 1000) + 1;
          const newXpToNextLevel = (newLevel * 1000) - newXp;
          
          return {
            goals: state.goals.map(g => g.id === id ? { ...g, ...updates } : g),
            userStats: {
              ...state.userStats,
              xp: newXp,
              level: newLevel,
              xpToNextLevel: newXpToNextLevel,
              totalGoalsCompleted: state.userStats.totalGoalsCompleted + 1,
              totalXpEarned: state.userStats.totalXpEarned + goal.xpReward
            }
          };
        }

        return {
          goals: state.goals.map(g => g.id === id ? { ...g, ...updates } : g)
        };
      }),

      completeGoal: (id) => set((state) => {
        const goal = state.goals.find(g => g.id === id);
        if (!goal) return state;

        const newXp = state.userStats.xp + goal.xpReward;
        const newLevel = Math.floor(newXp / 1000) + 1;
        const newXpToNextLevel = (newLevel * 1000) - newXp;

        return {
          goals: state.goals.map(g => 
            g.id === id ? { 
              ...g, 
              status: 'completed', 
              progress: 100,
              completedDate: new Date(),
              lastUpdated: new Date()
            } : g
          ),
          userStats: {
            ...state.userStats,
            xp: newXp,
            level: newLevel,
            xpToNextLevel: newXpToNextLevel,
            totalGoalsCompleted: state.userStats.totalGoalsCompleted + 1,
            totalXpEarned: state.userStats.totalXpEarned + goal.xpReward
          }
        };
      }),

      addMilestone: (goalId, milestone) => set((state) => ({
        goals: state.goals.map(goal =>
          goal.id === goalId
            ? {
                ...goal,
                milestones: [...goal.milestones, {
                  ...milestone,
                  id: generateId()
                }],
                lastUpdated: new Date()
              }
            : goal
        )
      })),

      completeMilestone: (goalId, milestoneId) => set((state) => {
        const goal = state.goals.find(g => g.id === goalId);
        const milestone = goal?.milestones.find(m => m.id === milestoneId);
        if (!goal || !milestone) return state;

        const newXp = state.userStats.xp + milestone.xpReward;
        const newLevel = Math.floor(newXp / 1000) + 1;
        const newXpToNextLevel = (newLevel * 1000) - newXp;

        return {
          goals: state.goals.map(g =>
            g.id === goalId
              ? {
                  ...g,
                  milestones: g.milestones.map(m =>
                    m.id === milestoneId
                      ? { ...m, isCompleted: true, completedDate: new Date() }
                      : m
                  ),
                  lastUpdated: new Date()
                }
              : g
          ),
          userStats: {
            ...state.userStats,
            xp: newXp,
            level: newLevel,
            xpToNextLevel: newXpToNextLevel,
            totalXpEarned: state.userStats.totalXpEarned + milestone.xpReward
          }
        };
      }),

      unlockAchievement: (achievementId) => set((state) => {
        const achievement = state.achievements.find(a => a.id === achievementId);
        if (!achievement || achievement.isUnlocked) return state;

        const newXp = state.userStats.xp + achievement.xpReward;
        const newLevel = Math.floor(newXp / 1000) + 1;
        const newXpToNextLevel = (newLevel * 1000) - newXp;

        return {
          achievements: state.achievements.map(a =>
            a.id === achievementId
              ? { ...a, isUnlocked: true, unlockedAt: new Date() }
              : a
          ),
          userStats: {
            ...state.userStats,
            xp: newXp,
            level: newLevel,
            xpToNextLevel: newXpToNextLevel,
            totalXpEarned: state.userStats.totalXpEarned + achievement.xpReward,
            achievements: [...state.userStats.achievements, achievement]
          }
        };
      }),

      // Goal Stacking actions
      addGoalToStack: (goalId, afterGoalId) => set((state) => {
        if (state.stackedGoals.includes(goalId)) return state; // Already in stack
        
        if (afterGoalId) {
          const afterIndex = state.stackedGoals.indexOf(afterGoalId);
          const newStack = [...state.stackedGoals];
          newStack.splice(afterIndex + 1, 0, goalId);
          return { stackedGoals: newStack };
        } else {
          return { stackedGoals: [...state.stackedGoals, goalId] };
        }
      }),

      removeGoalFromStack: (goalId) => set((state) => ({
        stackedGoals: state.stackedGoals.filter(id => id !== goalId)
      })),

      reorderStackedGoals: (newOrder) => set({ stackedGoals: newOrder }),

      isGoalLocked: (goalId) => {
        const state = useAppStore.getState();
        const goalIndex = state.stackedGoals.indexOf(goalId);
        if (goalIndex === -1 || goalIndex === 0) return false; // Not in stack or first goal
        
        const previousGoalId = state.stackedGoals[goalIndex - 1];
        const previousGoal = state.goals.find(g => g.id === previousGoalId);
        return previousGoal?.status !== 'completed';
      },

      // Goal Streak functions
      updateGoalStreak: (goalId, completed, value, notes) => set((state) => {
        const goal = state.goals.find(g => g.id === goalId);
        if (!goal || !goal.streakEnabled) return state;

        // Ensure streak properties exist
        const currentStreakHistory = goal.streakHistory || [];
        const currentStreak = goal.currentStreak || 0;
        const longestStreak = goal.longestStreak || 0;

        const today = new Date();
        today.setHours(0, 0, 0, 0);
        
        // Check if already updated today
        const todayEntry = currentStreakHistory.find(entry => {
          const entryDate = new Date(entry.date);
          entryDate.setHours(0, 0, 0, 0);
          return entryDate.getTime() === today.getTime();
        });

        let newStreakHistory = [...currentStreakHistory];
        let newCurrentStreak = currentStreak;
        let newLongestStreak = longestStreak;

        if (todayEntry) {
          // Update existing entry
          newStreakHistory = newStreakHistory.map(entry => 
            entry.id === todayEntry.id 
              ? { ...entry, completed, notes, value }
              : entry
          );
        } else {
          // Add new entry
          const newEntry: StreakEntry = {
            id: generateId(),
            goalId,
            date: today,
            completed,
            notes,
            value
          };
          newStreakHistory.push(newEntry);
        }

        // Calculate streak based on frequency
        const sortedHistory = newStreakHistory
          .filter(entry => entry.completed)
          .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

        if (goal.streakFrequency === 'daily') {
          // Calculate current daily streak
          let currentStreak = 0;
          let checkDate = new Date(today);
          
          for (const entry of sortedHistory) {
            const entryDate = new Date(entry.date);
            entryDate.setHours(0, 0, 0, 0);
            
            if (entryDate.getTime() === checkDate.getTime()) {
              currentStreak++;
              checkDate.setDate(checkDate.getDate() - 1);
            } else {
              break;
            }
          }
          
          newCurrentStreak = currentStreak;
        } else if (goal.streakFrequency === 'weekly') {
          // Calculate weekly streaks
          const weeklyCompletions = new Map<string, boolean>();
          sortedHistory.forEach(entry => {
            const entryDate = new Date(entry.date);
            const weekKey = `${entryDate.getFullYear()}-W${Math.ceil((entryDate.getDate() - entryDate.getDay()) / 7)}`;
            weeklyCompletions.set(weekKey, true);
          });
          
          // Count consecutive weeks
          const currentWeek = new Date(today);
          const currentWeekKey = `${currentWeek.getFullYear()}-W${Math.ceil((currentWeek.getDate() - currentWeek.getDay()) / 7)}`;
          let weekStreak = 0;
          let checkWeek = currentWeekKey;
          
          while (weeklyCompletions.has(checkWeek)) {
            weekStreak++;
            const [year, week] = checkWeek.split('-W');
            const weekNum = parseInt(week) - 1;
            checkWeek = weekNum > 0 ? `${year}-W${weekNum}` : `${parseInt(year) - 1}-W52`;
          }
          
          newCurrentStreak = weekStreak;
        }

        newLongestStreak = Math.max(newLongestStreak, newCurrentStreak);

        return {
          goals: state.goals.map(g =>
            g.id === goalId
              ? {
                  ...g,
                  streakHistory: newStreakHistory,
                  currentStreak: newCurrentStreak,
                  longestStreak: newLongestStreak,
                  lastStreakUpdate: new Date(),
                  lastUpdated: new Date()
                }
              : g
          )
        };
      }),

      enableGoalStreak: (goalId, frequency, target) => set((state) => ({
        goals: state.goals.map(goal =>
          goal.id === goalId
            ? {
                ...goal,
                streakEnabled: true,
                streakFrequency: frequency,
                streakTarget: target,
                lastUpdated: new Date()
              }
            : goal
        )
      })),

      disableGoalStreak: (goalId) => set((state) => ({
        goals: state.goals.map(goal =>
          goal.id === goalId
            ? {
                ...goal,
                streakEnabled: false,
                streakHistory: [],
                currentStreak: 0,
                lastUpdated: new Date()
              }
            : goal
        )
      })),

      getGoalStreakStatus: (goalId) => {
        const state = useAppStore.getState();
        if (!state || !state.goals) {
          return { current: 0, longest: 0, isActiveToday: false };
        }
        
        const goal = state.goals.find(g => g.id === goalId);
        
        if (!goal || !goal.streakEnabled) {
          return { current: 0, longest: 0, isActiveToday: false };
        }

        const today = new Date();
        today.setHours(0, 0, 0, 0);
        
        // Ensure streakHistory exists and is an array
        const streakHistory = goal.streakHistory || [];
        const todayEntry = streakHistory.find(entry => {
          const entryDate = new Date(entry.date);
          entryDate.setHours(0, 0, 0, 0);
          return entryDate.getTime() === today.getTime();
        });

        return {
          current: goal.currentStreak || 0,
          longest: goal.longestStreak || 0,
          lastUpdate: goal.lastStreakUpdate,
          isActiveToday: todayEntry?.completed || false
        };
      },

      // Dreams actions
      addDream: (dream) => set((state) => ({
        dreams: [...state.dreams, {
          ...dream,
          id: generateId(),
          createdAt: new Date(),
          lastUpdated: new Date()
        }]
      })),

      updateDream: (id, updates) => set((state) => ({
        dreams: state.dreams.map(dream => 
          dream.id === id ? { ...dream, ...updates, lastUpdated: new Date() } : dream
        )
      })),

      deleteDream: (id) => set((state) => ({
        dreams: state.dreams.filter(dream => dream.id !== id)
      })),

      achieveDream: (id) => set((state) => {
        const dream = state.dreams.find(d => d.id === id);
        if (!dream) return state;

        // Dreams give bonus XP (50% more than regular goals)
        const dreamXp = 300; // Base XP for achieving a dream
        const newXp = state.userStats.xp + dreamXp;
        const newLevel = Math.floor(newXp / 1000) + 1;
        const newXpToNextLevel = (newLevel * 1000) - newXp;

        return {
          dreams: state.dreams.map(d => 
            d.id === id ? { 
              ...d, 
              status: 'achieved', 
              achievedAt: new Date(),
              lastUpdated: new Date()
            } : d
          ),
          userStats: {
            ...state.userStats,
            xp: newXp,
            level: newLevel,
            xpToNextLevel: newXpToNextLevel,
            totalDreamsCompleted: state.userStats.totalDreamsCompleted + 1,
            totalXpEarned: state.userStats.totalXpEarned + dreamXp
          }
        };
      }),

      addDreamVisual: (dreamId, visual) => set((state) => ({
        dreams: state.dreams.map(dream =>
          dream.id === dreamId
            ? {
                ...dream,
                visualBoard: [...dream.visualBoard, {
                  ...visual,
                  id: generateId(),
                  addedAt: new Date()
                }],
                lastUpdated: new Date()
              }
            : dream
        )
      })),

      removeDreamVisual: (dreamId, visualId) => set((state) => ({
        dreams: state.dreams.map(dream =>
          dream.id === dreamId
            ? {
                ...dream,
                visualBoard: dream.visualBoard.filter(v => v.id !== visualId),
                lastUpdated: new Date()
              }
            : dream
        )
      })),

      // Shopping actions
      addShoppingItem: (item) => set((state) => ({
        shoppingItems: [...state.shoppingItems, {
          ...item,
          id: generateId(),
          createdAt: new Date()
        }]
      })),

      updateShoppingItem: (id, updates) => set((state) => ({
        shoppingItems: state.shoppingItems.map(item => 
          item.id === id ? { ...item, ...updates } : item
        )
      })),

      deleteShoppingItem: (id) => set((state) => ({
        shoppingItems: state.shoppingItems.filter(item => item.id !== id)
      })),

      toggleShoppingItem: (id) => set((state) => ({
        shoppingItems: state.shoppingItems.map(item => 
          item.id === id ? { ...item, purchased: !item.purchased } : item
        )
      })),

      // Recipes actions
      addRecipe: (recipe) => set((state) => ({
        recipes: [...state.recipes, {
          ...recipe,
          id: generateId(),
          createdAt: new Date()
        }]
      })),

      updateRecipe: (id, updates) => set((state) => ({
        recipes: state.recipes.map(recipe => 
          recipe.id === id ? { ...recipe, ...updates } : recipe
        )
      })),

      deleteRecipe: (id) => set((state) => ({
        recipes: state.recipes.filter(recipe => recipe.id !== id)
      })),

      // Financial actions
      addFinancialRecord: (record) => set((state) => ({
        financialRecords: [...state.financialRecords, {
          ...record,
          id: generateId()
        }]
      })),

      updateFinancialRecord: (id, updates) => set((state) => ({
        financialRecords: state.financialRecords.map(record => 
          record.id === id ? { ...record, ...updates } : record
        )
      })),

      deleteFinancialRecord: (id) => set((state) => ({
        financialRecords: state.financialRecords.filter(record => record.id !== id)
      })),

      addBudget: (budget) => set((state) => ({
        budgets: [...state.budgets, {
          ...budget,
          id: generateId()
        }]
      })),

      updateBudget: (id, updates) => set((state) => ({
        budgets: state.budgets.map(budget => 
          budget.id === id ? { ...budget, ...updates } : budget
        )
      })),

      deleteBudget: (id) => set((state) => ({
        budgets: state.budgets.filter(budget => budget.id !== id)
      })),

      // Calendar actions
      addCalendar: (calendar) => set((state) => ({
        calendars: [...state.calendars, {
          ...calendar,
          id: generateId()
        }]
      })),

      updateCalendar: (id, updates) => set((state) => ({
        calendars: state.calendars.map(calendar => 
          calendar.id === id ? { ...calendar, ...updates } : calendar
        )
      })),

      deleteCalendar: (id) => set((state) => ({
        calendars: state.calendars.filter(calendar => calendar.id !== id),
        calendarEvents: state.calendarEvents.filter(event => event.calendarId !== id)
      })),

      addCalendarEvent: (event) => set((state) => ({
        calendarEvents: [...state.calendarEvents, {
          ...event,
          id: generateId()
        }]
      })),

      updateCalendarEvent: (id, updates) => set((state) => ({
        calendarEvents: state.calendarEvents.map(event => 
          event.id === id ? { ...event, ...updates } : event
        )
      })),

      deleteCalendarEvent: (id) => set((state) => ({
        calendarEvents: state.calendarEvents.filter(event => event.id !== id)
      })),

      generateRecurringEvents: (eventId) => {
        // TODO: Implement recurring event generation
      },

      // Focus Session actions
      addFocusSession: (session) => set((state) => ({
        focusSessions: [...state.focusSessions, {
          ...session,
          id: generateId(),
          startTime: new Date()
        }]
      })),

      startFocusSession: (session) => set((state) => {
        const newSession = {
          ...session,
          id: generateId(),
          startTime: new Date()
        };
        return {
          focusSessions: [...state.focusSessions, newSession],
          activeFocusSession: newSession
        };
      }),

      pauseFocusSession: () => set((state) => ({
        activeFocusSession: state.activeFocusSession ? {
          ...state.activeFocusSession,
          endTime: new Date()
        } : null
      })),

      resumeFocusSession: () => set((state) => ({
        activeFocusSession: state.activeFocusSession ? {
          ...state.activeFocusSession,
          endTime: undefined
        } : null
      })),

      completeFocusSession: (notes, interruptions) => set((state) => {
        if (!state.activeFocusSession) return state;
        
        const completedSession = {
          ...state.activeFocusSession,
          endTime: new Date(),
          completed: true,
          notes,
          interruptions,
          actualDuration: Math.floor((new Date().getTime() - state.activeFocusSession.startTime.getTime()) / 60000)
        };

        return {
          focusSessions: state.focusSessions.map(session => 
            session.id === state.activeFocusSession?.id ? completedSession : session
          ),
          activeFocusSession: null,
          todos: state.todos.map(todo => 
            todo.id === completedSession.todoId ? {
              ...todo,
              focusTime: (todo.focusTime || 0) + (completedSession.actualDuration || 0)
            } : todo
          )
        };
      }),

      updateFocusSession: (id, updates) => set((state) => ({
        focusSessions: state.focusSessions.map(session => 
          session.id === id ? { ...session, ...updates } : session
        ),
        activeFocusSession: state.activeFocusSession?.id === id 
          ? { ...state.activeFocusSession, ...updates }
          : state.activeFocusSession
      })),

      // Mood Tracking actions
      addMoodEntry: (entry) => set((state) => ({
        moodEntries: [...state.moodEntries, {
          ...entry,
          id: generateId()
        }]
      })),

      updateMoodEntry: (id, updates) => set((state) => ({
        moodEntries: state.moodEntries.map(entry => 
          entry.id === id ? { ...entry, ...updates } : entry
        )
      })),

      deleteMoodEntry: (id) => set((state) => ({
        moodEntries: state.moodEntries.filter(entry => entry.id !== id)
      })),

      getTodayMood: () => {
        const state = useAppStore.getState();
        const today = new Date().toDateString();
        return state.moodEntries.find(entry => 
          new Date(entry.date).toDateString() === today
        ) || null;
      },

      // Relationship Goals actions
      addRelationshipGoal: (goal) => set((state) => ({
        relationshipGoals: [...state.relationshipGoals, {
          ...goal,
          id: generateId()
        }]
      })),

      updateRelationshipGoal: (id, updates) => set((state) => ({
        relationshipGoals: state.relationshipGoals.map(goal => 
          goal.id === id ? { ...goal, ...updates } : goal
        )
      })),

      deleteRelationshipGoal: (id) => set((state) => ({
        relationshipGoals: state.relationshipGoals.filter(goal => goal.id !== id)
      })),

      completeRelationshipGoal: (id) => set((state) => ({
        relationshipGoals: state.relationshipGoals.map(goal => 
          goal.id === id ? { 
            ...goal, 
            completed: true, 
            completedAt: new Date() 
          } : goal
        )
      })),

      // Bucket List actions
      addBucketListItem: (item) => set((state) => ({
        bucketList: [...state.bucketList, {
          ...item,
          id: generateId()
        }]
      })),

      updateBucketListItem: (id, updates) => set((state) => ({
        bucketList: state.bucketList.map(item => 
          item.id === id ? { ...item, ...updates } : item
        )
      })),

      deleteBucketListItem: (id) => set((state) => ({
        bucketList: state.bucketList.filter(item => item.id !== id)
      })),

      completeBucketListItem: (id) => set((state) => ({
        bucketList: state.bucketList.map(item => 
          item.id === id ? { 
            ...item, 
            completed: true, 
            completedAt: new Date() 
          } : item
        )
      })),

      // Love Languages actions
      updateLoveLanguages: (languages) => set((state) => ({
        loveLanguages: { ...state.loveLanguages, ...languages }
      })),

      // Conflict Resolution actions
      addConflictResolution: (resolution) => set((state) => ({
        conflictResolutions: [...state.conflictResolutions, {
          ...resolution,
          id: generateId()
        }]
      })),

      updateConflictResolution: (id, updates) => set((state) => ({
        conflictResolutions: state.conflictResolutions.map(resolution => 
          resolution.id === id ? { ...resolution, ...updates } : resolution
        )
      })),

      deleteConflictResolution: (id) => set((state) => ({
        conflictResolutions: state.conflictResolutions.filter(resolution => resolution.id !== id)
      })),

      // Shared Items actions
      addSharedItem: (item) => set((state) => ({
        sharedItems: [...state.sharedItems, {
          ...item,
          id: generateId(),
          dateAdded: new Date()
        }]
      })),

      updateSharedItem: (id, updates) => set((state) => ({
        sharedItems: state.sharedItems.map(item => 
          item.id === id ? { ...item, ...updates } : item
        )
      })),

      deleteSharedItem: (id) => set((state) => ({
        sharedItems: state.sharedItems.filter(item => item.id !== id)
      })),

      completeSharedItem: (id, rating, review) => set((state) => ({
        sharedItems: state.sharedItems.map(item => 
          item.id === id ? { 
            ...item, 
            category: 'completed',
            dateCompleted: new Date(),
            rating,
            review
          } : item
        )
      })),

      // Gift Ideas actions
      addGiftIdea: (idea) => set((state) => ({
        giftIdeas: [...state.giftIdeas, {
          ...idea,
          id: generateId()
        }]
      })),

      updateGiftIdea: (id, updates) => set((state) => ({
        giftIdeas: state.giftIdeas.map(idea => 
          idea.id === id ? { ...idea, ...updates } : idea
        )
      })),

      deleteGiftIdea: (id) => set((state) => ({
        giftIdeas: state.giftIdeas.filter(idea => idea.id !== id)
      })),

      purchaseGiftIdea: (id) => set((state) => ({
        giftIdeas: state.giftIdeas.map(idea => 
          idea.id === id ? { 
            ...idea, 
            purchased: true, 
            purchasedAt: new Date() 
          } : idea
        )
      })),

      // Sub-tasks actions
      addSubtask: (parentId, subtask) => set((state) => {
        const newSubtask = {
          ...subtask,
          id: generateId(),
          parentId,
          createdAt: new Date(),
          updatedAt: new Date()
        };
        
        return {
          todos: [...state.todos, newSubtask]
        };
      }),

      updateSubtask: (id, updates) => set((state) => ({
        todos: state.todos.map(todo => 
          todo.id === id ? { ...todo, ...updates, updatedAt: new Date() } : todo
        )
      })),

      deleteSubtask: (id) => set((state) => ({
        todos: state.todos.filter(todo => todo.id !== id)
      })),

      toggleSubtask: (id) => set((state) => ({
        todos: state.todos.map(todo => 
          todo.id === id ? { 
            ...todo, 
            completed: !todo.completed,
            status: !todo.completed ? 'done' : 'need-to-start',
            completedAt: !todo.completed ? new Date() : undefined,
            updatedAt: new Date()
          } : todo
        )
      })),

      // Recurring Tasks actions
      createRecurringTodo: (todo, pattern) => set((state) => ({
        todos: [...state.todos, {
          ...todo,
          id: generateId(),
          recurring: pattern,
          createdAt: new Date(),
          updatedAt: new Date()
        }]
      })),

      generateRecurringTodos: () => {
        // TODO: Implement recurring todo generation logic
      },

      // Period tracking actions
      addPeriodCycle: (cycle) => set((state) => ({
        periodCycles: [...state.periodCycles, {
          ...cycle,
          id: generateId(),
          createdAt: new Date(),
          updatedAt: new Date()
        }]
      })),

      updatePeriodCycle: (id, updates) => set((state) => ({
        periodCycles: state.periodCycles.map(cycle =>
          cycle.id === id ? { ...cycle, ...updates, updatedAt: new Date() } : cycle
        )
      })),

      deletePeriodCycle: (id) => set((state) => ({
        periodCycles: state.periodCycles.filter(cycle => cycle.id !== id)
      })),

      updatePeriodSettings: (settings) => set((state) => ({
        periodSettings: { ...state.periodSettings, ...settings }
      })),

      syncWithAppleHealth: async () => {
        const healthKit = await import('../utils/healthSync');
        const integration = healthKit.getHealthIntegration();
        
        set((state) => ({
          healthSyncStatus: {
            lastSync: new Date(),
            status: 'syncing',
            recordsImported: 0
          }
        }));

        try {
          const hasPermission = await integration.requestPermissions();
          if (!hasPermission) {
            set((state) => ({
              healthSyncStatus: {
                lastSync: new Date(),
                status: 'permission-denied',
                recordsImported: 0,
                errors: ['Health permissions not granted']
              }
            }));
            return;
          }

          if ('syncPeriodData' in integration) {
            const syncStatus = await integration.syncPeriodData();
            set((state) => ({
              healthSyncStatus: syncStatus,
              periodSettings: {
                ...state.periodSettings,
                lastSyncDate: syncStatus.lastSync
              }
            }));
          }
        } catch (error) {
          set((state) => ({
            healthSyncStatus: {
              lastSync: new Date(),
              status: 'error',
              recordsImported: 0,
              errors: [error instanceof Error ? error.message : 'Sync failed']
            }
          }));
        }
      },

      generatePeriodPredictions: () => set((state) => {
        const { PeriodPredictor } = require('../utils/healthSync');
        const cycles = state.periodCycles.sort((a, b) => 
          new Date(b.startDate).getTime() - new Date(a.startDate).getTime()
        );

        const predictions: PeriodPrediction[] = [];
        const nextPeriodDate = PeriodPredictor.predictNextPeriod(cycles);
        
        if (nextPeriodDate && cycles.length >= 2) {
          const avgCycleLength = PeriodPredictor.calculateAverageCycleLength(cycles);
          const avgPeriodLength = PeriodPredictor.calculateAveragePeriodLength(cycles);
          
          const prediction: PeriodPrediction = {
            id: generateId(),
            predictedStartDate: nextPeriodDate,
            predictedEndDate: new Date(nextPeriodDate.getTime() + (avgPeriodLength - 1) * 24 * 60 * 60 * 1000),
            confidence: Math.min(0.9, cycles.length * 0.15), // Higher confidence with more data
            cycleLength: avgCycleLength,
            periodLength: avgPeriodLength,
            basedOnCycles: cycles.length,
            createdAt: new Date()
          };
          
          predictions.push(prediction);
        }

        return { periodPredictions: predictions };
      }),

      calculatePeriodInsights: () => set((state) => {
        const { PeriodPredictor } = require('../utils/healthSync');
        const cycles = state.periodCycles;

        if (cycles.length < 3) {
          return {
            periodInsights: {
              id: generateId(),
              cycleRegularity: 'insufficient-data' as const,
              averageCycleLength: 28,
              averagePeriodLength: 5,
              commonSymptoms: [],
              cycleVariation: 0,
              trends: {
                cycleLength: 'stable' as const,
                periodLength: 'stable' as const,
                symptoms: 'stable' as const
              },
              generatedAt: new Date()
            }
          };
        }

        const avgCycleLength = PeriodPredictor.calculateAverageCycleLength(cycles);
        const avgPeriodLength = PeriodPredictor.calculateAveragePeriodLength(cycles);
        
        // Calculate cycle variation
        const cycleLengths: number[] = [];
        for (let i = 1; i < cycles.length; i++) {
          const daysDiff = Math.floor(
            (new Date(cycles[i].startDate).getTime() - new Date(cycles[i-1].startDate).getTime()) / 
            (1000 * 60 * 60 * 24)
          );
          if (daysDiff > 14 && daysDiff < 45) {
            cycleLengths.push(daysDiff);
          }
        }

        const variation = cycleLengths.length > 0 ? 
          Math.sqrt(cycleLengths.reduce((sum, len) => sum + Math.pow(len - avgCycleLength, 2), 0) / cycleLengths.length) : 0;

        // Common symptoms
        const symptomCounts: { [key: string]: number } = {};
        cycles.forEach(cycle => {
          cycle.symptoms.forEach(symptom => {
            symptomCounts[symptom.type] = (symptomCounts[symptom.type] || 0) + 1;
          });
        });

        const commonSymptoms = Object.entries(symptomCounts)
          .filter(([_, count]) => count >= cycles.length * 0.3) // Appear in 30%+ of cycles
          .sort(([_, a], [__, b]) => b - a)
          .slice(0, 5)
          .map(([symptom]) => symptom);

        const insights: PeriodInsights = {
          id: generateId(),
          cycleRegularity: variation < 3 ? 'regular' : 'irregular',
          averageCycleLength: avgCycleLength,
          averagePeriodLength: avgPeriodLength,
          commonSymptoms,
          cycleVariation: variation,
          trends: {
            cycleLength: 'stable', // Could calculate actual trends with more data
            periodLength: 'stable',
            symptoms: 'stable'
          },
          generatedAt: new Date()
        };

        return { periodInsights: insights };
      }),

      // Travel & National Parks actions
      addTravelTrip: (trip) => set((state) => ({
        travelTrips: [...state.travelTrips, {
          ...trip,
          id: generateId()
        }]
      })),

      updateTravelTrip: (id, updates) => set((state) => ({
        travelTrips: state.travelTrips.map(trip => 
          trip.id === id ? { ...trip, ...updates } : trip
        )
      })),

      deleteTravelTrip: (id) => set((state) => ({
        travelTrips: state.travelTrips.filter(trip => trip.id !== id)
      })),

      updateNationalPark: (id, updates) => set((state) => ({
        nationalParks: state.nationalParks.map(park => 
          park.id === id ? { ...park, ...updates } : park
        )
      })),

      markParkAsVisited: (id, visitData) => set((state) => ({
        nationalParks: state.nationalParks.map(park => 
          park.id === id ? {
            ...park,
            visited: true,
            visitDate: visitData.visitDate,
            rating: visitData.rating,
            notes: visitData.notes,
            photos: visitData.photos
          } : park
        )
      })),

      markParkAsUnvisited: (id) => set((state) => ({
        nationalParks: state.nationalParks.map(park => 
          park.id === id ? {
            ...park,
            visited: false,
            visitDate: undefined,
            rating: undefined,
            notes: undefined,
            photos: undefined
          } : park
        )
      })),

      addCreditCardTrip: (cardTrip) => set((state) => ({
        creditCardTrips: [...state.creditCardTrips, {
          ...cardTrip,
          id: generateId()
        }]
      })),

      updateCreditCardTrip: (id, updates) => set((state) => ({
        creditCardTrips: state.creditCardTrips.map(cardTrip => 
          cardTrip.id === id ? { ...cardTrip, ...updates } : cardTrip
        )
      })),

      deleteCreditCardTrip: (id) => set((state) => ({
        creditCardTrips: state.creditCardTrips.filter(cardTrip => cardTrip.id !== id)
      })),

      addPTOEntry: (pto) => set((state) => ({
        ptoEntries: [...state.ptoEntries, {
          ...pto,
          id: generateId()
        }]
      })),

      updatePTOEntry: (id, updates) => set((state) => ({
        ptoEntries: state.ptoEntries.map(pto => 
          pto.id === id ? { ...pto, ...updates } : pto
        )
      })),

      deletePTOEntry: (id) => set((state) => ({
        ptoEntries: state.ptoEntries.filter(pto => pto.id !== id)
      })),

      // Country actions
      markCountryAsVisited: (id, visitData) => set((state) => ({
        countries: state.countries.map(country => 
          country.id === id ? {
            ...country,
            visited: true,
            visitDate: visitData.visitDate,
            rating: visitData.rating,
            notes: visitData.notes,
            photos: visitData.photos,
            tripCount: country.tripCount + 1
          } : country
        )
      })),

      markCountryAsUnvisited: (id) => set((state) => ({
        countries: state.countries.map(country => 
          country.id === id ? {
            ...country,
            visited: false,
            visitDate: undefined,
            rating: undefined,
            notes: undefined,
            photos: undefined
          } : country
        )
      })),

      updateCountry: (id, updates) => set((state) => ({
        countries: state.countries.map(country => 
          country.id === id ? { ...country, ...updates } : country
        )
      })),

      // US State actions
      markUSStateAsVisited: (id, visitData) => set((state) => ({
        usStates: state.usStates.map(state => 
          state.id === id ? {
            ...state,
            visited: true,
            visitDate: visitData.visitDate,
            rating: visitData.rating,
            notes: visitData.notes,
            photos: visitData.photos,
            tripCount: state.tripCount + 1
          } : state
        )
      })),

      markUSStateAsUnvisited: (id) => set((state) => ({
        usStates: state.usStates.map(usState => 
          usState.id === id ? {
            ...usState,
            visited: false,
            visitDate: undefined,
            rating: undefined,
            notes: undefined,
            photos: undefined
          } : usState
        )
      })),

      updateUSState: (id, updates) => set((state) => ({
        usStates: state.usStates.map(usState => 
          usState.id === id ? { ...usState, ...updates } : usState
        )
      })),

      // India State actions
      markIndiaStateAsVisited: (id, visitData) => set((state) => ({
        indiaStates: state.indiaStates.map(state => 
          state.id === id ? {
            ...state,
            visited: true,
            visitDate: visitData.visitDate,
            rating: visitData.rating,
            notes: visitData.notes,
            photos: visitData.photos,
            tripCount: state.tripCount + 1
          } : state
        )
      })),

      markIndiaStateAsUnvisited: (id) => set((state) => ({
        indiaStates: state.indiaStates.map(indiaState => 
          indiaState.id === id ? {
            ...indiaState,
            visited: false,
            visitDate: undefined,
            rating: undefined,
            notes: undefined,
            photos: undefined
          } : indiaState
        )
      })),

      updateIndiaState: (id, updates) => set((state) => ({
        indiaStates: state.indiaStates.map(indiaState => 
          indiaState.id === id ? { ...indiaState, ...updates } : indiaState
        )
      })),

      // UI actions
      setActiveView: (view) => set({ activeView: view }),
      setSidebarCollapsed: (collapsed) => set({ sidebarCollapsed: collapsed }),
    }),
    {
      name: 'lifesync-storage',
      partialize: (state) => ({
        habits: state.habits,
        habitCategories: state.habitCategories,
        notes: state.notes,
        todos: state.todos,
        todoCategories: state.todoCategories,
        projects: state.projects,
        journalEntries: state.journalEntries,
        goals: state.goals,
        stackedGoals: state.stackedGoals,
        userStats: state.userStats,
        achievements: state.achievements,
        dreams: state.dreams,
        shoppingItems: state.shoppingItems,
        recipes: state.recipes,
        financialRecords: state.financialRecords,
        budgets: state.budgets,
        calendars: state.calendars,
        calendarEvents: state.calendarEvents,
        focusSessions: state.focusSessions,
        moodEntries: state.moodEntries,
        relationshipGoals: state.relationshipGoals,
        bucketList: state.bucketList,
        loveLanguages: state.loveLanguages,
        conflictResolutions: state.conflictResolutions,
        sharedItems: state.sharedItems,
        giftIdeas: state.giftIdeas,
        periodCycles: state.periodCycles,
        periodSettings: state.periodSettings,
        periodPredictions: state.periodPredictions,
        periodInsights: state.periodInsights,
        nationalParks: state.nationalParks,
        travelTrips: state.travelTrips,
        creditCardTrips: state.creditCardTrips,
        ptoEntries: state.ptoEntries,
        countries: state.countries,
        usStates: state.usStates,
        indiaStates: state.indiaStates,
        activeView: state.activeView,
        sidebarCollapsed: state.sidebarCollapsed
      })
    }
  )
);