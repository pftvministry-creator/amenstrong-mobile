import React, { createContext, useContext, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export type Language = 'en' | 'am';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => Promise<void>;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const translations: Record<Language, Record<string, string>> = {
  en: {
    // Navigation
    'nav.home': 'Home',
    'nav.project': 'Project',
    'nav.investors': 'Investors',
    'nav.about': 'About',
    'nav.media': 'Media',
    'nav.admin': 'Admin',
    'nav.wallet': 'Wallet',
    'nav.profile': 'Profile',
    'nav.settings': 'Settings',

    // Auth
    'auth.signIn': 'Sign In',
    'auth.signUp': 'Sign Up',
    'auth.logout': 'Logout',
    'auth.email': 'Email',
    'auth.password': 'Password',
    'auth.name': 'Full Name',
    'auth.forgotPassword': 'Forgot Password?',
    'auth.noAccount': "Don't have an account?",
    'auth.haveAccount': 'Already have an account?',

    // Common
    'common.loading': 'Loading...',
    'common.error': 'Error',
    'common.success': 'Success',
    'common.cancel': 'Cancel',
    'common.save': 'Save',
    'common.delete': 'Delete',
    'common.edit': 'Edit',
    'common.back': 'Back',
    'common.next': 'Next',
    'common.submit': 'Submit',

    // Home
    'home.title': 'Amen Strong Business Group',
    'home.subtitle': 'Jomo Riverfront Smart City',
    'home.description': 'Invest in the future of smart city development',
    'home.sharesOffered': 'Shares Offered',
    'home.sharesSold': 'Shares Sold',
    'home.sharesAvailable': 'Shares Available',
    'home.pricePerShare': 'Price per Share',

    // Investor
    'investor.title': 'Investor Relations',
    'investor.kyc': 'KYC Verification',
    'investor.wallet': 'Digital Wallet',
    'investor.certificates': 'Certificates',
    'investor.history': 'Transaction History',
    'investor.buyShares': 'Buy Shares',

    // KYC
    'kyc.title': 'KYC Verification',
    'kyc.personalInfo': 'Personal Information',
    'kyc.address': 'Address',
    'kyc.idDocument': 'ID Document',
    'kyc.upload': 'Upload',
    'kyc.verified': 'Verified',
    'kyc.pending': 'Pending',
    'kyc.rejected': 'Rejected',

    // Wallet
    'wallet.title': 'Digital Wallet',
    'wallet.balance': 'Balance',
    'wallet.deposit': 'Deposit',
    'wallet.transfer': 'Transfer',
    'wallet.withdraw': 'Withdraw',
    'wallet.transactions': 'Transactions',

    // Admin
    'admin.title': 'Admin Dashboard',
    'admin.contentEditor': 'Content Editor',
    'admin.feedback': 'Feedback',
    'admin.fileUpload': 'File Upload',
    'admin.servicecenters': 'Service Centers',
    'admin.shareInventory': 'Share Inventory',
    'admin.designs': 'Designs',
    'admin.socialShare': 'Social Share',
    'admin.statistics': 'Statistics',
  },
  am: {
    // Navigation
    'nav.home': 'ቤት',
    'nav.project': 'ፕሮጀክት',
    'nav.investors': 'ኢንቨስተሮች',
    'nav.about': 'ስለ ኛ',
    'nav.media': 'ሚዲያ',
    'nav.admin': 'አስተዳደር',
    'nav.wallet': 'ዋሌት',
    'nav.profile': 'ፕሮፋይል',
    'nav.settings': 'ቅንብሮች',

    // Auth
    'auth.signIn': 'ግባ',
    'auth.signUp': 'ምዝገባ',
    'auth.logout': 'ውጣ',
    'auth.email': 'ኢሜይል',
    'auth.password': 'ይለፍ ቃል',
    'auth.name': 'ሙሉ ስም',
    'auth.forgotPassword': 'ይለፍ ቃል ረስተዋል?',
    'auth.noAccount': '账ቅ የለዎትም?',
    'auth.haveAccount': 'ቀድሞ 账ቅ አለዎት?',

    // Common
    'common.loading': 'በመጫን ላይ...',
    'common.error': 'ስህተት',
    'common.success': 'ስኬት',
    'common.cancel': 'ሰርዝ',
    'common.save': 'ቁጠባ',
    'common.delete': 'ሰርዝ',
    'common.edit': 'ማስተካከል',
    'common.back': 'ተመለስ',
    'common.next': 'ቀጣይ',
    'common.submit': 'ያስረክቡ',

    // Home
    'home.title': 'አሜን ጠንካራ ሥራ ቡድን',
    'home.subtitle': 'ጆሞ ሪቨርፍሮንት ስማርት ሲቲ',
    'home.description': 'በስማርት ሲቲ ልማት ወደ ወደፊት ኢንቨስት ያድርጉ',
    'home.sharesOffered': 'ሻሬዎች ቀርበዋል',
    'home.sharesSold': 'ሻሬዎች ተሸጡ',
    'home.sharesAvailable': 'ሻሬዎች ይገኛሉ',
    'home.pricePerShare': 'ሻሬ ዋጋ',

    // Investor
    'investor.title': 'ኢንቨስተር ግንኙነቶች',
    'investor.kyc': 'KYC ማረጋገጫ',
    'investor.wallet': 'ዲጂታል ዋሌት',
    'investor.certificates': 'ሰertificates',
    'investor.history': 'የግብይት ታሪክ',
    'investor.buyShares': 'ሻሬ ግዙ',

    // KYC
    'kyc.title': 'KYC ማረጋገጫ',
    'kyc.personalInfo': 'ግላዊ መረጃ',
    'kyc.address': 'አድራሻ',
    'kyc.idDocument': 'ማንነት ሰነድ',
    'kyc.upload': 'ስቀል',
    'kyc.verified': 'ተረጋግጧል',
    'kyc.pending': 'በመጠባበቅ ላይ',
    'kyc.rejected': 'ተከልክሏል',

    // Wallet
    'wallet.title': 'ዲጂታል ዋሌት',
    'wallet.balance': 'ሚዛን',
    'wallet.deposit': 'ተቀማጭ',
    'wallet.transfer': 'ዝውውል',
    'wallet.withdraw': 'ዝውውል',
    'wallet.transactions': 'ግብይቶች',

    // Admin
    'admin.title': 'አስተዳደር ዳሽቦርድ',
    'admin.contentEditor': 'ይዘት አርታዒ',
    'admin.feedback': 'አስተያየት',
    'admin.fileUpload': 'ፋይል ስቀል',
    'admin.servicecenters': 'አገልግሎት ማዕከላት',
    'admin.shareInventory': 'ሻሬ ዝርዝር',
    'admin.designs': 'ዲዛይኖች',
    'admin.socialShare': 'ማህበራዊ ማጋራት',
    'admin.statistics': 'ስታቲስቲክስ',
  },
};

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>('en');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadLanguage = async () => {
      try {
        const saved = await AsyncStorage.getItem('language');
        if (saved && (saved === 'en' || saved === 'am')) {
          setLanguageState(saved);
        }
      } catch (error) {
        console.error('Failed to load language:', error);
      } finally {
        setLoading(false);
      }
    };

    loadLanguage();
  }, []);

  const setLanguage = async (lang: Language) => {
    setLanguageState(lang);
    try {
      await AsyncStorage.setItem('language', lang);
    } catch (error) {
      console.error('Failed to save language:', error);
    }
  };

  const t = (key: string): string => {
    return translations[language]?.[key] || key;
  };

  if (loading) {
    return null;
  }

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within LanguageProvider');
  }
  return context;
}
