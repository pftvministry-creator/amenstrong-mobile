import { StyleSheet, View, Text, ScrollView, TouchableOpacity, Linking } from 'react-native';
import { useLanguage } from '@/contexts/LanguageContext';
import { router } from 'expo-router';

export default function AboutScreen() {
  const { t, language } = useLanguage();

  const handleOpenWebsite = () => {
    Linking.openURL('https://amenstrong-8j73fs4k.manus.space');
  };

  const handleCallPhone = (phone: string) => {
    Linking.openURL(`tel:${phone}`);
  };

  const handleSendEmail = () => {
    Linking.openURL('mailto:amenstrongbusiness@gmail.com');
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Text style={styles.backButton}>‹ {t('common.back')}</Text>
        </TouchableOpacity>
        <Text style={styles.title}>{t('nav.about')}</Text>
      </View>

      {/* Company Info */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>
          {language === 'en' ? 'About Amen Strong' : 'ስለ አሜን ጠንካራ'}
        </Text>
        <Text style={styles.sectionText}>
          {language === 'en'
            ? 'Amen Strong Business Group is a leading investment company dedicated to developing transformative projects that drive economic growth and sustainable development. We are committed to creating opportunities for our investors while contributing to the development of smart city infrastructure.'
            : 'አሜን ጠንካራ ሥራ ቡድን ኢኮኖሚያዊ ዕድገት እና ዘላቂ ልማት የሚያነሳሱ ለውጥ ፕሮጀክቶች ለማዘጋጀት ተዘጋጅቷል። ኢንቨስተሮቻችንን ዕድል ለመፍጠር ስማርት ሲቲ መሠረተ ልማት ልማትን ለመደገፍ ተገቢ ነው።'}
        </Text>
      </View>

      {/* Mission & Vision */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>
          {language === 'en' ? 'Mission & Vision' : 'ተልዕኮ እና ራዕይ'}
        </Text>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>
            {language === 'en' ? 'Our Mission' : 'ተልዕኮ'}
          </Text>
          <Text style={styles.cardText}>
            {language === 'en'
              ? 'To deliver exceptional investment opportunities and develop world-class infrastructure projects that create lasting value for our stakeholders.'
              : 'ለአክሲዮን ባለሞያዎቻችን ዘላቂ ዋጋ ለመፍጠር ዓለም ደረጃ መሠረተ ልማት ፕሮጀክቶች ለማቅረብ።'}
          </Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>
            {language === 'en' ? 'Our Vision' : 'ራዕይ'}
          </Text>
          <Text style={styles.cardText}>
            {language === 'en'
              ? 'To be the leading investment company in smart city development, transforming urban landscapes with innovative technology and sustainable practices.'
              : 'በስማርት ሲቲ ልማት ውስጥ ቀደም ሲል የኢንቨስትመንት ኩባንያ ሆኖ ከተማ ገጽታ ፈጠራ ቴክኖሎጂ እና ዘላቂ ተግባር ሆኖ ለውጥ ማምጣት።'}
          </Text>
        </View>
      </View>

      {/* Core Values */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>
          {language === 'en' ? 'Core Values' : 'ዋና ዋጋዎች'}
        </Text>

        <View style={styles.valueCard}>
          <Text style={styles.valueName}>
            {language === 'en' ? 'Integrity' : 'ታማኝነት'}
          </Text>
          <Text style={styles.valueDesc}>
            {language === 'en'
              ? 'We conduct business with the highest ethical standards and transparency.'
              : 'ከፍተኛ ስነ-ምግባር ደረጃዎች እና ግልፀት ጋር ሥራ እንሰራለን።'}
          </Text>
        </View>

        <View style={styles.valueCard}>
          <Text style={styles.valueName}>
            {language === 'en' ? 'Innovation' : 'ፈጠራ'}
          </Text>
          <Text style={styles.valueDesc}>
            {language === 'en'
              ? 'We embrace cutting-edge technology and forward-thinking solutions.'
              : 'ዘመናዊ ቴክኖሎጂ እና ወደ ወደፊት ሆኖ የሚያስብ መፍትሄዎች ተቀብለናል።'}
          </Text>
        </View>

        <View style={styles.valueCard}>
          <Text style={styles.valueName}>
            {language === 'en' ? 'Sustainability' : 'ዘላቂነት'}
          </Text>
          <Text style={styles.valueDesc}>
            {language === 'en'
              ? 'We are committed to environmentally responsible development practices.'
              : 'ከአካባቢ ጋር ተስማሚ ልማት ተግባር ለመፍጠር ተገቢ ነው።'}
          </Text>
        </View>

        <View style={styles.valueCard}>
          <Text style={styles.valueName}>
            {language === 'en' ? 'Excellence' : 'ምርጥነት'}
          </Text>
          <Text style={styles.valueDesc}>
            {language === 'en'
              ? 'We strive for excellence in every aspect of our operations.'
              : 'በሥራ ሁሉ ገጽታ ምርጥነት ለመጠበቅ ጥረት እናደርጋለን።'}
          </Text>
        </View>
      </View>

      {/* Team */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>
          {language === 'en' ? 'Our Team' : 'ቡድናችን'}
        </Text>
        <Text style={styles.sectionText}>
          {language === 'en'
            ? 'Our experienced team comprises industry experts, engineers, and business professionals dedicated to delivering exceptional results.'
            : 'ተሞክሮ ያላቸው ቡድናችን ሕክምና ሙያተኞች፣ ኢንጂነሮች እና ሥራ ሙያተኞች ምርጥ ውጤት ለማቅረብ ተዘጋጅተዋል።'}
        </Text>
      </View>

      {/* Contact Information */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>
          {language === 'en' ? 'Contact Information' : 'ግንኙነት መረጃ'}
        </Text>

        <TouchableOpacity 
          style={styles.contactCard}
          onPress={handleSendEmail}
        >
          <Text style={styles.contactLabel}>
            {language === 'en' ? 'Email' : 'ኢሜይል'}
          </Text>
          <Text style={styles.contactValue}>amenstrongbusiness@gmail.com</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={styles.contactCard}
          onPress={() => handleCallPhone('+251921497540')}
        >
          <Text style={styles.contactLabel}>
            {language === 'en' ? 'Phone' : 'ስልክ'}
          </Text>
          <Text style={styles.contactValue}>+251 921 497 540</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={styles.contactCard}
          onPress={() => handleCallPhone('+251911551348')}
        >
          <Text style={styles.contactLabel}>
            {language === 'en' ? 'Phone' : 'ስልክ'}
          </Text>
          <Text style={styles.contactValue}>+251 911 551 348</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={styles.contactCard}
          onPress={handleOpenWebsite}
        >
          <Text style={styles.contactLabel}>
            {language === 'en' ? 'Website' : 'ድረ-ገጽ'}
          </Text>
          <Text style={styles.contactValue}>amenstrong-8j73fs4k.manus.space</Text>
        </TouchableOpacity>
      </View>

      {/* Social Links */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>
          {language === 'en' ? 'Connect With Us' : 'ከእኛ ጋር ተገናኙ'}
        </Text>

        <TouchableOpacity 
          style={styles.socialButton}
          onPress={() => Linking.openURL('https://t.me/amen1348')}
        >
          <Text style={styles.socialButtonText}>
            {language === 'en' ? 'Telegram: @amen1348' : 'ቴሌግራም: @amen1348'}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={styles.socialButton}
          onPress={handleOpenWebsite}
        >
          <Text style={styles.socialButtonText}>
            {language === 'en' ? 'Visit Our Website' : 'ድረ-ገጽ ይጎብኙ'}
          </Text>
        </TouchableOpacity>
      </View>

      {/* Legal */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>
          {language === 'en' ? 'Legal' : 'ሕጋዊ'}
        </Text>

        <TouchableOpacity 
          style={styles.legalLink}
          onPress={() => router.push('/terms')}
        >
          <Text style={styles.legalLinkText}>
            {language === 'en' ? 'Terms & Conditions' : 'ሁኔታ እና ሁኔታዎች'}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={styles.legalLink}
          onPress={() => router.push('/privacy')}
        >
          <Text style={styles.legalLinkText}>
            {language === 'en' ? 'Privacy Policy' : 'ግላዊነት ፖሊሲ'}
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
  },
  card: {
    backgroundColor: '#1a1f3a',
    padding: 12,
    borderRadius: 8,
    marginBottom: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#D4AF37',
  },
  cardTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#D4AF37',
    marginBottom: 8,
  },
  cardText: {
    fontSize: 12,
    color: '#b0b0b0',
    lineHeight: 18,
  },
  valueCard: {
    backgroundColor: '#1a1f3a',
    padding: 12,
    borderRadius: 8,
    marginBottom: 10,
    borderTopWidth: 2,
    borderTopColor: '#D4AF37',
  },
  valueName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#D4AF37',
    marginBottom: 6,
  },
  valueDesc: {
    fontSize: 12,
    color: '#b0b0b0',
    lineHeight: 18,
  },
  contactCard: {
    backgroundColor: '#1a1f3a',
    padding: 12,
    borderRadius: 8,
    marginBottom: 10,
    borderLeftWidth: 3,
    borderLeftColor: '#D4AF37',
  },
  contactLabel: {
    fontSize: 12,
    color: '#b0b0b0',
    marginBottom: 4,
  },
  contactValue: {
    fontSize: 13,
    fontWeight: '600',
    color: '#D4AF37',
  },
  socialButton: {
    backgroundColor: '#D4AF37',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 10,
  },
  socialButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#0a0e27',
  },
  legalLink: {
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#2a2f4a',
  },
  legalLinkText: {
    fontSize: 14,
    color: '#D4AF37',
  },
});
