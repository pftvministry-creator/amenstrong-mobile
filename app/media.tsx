import { StyleSheet, View, Text, ScrollView, TouchableOpacity, ActivityIndicator, FlatList, Image, Dimensions } from 'react-native';
import { useLanguage } from '@/contexts/LanguageContext';
import { trpc } from '@/lib/trpc';
import { router } from 'expo-router';

const { width } = Dimensions.get('window');
const imageSize = (width - 48) / 2;

export default function MediaScreen() {
  const { t, language } = useLanguage();

  // Fetch designs
  const { data: designs, isLoading } = trpc.locations.getDesigns.useQuery();

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Text style={styles.backButton}>‹ {t('common.back')}</Text>
        </TouchableOpacity>
        <Text style={styles.title}>{t('nav.media')}</Text>
      </View>

      {/* Gallery Section */}
      <View style={styles.content}>
        <Text style={styles.sectionTitle}>
          {language === 'en' ? 'Project Gallery' : 'ፕሮጀክት ጋለሪ'}
        </Text>

        {isLoading ? (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color="#D4AF37" />
          </View>
        ) : designs && designs.length > 0 ? (
          <View style={styles.gallery}>
            {designs.map((design, index) => (
              <View key={design.id} style={styles.imageContainer}>
                <TouchableOpacity 
                  style={styles.imageWrapper}
                  onPress={() => router.push(`/design/${design.id}`)}
                >
                  {design.imageUrl ? (
                    <Image
                      source={{ uri: design.imageUrl }}
                      style={styles.image}
                      resizeMode="cover"
                    />
                  ) : (
                    <View style={styles.imagePlaceholder}>
                      <Text style={styles.placeholderText}>
                        {language === 'en' ? 'Image' : 'ምስል'}
                      </Text>
                    </View>
                  )}
                </TouchableOpacity>
                <Text style={styles.imageTitle} numberOfLines={2}>
                  {design.title}
                </Text>
              </View>
            ))}
          </View>
        ) : (
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>
              {language === 'en' 
                ? 'No designs available yet'
                : 'ገና ምንም ዲዛይን አይገኙም'}
            </Text>
          </View>
        )}
      </View>

      {/* Info Section */}
      <View style={styles.infoSection}>
        <Text style={styles.sectionTitle}>
          {language === 'en' ? 'About the Gallery' : 'ጋለሪ ስለ'}
        </Text>
        <Text style={styles.infoText}>
          {language === 'en'
            ? 'Browse through our collection of architectural designs and project renderings for the Jomo Riverfront Smart City. These designs showcase the innovative vision and modern aesthetics of our development project.'
            : 'ለጆሞ ሪቨርፍሮንት ስማርት ሲቲ የእኛ የሕንፃ ዲዛይን እና ፕሮጀክት ምስሎች ስብስብ ይጠቀሙ። እነዚህ ዲዛይኖች ፈጠራ ራዕይ እና ዘመናዊ ውበት ያሳያሉ።'}
        </Text>
      </View>

      {/* Share Section */}
      <View style={styles.shareSection}>
        <Text style={styles.sectionTitle}>
          {language === 'en' ? 'Share the Vision' : 'ራዕይ ማጋራት'}
        </Text>
        
        <TouchableOpacity style={styles.shareButton}>
          <Text style={styles.shareButtonText}>
            {language === 'en' ? 'Share Gallery' : 'ጋለሪ ማጋራት'}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.shareButton}>
          <Text style={styles.shareButtonText}>
            {language === 'en' ? 'Download Brochure' : 'ብሮሹር ያውርዱ'}
          </Text>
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
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#D4AF37',
    marginBottom: 16,
  },
  loadingContainer: {
    paddingVertical: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  gallery: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 12,
    marginBottom: 20,
  },
  imageContainer: {
    width: imageSize,
    marginBottom: 12,
  },
  imageWrapper: {
    width: '100%',
    height: imageSize,
    borderRadius: 8,
    overflow: 'hidden',
    borderWidth: 2,
    borderColor: '#D4AF37',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  imagePlaceholder: {
    width: '100%',
    height: '100%',
    backgroundColor: '#1a1f3a',
    justifyContent: 'center',
    alignItems: 'center',
  },
  placeholderText: {
    color: '#b0b0b0',
    fontSize: 14,
  },
  imageTitle: {
    fontSize: 12,
    color: '#b0b0b0',
    marginTop: 8,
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
  infoSection: {
    padding: 16,
    backgroundColor: '#1a1f3a',
    borderTopWidth: 1,
    borderTopColor: '#2a2f4a',
    borderBottomWidth: 1,
    borderBottomColor: '#2a2f4a',
  },
  infoText: {
    fontSize: 13,
    color: '#b0b0b0',
    lineHeight: 20,
  },
  shareSection: {
    padding: 16,
  },
  shareButton: {
    backgroundColor: '#D4AF37',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 10,
  },
  shareButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#0a0e27',
  },
});
