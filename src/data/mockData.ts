import { TestType, TestResult, LeaderboardItem, Badge, Athlete, Submission } from '@/types';

export const TEST_TYPES: TestType[] = [
  {
    id: 'vertical_jump',
    name: 'Vertical Jump',
    description: 'Measure your explosive power',
    estimatedTime: '5 min',
    icon: '🏃‍♂️',
    unit: 'cm',
    instructions: [
      'Stand 2-3 meters from camera',
      'Keep full body visible',
      'Jump as high as possible',
      'Land safely'
    ],
    benchmarks: {
      bronze: 30,
      silver: 45,
      gold: 60
    }
  },
  {
    id: 'sit_ups',
    name: 'Sit-ups',
    description: 'Test your core strength',
    estimatedTime: '2 min',
    icon: '💪',
    unit: 'reps',
    instructions: [
      'Lie on your back',
      'Keep feet flat on ground',
      'Complete full range of motion',
      'Count only proper form'
    ],
    benchmarks: {
      bronze: 15,
      silver: 25,
      gold: 35
    }
  },
  {
    id: 'shuttle_run',
    name: 'Shuttle Run',
    description: 'Test your speed and agility',
    estimatedTime: '3 min',
    icon: '⚡',
    unit: 'sec',
    instructions: [
      'Mark 10 meter distance',
      'Run back and forth',
      'Touch the line each time',
      'Complete 4 rounds'
    ],
    benchmarks: {
      bronze: 12,
      silver: 10,
      gold: 8
    }
  },
  {
    id: 'endurance_run',
    name: 'Endurance Run',
    description: 'Test your stamina',
    estimatedTime: '12 min',
    icon: '🏃',
    unit: 'm',
    instructions: [
      'Run continuously for 12 minutes',
      'Track distance covered',
      'Maintain steady pace',
      'Stay in camera view'
    ],
    benchmarks: {
      bronze: 2000,
      silver: 2400,
      gold: 2800
    }
  }
];

export const SAMPLE_RESULTS: TestResult[] = [
  {
    id: 'res001',
    athleteId: 'ath123',
    testType: 'vertical_jump',
    score: 48,
    units: 'cm',
    date: '2025-09-10T07:30:00Z',
    videoPath: 'local://file/jump1.mp4',
    aiFlags: {
      cheatRisk: false,
      notes: 'Good lighting, proper form'
    },
    verificationStatus: 'verified',
    percentile: 75,
    benchmark: 'silver'
  },
  {
    id: 'res002',
    athleteId: 'ath123',
    testType: 'sit_ups',
    score: 28,
    units: 'reps',
    date: '2025-09-09T08:15:00Z',
    videoPath: 'local://file/situps1.mp4',
    aiFlags: {
      cheatRisk: false,
      notes: 'Excellent form maintained'
    },
    verificationStatus: 'verified',
    percentile: 82,
    benchmark: 'silver'
  },
  {
    id: 'res003',
    athleteId: 'ath123',
    testType: 'shuttle_run',
    score: 9.4,
    units: 'sec',
    date: '2025-09-08T16:45:00Z',
    videoPath: 'local://file/shuttle1.mp4',
    aiFlags: {
      cheatRisk: true,
      notes: 'Camera occluded at 0:45',
      issues: ['Camera partially blocked', 'Incomplete view at turn']
    },
    verificationStatus: 'pending',
    percentile: 68,
    benchmark: 'silver'
  }
];

export const LEADERBOARD_DATA: LeaderboardItem[] = [
  {
    rank: 1,
    athleteName: 'Anita Sharma',
    athleteId: 'ath001',
    avatar: '👤',
    score: 92,
    region: 'Kerala',
    medal: 'gold'
  },
  {
    rank: 2,
    athleteName: 'Rahul Kumar',
    athleteId: 'ath123',
    avatar: '👤',
    score: 87,
    region: 'Maharashtra',
    medal: 'gold'
  },
  {
    rank: 3,
    athleteName: 'Priya Singh',
    athleteId: 'ath002',
    avatar: '👤',
    score: 84,
    region: 'Delhi',
    medal: 'silver'
  },
  {
    rank: 4,
    athleteName: 'Arjun Patel',
    athleteId: 'ath003',
    avatar: '👤',
    score: 79,
    region: 'Gujarat',
    medal: 'silver'
  },
  {
    rank: 5,
    athleteName: 'Neha Reddy',
    athleteId: 'ath004',
    avatar: '👤',
    score: 75,
    region: 'Telangana',
    medal: 'bronze'
  }
];

export const BADGES: Badge[] = [
  {
    id: 'first_test',
    name: 'First Step',
    description: 'Complete your first fitness test',
    icon: '🎯',
    earnedDate: '2025-09-08',
    progress: 100
  },
  {
    id: 'consistent_3',
    name: 'Consistent Performer',
    description: 'Complete 3 tests in a row',
    icon: '🔥',
    earnedDate: '2025-09-10',
    progress: 100
  },
  {
    id: 'regional_top10',
    name: 'Regional Star',
    description: 'Reach top 10 in your region',
    icon: '⭐',
    progress: 75
  },
  {
    id: 'all_tests',
    name: 'All-Rounder',
    description: 'Complete all 4 test types',
    icon: '🏆',
    progress: 75
  },
  {
    id: 'gold_medal',
    name: 'Gold Standard',
    description: 'Achieve gold benchmark in any test',
    icon: '🥇',
    progress: 50
  },
  {
    id: 'improvement',
    name: 'Rising Star',
    description: 'Improve by 20% in any test',
    icon: '📈',
    progress: 30
  },
  {
    id: 'verified',
    name: 'Verified Athlete',
    description: 'Get official verification',
    icon: '✅',
    progress: 90
  },
  {
    id: 'champion',
    name: 'Champion',
    description: 'Rank #1 in any category',
    icon: '👑',
    progress: 0
  }
];

export const SAMPLE_ATHLETE: Athlete = {
  id: 'ath123',
  name: 'Rahul Kumar',
  dob: '2008-05-10',
  gender: 'M',
  height_cm: 170,
  weight_kg: 60,
  sport: 'Athletics',
  category: 'Under-17',
  region: {
    state: 'Maharashtra',
    district: 'Pune'
  },
  avatar: '👤',
  phone: '+91 98765 43210',
  email: 'rahul.kumar@example.com',
  verificationStatus: 'verified',
  performanceLevel: 'Silver',
  badges: BADGES.filter(b => b.progress === 100)
};

export const SUBMISSIONS: Submission[] = [
  {
    id: 'sub001',
    athleteId: 'ath456',
    athleteName: 'Amit Verma',
    testType: 'vertical_jump',
    score: 52,
    date: '2025-09-10T09:00:00Z',
    videoUrl: '/sample-video.mp4',
    aiFindings: ['Good form', 'Proper lighting'],
    status: 'pending'
  },
  {
    id: 'sub002',
    athleteId: 'ath789',
    athleteName: 'Sneha Patel',
    testType: 'sit_ups',
    score: 32,
    date: '2025-09-10T10:30:00Z',
    videoUrl: '/sample-video.mp4',
    aiFindings: ['Camera angle issue at 0:30'],
    status: 'pending'
  },
  {
    id: 'sub003',
    athleteId: 'ath234',
    athleteName: 'Vikram Singh',
    testType: 'shuttle_run',
    score: 8.9,
    date: '2025-09-10T11:15:00Z',
    videoUrl: '/sample-video.mp4',
    aiFindings: [],
    status: 'approved'
  }
];

// Translation keys
export const TRANSLATIONS = {
  en: {
    welcome: 'Welcome',
    start_test: 'Start Fitness Test',
    my_results: 'My Results',
    leaderboard: 'Leaderboard',
    training: 'Training',
    submit_video: 'Submit Video',
    profile: 'Profile',
    home: "Home",
    tests: 'Tests',
    results: 'Results',
    community: 'Community',
    settings: 'Settings',
    language: 'Language',
    privacy: 'Privacy',
    help: 'Help',
    offline: 'Offline',
    online: 'Online',
    sync_now: 'Sync Now',
    queued: 'Queued for upload',
    recording: 'Recording',
    processing: 'Processing',
    analyzing: 'Analyzing results locally',
    submit_to_sai: 'Submit to SAI',
    save_locally: 'Save Locally',
    retake: 'Retake',
    share: 'Share',
    tagline: 'Discovering Tomorrow\'s Champions'
  },
  hi: {
    welcome: 'स्वागत',
    start_test: 'फिटनेस टेस्ट शुरू करें',
    my_results: 'मेरे परिणाम',
    leaderboard: 'लीडरबोर्ड',
    training: 'प्रशिक्षण',
    submit_video: 'वीडियो जमा करें',
    profile: 'प्रोफ़ाइल',
    home: "होम",
    tests: 'परीक्षण',
    results: 'परिणाम',
    community: 'समुदाय',
    settings: 'सेटिंग्स',
    language: 'भाषा',
    privacy: 'गोपनीयता',
    help: 'मदद',
    offline: 'ऑफ़लाइन',
    online: 'ऑनलाइन',
    sync_now: 'अभी सिंक करें',
    queued: 'अपलोड के लिए कतार में',
    recording: 'रिकॉर्डिंग',
    processing: 'प्रसंस्करण',
    analyzing: 'स्थानीय रूप से परिणाम का विश्लेषण',
    submit_to_sai: 'SAI को जमा करें',
    save_locally: 'स्थानीय रूप से सहेजें',
    retake: 'फिर से लें',
    share: 'साझा करें',
    tagline: 'कल के चैंपियन की खोज'
  },
  mr: {
    welcome: 'स्वागत',
    start_test: 'फिटनेस चाचणी सुरू करा',
    my_results: 'माझे निकाल',
    leaderboard: 'लीडरबोर्ड',
    training: 'प्रशिक्षण',
    submit_video: 'व्हिडिओ सबमिट करा',
    profile: 'प्रोफाइल',
    home: "मुख्यपृष्ठ", 
    tests: 'चाचण्या',
    results: 'निकाल',
    community: 'समुदाय',
    settings: 'सेटिंग्ज',
    language: 'भाषा',
    privacy: 'गोपनीयता',
    help: 'मदत',
    offline: 'ऑफलाइन',
    online: 'ऑनलाइन',
    sync_now: 'आता सिंक करा',
    queued: 'अपलोडसाठी रांगेत',
    recording: 'रेकॉर्डिंग',
    processing: 'प्रक्रिया',
    analyzing: 'स्थानिक पातळीवर निकालांचे विश्लेषण',
    submit_to_sai: 'SAI ला सबमिट करा',
    save_locally: 'स्थानिक पातळीवर सेव्ह करा',
    retake: 'पुन्हा घ्या',
    share: 'शेअर करा',
    tagline: 'उद्याच्या चॅम्पियन्सचा शोध'
  }
};

export const AVAILABLE_TESTS = TEST_TYPES;
