import React, { createContext, useContext, useState, useEffect } from 'react';
import { 
  ReportItem, 
  User, 
  NotificationItem, 
  ActivityLog, 
  AbuseReport, 
  ScreenView, 
  DEFAULT_CATEGORIES,
  ItemType,
  ItemStatus
} from '../types';
import { INITIAL_USER, ADMIN_USER, INITIAL_ITEMS, INITIAL_NOTIFICATIONS, INITIAL_LOGS } from '../data/mockData';

interface Toast {
  id: string;
  type: 'success' | 'error' | 'info';
  message: string;
}

interface AppContextType {
  // Navigation & Screen State
  currentScreen: ScreenView;
  selectedItemId: string | null;
  screenHistory: ScreenView[];
  navigateTo: (screen: ScreenView, itemId?: string | null) => void;
  goBack: () => void;

  // Mobile Shell Mode
  isAndroidFrame: boolean;
  toggleAndroidFrame: () => void;

  // Theme Mode
  darkMode: boolean;
  toggleDarkMode: () => void;

  // Auth State
  currentUser: User | null;
  loginAsUser: () => void;
  loginAsAdmin: () => void;
  loginWithEmail: (email: string, name?: string) => void;
  registerUser: (name: string, email: string, phone: string) => void;
  logout: () => void;
  updateProfile: (name: string, phone: string, avatar: string) => void;

  // Items State & Operations
  items: ReportItem[];
  addItem: (newItem: Omit<ReportItem, 'id' | 'createdAt' | 'views' | 'qrCode' | 'isVerified'>) => void;
  updateItemStatus: (id: string, status: ItemStatus) => void;
  markItemAsReturned: (id: string) => void;
  deleteItem: (id: string) => void;
  verifyItem: (id: string, verified: boolean) => void;

  // Categories State
  categories: string[];
  addCategory: (catName: string) => void;
  editCategory: (oldCat: string, newCat: string) => void;
  deleteCategory: (catName: string) => void;

  // Bookmarks State
  bookmarks: string[]; // item IDs
  toggleBookmark: (itemId: string) => boolean;

  // Notifications
  notifications: NotificationItem[];
  unreadNotifCount: number;
  markNotifAsRead: (id: string) => void;
  clearAllNotifs: () => void;

  // Search & Filters
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  filterCategory: string;
  setFilterCategory: (cat: string) => void;
  filterLocation: string;
  setFilterLocation: (loc: string) => void;
  filterType: ItemType | 'all';
  setFilterType: (type: ItemType | 'all') => void;
  filterStatus: string;
  setFilterStatus: (status: string) => void;
  resetFilters: () => void;

  // Activity Logs
  activityLogs: ActivityLog[];

  // Abuse Reports
  abuseReports: AbuseReport[];
  submitAbuseReport: (itemId: string, itemTitle: string, reason: string) => void;
  resolveAbuseReport: (reportId: string) => void;

  // Toasts
  toasts: Toast[];
  showToast: (message: string, type?: 'success' | 'error' | 'info') => void;

  // QR Handover Verification
  verifyQRCodeHandover: (qrData: string) => { success: boolean; message: string; item?: ReportItem };
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Local storage keys
  const STORAGE_PREFIX = 'lostfound_app_';

  // State initialization with localStorage fallback
  const [currentUser, setCurrentUser] = useState<User | null>(() => {
    const saved = localStorage.getItem(STORAGE_PREFIX + 'user');
    return saved ? JSON.parse(saved) : INITIAL_USER;
  });

  const [items, setItems] = useState<ReportItem[]>(() => {
    const saved = localStorage.getItem(STORAGE_PREFIX + 'items');
    return saved ? JSON.parse(saved) : INITIAL_ITEMS;
  });

  const [categories, setCategories] = useState<string[]>(() => {
    const saved = localStorage.getItem(STORAGE_PREFIX + 'categories');
    return saved ? JSON.parse(saved) : DEFAULT_CATEGORIES;
  });

  const [bookmarks, setBookmarks] = useState<string[]>(() => {
    const saved = localStorage.getItem(STORAGE_PREFIX + 'bookmarks');
    return saved ? JSON.parse(saved) : ['item_1', 'item_2'];
  });

  const [notifications, setNotifications] = useState<NotificationItem[]>(() => {
    const saved = localStorage.getItem(STORAGE_PREFIX + 'notifications');
    return saved ? JSON.parse(saved) : INITIAL_NOTIFICATIONS;
  });

  const [activityLogs, setActivityLogs] = useState<ActivityLog[]>(() => {
    const saved = localStorage.getItem(STORAGE_PREFIX + 'logs');
    return saved ? JSON.parse(saved) : INITIAL_LOGS;
  });

  const [abuseReports, setAbuseReports] = useState<AbuseReport[]>([]);

  // Navigation state
  const [currentScreen, setCurrentScreen] = useState<ScreenView>('splash');
  const [selectedItemId, setSelectedItemId] = useState<string | null>(null);
  const [screenHistory, setScreenHistory] = useState<ScreenView[]>(['splash']);

  // UI state
  const [isAndroidFrame, setIsAndroidFrame] = useState<boolean>(true);
  const [darkMode, setDarkMode] = useState<boolean>(false);
  const [toasts, setToasts] = useState<Toast[]>([]);

  // Filter & Search states
  const [searchQuery, setSearchQuery] = useState('');
  const [filterCategory, setFilterCategory] = useState('');
  const [filterLocation, setFilterLocation] = useState('');
  const [filterType, setFilterType] = useState<ItemType | 'all'>('all');
  const [filterStatus, setFilterStatus] = useState('');

  // Save changes to localStorage
  useEffect(() => {
    localStorage.setItem(STORAGE_PREFIX + 'user', JSON.stringify(currentUser));
  }, [currentUser]);

  useEffect(() => {
    localStorage.setItem(STORAGE_PREFIX + 'items', JSON.stringify(items));
  }, [items]);

  useEffect(() => {
    localStorage.setItem(STORAGE_PREFIX + 'categories', JSON.stringify(categories));
  }, [categories]);

  useEffect(() => {
    localStorage.setItem(STORAGE_PREFIX + 'bookmarks', JSON.stringify(bookmarks));
  }, [bookmarks]);

  useEffect(() => {
    localStorage.setItem(STORAGE_PREFIX + 'notifications', JSON.stringify(notifications));
  }, [notifications]);

  useEffect(() => {
    localStorage.setItem(STORAGE_PREFIX + 'logs', JSON.stringify(activityLogs));
  }, [activityLogs]);

  // Dark mode effect
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const showToast = (message: string, type: 'success' | 'error' | 'info' = 'success') => {
    const id = 'toast_' + Date.now();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3500);
  };

  const navigateTo = (screen: ScreenView, itemId: string | null = null) => {
    if (itemId !== undefined) {
      setSelectedItemId(itemId);
    }
    setScreenHistory((prev) => [...prev, screen]);
    setCurrentScreen(screen);
  };

  const goBack = () => {
    if (screenHistory.length > 1) {
      const newHistory = [...screenHistory];
      newHistory.pop();
      const prevScreen = newHistory[newHistory.length - 1];
      setScreenHistory(newHistory);
      setCurrentScreen(prevScreen);
    } else {
      setCurrentScreen('home');
    }
  };

  const toggleAndroidFrame = () => setIsAndroidFrame((prev) => !prev);
  const toggleDarkMode = () => setDarkMode((prev) => !prev);

  // Auth
  const loginAsUser = () => {
    setCurrentUser(INITIAL_USER);
    showToast('Berhasil masuk sebagai User (Ahmad Rizky)');
    navigateTo('home');
  };

  const loginAsAdmin = () => {
    setCurrentUser(ADMIN_USER);
    showToast('Berhasil masuk sebagai Admin');
    navigateTo('admin');
  };

  const loginWithEmail = (email: string, name?: string) => {
    const user: User = {
      id: 'usr_' + Date.now(),
      name: name || email.split('@')[0],
      email,
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=250',
      role: email.includes('admin') ? 'admin' : 'user',
      phone: '6281234567890',
      returnedItemsCount: 0,
    };
    setCurrentUser(user);
    showToast(`Selamat datang, ${user.name}!`);
    navigateTo('home');
  };

  const registerUser = (name: string, email: string, phone: string) => {
    const user: User = {
      id: 'usr_' + Date.now(),
      name,
      email,
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=250',
      role: 'user',
      phone,
      returnedItemsCount: 0,
    };
    setCurrentUser(user);
    showToast('Pendaftaran akun berhasil!');
    navigateTo('home');
  };

  const logout = () => {
    setCurrentUser(null);
    showToast('Anda telah keluar dari akun.', 'info');
    navigateTo('login');
  };

  const updateProfile = (name: string, phone: string, avatar: string) => {
    if (!currentUser) return;
    const updated = { ...currentUser, name, phone, avatar };
    setCurrentUser(updated);
    showToast('Profil berhasil diperbarui!');
  };

  // Item Operations
  const addItem = (newItemData: Omit<ReportItem, 'id' | 'createdAt' | 'views' | 'qrCode' | 'isVerified'>) => {
    const itemId = 'item_' + Date.now();
    const newItem: ReportItem = {
      ...newItemData,
      id: itemId,
      createdAt: new Date().toISOString(),
      views: 0,
      qrCode: `LF-QR-${itemId}-${Math.floor(1000 + Math.random() * 9000)}`,
      isVerified: true, // auto verified for smooth user experience
    };

    setItems((prev) => [newItem, ...prev]);

    // Log activity
    const log: ActivityLog = {
      id: 'log_' + Date.now(),
      userId: currentUser?.id || 'anon',
      userName: currentUser?.name || 'Pengguna',
      action: `Melaporkan barang ${newItem.type}: ${newItem.title}`,
      timestamp: new Date().toISOString().replace('T', ' ').substring(0, 16),
    };
    setActivityLogs((prev) => [log, ...prev]);

    // Trigger Notification for potential matches
    const matchingItems = items.filter(
      (i) => i.type !== newItem.type && (i.category === newItem.category || i.location.toLowerCase().includes(newItem.location.toLowerCase()))
    );

    if (matchingItems.length > 0) {
      const notif: NotificationItem = {
        id: 'notif_' + Date.now(),
        title: 'Kemungkinan Cocok Ditemukan!',
        message: `Ada barang ${matchingItems[0].type} (${matchingItems[0].title}) dengan kategori/lokasi serupa dengan "${newItem.title}".`,
        type: 'match',
        itemId: matchingItems[0].id,
        timestamp: 'Baru saja',
        isRead: false,
      };
      setNotifications((prev) => [notif, ...prev]);
    }

    showToast('Laporan berhasil dikirim!');
    navigateTo('detail', itemId);
  };

  const updateItemStatus = (id: string, status: ItemStatus) => {
    setItems((prev) =>
      prev.map((item) => {
        if (item.id === id) {
          const updated = { ...item, status };
          if (status === 'Sudah kembali') {
            updated.handoverDate = new Date().toISOString().split('T')[0];
          }
          return updated;
        }
        return item;
      })
    );

    // Notify user
    const targetItem = items.find((i) => i.id === id);
    if (targetItem) {
      const notif: NotificationItem = {
        id: 'notif_' + Date.now(),
        title: 'Status Barang Berubah',
        message: `Status "${targetItem.title}" diubah menjadi "${status}".`,
        type: 'status',
        itemId: id,
        timestamp: 'Baru saja',
        isRead: false,
      };
      setNotifications((prev) => [notif, ...prev]);
    }

    showToast(`Status berhasil diubah ke: ${status}`);
  };

  const markItemAsReturned = (id: string) => {
    updateItemStatus(id, 'Sudah kembali');
    if (currentUser) {
      setCurrentUser((prev) => (prev ? { ...prev, returnedItemsCount: prev.returnedItemsCount + 1 } : null));
    }
  };

  const deleteItem = (id: string) => {
    setItems((prev) => prev.filter((i) => i.id !== id));
    showToast('Laporan berhasil dihapus.', 'info');
  };

  const verifyItem = (id: string, verified: boolean) => {
    setItems((prev) => prev.map((i) => (i.id === id ? { ...i, isVerified: verified } : i)));
    showToast(verified ? 'Laporan diverifikasi.' : 'Verifikasi dicabut.');
  };

  // Categories
  const addCategory = (catName: string) => {
    if (!categories.includes(catName.trim())) {
      setCategories((prev) => [...prev, catName.trim()]);
      showToast(`Kategori "${catName}" ditambahkan.`);
    }
  };

  const editCategory = (oldCat: string, newCat: string) => {
    setCategories((prev) => prev.map((c) => (c === oldCat ? newCat : c)));
    showToast(`Kategori diperbarui.`);
  };

  const deleteCategory = (catName: string) => {
    setCategories((prev) => prev.filter((c) => c !== catName));
    showToast(`Kategori "${catName}" dihapus.`);
  };

  // Bookmarks
  const toggleBookmark = (itemId: string) => {
    let isBookmarked = false;
    setBookmarks((prev) => {
      if (prev.includes(itemId)) {
        isBookmarked = false;
        showToast('Dihapus dari simpanan.', 'info');
        return prev.filter((id) => id !== itemId);
      } else {
        isBookmarked = true;
        showToast('Disimpan ke favorit!');
        return [...prev, itemId];
      }
    });
    return isBookmarked;
  };

  // Notifications
  const unreadNotifCount = notifications.filter((n) => !n.isRead).length;

  const markNotifAsRead = (id: string) => {
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, isRead: true } : n)));
  };

  const clearAllNotifs = () => {
    setNotifications([]);
    showToast('Semua notifikasi dibersihkan.', 'info');
  };

  // Filters
  const resetFilters = () => {
    setSearchQuery('');
    setFilterCategory('');
    setFilterLocation('');
    setFilterType('all');
    setFilterStatus('');
  };

  // Abuse Reports
  const submitAbuseReport = (itemId: string, itemTitle: string, reason: string) => {
    const newReport: AbuseReport = {
      id: 'abuse_' + Date.now(),
      itemId,
      itemTitle,
      reason,
      reporterEmail: currentUser?.email || 'anonim@user.com',
      status: 'pending',
      createdAt: new Date().toISOString(),
    };
    setAbuseReports((prev) => [newReport, ...prev]);
    showToast('Laporan penyalahgunaan telah dikirim ke Admin.', 'info');
  };

  const resolveAbuseReport = (reportId: string) => {
    setAbuseReports((prev) => prev.map((r) => (r.id === reportId ? { ...r, status: 'resolved' } : r)));
    showToast('Laporan diselesaikan.');
  };

  // QR Verification
  const verifyQRCodeHandover = (qrData: string) => {
    const matchedItem = items.find((i) => i.qrCode === qrData || i.id === qrData);
    if (matchedItem) {
      markItemAsReturned(matchedItem.id);
      return {
        success: true,
        message: `Serah terima berhasil! Barang "${matchedItem.title}" kini berstatus Sudah Kembali.`,
        item: matchedItem,
      };
    }
    return {
      success: false,
      message: 'Kode QR tidak valid atau barang tidak ditemukan dalam sistem.',
    };
  };

  return (
    <AppContext.Provider
      value={{
        currentScreen,
        selectedItemId,
        screenHistory,
        navigateTo,
        goBack,
        isAndroidFrame,
        toggleAndroidFrame,
        darkMode,
        toggleDarkMode,
        currentUser,
        loginAsUser,
        loginAsAdmin,
        loginWithEmail,
        registerUser,
        logout,
        updateProfile,
        items,
        addItem,
        updateItemStatus,
        markItemAsReturned,
        deleteItem,
        verifyItem,
        categories,
        addCategory,
        editCategory,
        deleteCategory,
        bookmarks,
        toggleBookmark,
        notifications,
        unreadNotifCount,
        markNotifAsRead,
        clearAllNotifs,
        searchQuery,
        setSearchQuery,
        filterCategory,
        setFilterCategory,
        filterLocation,
        setFilterLocation,
        filterType,
        setFilterType,
        filterStatus,
        setFilterStatus,
        resetFilters,
        activityLogs,
        abuseReports,
        submitAbuseReport,
        resolveAbuseReport,
        toasts,
        showToast,
        verifyQRCodeHandover,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
