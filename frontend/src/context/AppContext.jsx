import { createContext, useContext, useState } from 'react';

const AppContext = createContext(null);

// Demo accounts for quick login
export const DEMO_ACCOUNTS = [
  {
    id: 'leader-001',
    email: 'leader@eear.org',
    password: 'leader123',
    name: 'Pastor John',
    role: 'leader',
    avatar: '👨‍⚡️',
    title: 'Senior Pastor'
  },
  {
    id: 'member-001',
    email: 'member@eear.org',
    password: 'member123',
    name: 'Jane Doe',
    role: 'member',
    avatar: '👩‍💼',
    title: 'Church Member'
  }
];

export function AppProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null);
  const [members, setMembers] = useState([
    {
      id: 'member-001',
      name: 'Jane Doe',
      email: 'blaisem@gmail.com',
      phone: '+254 700 111 222',
      joined: '2023-01-15',
      groups: ['Worship Team', 'Youth Group'],
      title: 'Church Member',
      avatar: '👩‍💼'
    },
    {
      id: 'member-002',
      name: 'Michael Smith',
      email: 'manishimwe@gmail.com',
      phone: '+254 700 333 444',
      joined: '2023-03-20',
      groups: ['Bible Study'],
      title: 'Church Member',
      avatar: '👨‍💻'
    },
    {
      id: 'member-003',
      name: 'Sarah Johnson',
      email: 'blaise@gmail.com',
      phone: '+254 700 555 666',
      joined: '2023-06-10',
      groups: ['Children Ministry', 'Prayer Team'],
      title: 'Church Member',
      avatar: '👩‍🎓'
    },
    {
      id: 'member-004',
      name: 'David Wilson',
      email: 'david@eear.org',
      phone: '+254 700 777 888',
      joined: '2022-11-05',
      groups: ['Usher Team', 'Outreach'],
      title: 'Church Member',
      avatar: '👨‍🔧'
    },
    {
      id: 'member-005',
      name: 'Emily Brown',
      email: 'emily@eear.org',
      phone: '+254 700 999 000',
      joined: '2023-08-22',
      groups: ['Youth Group'],
      title: 'Church Member',
      avatar: '👩‍🎨'
    }
  ]);

  const login = (email, password) => {
    // Check demo accounts first
    const demoAccount = DEMO_ACCOUNTS.find(
      a => a.email === email && a.password === password
    );
    
    if (demoAccount) {
      setCurrentUser(demoAccount);
      return { ok: true };
    }

    // Check registered members
    const member = members.find(
      m => m.email === email && m.password === password
    );
    
    if (member) {
      setCurrentUser(member);
      return { ok: true };
    }

    return { ok: false, error: 'Invalid email or password' };
  };

  const logout = () => {
    setCurrentUser(null);
  };

  const value = {
    currentUser,
    setCurrentUser,
    members,
    setMembers,
    login,
    logout,
    DEMO_ACCOUNTS
  };

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}

export default AppContext;
