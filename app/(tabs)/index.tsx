import { StyleSheet, View, Text, ScrollView, TouchableOpacity, ActivityIndicator } from 'react-native';
import { useLanguage } from '@/contexts/LanguageContext';
import { useAuth } from '@/contexts/AuthContext';
import { trpc } from '@/lib/trpc';
import { router } from 'expo-router';

export default function HomeScreen() {
  const { t, language } = useLanguage();
  const { user, isAuthenticated } = useAuth();
  
  // Fetch share statistics
  const { data: stats, isLoading: statsLoading } = trpc.locations.getShareStats.useQuery();

  const handleBuyShares = () => {
    if (!isAuthenticated) {
      router.push('/auth');
      return;
    }
    router.push('/investors');
  };

  const handleLearnMore = () => {
    router.push('/project');
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header Section */}
      <View style={styles.header}>
        <Text style={styles.title}>{t('home.title')}</Text>
        <Text style={styles.subtitle}>{t('home.subtitle')}</Text>
        <Text style={styles.description}>{t('home.description')}</Text>
      </View>

      {/* Share Statistics Section */}
      {statsLoading ? (
        <View style={styles.statsContainer}>
          <ActivityIndicator size="large" color="#D4AF37" />
        </View>
      ) : stats ? (
        <View style={styles.statsContainer}>
          <View style={styles.statCard}>
            <Text style={styles.statLabel}>{t('home.sharesOffered')}</Text>
            <Text style={styles.statValue}>
              {stats.totalShares?.toLocaleString() || '3,333,833'}
            </Text>
          </View>

          <View style={styles.statCard}>
            <Text style={styles.statLabel}>{t('home.sharesSold')}</Text>
            <Text style={styles.statValue}>
              {stats.sharesSold?.toLocaleString() || '0'}
            </Text>
          </View>

          <View style={styles.statCard}>
            <Text style={styles.statLabel}>{t('home.sharesAvailable')}</Text>
            <Text style={styles.statValue}>
              {stats.sharesAvailable?.toLocaleString() || '3,333,833'}
            </Text>
          </View>

          <View style={styles.statCard}>
            <Text style={styles.statLabel}>{t('home.pricePerShare')}</Text>
            <Text style={styles.statValue}>
              {stats.pricePerShare ? `$${stats.pricePerShare.toFixed(2)}` : '$0.00'}
            </Text>
          </View>
        </View>
      ) : null}

      {/* Action Buttons */}
      <View style={styles.buttonContainer}>
        <TouchableOpacity 
          style={[styles.button, styles.primaryButton]}
          onPress={handleBuyShares}
        >
          <Text style={styles.buttonText}>{t('investor.buyShares')}</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={[styles.button, styles.secondaryButton]}
          onPress={handleLearnMore}
        >
          <Text style={styles.secondaryButtonText}>{t('nav.project')}</Text>
        </TouchableOpacity>
      </View>

      {/* Welcome Message */}
      {isAuthenticated && user && (
        <View style={styles.welcomeCard}>
          <Text style={styles.welcomeText}>
            {language === 'en' 
              ? `Welcome back, ${user.name || user.email}!`
              : `ደህና መጡ ${user.name || user.email}!`}
          </Text>
        </View>
      )}

      {/* Info Cards */}
      <View style={styles.infoCardsContainer}>
        <View style={styles.infoCard}>
          <Text style={styles.infoTitle}>
            {language === 'en' ? 'About the Project' : 'ስለ ፕሮጀክቱ'}
          </Text>
          <Text style={styles.infoText}>
            {language === 'en'
              ? 'Jomo Riverfront Smart City is a revolutionary development project featuring AI security, green technology, and sustainable urban planning.'
              : 'ጆሞ ሪቨርፍሮንት ስማርት ሲቲ ሰው ሰራሽ ኢንተለጂንስ ደህንነት፣ ወደ ምድር ተስማሚ ቴክኖሎጂ እና ዘላቂ ከተማ ታቅዶ ያቀርባል።'}
          </Text>
        </View>

        <View style={styles.infoCard}>
          <Text style={styles.infoTitle}>
            {language === 'en' ? 'Investment Opportunity' : 'የኢንቨስትመንት ዕድል'}
          </Text>
          <Text style={styles.infoText}>
            {language === 'en'
              ? 'Become a shareholder in this groundbreaking project and participate in the future of smart city development.'
              : 'በዚህ ገና ታሪካዊ ፕሮጀክት ውስጥ ሻሬ ያዥ ይሁኑ እና በስማርት ሲቲ ልማት ወደ ወደፊት ይሳተፉ።'}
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
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 18,
    color: '#ffffff',
    marginBottom: 8,
  },
  description: {
    fontSize: 14,
    color: '#b0b0b0',
  },
  statsContainer: {
    padding: 16,
    gap: 12,
  },
  statCard: {
    backgroundColor: '#1a1f3a',
    padding: 16,
    borderRadius: 8,
    borderLeftWidth: 4,
    borderLeftColor: '#D4AF37',
  },
  statLabel: {
    fontSize: 12,
    color: '#b0b0b0',
    marginBottom: 4,
  },
  statValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#D4AF37',
  },
  buttonContainer: {
    padding: 16,
    gap: 12,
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
  welcomeCard: {
    marginHorizontal: 16,
    marginVertical: 8,
    padding: 16,
    backgroundColor: '#1a1f3a',
    borderRadius: 8,
    borderLeftWidth: 4,
    borderLeftColor: '#D4AF37',
  },
  welcomeText: {
    fontSize: 14,
    color: '#ffffff',
  },
  infoCardsContainer: {
    padding: 16,
    gap: 12,
    paddingBottom: 40,
  },
  infoCard: {
    backgroundColor: '#1a1f3a',
    padding: 16,
    borderRadius: 8,
    borderTopWidth: 2,
    borderTopColor: '#D4AF37',
  },
  infoTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#D4AF37',
    marginBottom: 8,
  },
  infoText: {
    fontSize: 13,
    color: '#b0b0b0',
    lineHeight: 20,
  },
});
