import React, { useState, useEffect } from 'react';
import { useAppStore } from '../stores/useAppStore';
import { 
  Timer, 
  Play, 
  Pause, 
  Square, 
  RotateCcw,
  Plus,
  Target,
  TrendingUp,
  Coffee,
  Clock,
  CheckSquare,
  Brain,
  Settings,
  BarChart3,
  Zap,
  Shield,
  Users,
  Bell,
  Volume2,
  Maximize2,
  Minimize2,
  Award,
  AlertCircle,
  CheckCircle2,
  Trophy,
  Heart,
  Crown,
  Sparkles,
  Folder,
  Search,
  Calendar,
  Edit,
  List,
  LayoutGrid,
  GitBranch,
  Filter,
  MoreHorizontal,
  ChevronDown,
  User,
  Move,
  Archive,
  Trash2
} from 'lucide-react';
import { format, subDays, isToday } from 'date-fns';

export default function Focus() {
  const { 
    activeFocusSession,
    focusSessions,
    startFocusSession,
    pauseFocusSession,
    resumeFocusSession,
    completeFocusSession,
    todos
  } = useAppStore();

  // Enhanced state
  const [activeTab, setActiveTab] = useState<'timer' | 'analytics' | 'gamification' | 'tasks' | 'wellness'>('tasks');
  const [enhancedMode, setEnhancedMode] = useState(true);
  const [timeLeft, setTimeLeft] = useState(1500);
  const [isRunning, setIsRunning] = useState(false);
  const [selectedPreset, setSelectedPreset] = useState<any>(null);
  const [showCustomTimer, setShowCustomTimer] = useState(false);
  const [customMinutes, setCustomMinutes] = useState(25);
  const [customSeconds, setCustomSeconds] = useState(0);
  const [backgroundMusic, setBackgroundMusic] = useState(false);
  const [selectedMusicType, setSelectedMusicType] = useState('rain');
  const [audioContext, setAudioContext] = useState<AudioContext | null>(null);
  const [isPlayingMusic, setIsPlayingMusic] = useState(false);

  // Task management state
  const [tasks, setTasks] = useState<any[]>([]);
  const [projects, setProjects] = useState<any[]>([]);
  const [showCreateTask, setShowCreateTask] = useState(false);
  const [showCreateProject, setShowCreateProject] = useState(false);
  const [selectedTask, setSelectedTask] = useState<any>(null);
  const [editingTask, setEditingTask] = useState<string | null>(null);
  const [editTaskText, setEditTaskText] = useState('');
  const [taskFilter, setTaskFilter] = useState<'all' | 'today' | 'overdue' | 'completed'>('all');
  const [selectedProject, setSelectedProjectFilter] = useState<string>('all');
  const [taskSearchQuery, setTaskSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState<'list' | 'board' | 'timeline'>('list');
  const [groupBy, setGroupBy] = useState<'status' | 'project' | 'priority' | 'assignee'>('status');
  const [selectedTasks, setSelectedTasks] = useState<string[]>([]);
  const [showBulkActions, setShowBulkActions] = useState(false);
  const [showQuickAdd, setShowQuickAdd] = useState(false);
  const [quickAddText, setQuickAddText] = useState('');
  const [currentView, setCurrentView] = useState<'today' | 'inbox' | 'upcoming' | 'filters'>('inbox');
  const [newTask, setNewTask] = useState({
    title: '',
    description: '',
    priority: 'medium',
    estimatedTime: 25,
    dueDate: '',
    projectId: '',
    tags: [] as string[],
    category: 'work'
  });
  const [newProject, setNewProject] = useState({
    name: '',
    description: '',
    color: '#6366f1',
    category: 'work',
    icon: '📁'
  });

  // Enhanced features state
  const [userProfile] = useState({
    level: 12,
    xp: 8450,
    xpToNextLevel: 1550,
    currentStreak: 7,
    username: 'FocusWarrior'
  });

  const [achievements] = useState([
    { id: '1', name: 'First Steps', icon: '🎯', unlocked: true, rarity: 'common' },
    { id: '2', name: 'Focus Master', icon: '🧠', unlocked: true, rarity: 'rare' },
    { id: '3', name: 'Streak Champion', icon: '🔥', unlocked: false, rarity: 'epic', progress: 60 }
  ]);

  const [analyticsData] = useState({
    totalSessions: 47,
    totalFocusTime: 1240,
    completionRate: 87,
    productivityScore: 85,
    weeklyStats: [
      { day: 'Mon', sessions: 8, productivity: 85 },
      { day: 'Tue', sessions: 6, productivity: 90 },
      { day: 'Wed', sessions: 9, productivity: 88 },
      { day: 'Thu', sessions: 7, productivity: 82 },
      { day: 'Fri', sessions: 5, productivity: 75 },
      { day: 'Sat', sessions: 6, productivity: 92 },
      { day: 'Sun', sessions: 6, productivity: 95 }
    ]
  });

  // Focus presets with enhanced colors
  const focusPresets = [
    { id: 'pomodoro', name: 'Pomodoro', duration: 25, icon: '🍅', color: 'from-red-400 to-red-500' },
    { id: 'deep-work', name: 'Deep Work', duration: 90, icon: '🧠', color: 'from-purple-400 to-purple-500' },
    { id: 'creative', name: 'Creative', duration: 60, icon: '🎨', color: 'from-pink-400 to-pink-500' },
    { id: 'learning', name: 'Learning', duration: 45, icon: '📚', color: 'from-blue-400 to-blue-500' },
    { id: 'break', name: 'Break', duration: 15, icon: '☕', color: 'from-orange-400 to-orange-500' }
  ];

  const musicTypes = [
    { id: 'rain', name: 'Rain Sounds', icon: '🌧️' },
    { id: 'forest', name: 'Forest Birds', icon: '🌲' },
    { id: 'ocean', name: 'Ocean Waves', icon: '🌊' },
    { id: 'whitenoise', name: 'White Noise', icon: '📻' },
    { id: 'brownnoise', name: 'Brown Noise', icon: '🎵' },
    { id: 'binaural', name: 'Focus Beats', icon: '🧠' }
  ];

  // Initialize task and project data
  useEffect(() => {
    const mockProjects = [
      {
        id: '1',
        name: 'Website Redesign',
        description: 'Complete overhaul of company website',
        color: '#6366f1',
        status: 'active',
        icon: '💻',
        progress: 65,
        tasksCount: 8,
        completedTasks: 5
      },
      {
        id: '2',
        name: 'Learning React',
        description: 'Master React framework',
        color: '#10b981',
        status: 'active',
        icon: '📚',
        progress: 80,
        tasksCount: 6,
        completedTasks: 4
      },
      {
        id: '3',
        name: 'Fitness Goals',
        description: 'Health and wellness objectives',
        color: '#f59e0b',
        status: 'active',
        icon: '💪',
        progress: 30,
        tasksCount: 4,
        completedTasks: 1
      }
    ];

    const mockTasks = [
      {
        id: '1',
        title: 'Design homepage mockups',
        description: 'Create wireframes and visual designs for the new homepage',
        priority: 'high',
        status: 'in_progress',
        estimatedTime: 180,
        actualTime: 75,
        dueDate: new Date(), // Today
        projectId: '1',
        tags: ['design', 'ui', 'homepage'],
        category: 'work',
        progress: 60,
        assignee: 'Sarah Chen',
        subtasks: [
          { id: 'st1', title: 'Research competitor designs', completed: true },
          { id: 'st2', title: 'Create wireframes', completed: true },
          { id: 'st3', title: 'Design visual mockups', completed: false }
        ]
      },
      {
        id: '2',
        title: 'Implement responsive navigation',
        description: 'Code the new navigation component with mobile responsiveness',
        priority: 'medium',
        status: 'backlog',
        estimatedTime: 120,
        actualTime: 0,
        dueDate: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000),
        projectId: '1',
        tags: ['frontend', 'react', 'responsive'],
        category: 'work',
        progress: 0,
        assignee: 'Alex Kim',
        subtasks: []
      },
      {
        id: '3',
        title: 'Complete React Hooks tutorial',
        description: 'Go through the official React Hooks documentation',
        priority: 'medium',
        status: 'done',
        estimatedTime: 180,
        actualTime: 165,
        dueDate: new Date(),
        projectId: '2',
        tags: ['react', 'hooks', 'tutorial'],
        category: 'learning',
        progress: 100,
        assignee: 'You',
        subtasks: []
      },
      {
        id: '4',
        title: 'Setup CI/CD pipeline',
        description: 'Configure automated testing and deployment',
        priority: 'high',
        status: 'in_review',
        estimatedTime: 240,
        actualTime: 200,
        dueDate: new Date(Date.now() + 1 * 24 * 60 * 60 * 1000),
        projectId: '1',
        tags: ['devops', 'automation', 'testing'],
        category: 'work',
        progress: 85,
        assignee: 'Mike Johnson',
        subtasks: []
      },
      {
        id: '5',
        title: 'Morning workout routine',
        description: '30-minute morning exercise routine',
        priority: 'medium',
        status: 'todo',
        estimatedTime: 30,
        actualTime: 0,
        dueDate: new Date(),
        projectId: '3',
        tags: ['exercise', 'morning', 'routine'],
        category: 'health',
        progress: 0,
        assignee: 'You',
        subtasks: []
      },
      {
        id: '6',
        title: 'Write blog post about productivity',
        description: 'Share insights on focus techniques and productivity',
        priority: 'low',
        status: 'backlog',
        estimatedTime: 90,
        actualTime: 0,
        dueDate: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000), // overdue
        projectId: '',
        tags: ['writing', 'productivity', 'blog'],
        category: 'work',
        progress: 0,
        assignee: 'You',
        subtasks: []
      },
      {
        id: '7',
        title: 'User research interviews',
        description: 'Conduct 5 user interviews to validate design assumptions',
        priority: 'high',
        status: 'blocked',
        estimatedTime: 300,
        actualTime: 60,
        dueDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000),
        projectId: '1',
        tags: ['research', 'users', 'interviews'],
        category: 'work',
        progress: 20,
        assignee: 'Lisa Park',
        subtasks: []
      }
    ];

    setProjects(mockProjects);
    setTasks(mockTasks);
  }, []);

  // Request notification permission
  useEffect(() => {
    if ('Notification' in window && Notification.permission === 'default') {
      Notification.requestPermission();
    }
  }, []);

  // Timer logic with enhanced features
  useEffect(() => {
    let interval: NodeJS.Timeout;
    
    if (isRunning && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft(time => time - 1);
      }, 1000);
    } else if (timeLeft === 0 && isRunning) {
      setIsRunning(false);
      playCompletionSound();
      showNotification();
    }

    return () => clearInterval(interval);
  }, [isRunning, timeLeft]);

  // Background music logic
  useEffect(() => {
    if (isRunning && backgroundMusic && !isPlayingMusic) {
      startBackgroundMusic();
    } else if ((!isRunning || !backgroundMusic) && isPlayingMusic) {
      stopBackgroundMusic();
    }
  }, [isRunning, backgroundMusic, isPlayingMusic, selectedMusicType]);

  const playCompletionSound = () => {
    try {
      const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
      
      const playTone = (frequency: number, startTime: number, duration: number) => {
        const osc = audioContext.createOscillator();
        const gain = audioContext.createGain();
        
        osc.connect(gain);
        gain.connect(audioContext.destination);
        
        osc.frequency.setValueAtTime(frequency, startTime);
        gain.gain.setValueAtTime(0.3, startTime);
        gain.gain.exponentialRampToValueAtTime(0.01, startTime + duration);
        
        osc.start(startTime);
        osc.stop(startTime + duration);
      };
      
      const now = audioContext.currentTime;
      playTone(523.25, now, 0.2);
      playTone(659.25, now + 0.2, 0.2);
      playTone(783.99, now + 0.4, 0.4);
    } catch (error) {
      console.log('Audio playback failed:', error);
    }
  };

  const showNotification = () => {
    if ('Notification' in window && Notification.permission === 'granted') {
      new Notification('Focus Session Complete! 🎉', {
        body: `Your ${selectedPreset ? selectedPreset.name : 'focus'} session is finished. Great work!`,
        icon: '🎯'
      });
    }
  };

  const startBackgroundMusic = () => {
    if (!audioContext) {
      const context = new (window.AudioContext || (window as any).webkitAudioContext)();
      const gainNode = context.createGain();
      gainNode.connect(context.destination);
      gainNode.gain.setValueAtTime(0.3, context.currentTime);
      
      setAudioContext(context);
      generateAmbientSound(selectedMusicType, context, gainNode);
      setIsPlayingMusic(true);
    }
  };

  const stopBackgroundMusic = () => {
    if (audioContext) {
      audioContext.close();
      setAudioContext(null);
      setIsPlayingMusic(false);
    }
  };

  const generateAmbientSound = (type: string, context: AudioContext, gainNode: GainNode) => {
    // Generate different ambient sounds
    switch (type) {
      case 'rain':
        for (let i = 0; i < 3; i++) {
          const osc = context.createOscillator();
          const filter = context.createBiquadFilter();
          const gain = context.createGain();
          
          osc.type = 'sawtooth';
          osc.frequency.setValueAtTime(Math.random() * 2000 + 1000, context.currentTime);
          filter.type = 'bandpass';
          filter.frequency.setValueAtTime(2000 + Math.random() * 1000, context.currentTime);
          gain.gain.setValueAtTime(0.02, context.currentTime);
          
          osc.connect(filter);
          filter.connect(gain);
          gain.connect(gainNode);
          osc.start();
        }
        break;
      case 'ocean':
        for (let i = 0; i < 2; i++) {
          const osc = context.createOscillator();
          const lfo = context.createOscillator();
          const gain = context.createGain();
          const lfoGain = context.createGain();
          
          osc.type = 'sawtooth';
          osc.frequency.setValueAtTime(100 + i * 50, context.currentTime);
          lfo.type = 'sine';
          lfo.frequency.setValueAtTime(0.1 + i * 0.05, context.currentTime);
          lfoGain.gain.setValueAtTime(20, context.currentTime);
          gain.gain.setValueAtTime(0.1, context.currentTime);
          
          lfo.connect(lfoGain);
          lfoGain.connect(osc.frequency);
          osc.connect(gain);
          gain.connect(gainNode);
          
          osc.start();
          lfo.start();
        }
        break;
      default:
        // White noise fallback
        const bufferSize = context.sampleRate * 2;
        const buffer = context.createBuffer(1, bufferSize, context.sampleRate);
        const data = buffer.getChannelData(0);
        
        for (let i = 0; i < bufferSize; i++) {
          data[i] = Math.random() * 2 - 1;
        }
        
        const source = context.createBufferSource();
        const gain = context.createGain();
        source.buffer = buffer;
        source.loop = true;
        gain.gain.setValueAtTime(0.05, context.currentTime);
        
        source.connect(gain);
        gain.connect(gainNode);
        source.start();
        break;
    }
  };

  // Task management helper functions
  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'urgent': return 'bg-red-100 text-red-800 border-red-200';
      case 'high': return 'bg-orange-100 text-orange-800 border-orange-200';
      case 'medium': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'low': return 'bg-green-100 text-green-800 border-green-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'done': return 'bg-green-100 text-green-800 border-green-200';
      case 'in_progress': return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'in_review': return 'bg-purple-100 text-purple-800 border-purple-200';
      case 'todo': return 'bg-slate-100 text-slate-800 border-slate-200';
      case 'backlog': return 'bg-gray-100 text-gray-600 border-gray-200';
      case 'blocked': return 'bg-red-100 text-red-800 border-red-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'done': return '✅';
      case 'in_progress': return '🔄';
      case 'in_review': return '👀';
      case 'todo': return '📋';
      case 'backlog': return '📋';
      case 'blocked': return '🚫';
      default: return '📋';
    }
  };

  const statusColumns = [
    { id: 'backlog', name: 'Backlog', color: 'border-gray-300', icon: '📋' },
    { id: 'todo', name: 'To Do', color: 'border-slate-300', icon: '📋' },
    { id: 'in_progress', name: 'In Progress', color: 'border-blue-300', icon: '🔄' },
    { id: 'in_review', name: 'In Review', color: 'border-purple-300', icon: '👀' },
    { id: 'blocked', name: 'Blocked', color: 'border-red-300', icon: '🚫' },
    { id: 'done', name: 'Done', color: 'border-green-300', icon: '✅' }
  ];

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'work': return '💼';
      case 'personal': return '🏠';
      case 'learning': return '📚';
      case 'health': return '💪';
      case 'creative': return '🎨';
      default: return '📋';
    }
  };


  const isOverdue = (date: Date, status: string) => {
    return date < new Date() && status !== 'completed';
  };

  const filteredTasks = tasks.filter(task => {
    if (taskFilter === 'today' && (!task.dueDate || !isToday(new Date(task.dueDate)))) return false;
    if (taskFilter === 'overdue' && (!task.dueDate || !isOverdue(new Date(task.dueDate), task.status))) return false;
    if (taskFilter === 'completed' && task.status !== 'completed') return false;
    if (selectedProject !== 'all' && task.projectId !== selectedProject) return false;
    if (taskSearchQuery && !task.title.toLowerCase().includes(taskSearchQuery.toLowerCase())) return false;
    return true;
  });

  const toggleTaskStatus = (taskId: string) => {
    setTasks(prev => prev.map(task => 
      task.id === taskId 
        ? { ...task, status: task.status === 'done' ? 'todo' : 'done', progress: task.status === 'done' ? 0 : 100 }
        : task
    ));
  };

  const moveTaskToStatus = (taskId: string, newStatus: string) => {
    setTasks(prev => prev.map(task => 
      task.id === taskId 
        ? { 
            ...task, 
            status: newStatus, 
            progress: newStatus === 'done' ? 100 : task.progress 
          }
        : task
    ));
  };

  const toggleTaskSelection = (taskId: string) => {
    setSelectedTasks(prev => 
      prev.includes(taskId) 
        ? prev.filter(id => id !== taskId)
        : [...prev, taskId]
    );
  };

  const selectAllTasks = () => {
    setSelectedTasks(filteredTasks.map(task => task.id));
  };

  const clearSelection = () => {
    setSelectedTasks([]);
  };

  const bulkUpdateStatus = (status: string) => {
    setTasks(prev => prev.map(task => 
      selectedTasks.includes(task.id)
        ? { ...task, status, progress: status === 'done' ? 100 : task.progress }
        : task
    ));
    clearSelection();
    setShowBulkActions(false);
  };

  const getTasksByStatus = (status: string) => {
    return filteredTasks.filter(task => task.status === status);
  };

  // Todoist-specific helper functions
  const getTodoistPriorityColor = (priority: string) => {
    switch (priority) {
      case 'urgent': return 'text-red-600 border-red-500';
      case 'high': return 'text-orange-500 border-orange-500';
      case 'medium': return 'text-blue-500 border-blue-500';
      case 'low': return 'text-gray-400 border-gray-300';
      default: return 'text-gray-400 border-gray-300';
    }
  };

  const getTodoistPriorityIcon = (priority: string) => {
    switch (priority) {
      case 'urgent': return '🏴';
      case 'high': return '🟡';
      case 'medium': return '🔵';
      case 'low': return '⚪';
      default: return '⚪';
    }
  };

  const getTodoistPriorityFlag = (priority: string) => {
    switch (priority) {
      case 'urgent': return (
        <svg width="12" height="12" viewBox="0 0 12 12" className="text-red-500">
          <path fill="currentColor" d="M2.5 1.5h7v9l-3.5-2-3.5 2v-9z"/>
        </svg>
      );
      case 'high': return (
        <svg width="12" height="12" viewBox="0 0 12 12" className="text-orange-500">
          <path fill="currentColor" d="M2.5 1.5h7v9l-3.5-2-3.5 2v-9z"/>
        </svg>
      );
      case 'medium': return (
        <svg width="12" height="12" viewBox="0 0 12 12" className="text-blue-500">
          <path fill="currentColor" d="M2.5 1.5h7v9l-3.5-2-3.5 2v-9z"/>
        </svg>
      );
      default: return null;
    }
  };

  const getTodayTasks = () => {
    return tasks.filter(task => 
      task.dueDate && isToday(new Date(task.dueDate)) && task.status !== 'done'
    );
  };

  const getUpcomingTasks = () => {
    return tasks.filter(task => 
      task.dueDate && new Date(task.dueDate) > new Date() && task.status !== 'done'
    ).sort((a, b) => new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime());
  };

  const getInboxTasks = () => {
    return tasks.filter(task => !task.projectId && task.status !== 'done');
  };

  const parseQuickAdd = (text: string) => {
    // Simple natural language parsing for Todoist-style quick add
    const words = text.split(' ');
    let title = text;
    let priority = 'medium';
    let dueDate = null;
    let projectId = '';
    let tags: string[] = [];

    // Extract priority flags (p1, p2, p3, p4)
    const priorityMatch = text.match(/p([1-4])/);
    if (priorityMatch) {
      const p = parseInt(priorityMatch[1]);
      priority = p === 1 ? 'urgent' : p === 2 ? 'high' : p === 3 ? 'medium' : 'low';
      title = title.replace(/p[1-4]/, '').trim();
    }

    // Extract project references (#project)
    const projectMatch = text.match(/#(\w+)/);
    if (projectMatch) {
      const projectName = projectMatch[1].toLowerCase();
      const project = projects.find(p => p.name.toLowerCase().includes(projectName));
      if (project) projectId = project.id;
      title = title.replace(/#\w+/, '').trim();
    }

    // Extract labels (@label)
    const labelMatches = text.match(/@(\w+)/g);
    if (labelMatches) {
      tags = labelMatches.map(match => match.slice(1));
      title = title.replace(/@\w+/g, '').trim();
    }

    // Extract dates (today, tomorrow, etc.)
    if (text.includes('today')) {
      dueDate = new Date();
      title = title.replace(/today/, '').trim();
    } else if (text.includes('tomorrow')) {
      dueDate = new Date();
      dueDate.setDate(dueDate.getDate() + 1);
      title = title.replace(/tomorrow/, '').trim();
    }

    return { title, priority, dueDate, projectId, tags };
  };

  const quickAddTask = () => {
    if (!quickAddText.trim()) return;
    
    const parsed = parseQuickAdd(quickAddText);
    const task = {
      id: Date.now().toString(),
      title: parsed.title,
      description: '',
      priority: parsed.priority,
      status: 'todo',
      estimatedTime: 25,
      actualTime: 0,
      dueDate: parsed.dueDate,
      projectId: parsed.projectId,
      tags: parsed.tags,
      category: 'work',
      progress: 0,
      assignee: 'You',
      subtasks: []
    };

    setTasks(prev => [task, ...prev]);
    setQuickAddText('');
    setShowQuickAdd(false);
  };

  const startTaskFocusSession = (task: any) => {
    setSelectedPreset({ id: 'task-focus', name: `Focus: ${task.title}`, duration: task.estimatedTime, icon: '🎯' });
    setTimeLeft(task.estimatedTime * 60);
    setIsRunning(false);
  };

  const startEditingTask = (task: any) => {
    setEditingTask(task.id);
    setEditTaskText(task.title);
  };

  const saveTaskEdit = (taskId: string) => {
    if (editTaskText.trim()) {
      const parsed = parseQuickAdd(editTaskText);
      setTasks(prev => prev.map(task => 
        task.id === taskId 
          ? { 
              ...task, 
              title: parsed.title,
              priority: parsed.priority,
              dueDate: parsed.dueDate || task.dueDate,
              projectId: parsed.projectId || task.projectId,
              tags: parsed.tags.length > 0 ? parsed.tags : task.tags
            }
          : task
      ));
    }
    setEditingTask(null);
    setEditTaskText('');
  };

  const cancelTaskEdit = () => {
    setEditingTask(null);
    setEditTaskText('');
  };

  const createTask = () => {
    if (newTask.title.trim()) {
      const task = {
        id: Date.now().toString(),
        title: newTask.title,
        description: newTask.description,
        priority: newTask.priority,
        status: 'todo',
        estimatedTime: newTask.estimatedTime,
        actualTime: 0,
        dueDate: newTask.dueDate ? new Date(newTask.dueDate) : null,
        projectId: newTask.projectId,
        tags: newTask.tags,
        category: newTask.category,
        progress: 0,
        subtasks: []
      };
      setTasks(prev => [...prev, task]);
      setNewTask({
        title: '',
        description: '',
        priority: 'medium',
        estimatedTime: 25,
        dueDate: '',
        projectId: '',
        tags: [],
        category: 'work'
      });
      setShowCreateTask(false);
    }
  };

  const createProject = () => {
    if (newProject.name.trim()) {
      const project = {
        id: Date.now().toString(),
        name: newProject.name,
        description: newProject.description,
        color: newProject.color,
        status: 'active',
        icon: newProject.icon,
        progress: 0,
        tasksCount: 0,
        completedTasks: 0
      };
      setProjects(prev => [...prev, project]);
      setNewProject({
        name: '',
        description: '',
        color: '#6366f1',
        category: 'work',
        icon: '📁'
      });
      setShowCreateProject(false);
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const startWithPreset = (preset: any) => {
    setSelectedPreset(preset);
    setTimeLeft(preset.duration * 60);
    setIsRunning(false);
    setShowCustomTimer(false);
  };

  const setCustomTime = () => {
    const totalSeconds = (customMinutes * 60) + customSeconds;
    setTimeLeft(totalSeconds);
    setSelectedPreset({ id: 'custom', name: 'Custom', duration: customMinutes, icon: '⏱️' });
    setShowCustomTimer(false);
    setIsRunning(false);
  };

  const todaysSessions = focusSessions.filter(session => 
    isToday(new Date(session.startTime))
  );

  const totalFocusTime = todaysSessions.reduce((total, session) => 
    total + (session.actualDuration || session.duration), 0
  );

  const navigationTabs = [
    { key: 'timer', label: 'Timer', icon: Timer },
    { key: 'analytics', label: 'Analytics', icon: BarChart3 },
    { key: 'gamification', label: 'Progress', icon: Trophy },
    { key: 'tasks', label: 'Tasks', icon: CheckSquare },
    { key: 'wellness', label: 'Wellness', icon: Heart }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 p-6">
      <div className="max-w-6xl mx-auto space-y-8">
        
        {/* Enhanced Header */}
        <div className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-lg rounded-2xl p-8 shadow-xl border border-white/20">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="relative">
                <div className="w-16 h-16 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
                  <Brain className="w-8 h-8 text-white" />
                </div>
                <div className="absolute -top-2 -right-2 w-6 h-6 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full flex items-center justify-center">
                  <Crown className="w-3 h-3 text-white" />
                </div>
              </div>
              <div>
                <h1 className="text-4xl font-black text-slate-800 dark:text-white uppercase font-display leading-none tracking-tight bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                  FOCUS MAX PRO
                </h1>
                <div className="flex items-center space-x-4 mt-2">
                  <div className="h-1 w-20 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full"></div>
                  <span className="text-sm text-slate-600 dark:text-slate-300 font-medium">
                    The ultimate productivity companion
                  </span>
                </div>
              </div>
            </div>
            
            <div className="flex items-center space-x-6">
              {/* User Stats */}
              <div className="flex items-center space-x-4 text-sm">
                <div className="flex items-center space-x-1">
                  <Zap className="w-4 h-4 text-yellow-500" />
                  <span className="font-bold text-slate-900 dark:text-white">{userProfile.xp.toLocaleString()}</span>
                  <span className="text-slate-600 dark:text-slate-300">XP</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Target className="w-4 h-4 text-orange-500" />
                  <span className="font-bold text-slate-900 dark:text-white">{userProfile.currentStreak}</span>
                  <span className="text-slate-600 dark:text-slate-300">day streak</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Crown className="w-4 h-4 text-purple-500" />
                  <span className="font-bold text-slate-900 dark:text-white">Level {userProfile.level}</span>
                </div>
              </div>

              {/* Enhanced Mode Toggle */}
              <div className="flex items-center space-x-3">
                <span className="text-sm text-slate-700 dark:text-slate-300 font-medium">Enhanced Mode</span>
                <button
                  onClick={() => setEnhancedMode(!enhancedMode)}
                  className={`relative inline-flex items-center h-7 rounded-full w-12 transition-all duration-300 ${
                    enhancedMode ? 'bg-gradient-to-r from-green-400 to-green-500 shadow-lg' : 'bg-slate-300 dark:bg-slate-600'
                  }`}
                >
                  <span
                    className={`inline-block w-5 h-5 transform bg-white rounded-full transition-transform shadow-md ${
                      enhancedMode ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>

              {/* Background Music Toggle */}
              <div className="flex items-center space-x-3">
                <span className="text-sm text-slate-700 dark:text-slate-300 font-medium">Music</span>
                <button
                  onClick={() => setBackgroundMusic(!backgroundMusic)}
                  className={`relative inline-flex items-center h-7 rounded-full w-12 transition-all duration-300 ${
                    backgroundMusic ? 'bg-gradient-to-r from-blue-400 to-blue-500 shadow-lg' : 'bg-slate-300 dark:bg-slate-600'
                  }`}
                >
                  <span
                    className={`inline-block w-5 h-5 transform bg-white rounded-full transition-transform shadow-md ${
                      backgroundMusic ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Enhanced Navigation */}
        {enhancedMode && (
          <div className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-lg rounded-2xl p-2 shadow-xl border border-white/20">
            <div className="flex space-x-2">
              {navigationTabs.map((tab) => (
                <button
                  key={tab.key}
                  onClick={() => setActiveTab(tab.key as any)}
                  className={`flex items-center space-x-2 px-6 py-3 rounded-xl font-medium transition-all ${
                    activeTab === tab.key
                      ? 'bg-gradient-to-r from-indigo-500 to-purple-500 text-white shadow-lg'
                      : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-50 dark:hover:bg-slate-700'
                  }`}
                >
                  <tab.icon size={20} />
                  <span>{tab.label}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Music Selection */}
        {backgroundMusic && enhancedMode && (
          <div className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-lg rounded-2xl shadow-xl p-8 border border-white/20">
            <h3 className="text-xl font-bold text-slate-800 dark:text-white mb-6 flex items-center space-x-2">
              <Volume2 size={24} />
              <span>Choose Background Sound</span>
              {isPlayingMusic && (
                <span className="text-sm bg-green-100 text-green-700 px-2 py-1 rounded-full">Playing</span>
              )}
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {musicTypes.map((music) => (
                <button
                  key={music.id}
                  onClick={() => {
                    setSelectedMusicType(music.id);
                    if (isPlayingMusic) {
                      stopBackgroundMusic();
                      setTimeout(() => startBackgroundMusic(), 100);
                    }
                  }}
                  className={`p-4 rounded-xl border-2 transition-all duration-200 text-center hover:scale-105 hover:shadow-lg ${
                    selectedMusicType === music.id
                      ? 'border-blue-400 ring-4 ring-blue-200/50 shadow-lg bg-blue-50 dark:bg-blue-900/30'
                      : 'border-slate-200 dark:border-slate-600 hover:border-blue-300 bg-white/80 dark:bg-slate-700/80'
                  }`}
                >
                  <div className="text-2xl mb-2">{music.icon}</div>
                  <div className="font-bold text-slate-800 dark:text-white text-sm">{music.name}</div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Content based on active tab */}
        {(!enhancedMode || activeTab === 'timer') && (
          <>
            {/* Focus Presets */}
            {enhancedMode && (
              <div className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-lg rounded-2xl shadow-xl p-8 border border-white/20">
                <h3 className="text-xl font-bold text-slate-800 dark:text-white mb-6">Choose Your Focus Mode</h3>
                <div className="grid grid-cols-2 md:grid-cols-6 gap-4">
                  {focusPresets.map((preset) => (
                    <button
                      key={preset.id}
                      onClick={() => startWithPreset(preset)}
                      className={`p-6 rounded-xl border-2 transition-all duration-200 text-center bg-white/80 dark:bg-slate-700/80 backdrop-blur-sm hover:scale-105 hover:shadow-lg ${
                        selectedPreset?.id === preset.id
                          ? 'border-indigo-400 ring-4 ring-indigo-200/50 shadow-lg'
                          : 'border-slate-200 dark:border-slate-600 hover:border-indigo-300'
                      }`}
                    >
                      <div className="text-3xl mb-3">{preset.icon}</div>
                      <div className="font-bold text-slate-800 dark:text-white text-sm mb-1">{preset.name}</div>
                      <div className="text-xs text-slate-600 dark:text-slate-400 font-medium">{preset.duration} minutes</div>
                    </button>
                  ))}
                  
                  {/* Custom Timer Button */}
                  <button
                    onClick={() => setShowCustomTimer(true)}
                    className="p-6 rounded-xl border-2 transition-all duration-200 text-center bg-gradient-to-br from-teal-100 to-cyan-100 dark:from-teal-800 dark:to-cyan-800 backdrop-blur-sm hover:scale-105 hover:shadow-lg border-teal-200 dark:border-teal-600 hover:border-teal-300"
                  >
                    <div className="text-3xl mb-3">⏱️</div>
                    <div className="font-bold text-slate-800 dark:text-white text-sm mb-1">Custom</div>
                    <div className="text-xs text-slate-600 dark:text-slate-400 font-medium">Any time</div>
                  </button>
                </div>
              </div>
            )}

            {/* Timer Display */}
            <div className="bg-white dark:bg-slate-800 rounded-2xl p-12 shadow-2xl border-4 border-indigo-200 dark:border-indigo-700">
              <div className="text-center">
                <div className="text-7xl font-black font-mono mb-6 tracking-wider text-slate-900 dark:text-white">
                  {formatTime(timeLeft)}
                </div>
                <div className="text-xl mb-8 flex items-center justify-center space-x-3 text-slate-700 dark:text-slate-300">
                  {selectedPreset && <span className="text-3xl">{selectedPreset.icon}</span>}
                  <span className="font-medium">{selectedPreset ? `${selectedPreset.name} Session` : 'Focus Session'}</span>
                </div>
                
                <div className="flex items-center justify-center space-x-6">
                  <button
                    onClick={() => setIsRunning(!isRunning)}
                    className="bg-green-500 hover:bg-green-600 text-white px-8 py-4 rounded-xl font-bold transition-all duration-200 flex items-center space-x-3 shadow-lg hover:scale-105"
                  >
                    {isRunning ? <Pause size={24} /> : <Play size={24} />}
                    <span className="text-lg">{isRunning ? 'Pause' : 'Start'}</span>
                  </button>
                  
                  <button
                    onClick={() => {
                      setIsRunning(false);
                      setTimeLeft(selectedPreset ? selectedPreset.duration * 60 : 1500);
                    }}
                    className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-xl font-bold transition-all duration-200 flex items-center space-x-3 shadow-lg hover:scale-105"
                  >
                    <RotateCcw size={24} />
                    <span className="text-lg">Reset</span>
                  </button>
                </div>
              </div>
            </div>
          </>
        )}

        {/* Analytics Tab */}
        {enhancedMode && activeTab === 'analytics' && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Analytics Dashboard</h2>
            
            {/* Key Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-lg rounded-xl p-6 border border-white/20">
                <div className="flex items-center justify-between mb-4">
                  <Clock className="w-8 h-8 text-blue-500" />
                  <span className="text-xs text-slate-500">Total</span>
                </div>
                <div className="text-2xl font-bold text-slate-900 dark:text-white">{Math.floor(analyticsData.totalFocusTime / 60)}h {analyticsData.totalFocusTime % 60}m</div>
                <div className="text-sm text-slate-600 dark:text-slate-300">Focus Time</div>
              </div>

              <div className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-lg rounded-xl p-6 border border-white/20">
                <div className="flex items-center justify-between mb-4">
                  <Target className="w-8 h-8 text-green-500" />
                  <span className="text-xs text-slate-500">Rate</span>
                </div>
                <div className="text-2xl font-bold text-slate-900 dark:text-white">{analyticsData.completionRate}%</div>
                <div className="text-sm text-slate-600 dark:text-slate-300">Completion</div>
              </div>

              <div className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-lg rounded-xl p-6 border border-white/20">
                <div className="flex items-center justify-between mb-4">
                  <Zap className="w-8 h-8 text-purple-500" />
                  <span className="text-xs text-slate-500">Score</span>
                </div>
                <div className="text-2xl font-bold text-slate-900 dark:text-white">{analyticsData.productivityScore}</div>
                <div className="text-sm text-slate-600 dark:text-slate-300">Productivity</div>
              </div>

              <div className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-lg rounded-xl p-6 border border-white/20">
                <div className="flex items-center justify-between mb-4">
                  <CheckSquare className="w-8 h-8 text-orange-500" />
                  <span className="text-xs text-slate-500">Count</span>
                </div>
                <div className="text-2xl font-bold text-slate-900 dark:text-white">{analyticsData.totalSessions}</div>
                <div className="text-sm text-slate-600 dark:text-slate-300">Sessions</div>
              </div>
            </div>

            {/* Weekly Progress */}
            <div className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-lg rounded-xl p-6 border border-white/20">
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-6">Weekly Progress</h3>
              <div className="space-y-4">
                {analyticsData.weeklyStats.map((day) => (
                  <div key={day.day} className="flex items-center space-x-4">
                    <div className="w-12 text-sm font-medium text-slate-600 dark:text-slate-300">{day.day}</div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 mb-1">
                        <span>{day.sessions} sessions</span>
                        <span>{day.productivity}%</span>
                      </div>
                      <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-3">
                        <div
                          className="bg-gradient-to-r from-indigo-500 to-purple-500 h-3 rounded-full transition-all duration-500"
                          style={{ width: `${day.productivity}%` }}
                        ></div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Gamification Tab */}
        {enhancedMode && activeTab === 'gamification' && (
          <div className="space-y-6">
            <div className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-2xl p-8 text-white">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-6">
                  <div className="relative">
                    <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
                      <Crown className="w-10 h-10" />
                    </div>
                    <div className="absolute -top-2 -right-2 bg-yellow-400 text-yellow-900 rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold">
                      {userProfile.level}
                    </div>
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold mb-1">{userProfile.username}</h2>
                    <p className="text-white/80 mb-2">Focus Master</p>
                    <div className="flex items-center space-x-4 text-sm">
                      <span className="flex items-center space-x-1">
                        <Target className="w-4 h-4" />
                        <span>{userProfile.currentStreak} day streak</span>
                      </span>
                      <span className="flex items-center space-x-1">
                        <Sparkles className="w-4 h-4" />
                        <span>{userProfile.xp.toLocaleString()} XP</span>
                      </span>
                    </div>
                  </div>
                </div>
                
                <div className="text-right">
                  <div className="text-3xl font-bold mb-2">{userProfile.xp.toLocaleString()}</div>
                  <div className="text-white/80 text-sm mb-3">
                    {userProfile.xpToNextLevel.toLocaleString()} XP to level {userProfile.level + 1}
                  </div>
                  <div className="w-48 bg-white/20 rounded-full h-3">
                    <div
                      className="bg-white rounded-full h-3 transition-all duration-500"
                      style={{ width: `${(userProfile.xp / (userProfile.xp + userProfile.xpToNextLevel)) * 100}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            </div>

            {/* Achievements */}
            <div className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-lg rounded-xl p-6 border border-white/20">
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-6">Recent Achievements</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {achievements.map((achievement) => (
                  <div key={achievement.id} className={`p-4 rounded-xl border-2 transition-all ${
                    achievement.unlocked 
                      ? 'border-yellow-400 bg-gradient-to-br from-yellow-50 to-orange-50 dark:from-yellow-900/20 dark:to-orange-900/20'
                      : 'border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-700/50'
                  }`}>
                    <div className={`text-3xl mb-2 ${achievement.unlocked ? '' : 'opacity-50'}`}>
                      {achievement.icon}
                    </div>
                    <div className={`font-semibold ${achievement.unlocked ? 'text-slate-900 dark:text-white' : 'text-slate-500 dark:text-slate-400'}`}>
                      {achievement.name}
                    </div>
                    <div className={`text-xs px-2 py-1 rounded-full inline-block mt-2 ${
                      achievement.rarity === 'epic' ? 'bg-purple-100 text-purple-700' :
                      achievement.rarity === 'rare' ? 'bg-blue-100 text-blue-700' :
                      'bg-gray-100 text-gray-700'
                    }`}>
                      {achievement.rarity}
                    </div>
                    {!achievement.unlocked && achievement.progress && (
                      <div className="mt-2">
                        <div className="text-xs text-slate-500 mb-1">{achievement.progress}% complete</div>
                        <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-1">
                          <div
                            className="bg-indigo-500 h-1 rounded-full transition-all"
                            style={{ width: `${achievement.progress}%` }}
                          ></div>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Todoist Clone */}
        {enhancedMode && activeTab === 'tasks' && (
          <div className="h-screen bg-white dark:bg-slate-900 flex">
            {/* Todoist Sidebar */}
            <div className="w-80 bg-red-50 dark:bg-slate-800 border-r border-red-100 dark:border-slate-700 flex flex-col">
              {/* Sidebar Header */}
              <div className="p-4 border-b border-red-100 dark:border-slate-700">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-red-500 rounded-lg flex items-center justify-center">
                    <CheckSquare className="w-5 h-5 text-white" />
                  </div>
                  <h2 className="font-bold text-slate-900 dark:text-white">Todoist</h2>
                </div>
              </div>

              {/* Quick Add */}
              <div className="p-4">
                {showQuickAdd ? (
                  <div className="space-y-3">
                    <input
                      type="text"
                      value={quickAddText}
                      onChange={(e) => setQuickAddText(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') quickAddTask();
                        if (e.key === 'Escape') { setShowQuickAdd(false); setQuickAddText(''); }
                      }}
                      placeholder="Task name (try: 'Call mom today p1 #personal @urgent')"
                      className="w-full px-3 py-2 border border-red-200 dark:border-slate-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-red-500 dark:bg-slate-700 dark:text-white"
                      autoFocus
                    />
                    <div className="flex space-x-2">
                      <button
                        onClick={quickAddTask}
                        className="px-3 py-1 bg-red-500 hover:bg-red-600 text-white rounded text-sm transition-colors"
                      >
                        Add task
                      </button>
                      <button
                        onClick={() => { setShowQuickAdd(false); setQuickAddText(''); }}
                        className="px-3 py-1 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 rounded text-sm transition-colors"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                ) : (
                  <button
                    onClick={() => setShowQuickAdd(true)}
                    className="w-full flex items-center space-x-2 px-3 py-2 text-red-600 hover:bg-red-100 dark:hover:bg-slate-700 rounded-lg transition-colors text-sm"
                  >
                    <Plus size={16} />
                    <span>Add task</span>
                  </button>
                )}
              </div>

              {/* Navigation */}
              <div className="flex-1 px-4 pb-4">
                <nav className="space-y-1">
                  <button
                    onClick={() => setCurrentView('inbox')}
                    className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg text-sm transition-colors ${
                      currentView === 'inbox' 
                        ? 'bg-red-100 dark:bg-slate-700 text-red-700 dark:text-red-400' 
                        : 'text-slate-700 dark:text-slate-300 hover:bg-red-50 dark:hover:bg-slate-700'
                    }`}
                  >
                    <Archive className="w-4 h-4" />
                    <span>Inbox</span>
                    <span className="ml-auto text-xs bg-slate-200 dark:bg-slate-600 px-2 py-0.5 rounded-full">
                      {getInboxTasks().length}
                    </span>
                  </button>

                  <button
                    onClick={() => setCurrentView('today')}
                    className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg text-sm transition-colors ${
                      currentView === 'today' 
                        ? 'bg-red-100 dark:bg-slate-700 text-red-700 dark:text-red-400' 
                        : 'text-slate-700 dark:text-slate-300 hover:bg-red-50 dark:hover:bg-slate-700'
                    }`}
                  >
                    <Calendar className="w-4 h-4" />
                    <span>Today</span>
                    <span className="ml-auto text-xs bg-slate-200 dark:bg-slate-600 px-2 py-0.5 rounded-full">
                      {getTodayTasks().length}
                    </span>
                  </button>

                  <button
                    onClick={() => setCurrentView('upcoming')}
                    className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg text-sm transition-colors ${
                      currentView === 'upcoming' 
                        ? 'bg-red-100 dark:bg-slate-700 text-red-700 dark:text-red-400' 
                        : 'text-slate-700 dark:text-slate-300 hover:bg-red-50 dark:hover:bg-slate-700'
                    }`}
                  >
                    <Calendar className="w-4 h-4" />
                    <span>Upcoming</span>
                    <span className="ml-auto text-xs bg-slate-200 dark:bg-slate-600 px-2 py-0.5 rounded-full">
                      {getUpcomingTasks().length}
                    </span>
                  </button>
                </nav>

                {/* Projects Section */}
                <div className="mt-6">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Projects</h3>
                    <button
                      onClick={() => setShowCreateProject(true)}
                      className="p-1 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300"
                    >
                      <Plus size={12} />
                    </button>
                  </div>
                  <div className="space-y-1">
                    {projects.map((project) => (
                      <button
                        key={project.id}
                        onClick={() => setSelectedProjectFilter(project.id)}
                        className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg text-sm transition-colors ${
                          selectedProject === project.id 
                            ? 'bg-red-100 dark:bg-slate-700 text-red-700 dark:text-red-400' 
                            : 'text-slate-700 dark:text-slate-300 hover:bg-red-50 dark:hover:bg-slate-700'
                        }`}
                      >
                        <div className="w-3 h-3 rounded-full" style={{ backgroundColor: project.color }}></div>
                        <span className="truncate">{project.name}</span>
                        <span className="ml-auto text-xs bg-slate-200 dark:bg-slate-600 px-2 py-0.5 rounded-full">
                          {tasks.filter(t => t.projectId === project.id && t.status !== 'done').length}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Main Content */}
            <div className="flex-1 flex flex-col">
              {/* Header */}
              <div className="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-700 px-6 py-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h1 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center space-x-2">
                      {currentView === 'today' && (
                        <>
                          <Calendar className="w-6 h-6 text-green-600" />
                          <span>Today</span>
                        </>
                      )}
                      {currentView === 'inbox' && (
                        <>
                          <Archive className="w-6 h-6 text-blue-600" />
                          <span>Inbox</span>
                        </>
                      )}
                      {currentView === 'upcoming' && (
                        <>
                          <Calendar className="w-6 h-6 text-purple-600" />
                          <span>Upcoming</span>
                        </>
                      )}
                      {selectedProject !== 'all' && projects.find(p => p.id === selectedProject) && (
                        <>
                          <div className="w-6 h-6 rounded-full" style={{ backgroundColor: projects.find(p => p.id === selectedProject)?.color }}></div>
                          <span>{projects.find(p => p.id === selectedProject)?.name}</span>
                        </>
                      )}
                    </h1>
                    <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                      {currentView === 'today' && format(new Date(), 'EEEE, MMMM do')}
                      {currentView === 'inbox' && 'Collect your thoughts'}
                      {currentView === 'upcoming' && 'Next 7 days'}
                      {selectedProject !== 'all' && projects.find(p => p.id === selectedProject)?.description}
                    </p>
                  </div>
                  
                  <div className="flex items-center space-x-3">
                    <button className="p-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 transition-colors">
                      <MoreHorizontal size={16} />
                    </button>
                    <button
                      onClick={() => startTaskFocusSession({ title: 'Focus Session', estimatedTime: 25 })}
                      className="flex items-center space-x-2 px-3 py-1.5 bg-red-500 hover:bg-red-600 text-white rounded-md text-sm transition-colors"
                    >
                      <Play size={14} />
                      <span>Focus</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Task List */}
              <div className="flex-1 overflow-y-auto">
                <div className="max-w-4xl mx-auto">
                  {(() => {
                    let tasksToShow = [];
                    if (currentView === 'today') tasksToShow = getTodayTasks();
                    else if (currentView === 'inbox') tasksToShow = getInboxTasks();
                    else if (currentView === 'upcoming') tasksToShow = getUpcomingTasks();
                    else if (selectedProject !== 'all') tasksToShow = tasks.filter(t => t.projectId === selectedProject && t.status !== 'done');
                    
                    return (
                      <div className="py-2">
                        {tasksToShow.map((task) => {
                          const project = projects.find(p => p.id === task.projectId);
                          const taskIsOverdue = task.dueDate && isOverdue(new Date(task.dueDate), task.status);
                          
                          return (
                            <div 
                              key={task.id} 
                              className="group flex items-start px-6 py-2 hover:bg-gray-50 dark:hover:bg-slate-800 border-b border-gray-100 dark:border-slate-700 transition-colors"
                            >
                              {/* Checkbox */}
                              <button
                                onClick={() => toggleTaskStatus(task.id)}
                                className={`mt-0.5 mr-3 w-4 h-4 rounded-full border-2 flex items-center justify-center transition-all ${
                                  task.status === 'done'
                                    ? 'bg-gray-400 border-gray-400 text-white'
                                    : (() => {
                                        switch (task.priority) {
                                          case 'urgent': return 'border-red-500 hover:bg-red-50 dark:hover:bg-red-900/20';
                                          case 'high': return 'border-orange-500 hover:bg-orange-50 dark:hover:bg-orange-900/20';
                                          case 'medium': return 'border-blue-500 hover:bg-blue-50 dark:hover:bg-blue-900/20';
                                          default: return 'border-gray-300 hover:bg-gray-50 dark:border-slate-600 dark:hover:bg-slate-700';
                                        }
                                      })()
                                }`}
                              >
                                {task.status === 'done' && <CheckCircle2 size={10} />}
                              </button>

                              {/* Task Content */}
                              <div className="flex-1 min-w-0">
                                <div className="flex items-center space-x-2 mb-1">
                                  {editingTask === task.id ? (
                                    <input
                                      type="text"
                                      value={editTaskText}
                                      onChange={(e) => setEditTaskText(e.target.value)}
                                      onKeyDown={(e) => {
                                        if (e.key === 'Enter') saveTaskEdit(task.id);
                                        if (e.key === 'Escape') cancelTaskEdit();
                                      }}
                                      onBlur={() => saveTaskEdit(task.id)}
                                      className="flex-1 text-sm bg-transparent border-none outline-none focus:bg-white dark:focus:bg-slate-700 rounded px-1 py-0.5"
                                      autoFocus
                                    />
                                  ) : (
                                    <span 
                                      className={`text-sm cursor-pointer ${task.status === 'done' ? 'line-through text-gray-500' : 'text-slate-900 dark:text-white'} hover:bg-gray-100 dark:hover:bg-slate-700 rounded px-1 py-0.5 -mx-1`}
                                      onClick={() => startEditingTask(task)}
                                    >
                                      {task.title}
                                    </span>
                                  )}
                                  
                                  {/* Priority flag */}
                                  {task.priority !== 'low' && getTodoistPriorityFlag(task.priority)}
                                </div>
                                
                                {/* Task metadata */}
                                {(task.description || task.dueDate || project || task.tags.length > 0) && (
                                  <div className="flex items-center space-x-3 text-xs text-gray-500 dark:text-slate-400">
                                    {task.description && (
                                      <span className="truncate max-w-xs">{task.description}</span>
                                    )}
                                    
                                    {task.dueDate && (
                                      <span className={`flex items-center space-x-1 ${taskIsOverdue ? 'text-red-500' : 'text-green-600'}`}>
                                        <Calendar size={10} />
                                        <span>
                                          {isToday(new Date(task.dueDate)) ? 'Today' : 
                                           format(new Date(task.dueDate), 'MMM d')}
                                        </span>
                                      </span>
                                    )}
                                    
                                    {project && (
                                      <span className="flex items-center space-x-1">
                                        <div className="w-2 h-2 rounded-full" style={{ backgroundColor: project.color }}></div>
                                        <span>{project.name}</span>
                                      </span>
                                    )}
                                    
                                    {task.tags.map((tag, index) => (
                                      <span 
                                        key={index} 
                                        className="inline-flex items-center px-2 py-0.5 rounded-full text-xs bg-gray-100 dark:bg-slate-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-slate-600 transition-colors"
                                      >
                                        <span className="text-orange-500 mr-1">@</span>
                                        {tag}
                                      </span>
                                    ))}
                                  </div>
                                )}
                              </div>

                              {/* Actions */}
                              <div className="flex items-center space-x-1 opacity-0 group-hover:opacity-100 transition-opacity ml-2">
                                <button
                                  onClick={() => startTaskFocusSession(task)}
                                  className="p-1 hover:bg-gray-200 dark:hover:bg-slate-700 rounded text-gray-500 dark:text-slate-400 transition-colors"
                                  title="Start Focus"
                                >
                                  <Play size={12} />
                                </button>
                                <button
                                  onClick={() => startEditingTask(task)}
                                  className="p-1 hover:bg-gray-200 dark:hover:bg-slate-700 rounded text-gray-500 dark:text-slate-400 transition-colors"
                                  title="Edit"
                                >
                                  <Edit size={12} />
                                </button>
                                <button className="p-1 hover:bg-gray-200 dark:hover:bg-slate-700 rounded text-gray-500 dark:text-slate-400 transition-colors">
                                  <MoreHorizontal size={12} />
                                </button>
                              </div>
                            </div>
                          );
                        })}

                        {/* Empty state */}
                        {tasksToShow.length === 0 && (
                          <div className="text-center py-12 px-6">
                            <div className="text-gray-400 dark:text-slate-500 mb-4">
                              {currentView === 'today' && '🗓️ What do you need to get done today?'}
                              {currentView === 'inbox' && '📥 Your inbox is empty'}
                              {currentView === 'upcoming' && '📅 No upcoming tasks'}
                              {selectedProject !== 'all' && '📂 This project has no tasks'}
                            </div>
                          </div>
                        )}

                        {/* Quick add at bottom */}
                        <div className="px-6 py-3 border-t border-gray-100 dark:border-slate-700">
                          {!showQuickAdd ? (
                            <button
                              onClick={() => setShowQuickAdd(true)}
                              className="flex items-center space-x-2 text-red-600 hover:text-red-700 dark:text-red-400 transition-colors text-sm"
                            >
                              <Plus size={14} />
                              <span>Add task</span>
                            </button>
                          ) : (
                            <div className="space-y-2">
                              <input
                                type="text"
                                value={quickAddText}
                                onChange={(e) => setQuickAddText(e.target.value)}
                                onKeyDown={(e) => {
                                  if (e.key === 'Enter') quickAddTask();
                                  if (e.key === 'Escape') { setShowQuickAdd(false); setQuickAddText(''); }
                                }}
                                placeholder="Task name"
                                className="w-full px-3 py-2 text-sm border border-gray-300 dark:border-slate-600 rounded focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent dark:bg-slate-700 dark:text-white"
                                autoFocus
                              />
                              <div className="flex items-center space-x-2 text-xs">
                                <button
                                  onClick={quickAddTask}
                                  className="px-3 py-1 bg-red-500 hover:bg-red-600 text-white rounded transition-colors"
                                >
                                  Add task
                                </button>
                                <button
                                  onClick={() => { setShowQuickAdd(false); setQuickAddText(''); }}
                                  className="px-3 py-1 text-gray-600 dark:text-slate-300 hover:bg-gray-100 dark:hover:bg-slate-700 rounded transition-colors"
                                >
                                  Cancel
                                </button>
                                <span className="text-gray-500 dark:text-slate-400">
                                  Try: "Call mom today p1 #personal @urgent"
                                </span>
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })()}
                </div>
              </div>
            </div>
          </div>
        )}

        {enhancedMode && activeTab === 'wellness' && (
          <div className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-lg rounded-xl p-12 text-center border border-white/20">
            <Heart className="w-16 h-16 text-slate-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-2">Wellness Center</h3>
            <p className="text-slate-600 dark:text-slate-300">Track your health with eye strain reminders, posture checks, and mood logging.</p>
          </div>
        )}

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-lg rounded-xl shadow-lg p-6 border border-white/20">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-600 dark:text-slate-400 mb-2">Today's Focus</p>
                <p className="text-2xl font-bold text-slate-800 dark:text-white">
                  {Math.floor(totalFocusTime / 60)}h {totalFocusTime % 60}m
                </p>
              </div>
              <div className="p-3 bg-gradient-to-br from-blue-400 to-blue-500 rounded-xl shadow-lg">
                <Clock className="text-white" size={24} />
              </div>
            </div>
          </div>

          <div className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-lg rounded-xl shadow-lg p-6 border border-white/20">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-600 dark:text-slate-400 mb-2">Sessions Today</p>
                <p className="text-2xl font-bold text-slate-800 dark:text-white">{todaysSessions.length}</p>
              </div>
              <div className="p-3 bg-gradient-to-br from-green-400 to-green-500 rounded-xl shadow-lg">
                <Target className="text-white" size={24} />
              </div>
            </div>
          </div>

          <div className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-lg rounded-xl shadow-lg p-6 border border-white/20">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-600 dark:text-slate-400 mb-2">Current Mode</p>
                <p className="text-2xl font-bold text-slate-800 dark:text-white">
                  {selectedPreset ? selectedPreset.name : 'None'}
                </p>
              </div>
              <div className="p-3 bg-gradient-to-br from-purple-400 to-purple-500 rounded-xl shadow-lg">
                <Brain className="text-white" size={24} />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Custom Timer Modal */}
      {showCustomTimer && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="bg-white dark:bg-slate-800 rounded-2xl p-8 shadow-2xl border border-white/20 max-w-md w-full mx-4">
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-6 text-center">Set Custom Timer</h3>
            
            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                    Minutes
                  </label>
                  <input
                    type="number"
                    min="0"
                    max="180"
                    value={customMinutes}
                    onChange={(e) => setCustomMinutes(parseInt(e.target.value) || 0)}
                    className="w-full px-4 py-3 rounded-xl border-2 border-indigo-400 bg-slate-800 text-white font-bold text-center text-xl focus:border-indigo-500 focus:ring-4 focus:ring-indigo-300/50 transition-all"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                    Seconds
                  </label>
                  <input
                    type="number"
                    min="0"
                    max="59"
                    value={customSeconds}
                    onChange={(e) => setCustomSeconds(parseInt(e.target.value) || 0)}
                    className="w-full px-4 py-3 rounded-xl border-2 border-indigo-400 bg-slate-800 text-white font-bold text-center text-xl focus:border-indigo-500 focus:ring-4 focus:ring-indigo-300/50 transition-all"
                  />
                </div>
              </div>

              <div className="text-center">
                <div className="text-4xl font-black font-mono text-slate-800 dark:text-white mb-4">
                  {formatTime((customMinutes * 60) + customSeconds)}
                </div>
              </div>

              <div className="flex space-x-4">
                <button
                  onClick={() => setShowCustomTimer(false)}
                  className="flex-1 px-6 py-3 rounded-xl border-2 border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-300 font-bold hover:bg-slate-50 dark:hover:bg-slate-700 transition-all"
                >
                  Cancel
                </button>
                <button
                  onClick={setCustomTime}
                  className="flex-1 px-6 py-3 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-500 hover:from-indigo-600 hover:to-purple-600 text-white font-bold transition-all shadow-lg hover:shadow-xl"
                >
                  Set Timer
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Create Task Modal */}
      {showCreateTask && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="bg-white dark:bg-slate-800 rounded-2xl p-8 shadow-2xl border border-white/20 max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto">
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">Create New Task</h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                  Task Title
                </label>
                <input
                  type="text"
                  value={newTask.title}
                  onChange={(e) => setNewTask({ ...newTask, title: e.target.value })}
                  className="w-full px-4 py-3 border border-slate-300 dark:border-slate-600 rounded-xl bg-white dark:bg-slate-700 text-slate-900 dark:text-white font-medium"
                  placeholder="Enter task title..."
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                  Description
                </label>
                <textarea
                  value={newTask.description}
                  onChange={(e) => setNewTask({ ...newTask, description: e.target.value })}
                  className="w-full px-4 py-3 border border-slate-300 dark:border-slate-600 rounded-xl bg-white dark:bg-slate-700 text-slate-900 dark:text-white"
                  rows={3}
                  placeholder="Describe the task..."
                />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                    Project
                  </label>
                  <select
                    value={newTask.projectId}
                    onChange={(e) => setNewTask({ ...newTask, projectId: e.target.value })}
                    className="w-full px-4 py-3 border border-slate-300 dark:border-slate-600 rounded-xl bg-white dark:bg-slate-700 text-slate-900 dark:text-white"
                  >
                    <option value="">No Project</option>
                    {projects.map(project => (
                      <option key={project.id} value={project.id}>{project.name}</option>
                    ))}
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                    Priority
                  </label>
                  <select
                    value={newTask.priority}
                    onChange={(e) => setNewTask({ ...newTask, priority: e.target.value })}
                    className="w-full px-4 py-3 border border-slate-300 dark:border-slate-600 rounded-xl bg-white dark:bg-slate-700 text-slate-900 dark:text-white"
                  >
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                    <option value="urgent">Urgent</option>
                  </select>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                    Estimated Time (minutes)
                  </label>
                  <input
                    type="number"
                    value={newTask.estimatedTime}
                    onChange={(e) => setNewTask({ ...newTask, estimatedTime: parseInt(e.target.value) || 0 })}
                    className="w-full px-4 py-3 border border-slate-300 dark:border-slate-600 rounded-xl bg-white dark:bg-slate-700 text-slate-900 dark:text-white"
                    min="1"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                    Category
                  </label>
                  <select
                    value={newTask.category}
                    onChange={(e) => setNewTask({ ...newTask, category: e.target.value })}
                    className="w-full px-4 py-3 border border-slate-300 dark:border-slate-600 rounded-xl bg-white dark:bg-slate-700 text-slate-900 dark:text-white"
                  >
                    <option value="work">Work</option>
                    <option value="personal">Personal</option>
                    <option value="learning">Learning</option>
                    <option value="health">Health</option>
                    <option value="creative">Creative</option>
                  </select>
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                  Due Date
                </label>
                <input
                  type="date"
                  value={newTask.dueDate}
                  onChange={(e) => setNewTask({ ...newTask, dueDate: e.target.value })}
                  className="w-full px-4 py-3 border border-slate-300 dark:border-slate-600 rounded-xl bg-white dark:bg-slate-700 text-slate-900 dark:text-white"
                />
              </div>
              
              <div className="flex space-x-4">
                <button
                  onClick={() => setShowCreateTask(false)}
                  className="flex-1 px-6 py-3 border border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-300 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={createTask}
                  disabled={!newTask.title.trim()}
                  className="flex-1 px-6 py-3 bg-gradient-to-r from-indigo-500 to-purple-500 hover:from-indigo-600 hover:to-purple-600 disabled:from-gray-400 disabled:to-gray-400 text-white rounded-xl transition-all font-semibold"
                >
                  Create Task
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Create Project Modal */}
      {showCreateProject && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="bg-white dark:bg-slate-800 rounded-2xl p-8 shadow-2xl border border-white/20 max-w-md w-full mx-4">
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">Create New Project</h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                  Project Name
                </label>
                <input
                  type="text"
                  value={newProject.name}
                  onChange={(e) => setNewProject({ ...newProject, name: e.target.value })}
                  className="w-full px-4 py-3 border border-slate-300 dark:border-slate-600 rounded-xl bg-white dark:bg-slate-700 text-slate-900 dark:text-white font-medium"
                  placeholder="Enter project name..."
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                  Description
                </label>
                <textarea
                  value={newProject.description}
                  onChange={(e) => setNewProject({ ...newProject, description: e.target.value })}
                  className="w-full px-4 py-3 border border-slate-300 dark:border-slate-600 rounded-xl bg-white dark:bg-slate-700 text-slate-900 dark:text-white"
                  rows={3}
                  placeholder="Describe the project..."
                />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                    Color
                  </label>
                  <input
                    type="color"
                    value={newProject.color}
                    onChange={(e) => setNewProject({ ...newProject, color: e.target.value })}
                    className="w-full h-12 border border-slate-300 dark:border-slate-600 rounded-xl bg-white dark:bg-slate-700"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                    Icon
                  </label>
                  <input
                    type="text"
                    value={newProject.icon}
                    onChange={(e) => setNewProject({ ...newProject, icon: e.target.value })}
                    className="w-full px-4 py-3 border border-slate-300 dark:border-slate-600 rounded-xl bg-white dark:bg-slate-700 text-slate-900 dark:text-white text-center text-xl"
                    placeholder="📁"
                  />
                </div>
              </div>
              
              <div className="flex space-x-4">
                <button
                  onClick={() => setShowCreateProject(false)}
                  className="flex-1 px-6 py-3 border border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-300 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={createProject}
                  disabled={!newProject.name.trim()}
                  className="flex-1 px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 disabled:from-gray-400 disabled:to-gray-400 text-white rounded-xl transition-all font-semibold"
                >
                  Create Project
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}