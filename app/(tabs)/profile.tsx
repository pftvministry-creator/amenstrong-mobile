import { StyleSheet, View, Text, ScrollView, TouchableOpacity, ActivityIndicator, Switch } from 'react-native';
import { useLanguage } from '@/contexts/LanguageContext';
import { useAuth } from '@/contexts/AuthContext';
import { trpc } from '@/lib/trpc';
import { router } from 'expo-router';
import { useState } from 'react';

export default function ProfileScreen() {
  const { t, language, setLanguage } = useLanguage();
  const { user, isAuthenticated, logout } = useAuth();
  const [languageToggle, setLanguageToggle] = useState(language === 'am');

  const logoutMutation = trpc.auth.logout.useMutation();

  const handleLogout = async () => {
    try {
      await logoutMutation.mutateAsync();
      await logout();
      router.replace('/');
    } catch (error) {
      console.error('Logout failed:', error);
    }
  };

  const handleLanguageToggle = async (value: boolean) => {
    setLanguageToggle(value);
    await setLanguage(value ? 'am' : 'en');
  };

  if (!isAuthenticated) {
    return (
      <View style={styles.container}>
        <View style={styles.centerContent}>
          <Text style={styles.title}>{t('nav.profile')}</Text>
          <Text style={styles.message}>
            {language === 'en' 
              ? 'Please sign in to view your profile'
              : 'ፕሮፋይልዎን ለመመልከት እባክዎ ግባ'}
          </Text>
          <TouchableOpacity 
            style={[styles.button, styles.primaryButton]}
            onPress={() => router.push('/auth')}
          >
            <Text style={styles.buttonText}>{t('auth.signIn')}</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>{t('nav.profile')}</Text>
      </View>

      {/* User Info Card */}
      <View style={styles.userCard}>
        <View style={styles.avatarContainer}>
          <Text style={styles.avatar}>
            {(user?.name || user?.email || 'U')[0].toUpperCase()}
          </Text>
        </View>
        
        <View style={styles.userInfo}>
          <Text style={styles.userName}>
            {user?.name || user?.email || 'User'}
          </Text>
          <Text style={styles.userEmail}>
            {user?.email || 'No email'}
          </Text>
          <View style={[
            styles.roleBadge,
            user?.role === 'admin' ? styles.adminRole : styles.userRole
          ]}>
            <Text style={styles.roleBadgeText}>
              {user?.role === 'admin' ? t('nav.admin') : t('nav.profile')}
            </Text>
          </View>
        </View>
      </View>

      {/* Settings Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>
          {language === 'en' ? 'Settings' : 'ቅንብሮች'}
        </Text>

        {/* Language Toggle */}
        <View style={styles.settingItem}>
          <View style={styles.settingLabel}>
            <Text style={styles.settingText}>
              {language === 'en' ? 'Language' : 'ቋንቋ'}
            </Text>
            <Text style={styles.settingSubtext}>
              {language === 'en' ? 'English / አማርኛ' : 'English / አማርኛ'}
            </Text>
          </View>
          <Switch
            value={languageToggle}
            onValueChange={handleLanguageToggle}
            trackColor={{ false: '#2a2f4a', true: '#D4AF37' }}
            thumbColor={languageToggle ? '#0a0e27' : '#b0b0b0'}
          />
        </View>
      </View>

      {/* Admin Section */}
      {user?.role === 'admin' && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>{t('nav.admin')}</Text>
          
          <TouchableOpacity 
            style={styles.adminButton}
            onPress={() => router.push('/admin')}
          >
            <Text style={styles.adminButtonText}>
              {language === 'en' ? 'Go to Admin Dashboard' : 'ወደ አስተዳደር ዳሽቦርድ ይሂዱ'}
            </Text>
          </TouchableOpacity>
        </View>
      )}

      {/* Account Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>
          {language === 'en' ? 'Account' : 'ሂሳብ'}
        </Text>

        <TouchableOpacity 
          style={styles.menuItem}
          onPress={() => router.push('/edit-profile')}
        >
          <Text style={styles.menuItemText}>
            {language === 'en' ? 'Edit Profile' : 'ፕሮፋይል ማስተካከል'}
          </Text>
          <Text style={styles.menuItemArrow}>›</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={styles.menuItem}
          onPress={() => router.push('/change-password')}
        >
          <Text style={styles.menuItemText}>
            {language === 'en' ? 'Change Password' : 'ይለፍ ቃል ይቀይሩ'}
          </Text>
          <Text style={styles.menuItemArrow}>›</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={styles.menuItem}
          onPress={() => router.push('/kyc-status')}
        >
          <Text style={styles.menuItemText}>
            {language === 'en' ? 'KYC Status' : 'KYC ሁኔታ'}
          </Text>
          <Text style={styles.menuItemArrow}>›</Text>
        </TouchableOpacity>
      </View>

      {/* Help Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>
          {language === 'en' ? 'Help & Support' : 'እገዛ እና ድጋፍ'}
        </Text>

        <TouchableOpacity 
          style={styles.menuItem}
          onPress={() => router.push('/faq')}
        >
          <Text style={styles.menuItemText}>
            {language === 'en' ? 'FAQ' : 'በተደጋጋሚ ጥያቄዎች'}
          </Text>
          <Text style={styles.menuItemArrow}>›</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={styles.menuItem}
          onPress={() => router.push('/contact')}
        >
          <Text style={styles.menuItemText}>
            {language === 'en' ? 'Contact Us' : 'ያግኙን'}
          </Text>
          <Text style={styles.menuItemArrow}>›</Text>
        </TouchableOpacity>
      </View>

      {/* Logout Button */}
      <View style={styles.logoutContainer}>
        <TouchableOpacity 
          style={[styles.button, styles.logoutButton]}
          onPress={handleLogout}
          disabled={logoutMutation.isPending}
        >
          {logoutMutation.isPending ? (
            <ActivityIndicator color="#ef4444" />
          ) : (
            <Text style={styles.logoutButtonText}>{t('auth.logout')}</Text>
          )}
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0a0e27',
  },
  centerContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  header: {
    padding: 20,
    paddingTop: 40,
    backgroundColor: '#1a1f3a',
    borderBottomWidth: 2,
    borderBottomColor: '#D4AF37',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#D4AF37',
  },
  message: {
    fontSize: 16,
    color: '#b0b0b0',
    marginVertical: 16,
    textAlign: 'center',
  },
  button: {
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
  },
  primaryButton: {
    backgroundColor: '#D4AF37',
  },
  buttonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#0a0e27',
  },
  userCard: {
    margin: 16,
    padding: 20,
    backgroundColor: '#1a1f3a',
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#D4AF37',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  avatarContainer: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#D4AF37',
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatar: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#0a0e27',
  },
  userInfo: {
    flex: 1,
  },
  userName: {
    fontSize: 18,
    fontWeight: '600',
    color: '#ffffff',
    marginBottom: 4,
  },
  userEmail: {
    fontSize: 13,
    color: '#b0b0b0',
    marginBottom: 8,
  },
  roleBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 4,
    alignSelf: 'flex-start',
  },
  adminRole: {
    backgroundColor: '#8b5cf6',
  },
  userRole: {
    backgroundColor: '#3b82f6',
  },
  roleBadgeText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#ffffff',
  },
  section: {
    padding: 16,
    paddingBottom: 0,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#D4AF37',
    marginBottom: 12,
  },
  settingItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#1a1f3a',
    padding: 16,
    borderRadius: 8,
    marginBottom: 12,
  },
  settingLabel: {
    flex: 1,
  },
  settingText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#ffffff',
    marginBottom: 4,
  },
  settingSubtext: {
    fontSize: 12,
    color: '#b0b0b0',
  },
  adminButton: {
    backgroundColor: '#8b5cf6',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 12,
  },
  adminButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#ffffff',
  },
  menuItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#1a1f3a',
    padding: 16,
    borderRadius: 8,
    marginBottom: 12,
  },
  menuItemText: {
    fontSize: 14,
    color: '#ffffff',
  },
  menuItemArrow: {
    fontSize: 20,
    color: '#D4AF37',
  },
  logoutContainer: {
    padding: 16,
    paddingBottom: 40,
  },
  logoutButton: {
    backgroundColor: '#ef4444',
  },
  logoutButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#ffffff',
  },
});
