import React from 'react';
import { View, StyleSheet } from 'react-native';
import { TextInput, Button } from 'react-native-paper';
import { Formik } from 'formik';
import * as Yup from 'yup';
import { useDispatch } from 'react-redux';
import { addCustomer, updateCustomer } from '../../features/customers/customersSlice';

const Schema = Yup.object().shape({ name: Yup.string().required('Required') });

export default function CustomerForm({ route, navigation }) {
  const dispatch = useDispatch();
  const editing = route?.params?.customer || null;

  return (
    <View style={styles.container}>
      <Formik
        initialValues={{ name: editing?.name || '', email: editing?.email || '', phone: editing?.phone || '', company: editing?.company || '' }}
        validationSchema={Schema}
        onSubmit={(values) => {
          if (editing) dispatch(updateCustomer({ id: editing.id, data: values }));
          else dispatch(addCustomer(values));
          navigation.goBack();
        }}
      >
        {({ handleChange, handleBlur, handleSubmit, values }) => (
          <>
            <TextInput label="Name" value={values.name} onChangeText={handleChange('name')} style={styles.input} />
            <TextInput label="Email" value={values.email} onChangeText={handleChange('email')} style={styles.input} />
            <TextInput label="Phone" value={values.phone} onChangeText={handleChange('phone')} style={styles.input} />
            <TextInput label="Company" value={values.company} onChangeText={handleChange('company')} style={styles.input} />
            <Button mode="contained" onPress={handleSubmit}>Save</Button>
          </>
        )}
      </Formik>
    </View>
  );
}

const styles = StyleSheet.create({ container: { flex:1, padding:16 }, input: { marginBottom: 12 } });
