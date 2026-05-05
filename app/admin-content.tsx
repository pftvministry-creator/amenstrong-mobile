import { StyleSheet, View, Text, ScrollView, TouchableOpacity, TextInput, ActivityIndicator, Alert, FlatList } from 'react-native';
import { useLanguage } from '@/contexts/LanguageContext';
import { useAuth } from '@/contexts/AuthContext';
import { trpc } from '@/lib/trpc';
import { router } from 'expo-router';
import { useState } from 'react';

export default function AdminContentScreen() {
  const { t, language } = useLanguage();
  const { user, isAuthenticated } = useAuth();
  const [selectedPage, setSelectedPage] = useState<'home' | 'project' | 'investors' | 'about' | 'media'>('home');
  const [editMode, setEditMode] = useState(false);
  const [content, setContent] = useState('');

  const updateContentMutation = trpc.locations.updatePageContent.useMutation();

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

  const handleSave = async () => {
    try {
      await updateContentMutation.mutateAsync({
        page: selectedPage,
        content,
      });

      Alert.alert(
        language === 'en' ? 'Success' : 'ስኬት',
        language === 'en' 
          ? 'Content updated successfully'
          : 'ይዘት በተሳካ ሁኔታ ተሻሽሏል'
      );
      setEditMode(false);
    } catch (error: any) {
      Alert.alert(
        language === 'en' ? 'Error' : 'ስህተት',
        error.message || (language === 'en' ? 'Failed to update content' : 'ይዘት ማሻሻል ወደቅ')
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
        <Text style={styles.title}>{t('admin.contentEditor')}</Text>
      </View>

      {/* Page Tabs */}
      <ScrollView 
        horizontal 
        showsHorizontalScrollIndicator={false}
        style={styles.tabContainer}
      >
        {(['home', 'project', 'investors', 'about', 'media'] as const).map((page) => (
          <TouchableOpacity
            key={page}
            style={[
              styles.tab,
              selectedPage === page && styles.tabActive,
            ]}
            onPress={() => {
              setSelectedPage(page);
              setEditMode(false);
              setContent('');
            }}
          >
            <Text style={[
              styles.tabText,
              selectedPage === page && styles.tabTextActive,
            ]}>
              {page === 'home' ? 'Home' :
               page === 'project' ? 'Project' :
               page === 'investors' ? 'Investors' :
               page === 'about' ? 'About' :
               'Media'}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Content Editor */}
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {editMode ? (
          <View style={styles.editorContainer}>
            <Text style={styles.label}>
              {language === 'en' ? 'Page Content' : 'ገጽ ይዘት'}
            </Text>
            <TextInput
              style={[styles.input, styles.textArea]}
              placeholder={language === 'en' ? 'Enter page content...' : 'ገጽ ይዘት ያስገቡ...'}
              placeholderTextColor="#666"
              multiline
              numberOfLines={12}
              value={content}
              onChangeText={setContent}
            />

            <View style={styles.actionButtons}>
              <TouchableOpacity 
                style={[styles.button, styles.primaryButton]}
                onPress={handleSave}
                disabled={updateContentMutation.isPending}
              >
                {updateContentMutation.isPending ? (
                  <ActivityIndicator color="#0a0e27" />
                ) : (
                  <Text style={styles.buttonText}>{t('common.save')}</Text>
                )}
              </TouchableOpacity>

              <TouchableOpacity 
                style={[styles.button, styles.secondaryButton]}
                onPress={() => {
                  setEditMode(false);
                  setContent('');
                }}
              >
                <Text style={styles.secondaryButtonText}>{t('common.cancel')}</Text>
              </TouchableOpacity>
            </View>
          </View>
        ) : (
          <View style={styles.viewContainer}>
            <View style={styles.contentCard}>
              <Text style={styles.pageTitle}>
                {language === 'en' ? `${selectedPage} Page` : `${selectedPage} ገጽ`}
              </Text>
              <Text style={styles.contentText}>
                {language === 'en'
                  ? 'Click "Edit" to modify the content for this page.'
                  : 'ይዘት ለማስተካከል "ማስተካከል" ይጫኑ።'}
              </Text>
            </View>

            <TouchableOpacity 
              style={[styles.button, styles.primaryButton]}
              onPress={() => setEditMode(true)}
            >
              <Text style={styles.buttonText}>
                {language === 'en' ? 'Edit Content' : 'ይዘት ማስተካከል'}
              </Text>
            </TouchableOpacity>
          </View>
        )}

        {/* Info */}
        <View style={styles.infoCard}>
          <Text style={styles.infoTitle}>
            {language === 'en' ? 'Editing Tips' : 'ማስተካከል ምክር'}
          </Text>
          <Text style={styles.infoText}>
            {language === 'en'
              ? '• Use clear and concise language\n• Include relevant information\n• Proofread before saving\n• Changes will be live immediately'
              : '• ግልጽ እና አጭር ቋንቋ ይጠቀሙ\n• ተዛማጅ መረጃ ያካትቱ\n• ከመቀመጥ በፊት ይፈትሹ\n• ለውጦች ወዲያውኑ ይሆናሉ'}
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
  tabContainer: {
    backgroundColor: '#1a1f3a',
    borderBottomWidth: 1,
    borderBottomColor: '#2a2f4a',
  },
  tab: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 3,
    borderBottomColor: 'transparent',
  },
  tabActive: {
    borderBottomColor: '#D4AF37',
  },
  tabText: {
    fontSize: 12,
    color: '#b0b0b0',
    fontWeight: '500',
  },
  tabTextActive: {
    color: '#D4AF37',
    fontWeight: '600',
  },
  content: {
    flex: 1,
    padding: 16,
  },
  editorContainer: {
    marginBottom: 20,
  },
  viewContainer: {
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
  textArea: {
    paddingTop: 12,
    textAlignVertical: 'top',
    marginBottom: 16,
  },
  contentCard: {
    backgroundColor: '#1a1f3a',
    padding: 16,
    borderRadius: 8,
    marginBottom: 16,
    borderLeftWidth: 4,
    borderLeftColor: '#D4AF37',
  },
  pageTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#D4AF37',
    marginBottom: 8,
  },
  contentText: {
    fontSize: 13,
    color: '#b0b0b0',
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
