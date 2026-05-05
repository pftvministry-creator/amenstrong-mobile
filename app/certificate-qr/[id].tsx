import { StyleSheet, View, Text, ScrollView, TouchableOpacity, ActivityIndicator } from 'react-native';
import { useLanguage } from '@/contexts/LanguageContext';
import { useAuth } from '@/contexts/AuthContext';
import { useLocalSearchParams } from 'expo-router';
import { router } from 'expo-router';
import QRCode from 'react-native-qrcode-svg';

export default function CertificateQRScreen() {
  const { t, language } = useLanguage();
  const { isAuthenticated } = useAuth();
  const { id } = useLocalSearchParams<{ id: string }>();

  if (!isAuthenticated) {
    return (
      <View style={styles.container}>
        <View style={styles.centerContent}>
          <Text style={styles.title}>
            {language === 'en' ? 'Certificate QR Code' : 'ሰertificate QR ኮድ'}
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

  // Generate QR code data from certificate ID
  const qrData = `https://amenstrong-8j73fs4k.manus.space/verify-certificate/${id}`;

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Text style={styles.backButton}>‹ {t('common.back')}</Text>
        </TouchableOpacity>
        <Text style={styles.title}>
          {language === 'en' ? 'Certificate QR Code' : 'ሰertificate QR ኮድ'}
        </Text>
      </View>

      {/* QR Code Display */}
      <View style={styles.content}>
        <View style={styles.qrContainer}>
          <View style={styles.qrBox}>
            <QRCode
              value={qrData}
              size={250}
              color="#D4AF37"
              backgroundColor="#0a0e27"
              quietZone={10}
            />
          </View>
        </View>

        {/* Instructions */}
        <View style={styles.instructionsCard}>
          <Text style={styles.instructionsTitle}>
            {language === 'en' ? 'How to Use' : 'እንዴት ይጠቀማሉ'}
          </Text>
          <Text style={styles.instructionsText}>
            {language === 'en'
              ? '1. Share this QR code with others to verify your certificate\n2. Anyone can scan this code to view your certificate details\n3. The certificate is verified on our secure platform'
              : '1. ይህ QR ኮድ ሰertificate ለማረጋገጥ ሌሎችን ጋር ያጋሩ\n2. ማንም ይህ ኮድ ሰertificate ዝርዝር ለመመልከት ሊስክ ይችላል\n3. ሰertificate በአስተreliable ፕላትፎርም ላይ ተረጋግጧል'}
          </Text>
        </View>

        {/* Share Button */}
        <TouchableOpacity 
          style={[styles.button, styles.primaryButton]}
          onPress={() => {
            // In a real app, you would use Share API
            alert(language === 'en' 
              ? 'Share functionality coming soon' 
              : 'ማጋራት ተግባር በቅርቡ ይመጣል');
          }}
        >
          <Text style={styles.buttonText}>
            {language === 'en' ? 'Share QR Code' : 'QR ኮድ ማጋራት'}
          </Text>
        </TouchableOpacity>

        {/* Download Button */}
        <TouchableOpacity 
          style={[styles.button, styles.secondaryButton]}
          onPress={() => {
            alert(language === 'en' 
              ? 'Download functionality coming soon' 
              : 'Download ተግባር በቅርቡ ይመጣል');
          }}
        >
          <Text style={styles.secondaryButtonText}>
            {language === 'en' ? 'Download QR Code' : 'QR ኮድ ያውርዱ'}
          </Text>
        </TouchableOpacity>

        {/* Info */}
        <View style={styles.infoCard}>
          <Text style={styles.infoTitle}>
            {language === 'en' ? 'Certificate Information' : 'ሰertificate መረጃ'}
          </Text>
          <Text style={styles.infoText}>
            {language === 'en'
              ? 'This QR code uniquely identifies your share certificate. Keep it secure and do not share with unauthorized parties.'
              : 'ይህ QR ኮድ ሰertificate በልዩ መንገድ ይለያል። ደህንነቱ ይጠብቁ እና ያልተፈቀደ ወገን ጋር አይጋሩ።'}
          </Text>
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
    padding: 20,
    paddingBottom: 40,
  },
  qrContainer: {
    alignItems: 'center',
    marginBottom: 24,
  },
  qrBox: {
    padding: 20,
    backgroundColor: '#1a1f3a',
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#D4AF37',
  },
  instructionsCard: {
    backgroundColor: '#1a1f3a',
    padding: 16,
    borderRadius: 8,
    marginBottom: 16,
    borderLeftWidth: 4,
    borderLeftColor: '#D4AF37',
  },
  instructionsTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#D4AF37',
    marginBottom: 8,
  },
  instructionsText: {
    fontSize: 12,
    color: '#b0b0b0',
    lineHeight: 20,
  },
  button: {
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 10,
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
  infoCard: {
    backgroundColor: '#1a1f3a',
    padding: 16,
    borderRadius: 8,
    borderTopWidth: 2,
    borderTopColor: '#D4AF37',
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
