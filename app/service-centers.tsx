import { StyleSheet, View, Text, ScrollView, TouchableOpacity, ActivityIndicator, FlatList, Linking } from 'react-native';
import { useLanguage } from '@/contexts/LanguageContext';
import { trpc } from '@/lib/trpc';
import { router } from 'expo-router';

export default function ServiceCentersScreen() {
  const { t, language } = useLanguage();

  // Fetch service centers
  const { data: centers, isLoading } = trpc.locations.getServiceCenters.useQuery();

  const handleCallPhone = (phone: string) => {
    Linking.openURL(`tel:${phone}`);
  };

  const handleSendEmail = (email: string) => {
    Linking.openURL(`mailto:${email}`);
  };

  const handleOpenMaps = (latitude: number, longitude: number, name: string) => {
    const url = `https://maps.google.com/?q=${latitude},${longitude}`;
    Linking.openURL(url);
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Text style={styles.backButton}>‹ {t('common.back')}</Text>
        </TouchableOpacity>
        <Text style={styles.title}>{t('admin.servicecenters')}</Text>
      </View>

      {/* Service Centers List */}
      {isLoading ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#D4AF37" />
        </View>
      ) : centers && centers.length > 0 ? (
        <View style={styles.content}>
          <FlatList
            scrollEnabled={false}
            data={centers}
            keyExtractor={(item) => item.id}
            renderItem={({ item, index }) => (
              <View style={styles.centerCard}>
                <View style={styles.centerHeader}>
                  <View style={styles.centerNumber}>
                    <Text style={styles.centerNumberText}>{index + 1}</Text>
                  </View>
                  <View style={styles.centerInfo}>
                    <Text style={styles.centerName}>{item.name}</Text>
                    <Text style={styles.centerAddress}>{item.address}</Text>
                  </View>
                </View>

                <View style={styles.centerDetails}>
                  {item.phone && (
                    <TouchableOpacity 
                      style={styles.detailRow}
                      onPress={() => handleCallPhone(item.phone)}
                    >
                      <Text style={styles.detailLabel}>
                        {language === 'en' ? 'Phone' : 'ስልክ'}
                      </Text>
                      <Text style={styles.detailValue}>{item.phone}</Text>
                    </TouchableOpacity>
                  )}

                  {item.email && (
                    <TouchableOpacity 
                      style={styles.detailRow}
                      onPress={() => handleSendEmail(item.email)}
                    >
                      <Text style={styles.detailLabel}>
                        {language === 'en' ? 'Email' : 'ኢሜይል'}
                      </Text>
                      <Text style={styles.detailValue}>{item.email}</Text>
                    </TouchableOpacity>
                  )}

                  {item.latitude && item.longitude && (
                    <TouchableOpacity 
                      style={styles.mapButton}
                      onPress={() => handleOpenMaps(item.latitude, item.longitude, item.name)}
                    >
                      <Text style={styles.mapButtonText}>
                        {language === 'en' ? 'Open in Maps' : 'ካርታ ውስጥ ይክፈቱ'}
                      </Text>
                    </TouchableOpacity>
                  )}
                </View>
              </View>
            )}
          />
        </View>
      ) : (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>
            {language === 'en' 
              ? 'No service centers available'
              : 'ምንም አገልግሎት ማዕከላት አይገኙም'}
          </Text>
        </View>
      )}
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
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 40,
  },
  content: {
    padding: 16,
    paddingBottom: 40,
  },
  centerCard: {
    backgroundColor: '#1a1f3a',
    borderRadius: 8,
    marginBottom: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#D4AF37',
    overflow: 'hidden',
  },
  centerHeader: {
    flexDirection: 'row',
    padding: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#2a2f4a',
  },
  centerNumber: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#D4AF37',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  centerNumberText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#0a0e27',
  },
  centerInfo: {
    flex: 1,
  },
  centerName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#D4AF37',
    marginBottom: 4,
  },
  centerAddress: {
    fontSize: 12,
    color: '#b0b0b0',
  },
  centerDetails: {
    padding: 12,
    gap: 10,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
  },
  detailLabel: {
    fontSize: 12,
    color: '#b0b0b0',
  },
  detailValue: {
    fontSize: 12,
    fontWeight: '600',
    color: '#D4AF37',
  },
  mapButton: {
    backgroundColor: '#D4AF37',
    paddingVertical: 10,
    borderRadius: 6,
    alignItems: 'center',
    marginTop: 4,
  },
  mapButtonText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#0a0e27',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 40,
  },
  emptyText: {
    fontSize: 16,
    color: '#b0b0b0',
  },
});
