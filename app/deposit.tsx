import { StyleSheet, View, Text, ScrollView, TouchableOpacity, TextInput, ActivityIndicator, Alert } from 'react-native';
import { useLanguage } from '@/contexts/LanguageContext';
import { useAuth } from '@/contexts/AuthContext';
import { trpc } from '@/lib/trpc';
import { router } from 'expo-router';
import { useState } from 'react';

export default function DepositScreen() {
  const { t, language } = useLanguage();
  const { isAuthenticated } = useAuth();
  const [amount, setAmount] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'bank' | 'mobile' | 'card'>('bank');
  const [selectedBank, setSelectedBank] = useState('');

  const depositMutation = trpc.wallet.deposit.useMutation();

  if (!isAuthenticated) {
    return (
      <View style={styles.container}>
        <View style={styles.centerContent}>
          <Text style={styles.title}>{t('wallet.deposit')}</Text>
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

  const handleDeposit = async () => {
    if (!amount || parseFloat(amount) <= 0) {
      Alert.alert(
        language === 'en' ? 'Invalid Amount' : 'ልክ ያልሆነ መጠን',
        language === 'en' 
          ? 'Please enter a valid deposit amount'
          : 'ትክክለኛ ተቀማጭ መጠን ያስገቡ'
      );
      return;
    }

    try {
      await depositMutation.mutateAsync({
        amount: parseFloat(amount),
        paymentMethod,
        bankName: selectedBank,
      });

      Alert.alert(
        language === 'en' ? 'Success' : 'ስኬት',
        language === 'en' 
          ? 'Deposit request submitted. You will receive confirmation details shortly.'
          : 'ተቀማጭ ጥያቄ ቀርቧል። በቅርቡ ማረጋገጫ ዝርዝር ይደርሳሉ።'
      );
      router.back();
    } catch (error: any) {
      Alert.alert(
        language === 'en' ? 'Error' : 'ስህተት',
        error.message || (language === 'en' ? 'Failed to process deposit' : 'ተቀማጭ ማስተላለፍ ወደቅ')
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
        <Text style={styles.title}>{t('wallet.deposit')}</Text>
      </View>

      {/* Form */}
      <View style={styles.form}>
        {/* Amount */}
        <View style={styles.formGroup}>
          <Text style={styles.label}>
            {language === 'en' ? 'Deposit Amount (USD)' : 'ተቀማጭ መጠን (USD)'} *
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

        {/* Payment Method */}
        <View style={styles.formGroup}>
          <Text style={styles.label}>
            {language === 'en' ? 'Payment Method' : 'ክፍያ ዘዴ'} *
          </Text>
          <View style={styles.methodContainer}>
            {(['bank', 'mobile', 'card'] as const).map((method) => (
              <TouchableOpacity
                key={method}
                style={[
                  styles.methodButton,
                  paymentMethod === method && styles.methodButtonActive,
                ]}
                onPress={() => setPaymentMethod(method)}
              >
                <Text style={[
                  styles.methodText,
                  paymentMethod === method && styles.methodTextActive,
                ]}>
                  {method === 'bank' ? (language === 'en' ? 'Bank Transfer' : 'ባንክ ዝውውል') :
                   method === 'mobile' ? (language === 'en' ? 'Mobile Money' : 'ሞባይል ገንዘብ') :
                   (language === 'en' ? 'Card' : 'ካርድ')}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Bank Selection (if bank transfer) */}
        {paymentMethod === 'bank' && (
          <View style={styles.formGroup}>
            <Text style={styles.label}>
              {language === 'en' ? 'Select Bank' : 'ባንክ ይምረጡ'} *
            </Text>
            <View style={styles.bankContainer}>
              {['Commercial Bank of Ethiopia', 'Dashen Bank', 'Abyssinia Bank', 'Awash Bank'].map((bank) => (
                <TouchableOpacity
                  key={bank}
                  style={[
                    styles.bankButton,
                    selectedBank === bank && styles.bankButtonActive,
                  ]}
                  onPress={() => setSelectedBank(bank)}
                >
                  <Text style={[
                    styles.bankText,
                    selectedBank === bank && styles.bankTextActive,
                  ]}>
                    {bank}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        )}

        {/* Instructions */}
        <View style={styles.instructionsCard}>
          <Text style={styles.instructionsTitle}>
            {language === 'en' ? 'Deposit Instructions' : 'ተቀማጭ መመሪያ'}
          </Text>
          <Text style={styles.instructionsText}>
            {paymentMethod === 'bank'
              ? (language === 'en'
                  ? '1. You will receive bank account details after submission\n2. Transfer the amount to the provided account\n3. Your wallet will be credited within 24 hours'
                  : '1. ከመስተላለፍ በኋላ ባንክ ሂሳብ ዝርዝር ይደርሳሉ\n2. ገንዘብ ወደ ሚሰጠው ሂሳብ ያስተላልፉ\n3. ዋሌትዎ በ24 ሰዓት ውስጥ ይሞላል')
              : paymentMethod === 'mobile'
              ? (language === 'en'
                  ? '1. You will receive mobile money instructions\n2. Follow the SMS instructions sent to your phone\n3. Your wallet will be credited immediately'
                  : '1. ሞባይል ገንዘብ መመሪያ ይደርሳሉ\n2. ወደ ስልክዎ የተላከውን SMS መመሪያ ይከተሉ\n3. ዋሌትዎ ወዲያውኑ ይሞላል')
              : (language === 'en'
                  ? '1. You will be redirected to payment gateway\n2. Enter your card details securely\n3. Your wallet will be credited immediately'
                  : '1. ወደ ክፍያ ጌትዌይ ይወሰዳሉ\n2. ካርድ ዝርዝር በደህንነት ያስገቡ\n3. ዋሌትዎ ወዲያውኑ ይሞላል')}
          </Text>
        </View>

        {/* Terms */}
        <View style={styles.termsCard}>
          <Text style={styles.termsText}>
            {language === 'en'
              ? '• Minimum deposit: $10\n• Maximum deposit: $100,000\n• Deposits are non-refundable\n• Processing fee may apply'
              : '• ዝቅተኛ ተቀማጭ: $10\n• ከፍተኛ ተቀማጭ: $100,000\n• ተቀማጭ ሊመለስ አይችልም\n• ክፍያ ክፍያ ሊተገበር ይችላል'}
          </Text>
        </View>

        {/* Submit Button */}
        <TouchableOpacity 
          style={[styles.button, styles.primaryButton]}
          onPress={handleDeposit}
          disabled={depositMutation.isPending}
        >
          {depositMutation.isPending ? (
            <ActivityIndicator color="#0a0e27" />
          ) : (
            <Text style={styles.buttonText}>
              {language === 'en' ? 'Continue' : 'ቀጥል'}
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
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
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
  },
  input: {
    flex: 1,
    padding: 12,
    color: '#ffffff',
    fontSize: 14,
  },
  methodContainer: {
    flexDirection: 'row',
    gap: 8,
  },
  methodButton: {
    flex: 1,
    paddingVertical: 10,
    paddingHorizontal: 8,
    borderWidth: 2,
    borderColor: '#2a2f4a',
    borderRadius: 8,
    alignItems: 'center',
  },
  methodButtonActive: {
    borderColor: '#D4AF37',
    backgroundColor: '#D4AF3722',
  },
  methodText: {
    fontSize: 12,
    color: '#b0b0b0',
  },
  methodTextActive: {
    color: '#D4AF37',
    fontWeight: '600',
  },
  bankContainer: {
    gap: 8,
  },
  bankButton: {
    paddingVertical: 12,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderColor: '#2a2f4a',
    borderRadius: 8,
  },
  bankButtonActive: {
    borderColor: '#D4AF37',
    backgroundColor: '#D4AF3722',
  },
  bankText: {
    fontSize: 13,
    color: '#b0b0b0',
  },
  bankTextActive: {
    color: '#D4AF37',
    fontWeight: '600',
  },
  instructionsCard: {
    backgroundColor: '#1a1f3a',
    padding: 12,
    borderRadius: 8,
    marginBottom: 12,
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
    lineHeight: 18,
  },
  termsCard: {
    backgroundColor: '#1a1f3a',
    padding: 12,
    borderRadius: 8,
    marginBottom: 20,
    borderTopWidth: 2,
    borderTopColor: '#D4AF37',
  },
  termsText: {
    fontSize: 12,
    color: '#b0b0b0',
    lineHeight: 20,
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
