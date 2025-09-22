import { View, Text, StyleSheet } from 'react-native';

const PlaceForm = () => {
  return (
    <View style={styles.rootContainer}>
      <Text>PlaceForm</Text>
    </View>
  );
};

export default PlaceForm;

const styles = StyleSheet.create({
  rootContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  },
});