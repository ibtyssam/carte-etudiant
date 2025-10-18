import React from 'react';
import { Image, StyleSheet, Text, View, ScrollView } from 'react-native';

export default function App() {
  return (
    <ScrollView style={{ flex: 1 }} contentContainerStyle={styles.scrollContainer}>
      
      <View style={styles.header}>
        <Image
          source={require('./assets/emsi.png')}
          style={styles.logo}
          resizeMode="contain"
        />
        <Text style={styles.schoolName}>EMSI MAARIF</Text>
      </View>

      <Image
        source={require('./assets/photo.jpeg')}
        style={styles.profilePhoto}
        resizeMode="cover"
      />

     
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Informations Étudiant</Text>
        <Text style={styles.item}><Text style={styles.label}>Nom :</Text> ABDELLAOUI</Text>
        <Text style={styles.item}><Text style={styles.label}>Prénom :</Text> IBTYSSAM</Text>
        <Text style={styles.item}><Text style={styles.label}>Année universitaire :</Text> 2025 / 2026</Text>
        <Text style={styles.item}><Text style={styles.label}>Niveau :</Text> 4ème année IR – Spécialité Data Science & IA</Text>
      </View>

     
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Expériences Professionnelles</Text>
        <Text style={styles.item}>• Eduwave Startup (Mars – Mai 2021)</Text>
        <Text style={styles.item}>• Attijariwafa Bank (Juillet – Août 2023)</Text>
        <Text style={styles.item}>• FedEx (Juillet – Septembre 2024)</Text>
        <Text style={styles.item}>• UM6P (Juillet 2025)</Text>
        <Text style={styles.item}>• Redynox (Août 2025)</Text>
      </View>

      
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Formations</Text>
        <Text style={styles.item}>• Huawei Tech Camp – Été 2023</Text>
        <Text style={styles.item}>• Orange Maroc : DevOps – Fondamentaux Cloud & Automatisation (Octobre 2025)</Text>
        <Text style={styles.item}>• Zerobase – Programme startup intensif (Fév – Avr 2025)</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Sport</Text>
        <Text style={styles.item}>• Escrime – Championnat national universitaire (2024)</Text>
      </View>

    
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Volontariat & Engagement</Text>
        <Text style={styles.item}>• Ambassadrice EMSI (Depuis 2023)</Text>
        <Text style={styles.item}>• Enactus (2023 - 2024)</Text>
        <Text style={styles.item}>• JLM – Jeunes Leaders Marocains (2022 2024)</Text>
        <Text style={styles.item}>• IODSE – Parlement étudiant (2024)</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scrollContainer: {
    flexGrow: 1,
    padding: 20,
    paddingTop: 60,
    backgroundColor: '#f6f7fb',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 30,
    gap: 16,
  },
  logo: {
    width: 120,
    height: 120,
  },
  schoolName: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1f2937',
  },
  profilePhoto: {
    width: 140,
    height: 140,
    borderRadius: 70,
    alignSelf: 'center',
    marginBottom: 30,
    borderWidth: 2,
    borderColor: '#ccc',
  },
  section: {
    marginBottom: 25,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2563eb',
    marginBottom: 12,
  },
  item: {
    fontSize: 16,
    marginBottom: 6,
    color: '#374151',
  },
  label: {
    fontWeight: 'bold',
    color: '#111827',
  },
});
