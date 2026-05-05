import { StyleSheet, View, Text, ScrollView, TouchableOpacity, ActivityIndicator, FlatList } from 'react-native';
import { useLanguage } from '@/contexts/LanguageContext';
import { useAuth } from '@/contexts/AuthContext';
import { trpc } from '@/lib/trpc';
import { router } from 'expo-router';

export default function WalletScreen() {
  const { t, language } = useLanguage();
  const { user, isAuthenticated } = useAuth();

  // Fetch wallet data
  const { data: wallet, isLoading: walletLoading } = trpc.wallet.getWallet.useQuery(
    undefined,
    { enabled: isAuthenticated }
  );

  // Fetch transactions
  const { data: transactions, isLoading: transactionsLoading } = trpc.wallet.getTransactions.useQuery(
    undefined,
    { enabled: isAuthenticated }
  );

  if (!isAuthenticated) {
    return (
      <View style={styles.container}>
        <View style={styles.centerContent}>
          <Text style={styles.title}>{t('wallet.title')}</Text>
          <Text style={styles.message}>
            {language === 'en' 
              ? 'Please sign in to access your wallet'
              : 'ወደ ዋሌትዎ ለመድረስ እባክዎ ግባ'}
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
        <Text style={styles.title}>{t('wallet.title')}</Text>
      </View>

      {/* Balance Card */}
      {walletLoading ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#D4AF37" />
        </View>
      ) : wallet ? (
        <View style={styles.balanceCard}>
          <Text style={styles.balanceLabel}>{t('wallet.balance')}</Text>
          <Text style={styles.balanceAmount}>
            ${wallet.balance?.toFixed(2) || '0.00'}
          </Text>
          
          <View style={styles.walletInfo}>
            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>
                {language === 'en' ? 'Digital ID' : 'ዲጂታል ማንነት'}
              </Text>
              <Text style={styles.infoValue}>
                {wallet.digitalId ? wallet.digitalId.substring(0, 12) : 'N/A'}
              </Text>
            </View>
            
            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>
                {language === 'en' ? 'Status' : 'ሁኔታ'}
              </Text>
              <View style={[
                styles.badge,
                wallet.kycVerified ? styles.badgeVerified : styles.badgePending
              ]}>
                <Text style={styles.badgeText}>
                  {wallet.kycVerified ? t('kyc.verified') : t('kyc.pending')}
                </Text>
              </View>
            </View>
          </View>
        </View>
      ) : null}

      {/* Action Buttons */}
      <View style={styles.actionContainer}>
        <TouchableOpacity 
          style={[styles.actionButton, styles.primaryButton]}
          onPress={() => router.push('/deposit')}
        >
          <Text style={styles.buttonText}>{t('wallet.deposit')}</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={[styles.actionButton, styles.secondaryButton]}
          onPress={() => router.push('/transfer')}
        >
          <Text style={styles.secondaryButtonText}>{t('wallet.transfer')}</Text>
        </TouchableOpacity>
      </View>

      {/* Transactions History */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>{t('wallet.transactions')}</Text>
        
        {transactionsLoading ? (
          <ActivityIndicator size="large" color="#D4AF37" />
        ) : transactions && transactions.length > 0 ? (
          <FlatList
            scrollEnabled={false}
            data={transactions}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <View style={styles.transactionCard}>
                <View style={styles.transactionHeader}>
                  <Text style={styles.transactionType}>
                    {item.type === 'deposit' ? t('wallet.deposit') : 
                     item.type === 'transfer' ? t('wallet.transfer') :
                     item.type === 'refund' ? 'Refund' : item.type}
                  </Text>
                  <Text style={[
                    styles.transactionAmount,
                    item.type === 'deposit' ? styles.positive : styles.negative
                  ]}>
                    {item.type === 'deposit' ? '+' : '-'}${Math.abs(item.amount || 0).toFixed(2)}
                  </Text>
                </View>
                
                <View style={styles.transactionDetails}>
                  <Text style={styles.transactionDate}>
                    {new Date(item.createdAt).toLocaleDateString()}
                  </Text>
                  <Text style={[
                    styles.transactionStatus,
                    item.status === 'completed' ? styles.statusCompleted :
                    item.status === 'pending' ? styles.statusPending :
                    styles.statusFailed
                  ]}>
                    {item.status}
                  </Text>
                </View>
              </View>
            )}
          />
        ) : (
          <View style={styles.emptyState}>
            <Text style={styles.emptyText}>
              {language === 'en' 
                ? 'No transactions yet'
                : 'ገና ምንም ግብይት የለም'}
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
  balanceCard: {
    margin: 16,
    padding: 24,
    backgroundColor: 'linear-gradient(135deg, #1a1f3a 0%, #2a2f4a 100%)',
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#D4AF37',
  },
  balanceLabel: {
    fontSize: 14,
    color: '#b0b0b0',
    marginBottom: 8,
  },
  balanceAmount: {
    fontSize: 40,
    fontWeight: 'bold',
    color: '#D4AF37',
    marginBottom: 20,
  },
  walletInfo: {
    gap: 12,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: '#2a2f4a',
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  infoLabel: {
    fontSize: 12,
    color: '#b0b0b0',
  },
  infoValue: {
    fontSize: 12,
    fontWeight: '600',
    color: '#ffffff',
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
  button: {
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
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
  transactionCard: {
    backgroundColor: '#1a1f3a',
    padding: 12,
    borderRadius: 8,
    marginBottom: 12,
    borderLeftWidth: 3,
    borderLeftColor: '#D4AF37',
  },
  transactionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  transactionType: {
    fontSize: 14,
    fontWeight: '600',
    color: '#ffffff',
  },
  transactionAmount: {
    fontSize: 14,
    fontWeight: '600',
  },
  positive: {
    color: '#10b981',
  },
  negative: {
    color: '#ef4444',
  },
  transactionDetails: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  transactionDate: {
    fontSize: 12,
    color: '#b0b0b0',
  },
  transactionStatus: {
    fontSize: 12,
    fontWeight: '600',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
  },
  statusCompleted: {
    backgroundColor: '#10b98133',
    color: '#10b981',
  },
  statusPending: {
    backgroundColor: '#f59e0b33',
    color: '#f59e0b',
  },
  statusFailed: {
    backgroundColor: '#ef444433',
    color: '#ef4444',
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
