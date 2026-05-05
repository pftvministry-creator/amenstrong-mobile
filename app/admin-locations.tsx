import { StyleSheet, View, Text, ScrollView, TouchableOpacity, TextInput, ActivityIndicator, Alert, FlatList } from 'react-native';
import { useLanguage } from '@/contexts/LanguageContext';
import { useAuth } from '@/contexts/AuthContext';
import { trpc } from '@/lib/trpc';
import { router } from 'expo-router';
import { useState } from 'react';

export default function AdminLocationsScreen() {
  const { t, language } = useLanguage();
  const { user, isAuthenticated } = useAuth();
  const [showAddForm, setShowAddForm] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    address: '',
    phone: '',
    email: '',
    latitude: '',
    longitude: '',
  });

  const { data: centers, isLoading } = trpc.locations.getServiceCenters.useQuery();
  const addLocationMutation = trpc.locations.addServiceCenter.useMutation();

  if (!isAuthenticated || user?.role !== 'admin') {
    return (
      <View style={styles.container}>
        <View style={styles.centerContent}>
          <Text style={styles.title}>
            {language === 'en' ? 'Access Denied' : 'ተደርሶ አልተሳካም'}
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

  const handleAddLocation = async () => {
    if (!formData.name || !formData.address) {
      Alert.alert(
        language === 'en' ? 'Missing Information' : 'ጠፋ መረጃ',
        language === 'en' 
          ? 'Please fill required fields'
          : 'እባክዎ ያስፈልጋሉ መስኮች ይሙሉ'
      );
      return;
    }

    try {
      await addLocationMutation.mutateAsync({
        name: formData.name,
        address: formData.address,
        phone: formData.phone || undefined,
        email: formData.email || undefined,
        latitude: formData.latitude ? parseFloat(formData.latitude) : undefined,
        longitude: formData.longitude ? parseFloat(formData.longitude) : undefined,
      });

      Alert.alert(
        language === 'en' ? 'Success' : 'ስኬት',
        language === 'en' 
          ? 'Service center added successfully'
          : 'አገልግሎት ማዕከል በተሳካ ሁኔታ ታክሏል'
      );
      setFormData({ name: '', address: '', phone: '', email: '', latitude: '', longitude: '' });
      setShowAddForm(false);
    } catch (error: any) {
      Alert.alert(
        language === 'en' ? 'Error' : 'ስህተት',
        error.message || (language === 'en' ? 'Failed to add service center' : 'አገልግሎት ማዕከል ማከል ወደቅ')
      );
    }
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Text style={styles.backButton}>‹ {t('common.back')}</Text>
        </TouchableOpacity>
        <Text style={styles.title}>{t('admin.servicecenters')}</Text>
      </View>

      {/* Content */}
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Add Form */}
        {showAddForm ? (
          <View style={styles.formContainer}>
            <Text style={styles.formTitle}>
              {language === 'en' ? 'Add Service Center' : 'አገልግሎት ማዕከል ጨምር'}
            </Text>

            <View style={styles.formGroup}>
              <Text style={styles.label}>
                {language === 'en' ? 'Center Name' : 'ማዕከል ስም'} *
              </Text>
              <TextInput
                style={styles.input}
                placeholder={language === 'en' ? 'Enter name...' : 'ስም ያስገቡ...'}
                placeholderTextColor="#666"
                value={formData.name}
                onChangeText={(text) => setFormData({ ...formData, name: text })}
              />
            </View>

            <View style={styles.formGroup}>
              <Text style={styles.label}>
                {language === 'en' ? 'Address' : 'አድራሻ'} *
              </Text>
              <TextInput
                style={styles.input}
                placeholder={language === 'en' ? 'Enter address...' : 'አድራሻ ያስገቡ...'}
                placeholderTextColor="#666"
                value={formData.address}
                onChangeText={(text) => setFormData({ ...formData, address: text })}
              />
            </View>

            <View style={styles.formGroup}>
              <Text style={styles.label}>
                {language === 'en' ? 'Phone' : 'ስልክ'}
              </Text>
              <TextInput
                style={styles.input}
                placeholder="+251 9XX XXX XXX"
                placeholderTextColor="#666"
                value={formData.phone}
                onChangeText={(text) => setFormData({ ...formData, phone: text })}
              />
            </View>

            <View style={styles.formGroup}>
              <Text style={styles.label}>
                {language === 'en' ? 'Email' : 'ኢሜይል'}
              </Text>
              <TextInput
                style={styles.input}
                placeholder="center@example.com"
                placeholderTextColor="#666"
                keyboardType="email-address"
                value={formData.email}
                onChangeText={(text) => setFormData({ ...formData, email: text })}
              />
            </View>

            <View style={styles.coordinatesRow}>
              <View style={[styles.formGroup, { flex: 1 }]}>
                <Text style={styles.label}>
                  {language === 'en' ? 'Latitude' : 'ሰሜን'}
                </Text>
                <TextInput
                  style={styles.input}
                  placeholder="9.0320"
                  placeholderTextColor="#666"
                  keyboardType="decimal-pad"
                  value={formData.latitude}
                  onChangeText={(text) => setFormData({ ...formData, latitude: text })}
                />
              </View>

              <View style={[styles.formGroup, { flex: 1, marginLeft: 8 }]}>
                <Text style={styles.label}>
                  {language === 'en' ? 'Longitude' : 'ምስራቅ'}
                </Text>
                <TextInput
                  style={styles.input}
                  placeholder="38.7469"
                  placeholderTextColor="#666"
                  keyboardType="decimal-pad"
                  value={formData.longitude}
                  onChangeText={(text) => setFormData({ ...formData, longitude: text })}
                />
              </View>
            </View>

            <View style={styles.actionButtons}>
              <TouchableOpacity 
                style={[styles.button, styles.primaryButton]}
                onPress={handleAddLocation}
                disabled={addLocationMutation.isPending}
              >
                {addLocationMutation.isPending ? (
                  <ActivityIndicator color="#0a0e27" />
                ) : (
                  <Text style={styles.buttonText}>
                    {language === 'en' ? 'Add Center' : 'ማዕከል ጨምር'}
                  </Text>
                )}
              </TouchableOpacity>

              <TouchableOpacity 
                style={[styles.button, styles.secondaryButton]}
                onPress={() => {
                  setShowAddForm(false);
                  setFormData({ name: '', address: '', phone: '', email: '', latitude: '', longitude: '' });
                }}
              >
                <Text style={styles.secondaryButtonText}>{t('common.cancel')}</Text>
              </TouchableOpacity>
            </View>
          </View>
        ) : (
          <TouchableOpacity 
            style={[styles.button, styles.primaryButton, styles.addButton]}
            onPress={() => setShowAddForm(true)}
          >
            <Text style={styles.buttonText}>
              {language === 'en' ? '+ Add Service Center' : '+ አገልግሎት ማዕከል ጨምር'}
            </Text>
          </TouchableOpacity>
        )}

        {/* Centers List */}
        {isLoading ? (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color="#D4AF37" />
          </View>
        ) : centers && centers.length > 0 ? (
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

                {item.phone && (
                  <View style={styles.centerDetail}>
                    <Text style={styles.detailLabel}>
                      {language === 'en' ? 'Phone: ' : 'ስልክ: '}
                    </Text>
                    <Text style={styles.detailValue}>{item.phone}</Text>
                  </View>
                )}

                {item.email && (
                  <View style={styles.centerDetail}>
                    <Text style={styles.detailLabel}>
                      {language === 'en' ? 'Email: ' : 'ኢሜይል: '}
                    </Text>
                    <Text style={styles.detailValue}>{item.email}</Text>
                  </View>
                )}
              </View>
            )}
          />
        ) : (
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>
              {language === 'en' 
                ? 'No service centers yet'
                : 'ገና ምንም አገልግሎት ማዕከላት የለም'}
            </Text>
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
  content: {
    flex: 1,
    padding: 16,
  },
  formContainer: {
    backgroundColor: '#1a1f3a',
    padding: 16,
    borderRadius: 8,
    marginBottom: 20,
    borderLeftWidth: 4,
    borderLeftColor: '#D4AF37',
  },
  formTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#D4AF37',
    marginBottom: 16,
  },
  formGroup: {
    marginBottom: 16,
  },
  coordinatesRow: {
    flexDirection: 'row',
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#D4AF37',
    marginBottom: 8,
  },
  input: {
    backgroundColor: '#0a0e27',
    borderWidth: 1,
    borderColor: '#2a2f4a',
    borderRadius: 8,
    padding: 12,
    color: '#ffffff',
    fontSize: 14,
  },
  actionButtons: {
    flexDirection: 'row',
    gap: 10,
  },
  button: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  addButton: {
    marginBottom: 20,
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
    fontSize: 14,
    fontWeight: '600',
    color: '#0a0e27',
  },
  secondaryButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#D4AF37',
  },
  loadingContainer: {
    paddingVertical: 40,
    justifyContent: 'center',
    alignItems: 'center',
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
  centerDetail: {
    flexDirection: 'row',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#2a2f4a',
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
  emptyContainer: {
    paddingVertical: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 16,
    color: '#b0b0b0',
  },
});
