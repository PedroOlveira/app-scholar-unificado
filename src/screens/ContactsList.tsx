import React, { useEffect, useState } from "react";
import { View, Text, FlatList, SafeAreaView } from "react-native";
import * as Contacts from "expo-contacts";

type Contact = Contacts.Contact;

export default function ContactsList() {
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [hasPermission, setHasPermission] = useState<boolean | null>(null);

  useEffect(() => {
    (async () => {
      const { status } = await Contacts.requestPermissionsAsync();
      setHasPermission(status === "granted");
      if (status === "granted") {
        const { data } = await Contacts.getContactsAsync({
          fields: [Contacts.Fields.PhoneNumbers]
        });
        setContacts(data);
      }
    })();
  }, []);

  if (hasPermission === null) return <View />;
  if (hasPermission === false) return <Text>Sem acesso aos contatos</Text>;

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <FlatList
        data={contacts}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={{ padding: 8, borderBottomWidth: 1, borderBottomColor: "#eee" }}>
            <Text>{item.name}</Text>
            {item.phoneNumbers?.map((p, idx) => (
              <Text key={idx}>{p.number}</Text>
            ))}
          </View>
        )}
      />
    </SafeAreaView>
  );
}