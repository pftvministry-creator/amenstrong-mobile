import { StyleSheet, View, Text, ScrollView, TouchableOpacity, ActivityIndicator, FlatList } from 'react-native';
import { useLanguage } from '@/contexts/LanguageContext';
import { useAuth } from '@/contexts/AuthContext';
import { trpc } from '@/lib/trpc';
import { router } from 'expo-router';

export default function CertificatesScreen() {
  const { t, language } = useLanguage();
  const { isAuthenticated } = useAuth();

  // Fetch certificates
  const { data: certificates, isLoading } = trpc.investors.getCertificates.useQuery(
    undefined,
    { enabled: isAuthenticated }
  );

  if (!isAuthenticated) {
    return (
      <View style={styles.container}>
        <View style={styles.centerContent}>
          <Text style={styles.title}>
            {language === 'en' ? 'Certificates' : 'ሰertificates'}
          </Text>
          <Text style={styles.message}>
            {language === 'en' 
              ? 'Please sign in to view your certificates'
              : 'ሰertificates ለመመልከት እባክዎ ግባ'}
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
        <TouchableOpacity onPress={() => router.back()}>
          <Text style={styles.backButton}>‹ {t('common.back')}</Text>
        </TouchableOpacity>
        <Text style={styles.title}>
          {language === 'en' ? 'Share Certificates' : 'ሻሬ ሰertificates'}
        </Text>
      </View>

      {/* Certificates List */}
      {isLoading ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#D4AF37" />
        </View>
      ) : certificates && certificates.length > 0 ? (
        <View style={styles.content}>
          <FlatList
            scrollEnabled={false}
            data={certificates}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <View style={styles.certificateCard}>
                <View style={styles.certificateHeader}>
                  <View>
                    <Text style={styles.certificateType}>
                      {item.certificateType === 'gold' ? '🏆 Gold' :
                       item.certificateType === 'silver' ? '🥈 Silver' :
                       '🥉 Bronze'}
                    </Text>
                    <Text style={styles.certificateId}>
                      {language === 'en' ? 'Certificate ID: ' : 'ሰertificate ID: '}
                      {item.certificateId?.substring(0, 12)}...
                    </Text>
                  </View>
                  <View style={styles.sharesBox}>
                    <Text style={styles.sharesLabel}>
                      {language === 'en' ? 'Shares' : 'ሻሬ'}
                    </Text>
                    <Text style={styles.sharesValue}>
                      {item.shareQuantity?.toLocaleString() || '0'}
                    </Text>
                  </View>
                </View>

                <View style={styles.certificateDetails}>
                  <View style={styles.detailRow}>
                    <Text style={styles.detailLabel}>
                      {language === 'en' ? 'Issued Date' : 'ሰርዞ ቀን'}
                    </Text>
                    <Text style={styles.detailValue}>
                      {new Date(item.issuedDate).toLocaleDateString()}
                    </Text>
                  </View>

                  <View style={styles.detailRow}>
                    <Text style={styles.detailLabel}>
                      {language === 'en' ? 'Value' : 'ዋጋ'}
                    </Text>
                    <Text style={styles.detailValue}>
                      ${item.certificateValue?.toFixed(2) || '0.00'}
                    </Text>
                  </View>

                  {item.expiryDate && (
                    <View style={styles.detailRow}>
                      <Text style={styles.detailLabel}>
                        {language === 'en' ? 'Expiry Date' : 'ጊዜ ያለፈ ቀን'}
                      </Text>
                      <Text style={styles.detailValue}>
                        {new Date(item.expiryDate).toLocaleDateString()}
                      </Text>
                    </View>
                  )}
                </View>

                <View style={styles.actionButtons}>
                  <TouchableOpacity 
                    style={[styles.actionButton, styles.primaryButton]}
                    onPress={() => router.push(`/certificate-detail/${item.id}`)}
                  >
                    <Text style={styles.actionButtonText}>
                      {language === 'en' ? 'View Details' : 'ዝርዝር ይመልከቱ'}
                    </Text>
                  </TouchableOpacity>

                  <TouchableOpacity 
                    style={[styles.actionButton, styles.secondaryButton]}
                    onPress={() => router.push(`/certificate-qr/${item.id}`)}
                  >
                    <Text style={styles.secondaryButtonText}>
                      {language === 'en' ? 'QR Code' : 'QR ኮድ'}
                    </Text>
                  </TouchableOpacity>
                </View>
              </View>
            )}
          />
        </View>
      ) : (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>
            {language === 'en' 
              ? 'No certificates yet. Complete your first share purchase to receive a certificate.'
              : 'ገና ምንም ሰertificates የለም። ሰertificate ለመቀበል የመጀመሪያ ሻሬ ግዙ ያጠናቅቁ።'}
          </Text>
          <TouchableOpacity 
            style={[styles.button, styles.primaryButton]}
            onPress={() => router.push('/investors')}
          >
            <Text style={styles.buttonText}>
              {language === 'en' ? 'Buy Shares' : 'ሻሬ ግዙ'}
            </Text>
          </TouchableOpacity>
        </View>
      )}

      {/* Info Section */}
      <View style={styles.infoSection}>
        <Text style={styles.infoTitle}>
          {language === 'en' ? 'About Certificates' : 'ሰertificates ስለ'}
        </Text>
        <Text style={styles.infoText}>
          {language === 'en'
            ? 'Share certificates represent your ownership stake in Amen Strong Business Group. Each certificate is uniquely identified and can be verified using the QR code. Certificates are issued in three tiers: Gold, Silver, and Bronze, based on your investment level.'
            : 'ሻሬ ሰertificates በአሜን ጠንካራ ሥራ ቡድን ውስጥ ባለቤትነት ይወክላሉ። እያንዳንዱ ሰertificate በልዩ መንገድ ተለይቶ QR ኮድ በመጠቀም ሊረጋገጥ ይችላል።'}
        </Text>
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
  loadingContainer: {
    paddingVertical: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    padding: 16,
    paddingBottom: 40,
  },
  certificateCard: {
    backgroundColor: '#1a1f3a',
    borderRadius: 8,
    marginBottom: 16,
    borderWidth: 2,
    borderColor: '#D4AF37',
    overflow: 'hidden',
  },
  certificateHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#2a2f4a',
  },
  certificateType: {
    fontSize: 16,
    fontWeight: '600',
    color: '#D4AF37',
    marginBottom: 4,
  },
  certificateId: {
    fontSize: 12,
    color: '#b0b0b0',
  },
  sharesBox: {
    backgroundColor: '#0a0e27',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 6,
    borderLeftWidth: 3,
    borderLeftColor: '#D4AF37',
  },
  sharesLabel: {
    fontSize: 11,
    color: '#b0b0b0',
  },
  sharesValue: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#D4AF37',
  },
  certificateDetails: {
    padding: 16,
    gap: 10,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  detailLabel: {
    fontSize: 12,
    color: '#b0b0b0',
  },
  detailValue: {
    fontSize: 12,
    fontWeight: '600',
    color: '#ffffff',
  },
  actionButtons: {
    flexDirection: 'row',
    gap: 10,
    padding: 16,
    borderTopWidth: 1,
    borderTopColor: '#2a2f4a',
  },
  actionButton: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 6,
    alignItems: 'center',
  },
  secondaryButton: {
    backgroundColor: 'transparent',
    borderWidth: 2,
    borderColor: '#D4AF37',
  },
  actionButtonText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#0a0e27',
  },
  secondaryButtonText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#D4AF37',
  },
  emptyContainer: {
    padding: 20,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 300,
  },
  emptyText: {
    fontSize: 14,
    color: '#b0b0b0',
    textAlign: 'center',
    marginBottom: 20,
  },
  infoSection: {
    padding: 16,
    backgroundColor: '#1a1f3a',
    borderTopWidth: 1,
    borderTopColor: '#2a2f4a',
  },
  infoTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#D4AF37',
    marginBottom: 8,
  },
  infoText: {
    fontSize: 12,
    color: '#b0b0b0',
    lineHeight: 18,
  },
});
