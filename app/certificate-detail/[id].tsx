import { StyleSheet, View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { useLanguage } from '@/contexts/LanguageContext';
import { useAuth } from '@/contexts/AuthContext';
import { useLocalSearchParams } from 'expo-router';
import { router } from 'expo-router';

export default function CertificateDetailScreen() {
  const { t, language } = useLanguage();
  const { isAuthenticated } = useAuth();
  const { id } = useLocalSearchParams<{ id: string }>();

  if (!isAuthenticated) {
    return (
      <View style={styles.container}>
        <View style={styles.centerContent}>
          <Text style={styles.title}>
            {language === 'en' ? 'Certificate Details' : 'ሰertificate ዝርዝር'}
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

  // Mock certificate data - in production, fetch from backend
  const certificate = {
    id: id,
    certificateId: `CERT-${id?.substring(0, 8).toUpperCase()}`,
    certificateType: 'gold',
    shareQuantity: 1000,
    certificateValue: 50000,
    issuedDate: new Date().toISOString(),
    expiryDate: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString(),
    investorName: 'John Doe',
    investorEmail: 'john@example.com',
    status: 'verified',
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Text style={styles.backButton}>‹ {t('common.back')}</Text>
        </TouchableOpacity>
        <Text style={styles.title}>
          {language === 'en' ? 'Certificate Details' : 'ሰertificate ዝርዝር'}
        </Text>
      </View>

      {/* Certificate Card */}
      <View style={styles.content}>
        <View style={styles.certificateCard}>
          {/* Certificate Header */}
          <View style={styles.certificateHeader}>
            <View>
              <Text style={styles.certificateTitle}>
                {certificate.certificateType === 'gold' ? '🏆 Gold Certificate' :
                 certificate.certificateType === 'silver' ? '🥈 Silver Certificate' :
                 '🥉 Bronze Certificate'}
              </Text>
              <Text style={styles.certificateNumber}>
                {certificate.certificateId}
              </Text>
            </View>
            <View style={[
              styles.statusBadge,
              certificate.status === 'verified' && styles.statusVerified
            ]}>
              <Text style={styles.statusText}>
                {certificate.status === 'verified' ? '✓ Verified' : 'Pending'}
              </Text>
            </View>
          </View>

          {/* Investor Information */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>
              {language === 'en' ? 'Investor Information' : 'ኢንቨስተር መረጃ'}
            </Text>
            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>
                {language === 'en' ? 'Name' : 'ስም'}
              </Text>
              <Text style={styles.infoValue}>{certificate.investorName}</Text>
            </View>
            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>
                {language === 'en' ? 'Email' : 'ኢሜይል'}
              </Text>
              <Text style={styles.infoValue}>{certificate.investorEmail}</Text>
            </View>
          </View>

          {/* Certificate Details */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>
              {language === 'en' ? 'Certificate Details' : 'ሰertificate ዝርዝር'}
            </Text>
            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>
                {language === 'en' ? 'Shares' : 'ሻሬ'}
              </Text>
              <Text style={styles.infoValue}>
                {certificate.shareQuantity?.toLocaleString() || '0'}
              </Text>
            </View>
            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>
                {language === 'en' ? 'Certificate Value' : 'ሰertificate ዋጋ'}
              </Text>
              <Text style={styles.infoValue}>
                ${certificate.certificateValue?.toFixed(2) || '0.00'}
              </Text>
            </View>
          </View>

          {/* Dates */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>
              {language === 'en' ? 'Validity' : 'ትክክለኛነት'}
            </Text>
            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>
                {language === 'en' ? 'Issued Date' : 'ሰርዞ ቀን'}
              </Text>
              <Text style={styles.infoValue}>
                {new Date(certificate.issuedDate).toLocaleDateString()}
              </Text>
            </View>
            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>
                {language === 'en' ? 'Expiry Date' : 'ጊዜ ያለፈ ቀን'}
              </Text>
              <Text style={styles.infoValue}>
                {new Date(certificate.expiryDate).toLocaleDateString()}
              </Text>
            </View>
          </View>

          {/* Terms */}
          <View style={styles.termsSection}>
            <Text style={styles.termsTitle}>
              {language === 'en' ? 'Terms & Conditions' : 'ሁኔታ እና ሁኔታዎች'}
            </Text>
            <Text style={styles.termsText}>
              {language === 'en'
                ? 'This certificate represents your ownership stake in Amen Strong Business Group. It is non-transferable and can only be verified through our official platform. Any fraudulent use of this certificate is subject to legal action.'
                : 'ይህ ሰertificate በአሜን ጠንካራ ሥራ ቡድን ውስጥ ባለቤትነት ይወክላል። ሊተላለፍ አይችልም እና በኛ ኦፊሴላዊ ፕላትፎርም ብቻ ሊረጋገጥ ይችላል።'}
            </Text>
          </View>
        </View>

        {/* Action Buttons */}
        <View style={styles.actionButtons}>
          <TouchableOpacity 
            style={[styles.button, styles.primaryButton]}
            onPress={() => router.push(`/certificate-qr/${id}`)}
          >
            <Text style={styles.buttonText}>
              {language === 'en' ? 'View QR Code' : 'QR ኮድ ይመልከቱ'}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={[styles.button, styles.secondaryButton]}
            onPress={() => {
              alert(language === 'en' 
                ? 'Download functionality coming soon' 
                : 'Download ተግባር በቅርቡ ይመጣል');
            }}
          >
            <Text style={styles.secondaryButtonText}>
              {language === 'en' ? 'Download PDF' : 'PDF ያውርዱ'}
            </Text>
          </TouchableOpacity>
        </View>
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
  content: {
    padding: 16,
    paddingBottom: 40,
  },
  certificateCard: {
    backgroundColor: '#1a1f3a',
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#D4AF37',
    overflow: 'hidden',
    marginBottom: 20,
  },
  certificateHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#2a2f4a',
  },
  certificateTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#D4AF37',
    marginBottom: 4,
  },
  certificateNumber: {
    fontSize: 12,
    color: '#b0b0b0',
  },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 4,
    backgroundColor: '#f59e0b',
  },
  statusVerified: {
    backgroundColor: '#10b981',
  },
  statusText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#ffffff',
  },
  section: {
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#2a2f4a',
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#D4AF37',
    marginBottom: 12,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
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
  termsSection: {
    padding: 16,
  },
  termsTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#D4AF37',
    marginBottom: 8,
  },
  termsText: {
    fontSize: 12,
    color: '#b0b0b0',
    lineHeight: 18,
  },
  actionButtons: {
    gap: 10,
  },
  button: {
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
});
