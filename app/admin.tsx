import { StyleSheet, View, Text, ScrollView, TouchableOpacity, ActivityIndicator, FlatList } from 'react-native';
import { useLanguage } from '@/contexts/LanguageContext';
import { useAuth } from '@/contexts/AuthContext';
import { trpc } from '@/lib/trpc';
import { router } from 'expo-router';
import { useState } from 'react';

export default function AdminScreen() {
  const { t, language } = useLanguage();
  const { user, isAuthenticated } = useAuth();
  const [activeTab, setActiveTab] = useState<'overview' | 'content' | 'feedback' | 'inventory' | 'locations'>('overview');

  // Fetch admin data
  const { data: stats, isLoading: statsLoading } = trpc.locations.getShareStats.useQuery();
  const { data: feedback, isLoading: feedbackLoading } = trpc.investors.getFeedback.useQuery(
    undefined,
    { enabled: activeTab === 'feedback' }
  );

  if (!isAuthenticated || user?.role !== 'admin') {
    return (
      <View style={styles.container}>
        <View style={styles.centerContent}>
          <Text style={styles.title}>
            {language === 'en' ? 'Access Denied' : 'ተደርሶ አልተሳካም'}
          </Text>
          <Text style={styles.message}>
            {language === 'en' 
              ? 'You do not have permission to access this page'
              : 'ይህ ገጽ ለመድረስ ፍቃድ የለዎትም'}
          </Text>
          <TouchableOpacity 
            style={[styles.button, styles.primaryButton]}
            onPress={() => router.back()}
          >
            <Text style={styles.buttonText}>{t('common.back')}</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Text style={styles.backButton}>‹ {t('common.back')}</Text>
        </TouchableOpacity>
        <Text style={styles.title}>{t('nav.admin')}</Text>
      </View>

      {/* Tab Navigation */}
      <View style={styles.tabContainer}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {(['overview', 'content', 'feedback', 'inventory', 'locations'] as const).map((tab) => (
            <TouchableOpacity
              key={tab}
              style={[
                styles.tab,
                activeTab === tab && styles.tabActive,
              ]}
              onPress={() => setActiveTab(tab)}
            >
              <Text style={[
                styles.tabText,
                activeTab === tab && styles.tabTextActive,
              ]}>
                {tab === 'overview' ? (language === 'en' ? 'Overview' : 'ጠቅላላ እይታ') :
                 tab === 'content' ? t('admin.contentEditor') :
                 tab === 'feedback' ? t('admin.feedback') :
                 tab === 'inventory' ? t('admin.shareInventory') :
                 t('admin.servicecenters')}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* Content */}
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Overview Tab */}
        {activeTab === 'overview' && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>
              {language === 'en' ? 'Dashboard Overview' : 'ዳሽቦርድ ጠቅላላ እይታ'}
            </Text>

            {statsLoading ? (
              <ActivityIndicator size="large" color="#D4AF37" />
            ) : stats ? (
              <View style={styles.statsGrid}>
                <View style={styles.statBox}>
                  <Text style={styles.statBoxLabel}>
                    {language === 'en' ? 'Total Shares' : 'ጠቅላላ ሻሬዎች'}
                  </Text>
                  <Text style={styles.statBoxValue}>
                    {stats.totalShares?.toLocaleString() || '0'}
                  </Text>
                </View>

                <View style={styles.statBox}>
                  <Text style={styles.statBoxLabel}>
                    {language === 'en' ? 'Shares Sold' : 'ሻሬዎች ተሸጡ'}
                  </Text>
                  <Text style={styles.statBoxValue}>
                    {stats.sharesSold?.toLocaleString() || '0'}
                  </Text>
                </View>

                <View style={styles.statBox}>
                  <Text style={styles.statBoxLabel}>
                    {language === 'en' ? 'Available' : 'ይገኛሉ'}
                  </Text>
                  <Text style={styles.statBoxValue}>
                    {stats.sharesAvailable?.toLocaleString() || '0'}
                  </Text>
                </View>

                <View style={styles.statBox}>
                  <Text style={styles.statBoxLabel}>
                    {language === 'en' ? 'Price/Share' : 'ሻሬ ዋጋ'}
                  </Text>
                  <Text style={styles.statBoxValue}>
                    ${stats.pricePerShare?.toFixed(2) || '0.00'}
                  </Text>
                </View>
              </View>
            ) : null}

            {/* Quick Actions */}
            <View style={styles.quickActions}>
              <Text style={styles.quickActionsTitle}>
                {language === 'en' ? 'Quick Actions' : 'ፈጣን ድርጊቶች'}
              </Text>

              <TouchableOpacity 
                style={styles.actionButton}
                onPress={() => router.push('/admin-content')}
              >
                <Text style={styles.actionButtonText}>
                  {t('admin.contentEditor')}
                </Text>
              </TouchableOpacity>

              <TouchableOpacity 
                style={styles.actionButton}
                onPress={() => router.push('/admin-inventory')}
              >
                <Text style={styles.actionButtonText}>
                  {t('admin.shareInventory')}
                </Text>
              </TouchableOpacity>

              <TouchableOpacity 
                style={styles.actionButton}
                onPress={() => router.push('/admin-locations')}
              >
                <Text style={styles.actionButtonText}>
                  {t('admin.servicecenters')}
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        )}

        {/* Content Tab */}
        {activeTab === 'content' && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>{t('admin.contentEditor')}</Text>
            <TouchableOpacity 
              style={styles.actionButton}
              onPress={() => router.push('/admin-content')}
            >
              <Text style={styles.actionButtonText}>
                {language === 'en' ? 'Edit Page Content' : 'ገጽ ይዘት ማስተካከል'}
              </Text>
            </TouchableOpacity>
          </View>
        )}

        {/* Feedback Tab */}
        {activeTab === 'feedback' && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>{t('admin.feedback')}</Text>
            
            {feedbackLoading ? (
              <ActivityIndicator size="large" color="#D4AF37" />
            ) : feedback && feedback.length > 0 ? (
              <FlatList
                scrollEnabled={false}
                data={feedback}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => (
                  <View style={styles.feedbackCard}>
                    <Text style={styles.feedbackTitle}>{item.subject}</Text>
                    <Text style={styles.feedbackText}>{item.message}</Text>
                    <Text style={styles.feedbackMeta}>
                      {language === 'en' ? 'From: ' : 'ከ: '}{item.email}
                    </Text>
                  </View>
                )}
              />
            ) : (
              <Text style={styles.emptyText}>
                {language === 'en' ? 'No feedback yet' : 'ገና ምንም አስተያየት የለም'}
              </Text>
            )}
          </View>
        )}

        {/* Inventory Tab */}
        {activeTab === 'inventory' && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>{t('admin.shareInventory')}</Text>
            <TouchableOpacity 
              style={styles.actionButton}
              onPress={() => router.push('/admin-inventory')}
            >
              <Text style={styles.actionButtonText}>
                {language === 'en' ? 'Manage Inventory' : 'ዝርዝር 리리ዝ ማስተዳደር'}
              </Text>
            </TouchableOpacity>
          </View>
        )}

        {/* Locations Tab */}
        {activeTab === 'locations' && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>{t('admin.servicecenters')}</Text>
            <TouchableOpacity 
              style={styles.actionButton}
              onPress={() => router.push('/admin-locations')}
            >
              <Text style={styles.actionButtonText}>
                {language === 'en' ? 'Manage Locations' : 'ቦታዎች ማስተዳደር'}
              </Text>
            </TouchableOpacity>
          </View>
        )}
      </ScrollView>
    </View>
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
  backButton: {
    fontSize: 16,
    color: '#D4AF37',
    marginBottom: 8,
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
    marginTop: 20,
  },
  primaryButton: {
    backgroundColor: '#D4AF37',
  },
  buttonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#0a0e27',
  },
  tabContainer: {
    backgroundColor: '#1a1f3a',
    borderBottomWidth: 1,
    borderBottomColor: '#2a2f4a',
  },
  tab: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 3,
    borderBottomColor: 'transparent',
  },
  tabActive: {
    borderBottomColor: '#D4AF37',
  },
  tabText: {
    fontSize: 12,
    color: '#b0b0b0',
    fontWeight: '500',
  },
  tabTextActive: {
    color: '#D4AF37',
    fontWeight: '600',
  },
  content: {
    flex: 1,
    padding: 16,
  },
  section: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#D4AF37',
    marginBottom: 16,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    marginBottom: 20,
  },
  statBox: {
    flex: 1,
    minWidth: '48%',
    backgroundColor: '#1a1f3a',
    padding: 16,
    borderRadius: 8,
    borderLeftWidth: 4,
    borderLeftColor: '#D4AF37',
  },
  statBoxLabel: {
    fontSize: 12,
    color: '#b0b0b0',
    marginBottom: 8,
  },
  statBoxValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#D4AF37',
  },
  quickActions: {
    marginTop: 20,
  },
  quickActionsTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#D4AF37',
    marginBottom: 12,
  },
  actionButton: {
    backgroundColor: '#1a1f3a',
    padding: 14,
    borderRadius: 8,
    borderLeftWidth: 4,
    borderLeftColor: '#D4AF37',
    marginBottom: 10,
  },
  actionButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#D4AF37',
  },
  feedbackCard: {
    backgroundColor: '#1a1f3a',
    padding: 12,
    borderRadius: 8,
    marginBottom: 12,
    borderLeftWidth: 3,
    borderLeftColor: '#D4AF37',
  },
  feedbackTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#D4AF37',
    marginBottom: 8,
  },
  feedbackText: {
    fontSize: 13,
    color: '#b0b0b0',
    marginBottom: 8,
  },
  feedbackMeta: {
    fontSize: 12,
    color: '#888',
  },
  emptyText: {
    fontSize: 14,
    color: '#b0b0b0',
    textAlign: 'center',
    padding: 20,
  },
});
