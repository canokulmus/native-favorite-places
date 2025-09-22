import { View, Text, StyleSheet } from 'react-native';

const PlaceDetails = () => {
  return (
    <View style={styles.rootContainer}>
      <Text>PlaceDetails</Text>
    </View>
  );
};

export default PlaceDetails;

const styles = StyleSheet.create({
  rootContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  },
});