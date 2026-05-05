import { StyleSheet, View, Text, ScrollView, TouchableOpacity, TextInput, ActivityIndicator, Alert } from 'react-native';
import { useLanguage } from '@/contexts/LanguageContext';
import { useAuth } from '@/contexts/AuthContext';
import { trpc } from '@/lib/trpc';
import { router } from 'expo-router';
import { useState } from 'react';

export default function AuthScreen() {
  const { t, language } = useLanguage();
  const { setUser } = useAuth();
  const [mode, setMode] = useState<'login' | 'signup'>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const loginMutation = trpc.auth.email.login.useMutation();
  const signupMutation = trpc.auth.email.signup.useMutation();

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert(
        language === 'en' ? 'Missing Fields' : 'ጠፋ መስኮች',
        language === 'en' 
          ? 'Please enter email and password'
          : 'እባክዎ ኢሜይል እና ይለፍ ቃል ያስገቡ'
      );
      return;
    }

    try {
      const result = await loginMutation.mutateAsync({ email, password });
      if (result.user) {
        setUser(result.user);
        router.replace('/');
      }
    } catch (error: any) {
      Alert.alert(
        language === 'en' ? 'Login Failed' : 'ግባ ወደቅ',
        error.message || (language === 'en' ? 'Invalid credentials' : 'ልክ ያልሆነ ምስክር ወረቀት')
      );
    }
  };

  const handleSignup = async () => {
    if (!email || !password || !name) {
      Alert.alert(
        language === 'en' ? 'Missing Fields' : 'ጠፋ መስኮች',
        language === 'en' 
          ? 'Please fill all fields'
          : 'እባክዎ ሁሉንም መስኮች ይሙሉ'
      );
      return;
    }

    if (password.length < 8) {
      Alert.alert(
        language === 'en' ? 'Weak Password' : 'ደካማ ይለፍ ቃል',
        language === 'en' 
          ? 'Password must be at least 8 characters'
          : 'ይለፍ ቃል ቢያንስ 8 ቁምፊዎች መሆን አለበት'
      );
      return;
    }

    try {
      const result = await signupMutation.mutateAsync({ 
        email, 
        password, 
        name 
      });
      if (result.user) {
        setUser(result.user);
        Alert.alert(
          language === 'en' ? 'Success' : 'ስኬት',
          language === 'en' 
            ? 'Account created successfully'
            : '账ቅ በተሳካ ሁኔታ ተፈጠረ'
        );
        router.replace('/');
      }
    } catch (error: any) {
      Alert.alert(
        language === 'en' ? 'Signup Failed' : 'ምዝገባ ወደቅ',
        error.message || (language === 'en' ? 'Failed to create account' : '账ቅ መፍጠር ወደቅ')
      );
    }
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>
          {mode === 'login' ? t('auth.signIn') : t('auth.signUp')}
        </Text>
        <Text style={styles.subtitle}>
          {mode === 'login'
            ? (language === 'en' ? 'Welcome back to Amen Strong' : 'ወደ አሜን ጠንካራ ተመለሱ')
            : (language === 'en' ? 'Create your Amen Strong account' : 'የአሜን ጠንካራ 账ቅ ይፍጠሩ')}
        </Text>
      </View>

      {/* Form */}
      <View style={styles.form}>
        {/* Signup Name Field */}
        {mode === 'signup' && (
          <View style={styles.formGroup}>
            <Text style={styles.label}>{t('auth.name')}</Text>
            <TextInput
              style={styles.input}
              placeholder={language === 'en' ? 'Enter your name' : 'ስምዎን ያስገቡ'}
              placeholderTextColor="#666"
              value={name}
              onChangeText={setName}
            />
          </View>
        )}

        {/* Email Field */}
        <View style={styles.formGroup}>
          <Text style={styles.label}>{t('auth.email')}</Text>
          <TextInput
            style={styles.input}
            placeholder="example@email.com"
            placeholderTextColor="#666"
            keyboardType="email-address"
            autoCapitalize="none"
            value={email}
            onChangeText={setEmail}
          />
        </View>

        {/* Password Field */}
        <View style={styles.formGroup}>
          <Text style={styles.label}>{t('auth.password')}</Text>
          <View style={styles.passwordContainer}>
            <TextInput
              style={styles.passwordInput}
              placeholder={language === 'en' ? 'Enter password' : 'ይለፍ ቃል ያስገቡ'}
              placeholderTextColor="#666"
              secureTextEntry={!showPassword}
              value={password}
              onChangeText={setPassword}
            />
            <TouchableOpacity 
              onPress={() => setShowPassword(!showPassword)}
              style={styles.eyeIcon}
            >
              <Text style={styles.eyeIconText}>
                {showPassword ? '👁️' : '👁️‍🗨️'}
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Submit Button */}
        <TouchableOpacity 
          style={[styles.button, styles.primaryButton]}
          onPress={mode === 'login' ? handleLogin : handleSignup}
          disabled={loginMutation.isPending || signupMutation.isPending}
        >
          {loginMutation.isPending || signupMutation.isPending ? (
            <ActivityIndicator color="#0a0e27" />
          ) : (
            <Text style={styles.buttonText}>
              {mode === 'login' ? t('auth.signIn') : t('auth.signUp')}
            </Text>
          )}
        </TouchableOpacity>

        {/* Mode Toggle */}
        <View style={styles.toggleContainer}>
          <Text style={styles.toggleText}>
            {mode === 'login'
              ? (language === 'en' ? "Don't have an account? " : '账ቅ የለዎትም? ')
              : (language === 'en' ? 'Already have an account? ' : 'ቀድሞ 账ቅ አለዎት? ')}
          </Text>
          <TouchableOpacity 
            onPress={() => {
              setMode(mode === 'login' ? 'signup' : 'login');
              setEmail('');
              setPassword('');
              setName('');
            }}
          >
            <Text style={styles.toggleLink}>
              {mode === 'login' ? t('auth.signUp') : t('auth.signIn')}
            </Text>
          </TouchableOpacity>
        </View>

        {/* Forgot Password Link */}
        {mode === 'login' && (
          <TouchableOpacity style={styles.forgotPasswordContainer}>
            <Text style={styles.forgotPasswordText}>
              {t('auth.forgotPassword')}
            </Text>
          </TouchableOpacity>
        )}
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
    paddingTop: 60,
    paddingBottom: 40,
    backgroundColor: '#1a1f3a',
    borderBottomWidth: 2,
    borderBottomColor: '#D4AF37',
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#D4AF37',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: '#b0b0b0',
  },
  form: {
    padding: 20,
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
  passwordContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1a1f3a',
    borderWidth: 1,
    borderColor: '#2a2f4a',
    borderRadius: 8,
  },
  passwordInput: {
    flex: 1,
    padding: 12,
    color: '#ffffff',
    fontSize: 14,
  },
  eyeIcon: {
    padding: 12,
  },
  eyeIconText: {
    fontSize: 18,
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
  toggleContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 20,
  },
  toggleText: {
    fontSize: 14,
    color: '#b0b0b0',
  },
  toggleLink: {
    fontSize: 14,
    fontWeight: '600',
    color: '#D4AF37',
  },
  forgotPasswordContainer: {
    marginTop: 16,
    alignItems: 'center',
  },
  forgotPasswordText: {
    fontSize: 14,
    color: '#D4AF37',
  },
});
