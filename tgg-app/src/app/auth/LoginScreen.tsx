import React, { useState } from 'react';
import { View, StyleSheet, Alert, KeyboardAvoidingView, Platform } from 'react-native';
// Avoid TS type issues in this module
const { useNavigation } = require('@react-navigation/native');
import { Text } from '../../components/shared/Text';
import { Input } from '../../components/ui/Input';
import { Button } from '../../components/ui/Button';
import { useAuth } from '../../contexts/AuthContext';
import { analytics } from '../../lib/analytics';
import { LinearGradient } from 'expo-linear-gradient';
import { brandGradient, colors, spacing, typography } from '../../theme/tokens';
import { LogoTGTG } from '../../components/icons/LogoTGTG';
import { AppleLogo } from '../../components/icons/AppleLogo';
import { GoogleLogo } from '../../components/icons/GoogleLogo';

export const LoginScreen: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigation = useNavigation();

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert('Erreur', 'Veuillez remplir tous les champs');
      return;
    }

    setLoading(true);
    try {
      await login(email, password);
      analytics.track('view_basket', { action: 'login_success' });
    } catch (error) {
      Alert.alert('Erreur', 'Email ou mot de passe incorrect');
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView 
      style={styles.container} 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <LinearGradient colors={brandGradient} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.header}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.md }}>
          <LogoTGTG size={44} />
          <Text style={{ ...typography.headline, color: colors.onBrand }}>Makly</Text>
        </View>
        <Text style={{ marginTop: spacing.xs, color: colors.onBrand }}>Connectez-vous à votre compte</Text>
      </LinearGradient>

      <View style={styles.content}>
        <View style={styles.form}>
          <Input
            label="Email"
            placeholder="Entrez votre email"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
            style={styles.input}
          />
          <Input
            label="Mot de passe"
            placeholder="Entrez votre mot de passe"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
            style={styles.input}
          />
          
          <Button title="Se connecter" onPress={handleLogin} loading={loading} style={styles.loginButton} />

          <View style={styles.quickLogin}>
            <Button
              title="👤 Connexion Admin"
              onPress={() => {
                setEmail('admin');
                setPassword('admin');
                handleLogin();
              }}
              style={styles.quickButton}
            />
            <Button
              title="🏪 Connexion Marchand"
              onPress={() => {
                setEmail('merchant');
                setPassword('merchant');
                handleLogin();
              }}
              style={styles.quickButton}
            />
          </View>

          <View style={{ marginTop: 12, gap: 12 }}>
            <Button title="Continuer avec Apple" variant="secondary" onPress={() => Alert.alert('Apple', 'À brancher plus tard')} style={{ flexDirection: 'row', gap: 8, alignItems: 'center' }}>
            </Button>
            <View style={{ position: 'absolute', opacity: 0 }} />
            <Button title="Continuer avec Google" variant="secondary" onPress={() => Alert.alert('Google', 'À brancher plus tard')} style={{ flexDirection: 'row', gap: 8, alignItems: 'center' }} />
          </View>

          <View style={styles.registerSection}>
            <Text style={styles.registerText}>Pas encore de compte ?</Text>
            <Button
              title="S'inscrire"
              onPress={() => navigation.navigate('Register')}
              style={styles.registerButton}
            />
          </View>

          <View style={styles.demoInfo}>
            <Text style={styles.demoText}>💡 Comptes de démo :</Text>
            <Text style={styles.demoText}>• admin / admin = Mode client</Text>
            <Text style={styles.demoText}>• merchant / merchant = Mode marchand</Text>
            <Text style={styles.demoText}>• Ou n'importe quel email/mot de passe</Text>
          </View>
        </View>
      </View>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: { paddingTop: spacing.xl, paddingBottom: spacing.lg, paddingHorizontal: spacing.lg, borderBottomLeftRadius: 24, borderBottomRightRadius: 24 },
  content: {
    flex: 1,
    paddingHorizontal: 24,
    justifyContent: 'center',
  },
  form: {
    gap: 16,
  },
  input: {
    backgroundColor: colors.surface,
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 16,
    borderWidth: 1,
    borderColor: colors.border,
  },
  loginButton: {
    backgroundColor: colors.brand,
    paddingVertical: 16,
    borderRadius: 12,
    marginTop: 8,
  },
  quickLogin: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 16,
  },
  quickButton: {
    flex: 1,
    backgroundColor: colors.surfaceMuted,
    paddingVertical: 12,
    borderRadius: 8,
  },
  registerSection: {
    alignItems: 'center',
    marginTop: 24,
    gap: 12,
  },
  registerText: {
    fontSize: 16,
    color: colors.textMuted,
  },
  registerButton: {
    backgroundColor: colors.brand,
    paddingVertical: 12,
    paddingHorizontal: 32,
    borderRadius: 8,
  },
  demoInfo: {
    backgroundColor: colors.surfaceMuted,
    padding: 16,
    borderRadius: 12,
    marginTop: 24,
  },
  demoText: {
    fontSize: 14,
    color: colors.brand,
    marginBottom: 4,
  },
});
