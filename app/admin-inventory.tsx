import { StyleSheet, View, Text, ScrollView, TouchableOpacity, TextInput, ActivityIndicator, Alert, FlatList } from 'react-native';
import { useLanguage } from '@/contexts/LanguageContext';
import { useAuth } from '@/contexts/AuthContext';
import { trpc } from '@/lib/trpc';
import { router } from 'expo-router';
import { useState } from 'react';

export default function AdminInventoryScreen() {
  const { t, language } = useLanguage();
  const { user, isAuthenticated } = useAuth();
  const [showAddForm, setShowAddForm] = useState(false);
  const [newShares, setNewShares] = useState('');
  const [pricePerShare, setPricePerShare] = useState('');

  const { data: stats, isLoading } = trpc.locations.getShareStats.useQuery();
  const updateInventoryMutation = trpc.locations.updateShareInventory.useMutation();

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

  const handleAddShares = async () => {
    if (!newShares || !pricePerShare) {
      Alert.alert(
        language === 'en' ? 'Missing Information' : 'ጠፋ መረጃ',
        language === 'en' 
          ? 'Please fill all fields'
          : 'እባክዎ ሁሉንም መስኮች ይሙሉ'
      );
      return;
    }

    try {
      await updateInventoryMutation.mutateAsync({
        sharesToAdd: parseInt(newShares),
        pricePerShare: parseFloat(pricePerShare),
      });

      Alert.alert(
        language === 'en' ? 'Success' : 'ስኬት',
        language === 'en' 
          ? 'Inventory updated successfully'
          : 'ዝርዝር በተሳካ ሁኔታ ተሻሽሏል'
      );
      setNewShares('');
      setPricePerShare('');
      setShowAddForm(false);
    } catch (error: any) {
      Alert.alert(
        language === 'en' ? 'Error' : 'ስህተት',
        error.message || (language === 'en' ? 'Failed to update inventory' : 'ዝርዝር ማሻሻል ወደቅ')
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
        <Text style={styles.title}>{t('admin.shareInventory')}</Text>
      </View>

      {/* Content */}
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Statistics */}
        {isLoading ? (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color="#D4AF37" />
          </View>
        ) : stats ? (
          <View style={styles.statsContainer}>
            <View style={styles.statCard}>
              <Text style={styles.statLabel}>
                {language === 'en' ? 'Total Shares' : 'ጠቅላላ ሻሬ'}
              </Text>
              <Text style={styles.statValue}>
                {stats.totalShares?.toLocaleString() || '0'}
              </Text>
            </View>

            <View style={styles.statCard}>
              <Text style={styles.statLabel}>
                {language === 'en' ? 'Sold' : 'ተሸጡ'}
              </Text>
              <Text style={styles.statValue}>
                {stats.sharesSold?.toLocaleString() || '0'}
              </Text>
            </View>

            <View style={styles.statCard}>
              <Text style={styles.statLabel}>
                {language === 'en' ? 'Available' : 'ይገኛሉ'}
              </Text>
              <Text style={styles.statValue}>
                {stats.sharesAvailable?.toLocaleString() || '0'}
              </Text>
            </View>

            <View style={styles.statCard}>
              <Text style={styles.statLabel}>
                {language === 'en' ? 'Price/Share' : 'ሻሬ ዋጋ'}
              </Text>
              <Text style={styles.statValue}>
                ${stats.pricePerShare?.toFixed(2) || '0.00'}
              </Text>
            </View>
          </View>
        ) : null}

        {/* Add Shares Form */}
        {showAddForm ? (
          <View style={styles.formContainer}>
            <Text style={styles.formTitle}>
              {language === 'en' ? 'Add Shares' : 'ሻሬ ጨምር'}
            </Text>

            <View style={styles.formGroup}>
              <Text style={styles.label}>
                {language === 'en' ? 'Number of Shares' : 'ሻሬ ቁጥር'} *
              </Text>
              <TextInput
                style={styles.input}
                placeholder="1000"
                placeholderTextColor="#666"
                keyboardType="number-pad"
                value={newShares}
                onChangeText={setNewShares}
              />
            </View>

            <View style={styles.formGroup}>
              <Text style={styles.label}>
                {language === 'en' ? 'Price Per Share (USD)' : 'ሻሬ ዋጋ (USD)'} *
              </Text>
              <View style={styles.inputContainer}>
                <Text style={styles.currencySymbol}>$</Text>
                <TextInput
                  style={styles.input}
                  placeholder="15.00"
                  placeholderTextColor="#666"
                  keyboardType="decimal-pad"
                  value={pricePerShare}
                  onChangeText={setPricePerShare}
                />
              </View>
            </View>

            <View style={styles.actionButtons}>
              <TouchableOpacity 
                style={[styles.button, styles.primaryButton]}
                onPress={handleAddShares}
                disabled={updateInventoryMutation.isPending}
              >
                {updateInventoryMutation.isPending ? (
                  <ActivityIndicator color="#0a0e27" />
                ) : (
                  <Text style={styles.buttonText}>
                    {language === 'en' ? 'Add Shares' : 'ሻሬ ጨምር'}
                  </Text>
                )}
              </TouchableOpacity>

              <TouchableOpacity 
                style={[styles.button, styles.secondaryButton]}
                onPress={() => {
                  setShowAddForm(false);
                  setNewShares('');
                  setPricePerShare('');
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
              {language === 'en' ? '+ Add Shares' : '+ ሻሬ ጨምር'}
            </Text>
          </TouchableOpacity>
        )}

        {/* Info */}
        <View style={styles.infoCard}>
          <Text style={styles.infoTitle}>
            {language === 'en' ? 'Inventory Management' : 'ዝርዝር ማስተዳደር'}
          </Text>
          <Text style={styles.infoText}>
            {language === 'en'
              ? '• Add new shares to the inventory\n• Update the price per share\n• Track available and sold shares\n• Monitor total revenue'
              : '• ዝርዝር ውስጥ አዲስ ሻሬ ጨምር\n• ሻሬ ዋጋ ማሻሻል\n• ይገኛሉ እና ሻሬ ሸጡ ይከታተሉ\n• ጠቅላላ ገቢ ይከታተሉ'}
          </Text>
        </View>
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
  loadingContainer: {
    paddingVertical: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  statsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    marginBottom: 20,
  },
  statCard: {
    flex: 1,
    minWidth: '48%',
    backgroundColor: '#1a1f3a',
    padding: 16,
    borderRadius: 8,
    borderLeftWidth: 4,
    borderLeftColor: '#D4AF37',
  },
  statLabel: {
    fontSize: 12,
    color: '#b0b0b0',
    marginBottom: 8,
  },
  statValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#D4AF37',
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
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#0a0e27',
    borderWidth: 1,
    borderColor: '#2a2f4a',
    borderRadius: 8,
  },
  currencySymbol: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#D4AF37',
    paddingLeft: 12,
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
  infoCard: {
    backgroundColor: '#1a1f3a',
    padding: 12,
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
