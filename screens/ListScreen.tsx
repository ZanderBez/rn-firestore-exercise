import { Pressable, SafeAreaView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import React, { useEffect, useState } from 'react';
import { AntDesign } from '@expo/vector-icons';
import { Entypo } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { collection, onSnapshot } from "firebase/firestore";
import { db } from "../firebase";

const ListScreen = () => {
  const navigation:any = useNavigation();
  const [items, setItems] = useState<any[]>([]);

  useEffect(() => {
    const unsubscribe = onSnapshot(collection(db, "bucketList"), (snapshot) => {
      const data:any[] = [];
      snapshot.forEach((doc) => {
        data.push({ id: doc.id, ...doc.data() });
      });
      setItems(data);
    });

    return () => unsubscribe();
  }, []);

  const goToAdd = () => { navigation.navigate("Add") };

  return (
    <SafeAreaView>
      <View style={styles.container}>

        {/* Add button */}
        <Pressable style={styles.addButton} onPress={goToAdd}>
          <Text style={styles.addButtonText}>Add</Text>
          <Entypo name="bucket" size={16} color="green" />
        </Pressable>

        {/* Loop through Firestore items */}
        {items.map(item => (
          <TouchableOpacity 
            key={item.id} 
            style={[
              styles.card, 
              item.completed && { backgroundColor: '#f0f0f0' }
            ]} 
            onPress={() => navigation.navigate("Details", { item })}
          >
            <Text style={[
              { fontSize: 16 },
              item.completed && { textDecorationLine: 'line-through', color: 'grey' }
            ]}>
              {item.title || item.Title || "Untitled"}
            </Text>
            
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 5 }}>
              {item.priority && <AntDesign name="star" size={20} color="orange" />}
              {item.completed && <AntDesign name="checkcircle" size={20} color="green" />}
            </View>
          </TouchableOpacity>
        ))}

      </View>
    </SafeAreaView>
  )
}

export default ListScreen;

const styles = StyleSheet.create({
  container: {
    padding: 20,
  },
  card: {
    width: '100%',
    backgroundColor: 'white',
    padding: 15,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 10,
    borderRadius: 8,
  },
  addButton: {
    backgroundColor: 'white',
    borderColor: 'green',
    borderWidth: 2,
    padding: 10,
    marginBottom: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 5,
    borderRadius: 8,
  },
  addButtonText: {
    textAlign: 'center',
    color: 'green',
    fontWeight: 'bold',
  },
});
