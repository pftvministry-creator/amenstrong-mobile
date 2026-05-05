import { StyleSheet, View, Text, ScrollView, TouchableOpacity, Image } from 'react-native';
import { useLanguage } from '@/contexts/LanguageContext';
import { router } from 'expo-router';

export default function ProjectScreen() {
  const { t, language } = useLanguage();

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Text style={styles.backButton}>‹ {t('common.back')}</Text>
        </TouchableOpacity>
        <Text style={styles.title}>{t('nav.project')}</Text>
      </View>

      {/* Hero Section */}
      <View style={styles.heroSection}>
        <View style={styles.heroContent}>
          <Text style={styles.heroTitle}>
            {language === 'en' 
              ? 'Jomo Riverfront Smart City'
              : 'ጆሞ ሪቨርፍሮንት ስማርት ሲቲ'}
          </Text>
          <Text style={styles.heroSubtitle}>
            {language === 'en'
              ? 'Revolutionary Urban Development'
              : 'አብዮታዊ ከተማ ልማት'}
          </Text>
        </View>
      </View>

      {/* Project Overview */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>
          {language === 'en' ? 'Project Overview' : 'ፕሮጀክት ጠቅላላ እይታ'}
        </Text>
        <Text style={styles.sectionText}>
          {language === 'en'
            ? 'Jomo Riverfront Smart City is a groundbreaking development project that combines cutting-edge technology with sustainable urban planning. Located at the confluence of major transportation routes, this project will feature state-of-the-art AI security systems, green technology infrastructure, and innovative community spaces.'
            : 'ጆሞ ሪቨርፍሮንት ስማርት ሲቲ ዘመናዊ ቴክኖሎጂን ከዘላቂ ከተማ ታቅዶ ጋር የሚያጣምር ገና ታሪካዊ ልማት ፕሮጀክት ነው። በዋና ትራንስፖርት መንገዶች መገናኛ ላይ ይገኛል፣ ይህ ፕሮጀክት ዘመናዊ AI ደህንነት ስርዓቶች፣ ወደ ምድር ተስማሚ ቴክኖሎጂ መሠረተ ልማት እና ፈጠራ ማህበረሰብ ቦታዎችን ያካትታል።'}
        </Text>
      </View>

      {/* Key Features */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>
          {language === 'en' ? 'Key Features' : 'ዋና ባህሪያት'}
        </Text>
        
        <View style={styles.featureCard}>
          <Text style={styles.featureTitle}>
            {language === 'en' ? 'AI Security Systems' : 'AI ደህንነት ስርዓቶች'}
          </Text>
          <Text style={styles.featureText}>
            {language === 'en'
              ? 'Advanced artificial intelligence-powered surveillance and threat detection systems'
              : 'ዘመናዊ ሰው ሰራሽ ኢንተለጂንስ-ተጠናክሮ ተቆጣጣሪ እና ስጋት ለይቶ ማወቂያ ስርዓቶች'}
          </Text>
        </View>

        <View style={styles.featureCard}>
          <Text style={styles.featureTitle}>
            {language === 'en' ? 'Green Technology' : 'ወደ ምድር ተስማሚ ቴክኖሎጂ'}
          </Text>
          <Text style={styles.featureText}>
            {language === 'en'
              ? 'Sustainable energy solutions including solar panels, rainwater harvesting, and smart waste management'
              : 'ዘላቂ ኃይል መፍትሄዎች ፀሐይ ፓነሎች፣ ዝናብ ውሃ ሰብስብ እና ስማርት ቆሻሻ ማስተዳደርን ጨምሮ'}
          </Text>
        </View>

        <View style={styles.featureCard}>
          <Text style={styles.featureTitle}>
            {language === 'en' ? 'Smart Infrastructure' : 'ስማርት መሠረተ ልማት'}
          </Text>
          <Text style={styles.featureText}>
            {language === 'en'
              ? 'IoT-enabled systems for traffic management, utilities, and public services'
              : 'IoT-ነቅሮ ስርዓቶች ትራፊክ ማስተዳደር፣ መገልገያዎች እና ህዝብ አገልግሎቶች'}
          </Text>
        </View>

        <View style={styles.featureCard}>
          <Text style={styles.featureTitle}>
            {language === 'en' ? 'Community Spaces' : 'ማህበረሰብ ቦታዎች'}
          </Text>
          <Text style={styles.featureText}>
            {language === 'en'
              ? 'Modern recreational facilities, shopping centers, and cultural venues'
              : 'ዘመናዊ ዝግታ ሊሆን ይችላል፣ ሸቦች እና ባህላዊ ቦታዎች'}
          </Text>
        </View>
      </View>

      {/* Investment Opportunity */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>
          {language === 'en' ? 'Investment Opportunity' : 'የኢንቨስትመንት ዕድል'}
        </Text>
        <Text style={styles.sectionText}>
          {language === 'en'
            ? 'We are offering 3,333,833 shares in this groundbreaking project. By becoming a shareholder, you will participate in the growth and success of this transformative urban development initiative. Your investment will contribute to building the future of smart city technology.'
            : 'በዚህ ገና ታሪካዊ ፕሮጀክት ውስጥ 3,333,833 ሻሬ እናቀርባለን። ሻሬ ያዥ በመሆን በዚህ ለውጥ ከተማ ልማት ጀግና ትልቅነት እና ስኬት ውስጥ ይሳተፋሉ። ኢንቨስትመንትዎ ስማርት ሲቲ ቴክኖሎጂ ወደ ወደፊት ለመገንባት ይረዳል።'}
          </Text>
        </Text>

        <TouchableOpacity 
          style={[styles.button, styles.primaryButton]}
          onPress={() => router.push('/investors')}
        >
          <Text style={styles.buttonText}>
            {language === 'en' ? 'Invest Now' : 'አሁን ኢንቨስት ያድርጉ'}
          </Text>
        </TouchableOpacity>
      </View>

      {/* Timeline */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>
          {language === 'en' ? 'Project Timeline' : 'ፕሮጀክት ጊዜ ሰሌዳ'}
        </Text>

        <View style={styles.timelineItem}>
          <View style={styles.timelineDot} />
          <View style={styles.timelineContent}>
            <Text style={styles.timelineYear}>2024-2025</Text>
            <Text style={styles.timelineEvent}>
              {language === 'en' ? 'Phase 1: Land Acquisition & Planning' : 'ደረጃ 1: መሬት ግዛት እና ታቅዶ'}
            </Text>
          </View>
        </View>

        <View style={styles.timelineItem}>
          <View style={styles.timelineDot} />
          <View style={styles.timelineContent}>
            <Text style={styles.timelineYear}>2025-2026</Text>
            <Text style={styles.timelineEvent}>
              {language === 'en' ? 'Phase 2: Infrastructure Development' : 'ደረጃ 2: መሠረተ ልማት ልማት'}
            </Text>
          </View>
        </View>

        <View style={styles.timelineItem}>
          <View style={styles.timelineDot} />
          <View style={styles.timelineContent}>
            <Text style={styles.timelineYear}>2026-2027</Text>
            <Text style={styles.timelineEvent}>
              {language === 'en' ? 'Phase 3: Commercial Development' : 'ደረጃ 3: ንግድ ልማት'}
            </Text>
          </View>
        </View>

        <View style={styles.timelineItem}>
          <View style={styles.timelineDot} />
          <View style={styles.timelineContent}>
            <Text style={styles.timelineYear}>2027+</Text>
            <Text style={styles.timelineEvent}>
              {language === 'en' ? 'Phase 4: Full Operations' : 'ደረጃ 4: ሙሉ ስራ'}
            </Text>
          </View>
        </View>
      </View>

      {/* Contact */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>
          {language === 'en' ? 'Get More Information' : 'ተጨማሪ መረጃ ያግኙ'}
        </Text>
        
        <TouchableOpacity style={styles.contactButton}>
          <Text style={styles.contactButtonText}>
            {language === 'en' ? 'Email: amenstrongbusiness@gmail.com' : 'ኢሜይል: amenstrongbusiness@gmail.com'}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.contactButton}>
          <Text style={styles.contactButtonText}>
            {language === 'en' ? 'Phone: +251 921 497 540' : 'ስልክ: +251 921 497 540'}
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
  heroSection: {
    padding: 20,
    backgroundColor: '#1a1f3a',
    borderBottomWidth: 2,
    borderBottomColor: '#D4AF37',
  },
  heroContent: {
    alignItems: 'center',
  },
  heroTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#D4AF37',
    marginBottom: 8,
    textAlign: 'center',
  },
  heroSubtitle: {
    fontSize: 14,
    color: '#b0b0b0',
    textAlign: 'center',
  },
  section: {
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#1a1f3a',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#D4AF37',
    marginBottom: 12,
  },
  sectionText: {
    fontSize: 13,
    color: '#b0b0b0',
    lineHeight: 20,
    marginBottom: 12,
  },
  featureCard: {
    backgroundColor: '#1a1f3a',
    padding: 12,
    borderRadius: 8,
    marginBottom: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#D4AF37',
  },
  featureTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#D4AF37',
    marginBottom: 6,
  },
  featureText: {
    fontSize: 12,
    color: '#b0b0b0',
    lineHeight: 18,
  },
  button: {
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 12,
  },
  primaryButton: {
    backgroundColor: '#D4AF37',
  },
  buttonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#0a0e27',
  },
  timelineItem: {
    flexDirection: 'row',
    marginBottom: 20,
    paddingLeft: 12,
  },
  timelineDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#D4AF37',
    marginRight: 16,
    marginTop: 4,
  },
  timelineContent: {
    flex: 1,
  },
  timelineYear: {
    fontSize: 12,
    fontWeight: '600',
    color: '#D4AF37',
    marginBottom: 4,
  },
  timelineEvent: {
    fontSize: 13,
    color: '#b0b0b0',
  },
  contactButton: {
    backgroundColor: '#1a1f3a',
    padding: 12,
    borderRadius: 8,
    marginBottom: 10,
    borderLeftWidth: 3,
    borderLeftColor: '#D4AF37',
  },
  contactButtonText: {
    fontSize: 13,
    color: '#D4AF37',
  },
});
