import { useState, useEffect, useMemo } from 'react';
import { Sparkles, Loader2 } from 'lucide-react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';

// Pages
import Login from './pages/Login';
import Overview from './pages/Overview';
import Clients from './pages/Clients';
import History from './pages/History';

// Components
import Sidebar from './components/Sidebar';
import MobileHeader from './components/MobileHeader';
import ClientModal from './components/ClientModal';
import DeleteConfirmModal from './components/DeleteConfirmModal';
import PrintInvoice from './components/PrintInvoice';
import CostumeSelectionModal from './components/CostumeSelectionModal';

// Firebase Services & Helpers
import {
  auth,
  googleProvider,
  db,
  isFirebaseConfigured
} from './firebase';
import {
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  onAuthStateChanged
} from 'firebase/auth';
import {
  collection,
  doc,
  onSnapshot,
  updateDoc,
  addDoc,
  deleteDoc,
  query,
  orderBy
} from 'firebase/firestore';

const LOCAL_STORAGE_KEY = 'unique_costumes_crm_clients';
const AUTH_STORAGE_KEY = 'unique_costumes_crm_auth';

function App() {
  // Theme State
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem('unique_costumes_crm_theme');
    if (saved) return saved;
    return 'dark';
  });

  // Sync theme class
  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('unique_costumes_crm_theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };

  // Authentication State
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    return localStorage.getItem(AUTH_STORAGE_KEY) === 'true';
  });
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [loginError, setLoginError] = useState('');

  // Sidebar Tabs State
  const [activeTab, setActiveTab] = useState('dashboard'); // 'dashboard', 'clients'
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  // Sync session authentication state with Firebase Auth if configured
  useEffect(() => {
    if (!isFirebaseConfigured) return;

    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        const adminEmail = import.meta.env.VITE_ADMIN_EMAIL || 'uniquecostumes.in@gmail.com';
        if (user.email && user.email.toLowerCase() === adminEmail.toLowerCase()) {
          setIsAuthenticated(true);
          localStorage.setItem(AUTH_STORAGE_KEY, 'true');
        } else {
          // If logged in email doesn't match the restricted admin email, sign out immediately
          signOut(auth);
          setIsAuthenticated(false);
          localStorage.removeItem(AUTH_STORAGE_KEY);
          setLoginError(`Access denied: Google account ${user.email} is unauthorized.`);
        }
      } else {
        setIsAuthenticated(false);
        localStorage.removeItem(AUTH_STORAGE_KEY);
      }
    });

    return () => unsubscribe();
  }, []);

  // Modal Control
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isCostumeModalOpen, setIsCostumeModalOpen] = useState(false);
  const [isDeleteConfirmOpen, setIsDeleteConfirmOpen] = useState(false);
  const [clientToDelete, setClientToDelete] = useState(null);
  const [isPrinting, setIsPrinting] = useState(false);
  const [invoiceClient, setInvoiceClient] = useState(null);
  
  // Form State
  const [formClientId, setFormClientId] = useState(null); 
  const [formName, setFormName] = useState('');
  const [formMobile, setFormMobile] = useState('');
  const [formEmail, setFormEmail] = useState('');
  const [formCostumes, setFormCostumes] = useState([{ name: '', quantity: 1 }]);
  const [formPaymentStatus, setFormPaymentStatus] = useState('Not paid');
  const [formRentAmount, setFormRentAmount] = useState('');
  const [formDepositAmount, setFormDepositAmount] = useState('');
  const [formRentDays, setFormRentDays] = useState(1);
  const [formError, setFormError] = useState('');

  // Dashboard Filters
  const [searchQuery, setSearchQuery] = useState('');
  const [paymentFilter, setPaymentFilter] = useState('All'); 

  // Toast Notifications State
  const [toast, setToast] = useState(null);

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const queryClient = useQueryClient();

  const fetchClients = async () => {
    if (isFirebaseConfigured) {
      const { getDocs, collection, query, orderBy } = await import('firebase/firestore');
      const q = query(collection(db, 'clients'), orderBy('createdAt', 'desc'));
      const snapshot = await getDocs(q);
      const loadedClients = [];
      snapshot.forEach((doc) => {
        loadedClients.push({
          id: doc.id,
          ...doc.data()
        });
      });
      return loadedClients;
    } else {
      const saved = localStorage.getItem(LOCAL_STORAGE_KEY);
      let loadedClients = [];
      if (saved) {
        try {
          loadedClients = JSON.parse(saved);
        } catch (e) {
          console.error('Failed to parse local storage', e);
        }
      }
      let updated = false;
      let lastBillNumber = parseInt(localStorage.getItem('unique_costumes_crm_last_bill_no') || '1000');
      const processedClients = loadedClients.map((client) => {
        if (!client.billNo) {
          lastBillNumber += 1;
          client.billNo = `UC-${lastBillNumber}`;
          updated = true;
        }
        return client;
      });
      if (updated) {
        localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(processedClients));
        localStorage.setItem('unique_costumes_crm_last_bill_no', lastBillNumber.toString());
      }
      return processedClients;
    }
  };

  const cleanOldClients = async (clientsList) => {
    const threeSixtyFiveDaysAgo = new Date();
    threeSixtyFiveDaysAgo.setDate(threeSixtyFiveDaysAgo.getDate() - 365);
    
    const oldClients = clientsList.filter(client => {
      return new Date(client.createdAt) < threeSixtyFiveDaysAgo;
    });

    if (oldClients.length === 0) return;

    console.log(`Cleaning up ${oldClients.length} clients older than 365 days.`);
    
    if (isFirebaseConfigured) {
      const { doc, deleteDoc } = await import('firebase/firestore');
      for (const client of oldClients) {
        try {
          const docRef = doc(db, 'clients', client.id);
          await deleteDoc(docRef);
        } catch (err) {
          console.error(`Error deleting client ${client.id}:`, err);
        }
      }
    } else {
      const saved = localStorage.getItem(LOCAL_STORAGE_KEY);
      let loaded = saved ? JSON.parse(saved) : [];
      loaded = loaded.filter(c => new Date(c.createdAt) >= threeSixtyFiveDaysAgo);
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(loaded));
    }
  };

  const { data: clients = [], isLoading: isLoadingClients } = useQuery({
    queryKey: ['clients'],
    queryFn: fetchClients,
    enabled: isAuthenticated,
  });

  // Daily Cleanup Effect
  useEffect(() => {
    if (isAuthenticated && clients.length > 0) {
      const todayStr = new Date().toDateString();
      const lastCleanup = localStorage.getItem('unique_costumes_crm_last_cleanup');
      if (lastCleanup !== todayStr) {
        cleanOldClients(clients).then(() => {
          localStorage.setItem('unique_costumes_crm_last_cleanup', todayStr);
          queryClient.invalidateQueries({ queryKey: ['clients'] });
        });
      }
    }
  }, [isAuthenticated, clients, queryClient]);

  const saveClientMutation = useMutation({
    mutationFn: async (clientData) => {
      const { id, ...data } = clientData;
      if (id) {
        if (isFirebaseConfigured) {
          const { doc, updateDoc } = await import('firebase/firestore');
          const docRef = doc(db, 'clients', id);
          await updateDoc(docRef, data);
        } else {
          const saved = localStorage.getItem(LOCAL_STORAGE_KEY);
          let loaded = saved ? JSON.parse(saved) : [];
          loaded = loaded.map(c => (c.id === id ? { ...c, ...data } : c));
          localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(loaded));
        }
      } else {
        let lastBillNumber = 1000;
        if (isFirebaseConfigured) {
          const existing = await fetchClients();
          const billNos = existing
            .map(c => c.billNo)
            .filter(b => b && b.startsWith('UC-'))
            .map(b => parseInt(b.replace('UC-', '')))
            .filter(num => !isNaN(num));
          if (billNos.length > 0) {
            lastBillNumber = Math.max(...billNos);
          }
        } else {
          lastBillNumber = parseInt(localStorage.getItem('unique_costumes_crm_last_bill_no') || '1000');
        }

        const nextBillNumber = lastBillNumber + 1;
        if (!isFirebaseConfigured) {
          localStorage.setItem('unique_costumes_crm_last_bill_no', nextBillNumber.toString());
        }

        const newClient = {
          billNo: `UC-${nextBillNumber}`,
          createdAt: new Date().toISOString(),
          ...data
        };

        if (isFirebaseConfigured) {
          const { collection, addDoc } = await import('firebase/firestore');
          const clientsCol = collection(db, 'clients');
          await addDoc(clientsCol, newClient);
        } else {
          const saved = localStorage.getItem(LOCAL_STORAGE_KEY);
          let loaded = saved ? JSON.parse(saved) : [];
          const localClient = { id: `client-${Date.now()}`, ...newClient };
          loaded = [localClient, ...loaded];
          localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(loaded));
        }
      }
    },
    onSuccess: (_, variables) => {
      showToast(variables.id ? 'Client updated successfully!' : 'New client registered successfully!', 'success');
      queryClient.invalidateQueries({ queryKey: ['clients'] });
      setIsModalOpen(false);
    },
    onError: (error) => {
      console.error("Mutation Error:", error);
      showToast('Action failed: ' + error.message, 'error');
    }
  });

  const deleteClientMutation = useMutation({
    mutationFn: async (clientToDelete) => {
      if (isFirebaseConfigured) {
        const { doc, updateDoc } = await import('firebase/firestore');
        const docRef = doc(db, 'clients', clientToDelete.id);
        await updateDoc(docRef, { isDeleted: true });
      } else {
        const saved = localStorage.getItem(LOCAL_STORAGE_KEY);
        let loaded = saved ? JSON.parse(saved) : [];
        loaded = loaded.map(c => c.id === clientToDelete.id ? { ...c, isDeleted: true } : c);
        localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(loaded));
      }
    },
    onSuccess: () => {
      showToast('Client record deleted successfully.', 'info');
      queryClient.invalidateQueries({ queryKey: ['clients'] });
      setIsDeleteConfirmOpen(false);
      setClientToDelete(null);
    },
    onError: (error) => {
      console.error("Delete Mutation Error:", error);
      showToast('Delete failed: ' + error.message, 'error');
    }
  });

  const isGlobalLoading = isLoadingClients || saveClientMutation.isPending || deleteClientMutation.isPending;

  // Auth Handlers
  const handleLogin = async (e) => {
    e.preventDefault();
    setLoginError('');

    if (!loginEmail.trim() || !loginPassword.trim()) {
      setLoginError('Please fill in all fields.');
      return;
    }

    const adminEmail = import.meta.env.VITE_ADMIN_EMAIL || 'uniquecostumes.in@gmail.com';
    const adminPassword = import.meta.env.VITE_ADMIN_PASSWORD || 'tve@2023';

    if (loginEmail.trim().toLowerCase() !== adminEmail.toLowerCase() || loginPassword !== adminPassword) {
      setLoginError('Invalid administrator credentials.');
      return;
    }

    if (isFirebaseConfigured) {
      try {
        await signInWithEmailAndPassword(auth, adminEmail, adminPassword);
        showToast('Successfully logged in!', 'success');
      } catch (error) {
        console.error("Firebase Login Error:", error);
        setLoginError('Authentication failed. Please verify credentials in your Firebase Auth database.');
      }
    } else {
      // Local fallback mode
      setIsAuthenticated(true);
      localStorage.setItem(AUTH_STORAGE_KEY, 'true');
      showToast('Logged in (Local Fallback Mode)!', 'success');
    }
  };

  const handleGoogleLogin = async () => {
    if (!isFirebaseConfigured) return;
    setLoginError('');
    try {
      await signInWithPopup(auth, googleProvider);
      showToast('Successfully logged in with Google!', 'success');
    } catch (error) {
      console.error("Google Sign-In Error:", error);
      if (error.code === 'auth/operation-not-allowed' || error.code === 'auth/configuration-not-found') {
        setLoginError('Google Sign-In is not enabled/configured in your Firebase Console. Please go to your Firebase Console -> Authentication -> Sign-in method, click "Add new provider", select "Google", configure your support email, and click "Enable".');
      } else if (error.code === 'auth/popup-blocked') {
        setLoginError('Google Sign-In popup was blocked by your browser. Please allow popups for this site.');
      } else {
        setLoginError(`Google Sign-In failed: ${error.message}`);
      }
    }
  };

  const handleLogout = async () => {
    if (isFirebaseConfigured) {
      try {
        await signOut(auth);
        showToast('Logged out successfully.', 'info');
      } catch (error) {
        console.error("Firebase Sign-Out Error:", error);
      }
    } else {
      setIsAuthenticated(false);
      localStorage.removeItem(AUTH_STORAGE_KEY);
      showToast('Logged out successfully (Local).', 'info');
    }
  };

  // Costume Field Handlers
  const handleAddCostumeField = () => {
    setFormCostumes([...formCostumes, { name: '', quantity: 1 }]);
  };

  const handleRemoveCostumeField = (index) => {
    if (formCostumes.length === 1) {
      showToast('At least one costume is required.', 'error');
      return;
    }
    const updated = formCostumes.filter((_, idx) => idx !== index);
    setFormCostumes(updated);
  };

  const handleCostumeChange = (index, field, value) => {
    const updated = formCostumes.map((costume, idx) => {
      if (idx === index) {
        return { 
          ...costume, 
          [field]: field === 'quantity' ? Math.max(1, parseInt(value) || 1) : value 
        };
      }
      return costume;
    });
    setFormCostumes(updated);
  };

  const handleRentDaysChange = (newDays) => {
    setFormRentDays(newDays);
    const baseRent = formCostumes.reduce((sum, c) => sum + (c.quantity * (c.rentAmount || 0)), 0);
    setFormRentAmount(baseRent * (Number(newDays) || 1));
  };

  // Open Form for Adding
  const openAddModal = () => {
    setFormClientId(null);
    setFormName('');
    setFormMobile('');
    setFormEmail('');
    setFormCostumes([{ name: '', quantity: 1 }]);
    setFormPaymentStatus('Not paid');
    setFormRentAmount('');
    setFormDepositAmount('');
    setFormRentDays(1);
    setFormError('');
    setIsCostumeModalOpen(false);
    setIsModalOpen(true);
  };

  // Open Form for Editing
  const openEditModal = (client) => {
    setFormClientId(client.id);
    setFormName(client.name);
    setFormMobile(client.mobile);
    setFormEmail(client.email);
    setFormCostumes(client.costumes.map(c => ({ ...c })));
    setFormPaymentStatus(client.paymentStatus);
    setFormRentAmount(client.rentAmount !== undefined ? client.rentAmount : '');
    setFormDepositAmount(client.depositAmount !== undefined ? client.depositAmount : '');
    setFormRentDays(client.rentDays !== undefined ? client.rentDays : 1);
    setFormError('');
    setIsCostumeModalOpen(false);
    setIsModalOpen(true);
  };

  // Submit Client Handler
  const handleSaveClient = async (e) => {
    e.preventDefault();
    setFormError('');

    // Validations
    if (!formName.trim()) {
      setFormError('Customer name is required.');
      return;
    }
    if (!formMobile.trim()) {
      setFormError('Mobile number is required.');
      return;
    }
    if (!formEmail.trim() || !formEmail.includes('@')) {
      setFormError('A valid email address is required.');
      return;
    }

    const invalidCostume = formCostumes.some(c => !c.name.trim());
    if (invalidCostume) {
      setFormError('All costume names must be filled out.');
      return;
    }

    const rentAmt = formRentAmount === '' ? 0 : Number(formRentAmount);
    const depositAmt = formDepositAmount === '' ? 0 : Number(formDepositAmount);

    saveClientMutation.mutate({
      id: formClientId,
      name: formName.trim(),
      mobile: formMobile.trim(),
      email: formEmail.trim().toLowerCase(),
      costumes: formCostumes.map(c => ({ 
        name: c.name.trim(), 
        quantity: c.quantity,
        rentAmount: Number(c.rentAmount) || 0
      })),
      paymentStatus: formPaymentStatus,
      rentAmount: rentAmt,
      depositAmount: depositAmt,
      rentDays: Number(formRentDays) || 1
    });
  };

  // Trigger direct print when printing state is activated
  useEffect(() => {
    if (isPrinting && invoiceClient) {
      window.print();
      setIsPrinting(false);
    }
  }, [isPrinting, invoiceClient]);

  // Open Invoice Modal Helper (now triggers direct printing)
  const openInvoiceModal = (client) => {
    setInvoiceClient(client);
    setIsPrinting(true);
  };

  // Delete Action Handlers
  const confirmDeleteClient = (client) => {
    setClientToDelete(client);
    setIsDeleteConfirmOpen(true);
  };

  const handleDeleteClient = () => {
    if (clientToDelete) {
      deleteClientMutation.mutate(clientToDelete);
    }
  };

  // Memoized Filtered Clients
  const filteredClients = useMemo(() => {
    return clients.filter(client => {
      if (client.isDeleted === true) return false;

      const matchesSearch = 
        client.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        client.mobile.includes(searchQuery) ||
        client.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
        client.costumes.some(costume => costume.name.toLowerCase().includes(searchQuery.toLowerCase()));

      const matchesPayment = 
        paymentFilter === 'All' || 
        client.paymentStatus === paymentFilter;

      return matchesSearch && matchesPayment;
    });
  }, [clients, searchQuery, paymentFilter]);

  // Memoized Metrics Calculations
  const metrics = useMemo(() => {
    const activeClients = clients.filter(c => c.isDeleted !== true);
    const totalClients = activeClients.length;
    
    const totalCostumes = activeClients.reduce((acc, client) => {
      return acc + client.costumes.reduce((sum, c) => sum + c.quantity, 0);
    }, 0);

    const paidClients = activeClients.filter(c => c.paymentStatus === 'Paid').length;
    const unpaidClients = activeClients.filter(c => c.paymentStatus === 'Not paid').length;
    
    const collectionPercentage = totalClients > 0 
      ? Math.round((paidClients / totalClients) * 100) 
      : 0;

    // Get individual costume totals for the inventory tab
    const costumeSummaryMap = {};
    activeClients.forEach(c => {
      c.costumes.forEach(costume => {
        const name = costume.name.trim();
        costumeSummaryMap[name] = (costumeSummaryMap[name] || 0) + costume.quantity;
      });
    });

    const costumeInventory = Object.keys(costumeSummaryMap).map(name => ({
      name,
      totalQuantity: costumeSummaryMap[name]
    })).sort((a, b) => b.totalQuantity - a.totalQuantity);

    return {
      totalClients,
      totalCostumes,
      paidClients,
      unpaidClients,
      collectionPercentage,
      costumeInventory
    };
  }, [clients]);

  // Render Login view if unauthenticated
  if (!isAuthenticated) {
    return (
      <Login
        theme={theme}
        toggleTheme={toggleTheme}
        loginEmail={loginEmail}
        setLoginEmail={setLoginEmail}
        loginPassword={loginPassword}
        setLoginPassword={setLoginPassword}
        loginError={loginError}
        handleLogin={handleLogin}
        handleGoogleLogin={handleGoogleLogin}
        isFirebaseConfigured={isFirebaseConfigured}
        toast={toast}
      />
    );
  }

  // Render Main Layout with Sidebar and active pages
  return (
    <div className="min-h-screen bg-bg-app text-text-primary font-sans flex relative transition-colors duration-350">
      
      {/* Sidebar Navigation */}
      <Sidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        mobileSidebarOpen={mobileSidebarOpen}
        setMobileSidebarOpen={setMobileSidebarOpen}
        theme={theme}
        toggleTheme={toggleTheme}
        handleLogout={handleLogout}
      />

      {/* Mobile view Header */}
      <MobileHeader
        theme={theme}
        toggleTheme={toggleTheme}
        mobileSidebarOpen={mobileSidebarOpen}
        setMobileSidebarOpen={setMobileSidebarOpen}
      />

      {/* BACKGROUND BACKDROP FOR MOBILE DRAWER */}
      {mobileSidebarOpen && (
        <div 
          onClick={() => setMobileSidebarOpen(false)}
          className="md:hidden fixed inset-0 bg-black/60 backdrop-blur-xs z-40"
        />
      )}

      {/* Main View Area */}
      <div className="flex-1 md:pl-64 pt-20 md:pt-8 min-h-screen relative z-10 flex flex-col no-print">
        <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 flex-1 w-full">
          
          {activeTab === 'dashboard' ? (
            <Overview
              metrics={metrics}
              clients={clients}
              openAddModal={openAddModal}
              setActiveTab={setActiveTab}
            />
          ) : activeTab === 'clients' ? (
            <Clients
              filteredClients={filteredClients}
              searchQuery={searchQuery}
              setSearchQuery={setSearchQuery}
              paymentFilter={paymentFilter}
              setPaymentFilter={setPaymentFilter}
              openAddModal={openAddModal}
              openEditModal={openEditModal}
              confirmDeleteClient={confirmDeleteClient}
              openInvoiceModal={openInvoiceModal}
            />
          ) : (
            <History
              clients={clients}
              openEditModal={openEditModal}
              confirmDeleteClient={confirmDeleteClient}
              openInvoiceModal={openInvoiceModal}
            />
          )}

        </main>
      </div>

      {/* Form Modal for Add/Edit actions */}
      {isModalOpen && (
        <ClientModal
          setIsModalOpen={setIsModalOpen}
          formClientId={formClientId}
          formName={formName}
          setFormName={setFormName}
          formMobile={formMobile}
          setFormMobile={setFormMobile}
          formEmail={formEmail}
          setFormEmail={setFormEmail}
          formCostumes={formCostumes}
          setFormCostumes={setFormCostumes}
          formPaymentStatus={formPaymentStatus}
          setFormPaymentStatus={setFormPaymentStatus}
          formRentAmount={formRentAmount}
          setFormRentAmount={setFormRentAmount}
          formDepositAmount={formDepositAmount}
          setFormDepositAmount={setFormDepositAmount}
          formRentDays={formRentDays}
          setFormRentDays={handleRentDaysChange}
          formError={formError}
          handleSaveClient={handleSaveClient}
          handleAddCostumeField={handleAddCostumeField}
          handleRemoveCostumeField={handleRemoveCostumeField}
          handleCostumeChange={handleCostumeChange}
          onOpenCostumes={() => setIsCostumeModalOpen(true)}
        />
      )}

      {isCostumeModalOpen && (
        <CostumeSelectionModal
          isOpen={isCostumeModalOpen}
          onClose={() => setIsCostumeModalOpen(false)}
          initialCostumes={formCostumes}
          onSave={(costumes) => {
            setFormCostumes(costumes);
            const totalRent = costumes.reduce((sum, c) => sum + (c.quantity * (c.rentAmount || 0)), 0) * (Number(formRentDays) || 1);
            setFormRentAmount(totalRent);
          }}
        />
      )}

      {/* Delete Record Confirmation modal */}
      {isDeleteConfirmOpen && (
        <DeleteConfirmModal
          setIsDeleteConfirmOpen={setIsDeleteConfirmOpen}
          setClientToDelete={setClientToDelete}
          clientToDelete={clientToDelete}
          handleDeleteClient={handleDeleteClient}
        />
      )}

      {/* Hidden Print Invoice component */}
      {invoiceClient && (
        <div className="printable-invoice">
          <PrintInvoice client={invoiceClient} />
        </div>
      )}

      {/* Global Toast component */}
      {toast && (
        <div className={`fixed bottom-5 right-5 z-55 flex items-center gap-2.5 px-4 py-3.5 rounded-xl shadow-2xl border text-xs font-semibold transition-all duration-300 animate-in slide-in-from-bottom-5 no-print ${
          toast.type === 'error' 
            ? 'bg-rose-500/10 border-rose-500/30 text-rose-650 dark:text-rose-400 animate-bounce' 
            : toast.type === 'info'
            ? 'bg-bg-card border-border-main text-text-secondary'
            : 'bg-bg-card border-gold-500/30 text-text-primary'
        }`}>
          <Sparkles className="w-4 h-4 text-gold-500 dark:text-gold-400 shrink-0" />
          <span>{toast.message}</span>
        </div>
      )}

      {isGlobalLoading && (
        <div className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-black/60 backdrop-blur-md animate-in fade-in duration-300">
          <div className="flex flex-col items-center gap-4 p-6 bg-bg-card/40 border border-border-main rounded-2xl shadow-2xl relative">
            <Loader2 className="w-10 h-10 text-gold-500 animate-spin" />
            <div className="text-center">
              <p className="text-sm font-bold text-text-primary">Syncing with Database</p>
              <p className="text-xs text-text-muted mt-1">Please wait while we process your request...</p>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}

export default App;
