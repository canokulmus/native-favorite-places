import { View, Text, StyleSheet } from 'react-native';
import PlaceForm from './Places/PlaceForm';

const AddPlace = () => {
  return (<PlaceForm />);
};

export default AddPlace;

const styles = StyleSheet.create({
  rootContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  },
});