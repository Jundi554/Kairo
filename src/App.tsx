import { useState, useEffect } from 'react';
import Header from './components/Header';
import Beranda from './components/Beranda';
import BagasiSection from './components/BagasiSection';
import KirimBarangSection from './components/KirimBarangSection';
import ApartemenSection from './components/ApartemenSection';
import RoommateSection from './components/RoommateSection';
import TutorSection from './components/TutorSection';
import PartTimeSection from './components/PartTimeSection';
import MarketplaceSection from './components/MarketplaceSection';
import EventSection from './components/EventSection';
import KampusSection from './components/KampusSection';
import NomorPentingSection from './components/NomorPentingSection';
import ForumSection from './components/ForumSection';
import DompetSection from './components/DompetSection';
import AdminConsole from './components/admin/AdminConsole';
import AdminDashboard from './components/admin/AdminDashboard';
import WelcomeScreen from './components/auth/WelcomeScreen';
import LoginScreen from './components/auth/LoginScreen';
import RegisterScreen from './components/auth/RegisterScreen';
import ForgotPasswordScreen from './components/auth/ForgotPasswordScreen';

// Mock seed data imports
import {
  initialBagasiList,
  initialCargoOrders,
  initialApartements,
  initialRoommates,
  initialTutors,
  initialJobs,
  initialMarketplace,
  initialEvents,
  initialKampusInfo,
  initialNomorPenting,
  initialForumQuestions,
  initialWalletTransactions,
  initialUserProfile
} from './data';

import {
  Bagasi,
  CargoOrder,
  Apartemen,
  RoommatePosting,
  JobPosting,
  MarketplaceItem,
  StudentEvent,
  KampusInfo,
  NomorPenting,
  ForumQuestion,
  ForumReply,
  WalletTransaction,
  UserProfile,
  AuthMethodToggle,
  Tutor
} from './types';

import { ChevronLeft, GraduationCap, Home } from 'lucide-react';
import { auth } from './lib/firebase';
import { onAuthStateChanged, signOut } from 'firebase/auth';
import { 
  syncUserProfile, 
  updateUserProfileInFirestore,
  addShipmentToFirestore,
  updateShipmentInFirestore,
  deleteShipmentFromFirestore,
  addTransactionToFirestore,
  subscribeToShipments,
  subscribeToTransactions,
  subscribeToCollection,
  addDocToCollection,
  updateDocInCollection,
  deleteDocFromCollection
} from './lib/sync';

const defaultAuthMethods: AuthMethodToggle[] = [
  { id: '1', name: 'Email & Password', provider: 'email', isEnabled: true },
  { id: '2', name: 'Nomor Telepon & OTP', provider: 'phone', isEnabled: true },
  { id: '3', name: 'Google Workspace / Gmail', provider: 'google', isEnabled: true },
  { id: '4', name: 'Apple ID', provider: 'apple', isEnabled: true },
  { id: '5', name: 'Facebook', provider: 'facebook', isEnabled: false },
  { id: '6', name: 'Microsoft Account', provider: 'microsoft', isEnabled: false },
  { id: '7', name: 'Passkey / Biometrik', provider: 'passkey', isEnabled: true },
];

export default function App() {
  const [authState, setAuthState] = useState<'welcome' | 'login' | 'register' | 'forgot_password' | 'authenticated' | 'admin_dashboard'>('welcome');
  const [authMethods, setAuthMethods] = useState<AuthMethodToggle[]>(defaultAuthMethods);
  
  const [activeTab, setActiveTab] = useState<string>('beranda');
  const [isAdminView, setIsAdminView] = useState<boolean>(false);
  const [currentUid, setCurrentUid] = useState<string | null>(null);

  useEffect(() => {
    if (window.location.pathname === '/admin') {
      setAuthState('authenticated');
      setIsAdminView(true);
    }
  }, []);

  // Auth State Listener
  useEffect(() => {
    let unsubscribeShipments: (() => void) | undefined;
    let unsubscribeTransactions: (() => void) | undefined;

    const unsubscribeAuth = onAuthStateChanged(auth, async (user) => {
      if (user) {
        setCurrentUid(user.uid);
        setAuthState('authenticated');
        
        // Determine the avatar to use
        const currentAvatar = user.photoURL || userProfile.avatar;
        
        // Sync user profile
        const syncedProfile = await syncUserProfile(user.uid, {
          ...userProfile,
          name: user.displayName || userProfile.name,
          email: user.email || userProfile.email,
          avatar: currentAvatar,
        });
        
        // Ensure photoURL overrides if it's different in existing Firestore profile
        if (user.photoURL && syncedProfile.avatar !== user.photoURL) {
          syncedProfile.avatar = user.photoURL;
          try {
            await updateUserProfileInFirestore(user.uid, { avatar: user.photoURL });
          } catch (err) {
            console.warn('Failed to update avatar offline:', err);
          }
        }
        
        setUserProfile(syncedProfile);

        // Subscribe to data
        unsubscribeShipments = subscribeToShipments(user.uid, (shipments) => {
          // Filter out bagasi only for bagasiList if needed, or handle both
          const bagasiFromFirestore = shipments.filter(s => s.type === 'bagasi');
          if (bagasiFromFirestore.length > 0) {
            setBagasiList(prev => {
              // Merge or replace? For simplicity, we'll merge and avoid duplicates
              const existingIds = new Set(prev.map(b => b.id));
              const newItems = bagasiFromFirestore.filter(b => !existingIds.has(b.id));
              return [...newItems, ...prev];
            });
          }
        });

        unsubscribeTransactions = subscribeToTransactions(user.uid, (transactions) => {
          if (transactions.length > 0) {
            setWalletTransactions(prev => {
              const existingIds = new Set(prev.map(t => t.id));
              const newItems = transactions.filter(t => !existingIds.has(t.id));
              return [...newItems, ...prev];
            });
          }
        });
      } else {
        setCurrentUid(null);
        if (unsubscribeShipments) unsubscribeShipments();
        if (unsubscribeTransactions) unsubscribeTransactions();
        
        if (authState !== 'admin_dashboard' && authState !== 'login' && authState !== 'register' && authState !== 'forgot_password') {
          setAuthState('welcome');
        }
      }
    });

    return () => {
      unsubscribeAuth();
      if (unsubscribeShipments) unsubscribeShipments();
      if (unsubscribeTransactions) unsubscribeTransactions();
    };
  }, [authState]);

  // Public Data Listener
  useEffect(() => {
    const unsubApt = subscribeToCollection<Apartemen>('apartemen', (data) => {
      if (data.length > 0) setApartements(data);
    });
    const unsubRoommate = subscribeToCollection<RoommatePosting>('roommates', (data) => {
      if (data.length > 0) setRoommates(data);
    });
    const unsubTutor = subscribeToCollection<Tutor>('tutors', (data) => {
      if (data.length > 0) setTutors(data);
    });
    const unsubJob = subscribeToCollection<JobPosting>('jobs', (data) => {
      if (data.length > 0) setJobs(data);
    });
    const unsubMarketplace = subscribeToCollection<MarketplaceItem>('marketplace', (data) => {
      if (data.length > 0) setMarketplace(data);
    });
    const unsubEvent = subscribeToCollection<StudentEvent>('events', (data) => {
      if (data.length > 0) setEvents(data);
    });
    const unsubKampus = subscribeToCollection<KampusInfo>('kampus_info', (data) => {
      if (data.length > 0) setKampusInfo(data);
    });
    const unsubNomor = subscribeToCollection<NomorPenting>('nomor_penting', (data) => {
      if (data.length > 0) setNomorPenting(data);
    });
    const unsubForum = subscribeToCollection<ForumQuestion>('forum', (data) => {
      if (data.length > 0) setForumQuestions(data);
    });
    const unsubCargo = subscribeToCollection<CargoOrder>('cargo_orders', (data) => {
      if (data.length > 0) setCargoOrders(data);
    });

    return () => {
      unsubApt();
      unsubRoommate();
      unsubTutor();
      unsubJob();
      unsubMarketplace();
      unsubEvent();
      unsubKampus();
      unsubNomor();
      unsubForum();
      unsubCargo();
    };
  }, []);
  const [bagasiList, setBagasiList] = useState<Bagasi[]>(() => {
    const saved = localStorage.getItem('bagasi_list');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        // ignore
      }
    }
    return initialBagasiList;
  });

  useEffect(() => {
    localStorage.setItem('bagasi_list', JSON.stringify(bagasiList));
  }, [bagasiList]);

  const [cargoOrders, setCargoOrders] = useState<CargoOrder[]>(() => {
    const saved = localStorage.getItem('cargo_orders');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        // ignore
      }
    }
    return initialCargoOrders;
  });

  useEffect(() => {
    localStorage.setItem('cargo_orders', JSON.stringify(cargoOrders));
  }, [cargoOrders]);
  const [apartements, setApartements] = useState<Apartemen[]>(initialApartements);
  const [roommates, setRoommates] = useState<RoommatePosting[]>(initialRoommates);
  const [tutors, setTutors] = useState<typeof initialTutors>(initialTutors);
  const [jobs, setJobs] = useState<JobPosting[]>(initialJobs);
  const [marketplace, setMarketplace] = useState<MarketplaceItem[]>(initialMarketplace);
  const [events, setEvents] = useState<StudentEvent[]>(initialEvents);
  const [kampusInfo, setKampusInfo] = useState<KampusInfo[]>(initialKampusInfo);
  const [nomorPenting, setNomorPenting] = useState<NomorPenting[]>(initialNomorPenting);
  const [forumQuestions, setForumQuestions] = useState<ForumQuestion[]>(initialForumQuestions);
  const [walletTransactions, setWalletTransactions] = useState<WalletTransaction[]>(initialWalletTransactions);
  const [userProfile, setUserProfile] = useState<UserProfile>(() => {
    const saved = localStorage.getItem('user_profile');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        // ignore
      }
    }
    return initialUserProfile;
  });

  useEffect(() => {
    localStorage.setItem('user_profile', JSON.stringify(userProfile));
  }, [userProfile]);

  // Quick stats computed live
  const quickStats = {
    activeBagasi: bagasiList.filter(item => {
      const isUserPost = item.isUserPost || item.senderName === 'Ahmad Fauzi';
      const isApproved = !item.status || item.status === 'Disetujui';
      return isUserPost || isApproved;
    }).length,
    activeCargo: cargoOrders.filter(o => o.status !== 'Selesai').length,
    availableApts: apartements.length,
    upcomingEvents: events.length
  };

  // State handlers to bubble updates up
  const handleUpdateProfile = async (updatedProfile: UserProfile) => {
    setUserProfile(updatedProfile);
    if (currentUid) {
      try {
        await updateUserProfileInFirestore(currentUid, updatedProfile);
      } catch (err) {
        console.warn('Failed to sync profile update:', err);
      }
    }
  };

  const [deletedBagasiNotices, setDeletedBagasiNotices] = useState<{ id: string; senderName: string; reason: string; date: string }[]>(() => {
    const saved = localStorage.getItem('deleted_bagasi_notices');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        // ignore
      }
    }
    return [
      { id: 'del-init-1', senderName: 'Muhammad Ali', reason: 'Melanggar ketentuan tarif bagasi batas wajar (tarif terlalu tinggi)', date: '2026-07-09' }
    ];
  });

  const handleAddDeletedNotice = (senderName: string, reason: string) => {
    const newNotice = {
      id: `notice-${Date.now()}`,
      senderName,
      reason,
      date: new Date().toISOString().split('T')[0]
    };
    setDeletedBagasiNotices(prev => {
      const updated = [newNotice, ...prev];
      localStorage.setItem('deleted_bagasi_notices', JSON.stringify(updated));
      return updated;
    });
  };

  const handleAddBagasi = async (newBagasi: Bagasi) => {
    setBagasiList(prev => [newBagasi, ...prev]);
    if (currentUid) {
      try {
        await addShipmentToFirestore(currentUid, { ...newBagasi, type: 'bagasi' });
      } catch (err) {
        console.warn('Firestore sync error:', err);
      }
    }
  };

  const handleEditBagasi = async (updatedBagasi: Bagasi) => {
    setBagasiList(prev => prev.map(b => b.id === updatedBagasi.id ? updatedBagasi : b));
    if (currentUid) {
      try {
        await updateShipmentInFirestore(updatedBagasi.id, updatedBagasi);
      } catch (err) {
        console.warn('Firestore sync error:', err);
      }
    }
  };

  const handleDeleteBagasi = async (id: string) => {
    setBagasiList(prev => prev.filter(b => b.id !== id));
    if (currentUid) {
      try {
        await deleteShipmentFromFirestore(id);
      } catch (err) {
        console.warn('Firestore sync error:', err);
      }
    }
  };

  const handleAddCargoOrder = async (newOrder: CargoOrder) => {
    setCargoOrders(prev => [newOrder, ...prev]);
    if (currentUid) {
      try {
        await addDocToCollection('cargo_orders', { ...newOrder, userId: currentUid });
      } catch (err) {
        console.warn('Firestore sync error:', err);
      }
    }
  };

  const handleAddApartement = async (newApt: Apartemen) => {
    setApartements(prev => [newApt, ...prev]);
    if (currentUid) {
      try {
        await addDocToCollection('apartemen', { ...newApt, userId: currentUid });
      } catch (err) {
        console.warn('Firestore sync error:', err);
      }
    }
  };

  const handleAddRoommate = async (newPost: RoommatePosting) => {
    setRoommates(prev => [newPost, ...prev]);
    if (currentUid) {
      try {
        await addDocToCollection('roommates', { ...newPost, userId: currentUid });
      } catch (err) {
        console.warn('Firestore sync error:', err);
      }
    }
  };

  const handleAddJob = async (newJob: JobPosting) => {
    setJobs(prev => [newJob, ...prev]);
    if (currentUid) {
      try {
        await addDocToCollection('jobs', { ...newJob, userId: currentUid });
      } catch (err) {
        console.warn('Firestore sync error:', err);
      }
    }
  };

  const handleAddMarketplaceItem = async (newItem: MarketplaceItem) => {
    setMarketplace(prev => [newItem, ...prev]);
    if (currentUid) {
      try {
        await addDocToCollection('marketplace', { ...newItem, userId: currentUid });
      } catch (err) {
        console.warn('Firestore sync error:', err);
      }
    }
  };

  const handleRegisterEvent = async (eventId: string, isRegistered: boolean) => {
    // Optimistic update
    setEvents(prevEvents =>
      prevEvents.map(ev => {
        if (ev.id === eventId) {
          const delta = isRegistered ? 1 : -1;
          return {
            ...ev,
            isRegistered,
            registeredCount: Math.max(0, ev.registeredCount + delta)
          };
        }
        return ev;
      })
    );
    if (currentUid) {
      try {
        const event = events.find(e => e.id === eventId);
        if (event) {
          const delta = isRegistered ? 1 : -1;
          await updateDocInCollection('events', eventId, {
            registeredCount: Math.max(0, event.registeredCount + delta)
          });
        }
      } catch (err) {
        console.warn('Firestore sync error:', err);
      }
    }
  };

  const handleAddForumQuestion = async (newQuestion: ForumQuestion) => {
    setForumQuestions(prev => [newQuestion, ...prev]);
    if (currentUid) {
      try {
        await addDocToCollection('forum', { ...newQuestion, userId: currentUid });
      } catch (err) {
        console.warn('Firestore sync error:', err);
      }
    }
  };

  const handleAddForumReply = async (questionId: string, newReply: ForumReply) => {
    setForumQuestions(prev =>
      prev.map(q => {
        if (q.id === questionId) {
          return {
            ...q,
            replies: [...q.replies, newReply]
          };
        }
        return q;
      })
    );
    if (currentUid) {
      try {
        const question = forumQuestions.find(q => q.id === questionId);
        if (question) {
          await updateDocInCollection('forum', questionId, {
            replies: [...question.replies, newReply]
          });
        }
      } catch (err) {
        console.warn('Firestore sync error:', err);
      }
    }
  };

  const handleAddWalletTransaction = async (newTx: WalletTransaction) => {
    setWalletTransactions(prev => [newTx, ...prev]);
    if (currentUid) {
      try {
        await addTransactionToFirestore(currentUid, newTx);
      } catch (err) {
        console.warn('Firestore sync error:', err);
      }
    }
  };

  // Render correct active tab content dynamically
  const renderTabContent = () => {
    switch (activeTab) {
      case 'beranda':
        return (
          <Beranda
            userName={userProfile.name}
            setActiveTab={setActiveTab}
            quickStats={quickStats}
          />
        );
      case 'bagasi':
        return (
          <BagasiSection
            bagasiList={bagasiList}
            onAddBagasi={handleAddBagasi}
            onEditBagasi={handleEditBagasi}
            onDeleteBagasi={handleDeleteBagasi}
            userProfile={userProfile}
          />
        );
      case 'kirim_barang':
        return (
          <KirimBarangSection
            cargoOrders={cargoOrders}
            onAddCargoOrder={handleAddCargoOrder}
            userProfile={userProfile}
          />
        );
      case 'apartemen':
        return (
          <ApartemenSection
            apartementList={apartements}
            onAddApartemen={handleAddApartement}
            userProfile={userProfile}
          />
        );
      case 'roommate':
        return (
          <RoommateSection
            roommateList={roommates}
            onAddRoommate={handleAddRoommate}
            userProfile={userProfile}
          />
        );
      case 'tutor':
        return (
          <TutorSection
            tutorList={tutors}
          />
        );
      case 'part_time':
        return (
          <PartTimeSection
            jobList={jobs}
            onAddJob={handleAddJob}
            userProfile={userProfile}
          />
        );
      case 'marketplace':
        return (
          <MarketplaceSection
            marketplaceList={marketplace}
            onAddItem={handleAddMarketplaceItem}
            userProfile={userProfile}
          />
        );
      case 'event':
        return (
          <EventSection
            eventsList={events}
            onRegisterEvent={handleRegisterEvent}
          />
        );
      case 'kampus':
        return (
          <KampusSection
            kampusInfoList={kampusInfo}
          />
        );
      case 'nomor_penting':
        return (
          <NomorPentingSection
            nomorPentingList={nomorPenting}
          />
        );
      case 'forum':
        return (
          <ForumSection
            questionsList={forumQuestions}
            onAddQuestion={handleAddForumQuestion}
            onAddReply={handleAddForumReply}
            userProfile={userProfile}
          />
        );
      case 'dompet':
        return (
          <DompetSection
            transactionList={walletTransactions}
            onAddTransaction={handleAddWalletTransaction}
          />
        );
      default:
        return (
          <Beranda
            userName={userProfile.name}
            setActiveTab={setActiveTab}
            quickStats={quickStats}
          />
        );
    }
  };

  const handleToggleAuthMethod = (id: string) => {
    setAuthMethods(prev => prev.map(m => m.id === id ? { ...m, isEnabled: !m.isEnabled } : m));
  };

  const handleLogout = async () => {
    try {
      await signOut(auth);
      setAuthState('welcome');
      setIsAdminView(false);
      setActiveTab('beranda');
    } catch (err) {
      console.warn('Logout error:', err);
    }
  };

  // Auth Routing
  if (authState === 'welcome') {
    return <WelcomeScreen onNavigate={(screen) => setAuthState(screen)} />;
  }

  if (authState === 'login') {
    return (
      <LoginScreen 
        authMethods={authMethods}
        onNavigate={(screen) => setAuthState(screen)}
        onLoginSuccess={(role) => {
          setUserProfile(prev => ({ ...prev, role }));
          if (role === 'admin') {
            setAuthState('admin_dashboard');
          } else {
            setAuthState('authenticated');
          }
        }}
      />
    );
  }

  if (authState === 'register') {
    return <RegisterScreen onNavigate={(screen) => setAuthState(screen)} onRegisterSuccess={() => setAuthState('authenticated')} />;
  }

  if (authState === 'forgot_password') {
    return <ForgotPasswordScreen onNavigate={(screen) => setAuthState(screen)} />;
  }

  if (authState === 'admin_dashboard') {
    return (
      <AdminDashboard 
        authMethods={authMethods}
        onToggleMethod={handleToggleAuthMethod}
        onLogout={handleLogout}
        onGoToUserPortal={() => setAuthState('authenticated')}
      />
    );
  }

  // --- Authenticated App Below --- //

  if (isAdminView) {
    return (
      <AdminConsole 
        onBackToStudent={() => setIsAdminView(false)} 
        bagasiList={bagasiList}
        setBagasiList={setBagasiList}
        onAddDeletedNotice={handleAddDeletedNotice}
        cargoOrders={cargoOrders}
        setCargoOrders={setCargoOrders}
      />
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-emerald-500/25 selection:text-emerald-300">
      
      {/* Navigation Header */}
      <Header 
        userName={userProfile.name} 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        onToggleAdmin={userProfile.role === 'admin' ? () => setAuthState('admin_dashboard') : undefined}
        onLogout={handleLogout}
        userProfile={userProfile}
        onUpdateProfile={handleUpdateProfile}
      />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-4 md:py-8">
        
        {/* Navigation Breadcrumb & Back to Home Anchor */}
        {activeTab !== 'beranda' && (
          <div className="flex items-center space-x-2 mb-4 md:mb-6 text-[10px] md:text-xs text-slate-500">
            <button
              onClick={() => setActiveTab('beranda')}
              className="flex items-center space-x-1 text-slate-400 hover:text-white transition-colors py-1 md:py-1.5 px-2 md:px-3 bg-slate-900 border border-slate-800 rounded-lg hover:border-slate-700"
              id="back-to-home-crumb"
            >
              <ChevronLeft className="w-3.5 h-3.5 md:w-4 md:h-4" />
              <span>Beranda</span>
            </button>
            <span className="text-slate-700">/</span>
            <span className="text-slate-300 capitalize font-medium">{activeTab.replace('_', ' ')}</span>
          </div>
        )}

        {/* Tab workspace window */}
        <div className="transition-all duration-300 min-h-[60vh]">
          {renderTabContent()}
        </div>

      </main>

      {/* Global Footer */}
      <footer className="bg-slate-950 border-t border-slate-900 py-8 text-center text-xs text-slate-600">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <div className="flex items-center space-x-2">
              <div className="w-2.5 h-2.5 bg-emerald-500 rounded-full"></div>
              <span className="font-bold text-slate-400">Kairo Connect v1.2.0</span>
            </div>
            <p>
              Hak Cipta © {new Date().getFullYear()} PPI Mesir &amp; Persatuan Mahasiswa Indonesia di Kairo. All Rights Reserved.
            </p>
          </div>
        </div>
      </footer>

    </div>
  );
}
