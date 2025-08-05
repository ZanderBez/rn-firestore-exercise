import { StyleSheet, Text, View, SafeAreaView, TextInput, TouchableOpacity, Switch, Alert } from 'react-native';
import React, { useState } from 'react';
import { useNavigation } from '@react-navigation/core';
import { collection, addDoc } from "firebase/firestore";
import { db } from "../firebase";

const CreateScreen = () => {
  const navigation:any = useNavigation();

  const [title, setTitle] = useState('');
  const [priority, setPriority] = useState(false);
  const [due, setDue] = useState('');
  const [description, setDescription] = useState('');

  const createItem = async () => {
    if (!title.trim()) {
      Alert.alert("Error", "Please enter a title");
      return;
    }

    try {
      await addDoc(collection(db, "bucketList"), {
        title,
        description,
        due,
        priority: priority || false,
        completed: false,
        createdAt: new Date(),
      });

      Alert.alert("Success", "Bucket list item created!");
      navigation.navigate("Home");
    } catch (error) {
      console.error("Error adding document: ", error);
      Alert.alert("Error", "Could not create item");
    }
  };

  return (
    <SafeAreaView>
      <View style={styles.container}>

        <TextInput
          style={styles.inputField}
          placeholder="Bucket List Title"
          onChangeText={setTitle}
          value={title}
        />

        <TextInput
          style={styles.inputField}
          placeholder="When do you want it done?"
          onChangeText={setDue}
          value={due}
        />      

        <TextInput
          multiline
          numberOfLines={4}
          style={styles.inputField}
          placeholder="Description of bucket list"
          onChangeText={setDescription}
          value={description}  
        />

        <View style={styles.switch}>
          <Switch
            trackColor={{ false: 'black', true: 'green' }}
            thumbColor={priority ? 'yellow' : 'white'}
            onValueChange={setPriority}
            value={priority}
          />
          <Text>Priority?</Text>
        </View>

        <TouchableOpacity style={styles.button} onPress={createItem}>
          <Text style={styles.buttonText}>Create Bucket List Item</Text>
        </TouchableOpacity>

      </View>  
    </SafeAreaView>
  )
}

export default CreateScreen;

const styles = StyleSheet.create({
  container: { padding: 20 },
  inputField: {
    borderWidth: 2,
    borderColor: 'black',
    marginTop: 15,
    padding: 10,
    borderRadius: 8,
  },
  button: {
    backgroundColor: "green",
    padding: 15,
    marginTop: 30,
    borderRadius: 8,
  },
  buttonText: {
    textAlign: 'center',
    color: 'white',
    fontWeight: 'bold',
  },
  switch: {
    marginTop: 15,
    flexDirection: 'row-reverse',
    alignItems: 'center',
    gap: 10,
  },
});
