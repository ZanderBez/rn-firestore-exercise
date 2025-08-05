import { Button, StyleSheet, Text, View, Alert } from 'react-native';
import React from 'react';
import { useRoute, useNavigation } from '@react-navigation/native';
import { doc, updateDoc, deleteDoc } from 'firebase/firestore';
import { db } from '../firebase';
import { AntDesign } from '@expo/vector-icons';

const DetailsScreen = () => {
  const route: any = useRoute();
  const navigation: any = useNavigation();
  const { item } = route.params;

  const markCompleted = async () => {
    try {
      await updateDoc(doc(db, "bucketList", item.id), {
        completed: true,
      });
      Alert.alert("Marked as Completed");
      navigation.goBack();
    } catch (error) {
      console.error(error);
      Alert.alert("Error", "Could not update item.");
    }
  };

  const deleteItem = async () => {
    try {
      await deleteDoc(doc(db, "bucketList", item.id));
      Alert.alert("Deleted", "Item has been removed.");
      navigation.goBack();
    } catch (error) {
      console.error(error);
      Alert.alert("Error", "Could not delete item.");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{item.title || item.Title}</Text>
      <Text style={styles.text}>Description: {item.description}</Text>
      <Text style={styles.text}>Due: {item.due}</Text>
      <Text style={styles.text}>Priority: {item.priority ? "Yes" : "No"} {item.priority && <AntDesign name="star" size={16} color="orange" />}</Text>

      <Button
        title={item.completed ? "Already Completed" : "Mark as Completed"}
        onPress={markCompleted}
        disabled={item.completed}
      />

      <View style={{ marginTop: 10 }}>
        <Button
          title="Delete Item"
          onPress={deleteItem}
          color="red"
        />
      </View>
    </View>
  );
};

export default DetailsScreen;

const styles = StyleSheet.create({
  container: {
    padding: 25,
    alignItems: 'flex-start',
    gap: 15,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold'
  },
  text: {
    fontSize: 16,
  }
});
