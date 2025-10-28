import { View, Text, FlatList, StyleSheet, ActivityIndicator } from 'react-native';
import React, { useEffect, useState } from 'react';
import { getDocs, query, where, collection } from 'firebase/firestore';
import { db } from '../../config/FirebaseConfig';
import { useUser } from '@clerk/clerk-expo';
import UserItem from '../../components/inbox/UserItem';
import Colors from '../../constants/Colors';

export default function Inbox() {
  const { user } = useUser();
  const [userList, setUserList] = useState([]);
  const [loader, setLoader] = useState(false);

  useEffect(() => {
    if (user) {
      GetUserList();
    }
  }, [user]);

  // Get User List Depends on Current User Emails
  const GetUserList = async () => {
    setLoader(true);
    setUserList([]);
    try {
      const q = query(
        collection(db, 'Chat'),
        where('userIds', 'array-contains', user?.primaryEmailAddress?.emailAddress)
      );

      const querySnapshot = await getDocs(q);

      querySnapshot.forEach((doc) => {
        setUserList((prevList) => [...prevList, doc.data()]);
      });
    } catch (error) {
      console.error("Error fetching user list:", error);
    } finally {
      setLoader(false);
    }
  };

  // Filter the list of Other Users
  const MapOtherUserList = () => {
    const list = [];
    userList.forEach((record) => {
      const otherUser = record.users?.filter(
        (u) => u?.email !== user?.primaryEmailAddress?.emailAddress
      );
      if (otherUser && otherUser.length > 0) {
        const result = {
          docId: record.id,
          ...otherUser[0],
        };
        list.push(result);
      }
    });
    return list;
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Messages</Text>
      {loader ? (
        <View style={styles.loaderContainer}>
          <ActivityIndicator size="large" color={Colors.PRIMARY} />
          <Text style={styles.loadingText}>Loading conversations...</Text>
        </View>
      ) : MapOtherUserList().length > 0 ? (
        <FlatList
          data={MapOtherUserList()}
          refreshing={loader}
          onRefresh={GetUserList}
          keyExtractor={(item, index) => item.docId || index.toString()}
          renderItem={({ item, index }) => (
            <UserItem userInfo={item} index={index} />
          )}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.listContent}
        />
      ) : (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyTitle}>No conversations yet</Text>
          <Text style={styles.emptySubtitle}>
            Start trading to connect with other users!
          </Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.BACKGROUND,
    paddingTop: 20,
  },
  title: {
    fontFamily: 'outfit-bold',
    fontSize: 28,
    color: Colors.PRIMARY,
    marginBottom: 20,
    marginHorizontal: 20,
    marginTop: 20,
  },
  loaderContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    fontFamily: 'outfit-medium',
    fontSize: 16,
    color: Colors.GRAY,
    marginTop: 10,
  },
  listContent: {
    paddingBottom: 100,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 40,
  },
  emptyTitle: {
    fontFamily: 'outfit-bold',
    fontSize: 20,
    color: Colors.PRIMARY,
    marginBottom: 8,
    textAlign: 'center',
  },
  emptySubtitle: {
    fontFamily: 'outfit',
    fontSize: 16,
    color: Colors.GRAY,
    textAlign: 'center',
    lineHeight: 24,
  },
});
