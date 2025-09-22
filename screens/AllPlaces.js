import { View, Text, StyleSheet } from 'react-native';
import PlacesList from './Places/PlacesList';

const AllPlaces = () => {
  return (<PlacesList/>);
};

export default AllPlaces;

const styles = StyleSheet.create({
  rootContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  },
});