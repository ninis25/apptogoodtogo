import React from 'react';
import { View, StyleSheet, Alert } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { brandGradient, colors } from '../theme/tokens';
import { Text } from '../components/shared/Text';
import { Button } from '../components/shared/Button';
import { useAuth } from './auth/AuthContext';

export const ProfileScreen: React.FC = () => {
  const { user, logout, setRole, role } = useAuth();

  const handleLogout = () => {
    Alert.alert(
      'Déconnexion',
      'Êtes-vous sûr de vouloir vous déconnecter ?',
      [
        { text: 'Annuler', style: 'cancel' },
        { 
          text: 'Déconnexion', 
          style: 'destructive',
          onPress: logout
        },
      ]
    );
  };

  const handleSwitchRole = () => {
    const newRole = role === 'customer' ? 'merchant' : 'customer';
    setRole(newRole);
    Alert.alert(
      'Mode changé',
      `Vous êtes maintenant en mode ${newRole === 'customer' ? 'client' : 'marchand'}`
    );
  };

  return (
    <View style={styles.container}>
      <LinearGradient colors={brandGradient} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.header}>
        <Text style={styles.title}>Profil</Text>
        <Text style={styles.subtitle}>Gérez votre compte</Text>
      </LinearGradient>

      <View style={styles.content}>
        <View style={styles.userInfo}>
          <Text style={styles.userName}>{user?.name || 'Utilisateur'}</Text>
          <Text style={styles.userEmail}>{user?.email}</Text>
          <View style={styles.roleBadge}>
            <Text style={styles.roleText}>
              Mode {role === 'customer' ? 'Client' : 'Marchand'}
            </Text>
          </View>
        </View>

        <View style={styles.actions}>
          <Button
            title={`Passer en mode ${role === 'customer' ? 'Marchand' : 'Client'}`}
            onPress={handleSwitchRole}
            style={styles.switchButton}
          />
          
          <Button
            title="Se déconnecter"
            onPress={handleLogout}
            style={styles.logoutButton}
          />
        </View>

        <View style={styles.info}>
          <Text style={styles.infoTitle}>💡 À propos de cette app</Text>
          <Text style={styles.infoText}>
            Cette application TooGoodToGo permet de :
          </Text>
          <Text style={styles.infoText}>
            • Découvrir des paniers anti-gaspi
          </Text>
          <Text style={styles.infoText}>
            • Réserver et payer en ligne
          </Text>
          <Text style={styles.infoText}>
            • Gérer vos réservations
          </Text>
          <Text style={styles.infoText}>
            • Scanner les QR codes
          </Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  header: {
    paddingTop: 60,
    paddingBottom: 32,
    paddingHorizontal: 24,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: colors.onBrand,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: colors.onBrand,
  },
  content: {
    flex: 1,
    padding: 24,
  },
  userInfo: {
    backgroundColor: colors.surface,
    borderRadius: 16,
    padding: 24,
    marginBottom: 24,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  userName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: 8,
  },
  userEmail: {
    fontSize: 16,
    color: colors.textMuted,
    marginBottom: 16,
  },
  roleBadge: {
    backgroundColor: colors.brand,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
  },
  roleText: {
    color: colors.onBrand,
    fontSize: 14,
    fontWeight: '600',
  },
  actions: {
    gap: 16,
    marginBottom: 32,
  },
  switchButton: {
    backgroundColor: colors.accent,
    paddingVertical: 16,
    borderRadius: 12,
  },
  logoutButton: {
    backgroundColor: '#e74c3c',
    paddingVertical: 16,
    borderRadius: 12,
  },
  info: {
    backgroundColor: colors.surfaceMuted,
    padding: 20,
    borderRadius: 12,
  },
  infoTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.brand,
    marginBottom: 12,
  },
  infoText: {
    fontSize: 14,
    color: colors.brand,
    marginBottom: 4,
    lineHeight: 20,
  },
});
