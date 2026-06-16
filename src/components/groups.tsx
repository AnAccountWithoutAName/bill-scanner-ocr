import { View, Text, SectionList, StyleSheet } from "react-native";
import { MoveRight } from "lucide-react-native";
import Card from "./cards";
import React from "react";

type cardProps = {
  groupName: string;
  image?: string;
  owed: number;
  currency: string;
};

const groups = () => {
  const placeholderData = [
    {
      title: "Groups",
      data: [
        {
          groupName: "Group 1",
          owed: 31,
          currency: "$",
        },
        {
          groupName: "Group 2",
          owed: 35,
          currency: "$",
        },
        {
          groupName: "Group 3",
          owed: 400,
          currency: "$",
        },
      ],
    },
  ];

  return (
    <SectionList
      sections={placeholderData}
      style={{ flexGrow : 0}}
      renderItem={({ item: { groupName, owed, currency } }) => (
        <View style={styles.item}>
          <Card groupName={groupName} owed={owed} currency={currency} />
        </View>
      )}
      renderSectionHeader={({ section: { title } }) => (
        <View style={styles.header}>
          <Text style={styles.headerText}>{title}</Text>
          <MoveRight style={styles.headerIcon} />
        </View>
      )}
      scrollEnabled={false}
    />
  );
};

const styles = StyleSheet.create({
  header: {
    display: "flex",
    flexDirection: "row",
    justifyContent: "flex-start",
    marginLeft: 18,
    paddingTop: 5,
    gap: 8,
  },
  headerText: {
    fontSize: 22,
  },
  headerIcon: {
    width: 24,
    height: 24,
    marginTop: 4,
  },

  item: {
    padding: 10,
  },
});

export default groups;
