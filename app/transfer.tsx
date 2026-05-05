import { StyleSheet, View, Text, ScrollView, TouchableOpacity, TextInput, ActivityIndicator, Alert } from 'react-native';
import { useLanguage } from '@/contexts/LanguageContext';
import { useAuth } from '@/contexts/AuthContext';
import { trpc } from '@/lib/trpc';
import { router } from 'expo-router';
import { useState } from 'react';

export default function TransferScreen() {
  const { t, language } = useLanguage();
  const { isAuthenticated } = useAuth();
  const [recipientEmail, setRecipientEmail] = useState('');
  const [amount, setAmount] = useState('');
  const [description, setDescription] = useState('');

  const transferMutation = trpc.wallet.transfer.useMutation();

  if (!isAuthenticated) {
    return (
      <View style={styles.container}>
        <View style={styles.centerContent}>
          <Text style={styles.title}>{t('wallet.transfer')}</Text>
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

  const handleTransfer = async () => {
    if (!recipientEmail || !amount || parseFloat(amount) <= 0) {
      Alert.alert(
        language === 'en' ? 'Missing Information' : 'ጠፋ መረጃ',
        language === 'en' 
          ? 'Please fill all required fields'
          : 'እባክዎ ሁሉንም የሚያስፈልጉ መስኮች ይሙሉ'
      );
      return;
    }

    try {
      await transferMutation.mutateAsync({
        recipientEmail,
        amount: parseFloat(amount),
        description: description || undefined,
      });

      Alert.alert(
        language === 'en' ? 'Success' : 'ስኬት',
        language === 'en' 
          ? 'Transfer request submitted successfully'
          : 'ዝውውል ጥያቄ በተሳካ ሁኔታ ቀርቧል'
      );
      router.back();
    } catch (error: any) {
      Alert.alert(
        language === 'en' ? 'Error' : 'ስህተት',
        error.message || (language === 'en' ? 'Failed to process transfer' : 'ዝውውል ማስተላለፍ ወደቅ')
      );
    }
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Text style={styles.backButton}>‹ {t('common.back')}</Text>
        </TouchableOpacity>
        <Text style={styles.title}>{t('wallet.transfer')}</Text>
      </View>

      {/* Form */}
      <View style={styles.form}>
        {/* Recipient Email */}
        <View style={styles.formGroup}>
          <Text style={styles.label}>
            {language === 'en' ? 'Recipient Email' : 'ተቀባይ ኢሜይል'} *
          </Text>
          <TextInput
            style={styles.input}
            placeholder="recipient@example.com"
            placeholderTextColor="#666"
            keyboardType="email-address"
            autoCapitalize="none"
            value={recipientEmail}
            onChangeText={setRecipientEmail}
          />
        </View>

        {/* Amount */}
        <View style={styles.formGroup}>
          <Text style={styles.label}>
            {language === 'en' ? 'Amount (USD)' : 'መጠን (USD)'} *
          </Text>
          <View style={styles.inputContainer}>
            <Text style={styles.currencySymbol}>$</Text>
            <TextInput
              style={styles.input}
              placeholder="0.00"
              placeholderTextColor="#666"
              keyboardType="decimal-pad"
              value={amount}
              onChangeText={setAmount}
            />
          </View>
        </View>

        {/* Description */}
        <View style={styles.formGroup}>
          <Text style={styles.label}>
            {language === 'en' ? 'Description (Optional)' : 'ገለጻ (ምርጫ)'}
          </Text>
          <TextInput
            style={[styles.input, styles.textArea]}
            placeholder={language === 'en' ? 'Enter description...' : 'ገለጻ ያስገቡ...'}
            placeholderTextColor="#666"
            multiline
            numberOfLines={4}
            value={description}
            onChangeText={setDescription}
          />
        </View>

        {/* Info Card */}
        <View style={styles.infoCard}>
          <Text style={styles.infoTitle}>
            {language === 'en' ? 'Transfer Information' : 'ዝውውል መረጃ'}
          </Text>
          <Text style={styles.infoText}>
            {language === 'en'
              ? '• Transfers are processed within 24 hours\n• A transaction fee of 1% will be applied\n• The recipient must have an active account\n• You can track the transfer status in your history'
              : '• ዝውውሎች በ24 ሰዓት ውስጥ ይሰራሉ\n• 1% ግብይት ክፍያ ይተገበራል\n• ተቀባዩ ንቁ 账ቅ ሊኖረው ይገባል\n• በታሪክዎ ውስጥ ዝውውል ሁኔታ መከታተል ይችላሉ'}
          </Text>
        </View>

        {/* Fee Breakdown */}
        <View style={styles.feeCard}>
          <View style={styles.feeRow}>
            <Text style={styles.feeLabel}>
              {language === 'en' ? 'Amount' : 'መጠን'}
            </Text>
            <Text style={styles.feeValue}>
              ${amount || '0.00'}
            </Text>
          </View>
          <View style={styles.feeRow}>
            <Text style={styles.feeLabel}>
              {language === 'en' ? 'Fee (1%)' : 'ክፍያ (1%)'}
            </Text>
            <Text style={styles.feeValue}>
              ${amount ? (parseFloat(amount) * 0.01).toFixed(2) : '0.00'}
            </Text>
          </View>
          <View style={[styles.feeRow, styles.totalRow]}>
            <Text style={styles.totalLabel}>
              {language === 'en' ? 'Total' : 'ጠቅላላ'}
            </Text>
            <Text style={styles.totalValue}>
              ${amount ? (parseFloat(amount) * 1.01).toFixed(2) : '0.00'}
            </Text>
          </View>
        </View>

        {/* Submit Button */}
        <TouchableOpacity 
          style={[styles.button, styles.primaryButton]}
          onPress={handleTransfer}
          disabled={transferMutation.isPending}
        >
          {transferMutation.isPending ? (
            <ActivityIndicator color="#0a0e27" />
          ) : (
            <Text style={styles.buttonText}>
              {language === 'en' ? 'Send Transfer' : 'ዝውውል ላክ'}
            </Text>
          )}
        </TouchableOpacity>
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
  form: {
    padding: 16,
    paddingBottom: 40,
  },
  formGroup: {
    marginBottom: 20,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#D4AF37',
    marginBottom: 8,
  },
  input: {
    backgroundColor: '#1a1f3a',
    borderWidth: 1,
    borderColor: '#2a2f4a',
    borderRadius: 8,
    padding: 12,
    color: '#ffffff',
    fontSize: 14,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: '#1a1f3a',
    borderWidth: 1,
    borderColor: '#2a2f4a',
    borderRadius: 8,
  },
  currencySymbol: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#D4AF37',
    paddingLeft: 12,
    paddingTop: 12,
  },
  textArea: {
    paddingTop: 12,
    textAlignVertical: 'top',
  },
  infoCard: {
    backgroundColor: '#1a1f3a',
    padding: 12,
    borderRadius: 8,
    marginBottom: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#D4AF37',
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
  feeCard: {
    backgroundColor: '#1a1f3a',
    padding: 12,
    borderRadius: 8,
    marginBottom: 20,
    borderTopWidth: 2,
    borderTopColor: '#D4AF37',
  },
  feeRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#2a2f4a',
  },
  totalRow: {
    borderBottomWidth: 0,
  },
  feeLabel: {
    fontSize: 12,
    color: '#b0b0b0',
  },
  feeValue: {
    fontSize: 12,
    fontWeight: '600',
    color: '#ffffff',
  },
  totalLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#D4AF37',
  },
  totalValue: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#D4AF37',
  },
  button: {
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
  },
  primaryButton: {
    backgroundColor: '#D4AF37',
  },
  buttonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#0a0e27',
  },
});
