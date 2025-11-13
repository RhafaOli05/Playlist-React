import React from 'react';
import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  cardContainer: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    margin: 10,
    padding: 10,
    elevation: 5,
  },
  image: {
    width: 80,
    height: 80,
    borderRadius: 40,
    marginRight: 10,
  },
  textContainer: {
    justifyContent: 'center',
  },
  name: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  class: {
    fontSize: 14,
    color: 'gray',
  },
  code: {
    fontSize: 12,
    color: 'gray',
  },
  rota: {
    fontSize: 14,
    color: '#007bff',
  },
  description: {
    fontSize: 12,
    color: '#555',
    marginTop: 5,
  },
});

export default styles;