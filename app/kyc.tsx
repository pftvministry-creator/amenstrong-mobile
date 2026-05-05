import { StyleSheet, View, Text, ScrollView, TouchableOpacity, ActivityIndicator, TextInput, Alert } from 'react-native';
import { useLanguage } from '@/contexts/LanguageContext';
import { useAuth } from '@/contexts/AuthContext';
import { trpc } from '@/lib/trpc';
import { router } from 'expo-router';
import { useState } from 'react';
import * as ImagePicker from 'expo-image-picker';

export default function KYCScreen() {
  const { t, language } = useLanguage();
  const { isAuthenticated } = useAuth();
  const [formData, setFormData] = useState({
    city: '',
    subDistrict: '',
    woreda: '',
    kebele: '',
    streetAddress: '',
    postalCode: '',
  });
  const [selectedIdType, setSelectedIdType] = useState<'idCard' | 'passport' | 'driverLicense'>('idCard');
  const [idImage, setIdImage] = useState<string | null>(null);

  const submitKYCMutation = trpc.kyc.submitKYC.useMutation();

  if (!isAuthenticated) {
    return (
      <View style={styles.container}>
        <View style={styles.centerContent}>
          <Text style={styles.title}>{t('kyc.title')}</Text>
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

  const handlePickImage = async () => {
    try {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        aspect: [4, 3],
        quality: 1,
      });

      if (!result.canceled) {
        setIdImage(result.assets[0].uri);
      }
    } catch (error) {
      Alert.alert(language === 'en' ? 'Error' : 'ስህተት', 'Failed to pick image');
    }
  };

  const handleSubmit = async () => {
    if (!formData.city || !formData.streetAddress || !idImage) {
      Alert.alert(
        language === 'en' ? 'Missing Information' : 'ጠፋ መረጃ',
        language === 'en' 
          ? 'Please fill all required fields and upload ID document'
          : 'እባክዎ ሁሉንም የሚያስፈልጉ መስኮችን ይሙሉ እና ማንነት ሰነድ ስቀሉ'
      );
      return;
    }

    try {
      // In a real app, you would upload the image first and get a URL
      await submitKYCMutation.mutateAsync({
        city: formData.city,
        subDistrict: formData.subDistrict,
        woreda: formData.woreda,
        kebele: formData.kebele,
        streetAddress: formData.streetAddress,
        postalCode: formData.postalCode,
        idDocumentType: selectedIdType,
        idDocumentUrl: idImage, // In production, upload to S3 first
      });

      Alert.alert(
        language === 'en' ? 'Success' : 'ስኬት',
        language === 'en' 
          ? 'KYC information submitted successfully'
          : 'KYC መረጃ በተሳካ ሁኔታ ቀርቧል'
      );
      router.back();
    } catch (error) {
      Alert.alert(
        language === 'en' ? 'Error' : 'ስህተት',
        language === 'en' 
          ? 'Failed to submit KYC information'
          : 'KYC መረጃ ማስገባት ወደቅ'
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
        <Text style={styles.title}>{t('kyc.title')}</Text>
      </View>

      {/* Form */}
      <View style={styles.form}>
        {/* City */}
        <View style={styles.formGroup}>
          <Text style={styles.label}>
            {language === 'en' ? 'City' : 'ከተማ'} *
          </Text>
          <TextInput
            style={styles.input}
            placeholder={language === 'en' ? 'Enter city' : 'ከተማ ያስገቡ'}
            placeholderTextColor="#666"
            value={formData.city}
            onChangeText={(text) => setFormData({ ...formData, city: text })}
          />
        </View>

        {/* Sub-District */}
        <View style={styles.formGroup}>
          <Text style={styles.label}>
            {language === 'en' ? 'Sub-District' : 'ንኡስ ወረዳ'}
          </Text>
          <TextInput
            style={styles.input}
            placeholder={language === 'en' ? 'Enter sub-district' : 'ንኡስ ወረዳ ያስገቡ'}
            placeholderTextColor="#666"
            value={formData.subDistrict}
            onChangeText={(text) => setFormData({ ...formData, subDistrict: text })}
          />
        </View>

        {/* Woreda */}
        <View style={styles.formGroup}>
          <Text style={styles.label}>
            {language === 'en' ? 'Woreda' : 'ወረዳ'}
          </Text>
          <TextInput
            style={styles.input}
            placeholder={language === 'en' ? 'Enter woreda' : 'ወረዳ ያስገቡ'}
            placeholderTextColor="#666"
            value={formData.woreda}
            onChangeText={(text) => setFormData({ ...formData, woreda: text })}
          />
        </View>

        {/* Kebele */}
        <View style={styles.formGroup}>
          <Text style={styles.label}>
            {language === 'en' ? 'Kebele' : 'ቀበሌ'}
          </Text>
          <TextInput
            style={styles.input}
            placeholder={language === 'en' ? 'Enter kebele' : 'ቀበሌ ያስገቡ'}
            placeholderTextColor="#666"
            value={formData.kebele}
            onChangeText={(text) => setFormData({ ...formData, kebele: text })}
          />
        </View>

        {/* Street Address */}
        <View style={styles.formGroup}>
          <Text style={styles.label}>
            {language === 'en' ? 'Street Address' : 'መንገድ አድራሻ'} *
          </Text>
          <TextInput
            style={styles.input}
            placeholder={language === 'en' ? 'Enter street address' : 'መንገድ አድራሻ ያስገቡ'}
            placeholderTextColor="#666"
            value={formData.streetAddress}
            onChangeText={(text) => setFormData({ ...formData, streetAddress: text })}
          />
        </View>

        {/* Postal Code */}
        <View style={styles.formGroup}>
          <Text style={styles.label}>
            {language === 'en' ? 'Postal Code' : 'ፖስታ ኮድ'}
          </Text>
          <TextInput
            style={styles.input}
            placeholder={language === 'en' ? 'Enter postal code' : 'ፖስታ ኮድ ያስገቡ'}
            placeholderTextColor="#666"
            value={formData.postalCode}
            onChangeText={(text) => setFormData({ ...formData, postalCode: text })}
          />
        </View>

        {/* ID Document Type */}
        <View style={styles.formGroup}>
          <Text style={styles.label}>
            {language === 'en' ? 'ID Document Type' : 'ማንነት ሰነድ ዓይነት'} *
          </Text>
          <View style={styles.idTypeContainer}>
            {(['idCard', 'passport', 'driverLicense'] as const).map((type) => (
              <TouchableOpacity
                key={type}
                style={[
                  styles.idTypeButton,
                  selectedIdType === type && styles.idTypeButtonActive,
                ]}
                onPress={() => setSelectedIdType(type)}
              >
                <Text style={[
                  styles.idTypeText,
                  selectedIdType === type && styles.idTypeTextActive,
                ]}>
                  {type === 'idCard' ? 'ID Card' : type === 'passport' ? 'Passport' : 'Driver License'}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* ID Document Upload */}
        <View style={styles.formGroup}>
          <Text style={styles.label}>
            {language === 'en' ? 'Upload ID Document' : 'ማንነት ሰነድ ስቀሉ'} *
          </Text>
          <TouchableOpacity 
            style={styles.uploadButton}
            onPress={handlePickImage}
          >
            <Text style={styles.uploadButtonText}>
              {idImage 
                ? (language === 'en' ? 'Change Image' : 'ምስል ይቀይሩ')
                : (language === 'en' ? 'Select Image' : 'ምስል ይምረጡ')}
            </Text>
          </TouchableOpacity>
          {idImage && (
            <Text style={styles.uploadedText}>
              {language === 'en' ? 'Image selected' : 'ምስል ተመርጧል'}
            </Text>
          )}
        </View>

        {/* Submit Button */}
        <TouchableOpacity 
          style={[styles.button, styles.primaryButton]}
          onPress={handleSubmit}
          disabled={submitKYCMutation.isPending}
        >
          {submitKYCMutation.isPending ? (
            <ActivityIndicator color="#0a0e27" />
          ) : (
            <Text style={styles.buttonText}>{t('common.submit')}</Text>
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
  idTypeContainer: {
    flexDirection: 'row',
    gap: 8,
  },
  idTypeButton: {
    flex: 1,
    paddingVertical: 10,
    paddingHorizontal: 8,
    borderWidth: 2,
    borderColor: '#2a2f4a',
    borderRadius: 8,
    alignItems: 'center',
  },
  idTypeButtonActive: {
    borderColor: '#D4AF37',
    backgroundColor: '#D4AF3722',
  },
  idTypeText: {
    fontSize: 12,
    color: '#b0b0b0',
  },
  idTypeTextActive: {
    color: '#D4AF37',
    fontWeight: '600',
  },
  uploadButton: {
    backgroundColor: '#1a1f3a',
    borderWidth: 2,
    borderColor: '#D4AF37',
    borderRadius: 8,
    padding: 16,
    alignItems: 'center',
  },
  uploadButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#D4AF37',
  },
  uploadedText: {
    fontSize: 12,
    color: '#10b981',
    marginTop: 8,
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
});
