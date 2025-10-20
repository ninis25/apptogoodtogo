import { StatusBar } from 'expo-status-bar';
import React from 'react';
import { StyleSheet, View, Text, ScrollView, TouchableOpacity, Image } from 'react-native';

// Application TooGoodToGo - Version ultra-simplifiée pour la démo

export default function App() {
  const [currentScreen, setCurrentScreen] = React.useState('home');
  const [userRole, setUserRole] = React.useState('customer');

  const demoBaskets = [
    {
      id: 1,
      title: "Panier du jour - Restaurant Le Bistrot",
      price: 29,
      originalPrice: 45,
      category: "plat_principal",
      merchant: "Restaurant Le Bistrot",
      pickupTime: "18h00 - 19h00"
    },
    {
      id: 2,
      title: "Viennoiseries du matin - Boulangerie Artisanale",
      price: 15,
      originalPrice: 25,
      category: "viennoiserie",
      merchant: "Boulangerie Artisanale",
      pickupTime: "08h00 - 09h00"
    },
    {
      id: 3,
      title: "Sushi frais - Sushi Bar Tokyo",
      price: 45,
      originalPrice: 70,
      category: "sushi",
      merchant: "Sushi Bar Tokyo",
      pickupTime: "19h30 - 20h30"
    }
  ];

  const renderHomeScreen = () => (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>TooGoodToGo</Text>
        <Text style={styles.subtitle}>Sauvez la nourriture, sauvez la planète</Text>
        <View style={styles.roleSelector}>
          <TouchableOpacity 
            style={[styles.roleButton, userRole === 'customer' && styles.activeRole]}
            onPress={() => setUserRole('customer')}
          >
            <Text style={[styles.roleText, userRole === 'customer' && styles.activeRoleText]}>
              👤 Client
            </Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={[styles.roleButton, userRole === 'merchant' && styles.activeRole]}
            onPress={() => setUserRole('merchant')}
          >
            <Text style={[styles.roleText, userRole === 'merchant' && styles.activeRoleText]}>
              🏪 Marchand
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      {userRole === 'customer' ? (
        <View style={styles.content}>
          <Text style={styles.sectionTitle}>Paniers disponibles</Text>
          {demoBaskets.map((basket) => (
            <TouchableOpacity key={basket.id} style={styles.basketCard}>
              <View style={styles.basketInfo}>
                <Text style={styles.basketTitle}>{basket.title}</Text>
                <Text style={styles.basketMerchant}>{basket.merchant}</Text>
                <Text style={styles.basketTime}>🕒 {basket.pickupTime}</Text>
                <View style={styles.priceContainer}>
                  <Text style={styles.basketPrice}>{basket.price} MAD</Text>
                  <Text style={styles.originalPrice}>{basket.originalPrice} MAD</Text>
                </View>
              </View>
              <TouchableOpacity 
                style={styles.reserveButton}
                onPress={() => setCurrentScreen('reservation')}
              >
                <Text style={styles.reserveButtonText}>Réserver</Text>
              </TouchableOpacity>
            </TouchableOpacity>
          ))}
        </View>
      ) : (
        <View style={styles.content}>
          <Text style={styles.sectionTitle}>Mode Marchand</Text>
          <TouchableOpacity 
            style={styles.actionCard}
            onPress={() => setCurrentScreen('publish')}
          >
            <Text style={styles.actionTitle}>📝 Publier un panier</Text>
            <Text style={styles.actionDesc}>Créer un nouveau panier anti-gaspi</Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={styles.actionCard}
            onPress={() => setCurrentScreen('orders')}
          >
            <Text style={styles.actionTitle}>📋 Commandes du jour</Text>
            <Text style={styles.actionDesc}>Voir les commandes à traiter</Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={styles.actionCard}
            onPress={() => setCurrentScreen('scan')}
          >
            <Text style={styles.actionTitle}>📱 Scanner QR Code</Text>
            <Text style={styles.actionDesc}>Valider les retraits</Text>
          </TouchableOpacity>
        </View>
      )}
    </ScrollView>
  );

  const renderReservationScreen = () => (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => setCurrentScreen('home')}>
          <Text style={styles.backButton}>← Retour</Text>
        </TouchableOpacity>
        <Text style={styles.title}>Réservation</Text>
      </View>
      <View style={styles.content}>
        <Text style={styles.sectionTitle}>Panier sélectionné</Text>
        <View style={styles.basketCard}>
          <Text style={styles.basketTitle}>Panier du jour - Restaurant Le Bistrot</Text>
          <Text style={styles.basketPrice}>29 MAD</Text>
          <Text style={styles.basketTime}>🕒 Retrait : 18h00 - 19h00</Text>
        </View>
        <TouchableOpacity 
          style={styles.payButton}
          onPress={() => setCurrentScreen('confirmation')}
        >
          <Text style={styles.payButtonText}>Payer et réserver</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  const renderConfirmationScreen = () => (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => setCurrentScreen('home')}>
          <Text style={styles.backButton}>← Retour</Text>
        </TouchableOpacity>
        <Text style={styles.title}>Confirmation</Text>
      </View>
      <View style={styles.content}>
        <View style={styles.successCard}>
          <Text style={styles.successIcon}>✅</Text>
          <Text style={styles.successTitle}>Paiement réussi !</Text>
          <Text style={styles.successDesc}>Votre QR code est prêt pour le retrait</Text>
          <Text style={styles.qrCode}>QR_DEMO_123456</Text>
        </View>
        <TouchableOpacity 
          style={styles.homeButton}
          onPress={() => setCurrentScreen('home')}
        >
          <Text style={styles.homeButtonText}>Retour à l'accueil</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  const renderPublishScreen = () => (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => setCurrentScreen('home')}>
          <Text style={styles.backButton}>← Retour</Text>
        </TouchableOpacity>
        <Text style={styles.title}>Publier un panier</Text>
      </View>
      <View style={styles.content}>
        <Text style={styles.sectionTitle}>Nouveau panier</Text>
        <View style={styles.formCard}>
          <Text style={styles.formLabel}>Titre du panier</Text>
          <Text style={styles.formInput}>Panier du jour</Text>
          <Text style={styles.formLabel}>Prix (MAD)</Text>
          <Text style={styles.formInput}>29</Text>
          <Text style={styles.formLabel}>Créneau de retrait</Text>
          <Text style={styles.formInput}>18h00 - 19h00</Text>
        </View>
        <TouchableOpacity 
          style={styles.publishButton}
          onPress={() => setCurrentScreen('home')}
        >
          <Text style={styles.publishButtonText}>Publier le panier</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  const renderOrdersScreen = () => (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => setCurrentScreen('home')}>
          <Text style={styles.backButton}>← Retour</Text>
        </TouchableOpacity>
        <Text style={styles.title}>Commandes du jour</Text>
      </View>
      <View style={styles.content}>
        <Text style={styles.sectionTitle}>Commandes en attente</Text>
        <View style={styles.orderCard}>
          <Text style={styles.orderCustomer}>Ahmed Benali</Text>
          <Text style={styles.orderStatus}>🕒 En attente</Text>
        </View>
        <View style={styles.orderCard}>
          <Text style={styles.orderCustomer}>Fatima Alami</Text>
          <Text style={styles.orderStatus}>✅ Retiré</Text>
        </View>
        <View style={styles.orderCard}>
          <Text style={styles.orderCustomer}>Youssef Idrissi</Text>
          <Text style={styles.orderStatus}>🕒 En attente</Text>
        </View>
      </View>
    </View>
  );

  const renderScanScreen = () => (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => setCurrentScreen('home')}>
          <Text style={styles.backButton}>← Retour</Text>
        </TouchableOpacity>
        <Text style={styles.title}>Scanner QR Code</Text>
      </View>
      <View style={styles.content}>
        <View style={styles.scanArea}>
          <Text style={styles.scanText}>📱 Zone de scan QR</Text>
          <Text style={styles.scanDesc}>(Simulation pour la démo)</Text>
        </View>
        <TouchableOpacity 
          style={styles.scanButton}
          onPress={() => alert('QR Code scanné avec succès !')}
        >
          <Text style={styles.scanButtonText}>Simuler un scan</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  const renderCurrentScreen = () => {
    switch (currentScreen) {
      case 'reservation': return renderReservationScreen();
      case 'confirmation': return renderConfirmationScreen();
      case 'publish': return renderPublishScreen();
      case 'orders': return renderOrdersScreen();
      case 'scan': return renderScanScreen();
      default: return renderHomeScreen();
    }
  };

  return (
    <View style={styles.appContainer}>
      {renderCurrentScreen()}
        <StatusBar style="auto" />
      </View>
  );
}
const styles = StyleSheet.create({
  appContainer: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  container: {
    flex: 1,
  },
  header: {
    backgroundColor: '#27ae60',
    paddingTop: 60,
    paddingBottom: 20,
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
    textAlign: 'center',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#ecf0f1',
    textAlign: 'center',
    marginBottom: 20,
  },
  backButton: {
    color: '#fff',
    fontSize: 16,
    marginBottom: 10,
  },
  roleSelector: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 10,
  },
  roleButton: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.2)',
  },
  activeRole: {
    backgroundColor: '#fff',
  },
  roleText: {
    color: '#fff',
    fontWeight: '600',
  },
  activeRoleText: {
    color: '#27ae60',
  },
  content: {
    flex: 1,
    padding: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 16,
  },
  basketCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  basketTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2c3e50',
    marginBottom: 4,
  },
  basketMerchant: {
    fontSize: 14,
    color: '#7f8c8d',
    marginBottom: 4,
  },
  basketTime: {
    fontSize: 12,
    color: '#27ae60',
    marginBottom: 8,
  },
  priceContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  basketPrice: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#27ae60',
  },
  originalPrice: {
    fontSize: 14,
    color: '#7f8c8d',
    textDecorationLine: 'line-through',
  },
  reserveButton: {
    backgroundColor: '#27ae60',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
    marginTop: 8,
  },
  reserveButtonText: {
    color: '#fff',
    fontWeight: '600',
    textAlign: 'center',
  },
  actionCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 20,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  actionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#2c3e50',
    marginBottom: 4,
  },
  actionDesc: {
    fontSize: 14,
    color: '#7f8c8d',
  },
  payButton: {
    backgroundColor: '#27ae60',
    paddingVertical: 16,
    paddingHorizontal: 20,
    borderRadius: 12,
    marginTop: 20,
  },
  payButtonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
    textAlign: 'center',
  },
  successCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 30,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  successIcon: {
    fontSize: 48,
    marginBottom: 16,
  },
  successTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#27ae60',
    marginBottom: 8,
  },
  successDesc: {
    fontSize: 16,
    color: '#7f8c8d',
    textAlign: 'center',
    marginBottom: 20,
  },
  qrCode: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2c3e50',
    backgroundColor: '#f8f9fa',
    padding: 12,
    borderRadius: 8,
  },
  homeButton: {
    backgroundColor: '#3498db',
    paddingVertical: 16,
    paddingHorizontal: 20,
    borderRadius: 12,
    marginTop: 20,
  },
  homeButtonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
    textAlign: 'center',
  },
  formCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 20,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  formLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2c3e50',
    marginBottom: 8,
    marginTop: 12,
  },
  formInput: {
    fontSize: 16,
    color: '#7f8c8d',
    backgroundColor: '#f8f9fa',
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#e1e8ed',
  },
  publishButton: {
    backgroundColor: '#27ae60',
    paddingVertical: 16,
    paddingHorizontal: 20,
    borderRadius: 12,
  },
  publishButtonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
    textAlign: 'center',
  },
  orderCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  orderCustomer: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2c3e50',
  },
  orderStatus: {
    fontSize: 16,
    color: '#27ae60',
  },
  scanArea: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 40,
    alignItems: 'center',
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  scanText: {
    fontSize: 18,
    color: '#2c3e50',
    marginBottom: 8,
  },
  scanDesc: {
    fontSize: 14,
    color: '#7f8c8d',
  },
  scanButton: {
    backgroundColor: '#27ae60',
    paddingVertical: 16,
    paddingHorizontal: 20,
    borderRadius: 12,
  },
  scanButtonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
    textAlign: 'center',
  },
});

