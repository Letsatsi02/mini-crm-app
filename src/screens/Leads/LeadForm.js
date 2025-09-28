import React from 'react';
import { View, StyleSheet } from 'react-native';
import { TextInput, Button, Menu, Text } from 'react-native-paper';
import { Formik } from 'formik';
import * as Yup from 'yup';
import { useDispatch, useSelector } from 'react-redux';
import { addLead, updateLead } from '../../features/leads/leadsSlice';

const Schema = Yup.object().shape({ title: Yup.string().required('Required') });

const STATUS_OPTIONS = ['New', 'Contacted', 'Converted', 'Lost'];

export default function LeadForm({ route, navigation }) {
  const dispatch = useDispatch();
  const { loading, error } = useSelector(state => state.leads);
  const lead = route.params?.lead || null;
  const customerId = route.params?.customerId || lead?.customerId;

  return (
    <View style={styles.container}>
      <Formik
        initialValues={{ title: lead?.title || '', description: lead?.description || '', status: lead?.status || 'New', value: lead?.value || '' }}
        validationSchema={Schema}
        onSubmit={async (values, { setSubmitting }) => {
          console.log('=== FORM SUBMISSION STARTED ===');
          console.log('Form values:', values);
          console.log('Customer ID:', customerId);
          console.log('Is editing existing lead:', !!lead);
          
          if (!customerId) {
            console.error('No customer ID provided!');
            alert('Error: No customer selected');
            setSubmitting(false);
            return;
          }
          
          const payload = { ...values, customerId, createdAt: lead?.createdAt || new Date().toISOString() };
          console.log('Final payload:', payload);
          
          try {
            if (lead) {
              console.log('Updating existing lead...');
              await dispatch(updateLead({ id: lead.id, data: payload })).unwrap();
            } else {
              console.log('Adding new lead...');
              await dispatch(addLead(payload)).unwrap();
            }
            console.log('Lead saved successfully!');
            navigation.goBack();
          } catch (err) {
            console.error('Failed to save lead:', err);
            alert('Failed to save lead: ' + (err.message || 'Unknown error'));
          } finally {
            setSubmitting(false);
          }
        }}
      >
        {({ handleChange, handleBlur, handleSubmit, values, errors, touched }) => (
          <>
            <TextInput label="Title" value={values.title} onChangeText={handleChange('title')} style={styles.input} />
            {touched.title && errors.title && <Text style={styles.error}>{errors.title}</Text>}
            <TextInput label="Description" value={values.description} onChangeText={handleChange('description')} multiline style={styles.input} />
            <TextInput label="Value" value={String(values.value)} onChangeText={handleChange('value')} keyboardType="numeric" style={styles.input} />
            <TextInput label="Status" value={values.status} onChangeText={handleChange('status')} style={styles.input} />
            {error && <Text style={styles.error}>{error.error || error.message || 'Failed to save lead'}</Text>}
            <Button 
              mode="contained" 
              onPress={() => {
                console.log('=== SAVE BUTTON CLICKED ===');
                console.log('Form values before submit:', values);
                handleSubmit();
              }} 
              loading={loading} 
              disabled={loading}
            >
              {loading ? 'Saving...' : 'Save Lead'}
            </Button>
          </>
        )}
      </Formik>
    </View>
  );
}

const styles = StyleSheet.create({ container: { flex:1, padding:16 }, input: { marginBottom: 12 }, error: { color: 'red', marginBottom: 8 } });
