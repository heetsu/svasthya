/**
 * Local-First Database Layer
 * Mimics SQLite/Supabase behavior using LocalStorage for a truly private experience.
 */

export interface DbUser {
  id: string;
  email: string;
  passwordHash: string;
  name: string;
  settings: any;
  createdAt: string;
}

export interface DbJournal {
  id: string;
  user_id: string;
  timestamp: string;
  mood: string;
  mood_rating: number;
  content: string; // May be encrypted string
  tags: string[];
  encrypted: boolean;
}

export interface DbAssessment {
  id: string;
  user_id: string;
  timestamp: string;
  responses: any;
  result: any;
}

const STORAGE_KEYS = {
  USERS: 'svasthya_db_users',
  JOURNALS: 'svasthya_db_journals',
  ASSESSMENTS: 'svasthya_db_assessments',
  SESSION: 'svasthya_active_session'
};

// Helper to get data from localStorage
const get = <T>(key: string): T[] => {
  const data = localStorage.getItem(key);
  return data ? JSON.parse(data) : [];
};

// Helper to save data to localStorage
const set = <T>(key: string, data: T[]): void => {
  localStorage.setItem(key, JSON.stringify(data));
};

export const db = {
  // User Operations
  users: {
    create: (user: DbUser) => {
      const users = get<DbUser>(STORAGE_KEYS.USERS);
      if (users.find(u => u.email === user.email)) {
        throw new Error('User already exists');
      }
      users.push(user);
      set(STORAGE_KEYS.USERS, users);
      return user;
    },
    findByEmail: (email: string) => {
      const users = get<DbUser>(STORAGE_KEYS.USERS);
      return users.find(u => u.email === email) || null;
    },
    findById: (id: string) => {
      const users = get<DbUser>(STORAGE_KEYS.USERS);
      return users.find(u => u.id === id) || null;
    },
    update: (id: string, updates: Partial<DbUser>) => {
      const users = get<DbUser>(STORAGE_KEYS.USERS);
      const index = users.findIndex(u => u.id === id);
      if (index === -1) throw new Error('User not found');
      users[index] = { ...users[index], ...updates };
      set(STORAGE_KEYS.USERS, users);
      return users[index];
    }
  },

  // Journal Operations
  journals: {
    insert: (journal: DbJournal) => {
      const journals = get<DbJournal>(STORAGE_KEYS.JOURNALS);
      journals.push(journal);
      set(STORAGE_KEYS.JOURNALS, journals);
      return journal;
    },
    listByUser: (userId: string) => {
      const journals = get<DbJournal>(STORAGE_KEYS.JOURNALS);
      return journals
        .filter(j => j.user_id === userId)
        .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
    }
  },

  // Assessment Operations
  assessments: {
    insert: (assessment: DbAssessment) => {
      const assessments = get<DbAssessment>(STORAGE_KEYS.ASSESSMENTS);
      assessments.push(assessment);
      set(STORAGE_KEYS.ASSESSMENTS, assessments);
      return assessment;
    },
    listByUser: (userId: string) => {
      const assessments = get<DbAssessment>(STORAGE_KEYS.ASSESSMENTS);
      return assessments
        .filter(a => a.user_id === userId)
        .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
    }
  },

  // Session Management (Replacing Supabase Auth Session)
  auth: {
    setSession: (userId: string) => {
      localStorage.setItem(STORAGE_KEYS.SESSION, userId);
    },
    getSession: () => {
      const userId = localStorage.getItem(STORAGE_KEYS.SESSION);
      if (!userId) return null;
      return db.users.findById(userId);
    },
    clearSession: () => {
      localStorage.removeItem(STORAGE_KEYS.SESSION);
    }
  }
};
