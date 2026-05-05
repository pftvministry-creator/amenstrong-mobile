import { StyleSheet, View, Text, ScrollView, TouchableOpacity, ActivityIndicator, FlatList } from 'react-native';
import { useLanguage } from '@/contexts/LanguageContext';
import { useAuth } from '@/contexts/AuthContext';
import { trpc } from '@/lib/trpc';
import { router } from 'expo-router';

export default function InvestorsScreen() {
  const { t, language } = useLanguage();
  const { user, isAuthenticated } = useAuth();

  // Fetch investor profile
  const { data: investor, isLoading: investorLoading } = trpc.investors.getProfile.useQuery(
    undefined,
    { enabled: isAuthenticated }
  );

  // Fetch share purchases
  const { data: purchases, isLoading: purchasesLoading } = trpc.investors.getSharePurchases.useQuery(
    undefined,
    { enabled: isAuthenticated }
  );

  if (!isAuthenticated) {
    return (
      <View style={styles.container}>
        <View style={styles.centerContent}>
          <Text style={styles.title}>{t('investor.title')}</Text>
          <Text style={styles.message}>
            {language === 'en' 
              ? 'Please sign in to access investor features'
              : 'ኢንቨስተር ባህሪያትን ለመድረስ እባክዎ ግባ'}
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
        <Text style={styles.title}>{t('investor.title')}</Text>
      </View>

      {/* Investor Status Card */}
      {investorLoading ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#D4AF37" />
        </View>
      ) : investor ? (
        <View style={styles.statusCard}>
          <View style={styles.statusRow}>
            <Text style={styles.label}>{t('kyc.title')}</Text>
            <View style={[
              styles.badge,
              investor.kycVerified ? styles.badgeVerified : styles.badgePending
            ]}>
              <Text style={styles.badgeText}>
                {investor.kycVerified ? t('kyc.verified') : t('kyc.pending')}
              </Text>
            </View>
          </View>

          <View style={styles.statusRow}>
            <Text style={styles.label}>
              {language === 'en' ? 'Digital ID' : 'ዲጂታል ማንነት'}
            </Text>
            <Text style={styles.value}>
              {investor.digitalId ? `ID-${investor.digitalId.substring(0, 8)}...` : 'Not Generated'}
            </Text>
          </View>

          <View style={styles.statusRow}>
            <Text style={styles.label}>
              {language === 'en' ? 'Total Shares Owned' : 'ጠቅላላ ሻሬ ባለቤት'}
            </Text>
            <Text style={styles.value}>
              {investor.totalSharesOwned?.toLocaleString() || '0'}
            </Text>
          </View>
        </View>
      ) : null}

      {/* Action Buttons */}
      <View style={styles.actionContainer}>
        <TouchableOpacity 
          style={[styles.actionButton, styles.primaryButton]}
          onPress={() => router.push('/kyc')}
        >
          <Text style={styles.buttonText}>{t('kyc.title')}</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={[styles.actionButton, styles.secondaryButton]}
          onPress={() => router.push('/certificates')}
        >
          <Text style={styles.secondaryButtonText}>
            {language === 'en' ? 'View Certificates' : 'ሰertificates ይመልከቱ'}
          </Text>
        </TouchableOpacity>
      </View>

      {/* Share Purchases History */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>{t('investor.history')}</Text>
        
        {purchasesLoading ? (
          <ActivityIndicator size="large" color="#D4AF37" />
        ) : purchases && purchases.length > 0 ? (
          <FlatList
            scrollEnabled={false}
            data={purchases}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <View style={styles.purchaseCard}>
                <View style={styles.purchaseRow}>
                  <Text style={styles.purchaseLabel}>
                    {language === 'en' ? 'Shares' : 'ሻሬዎች'}
                  </Text>
                  <Text style={styles.purchaseValue}>
                    {item.shareQuantity?.toLocaleString() || '0'}
                  </Text>
                </View>
                <View style={styles.purchaseRow}>
                  <Text style={styles.purchaseLabel}>
                    {language === 'en' ? 'Amount' : 'መጠን'}
                  </Text>
                  <Text style={styles.purchaseValue}>
                    ${item.totalAmount?.toFixed(2) || '0.00'}
                  </Text>
                </View>
                <View style={styles.purchaseRow}>
                  <Text style={styles.purchaseLabel}>
                    {language === 'en' ? 'Date' : 'ቀን'}
                  </Text>
                  <Text style={styles.purchaseValue}>
                    {new Date(item.createdAt).toLocaleDateString()}
                  </Text>
                </View>
              </View>
            )}
          />
        ) : (
          <View style={styles.emptyState}>
            <Text style={styles.emptyText}>
              {language === 'en' 
                ? 'No share purchases yet'
                : 'ገና ምንም ሻሬ ግዙ አልተደረገም'}
            </Text>
          </View>
        )}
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
  loadingContainer: {
    padding: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  statusCard: {
    margin: 16,
    padding: 16,
    backgroundColor: '#1a1f3a',
    borderRadius: 8,
    borderLeftWidth: 4,
    borderLeftColor: '#D4AF37',
  },
  statusRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#2a2f4a',
  },
  label: {
    fontSize: 14,
    color: '#b0b0b0',
  },
  value: {
    fontSize: 14,
    fontWeight: '600',
    color: '#D4AF37',
  },
  badge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 4,
  },
  badgeVerified: {
    backgroundColor: '#10b981',
  },
  badgePending: {
    backgroundColor: '#f59e0b',
  },
  badgeText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#ffffff',
  },
  actionContainer: {
    padding: 16,
    gap: 12,
  },
  actionButton: {
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
  },
  primaryButton: {
    backgroundColor: '#D4AF37',
  },
  secondaryButton: {
    backgroundColor: 'transparent',
    borderWidth: 2,
    borderColor: '#D4AF37',
  },
  buttonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#0a0e27',
  },
  secondaryButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#D4AF37',
  },
  section: {
    padding: 16,
    paddingBottom: 40,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#D4AF37',
    marginBottom: 12,
  },
  purchaseCard: {
    backgroundColor: '#1a1f3a',
    padding: 12,
    borderRadius: 8,
    marginBottom: 12,
    borderLeftWidth: 3,
    borderLeftColor: '#D4AF37',
  },
  purchaseRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 6,
  },
  purchaseLabel: {
    fontSize: 12,
    color: '#b0b0b0',
  },
  purchaseValue: {
    fontSize: 12,
    fontWeight: '600',
    color: '#ffffff',
  },
  emptyState: {
    padding: 20,
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 14,
    color: '#b0b0b0',
  },
});
