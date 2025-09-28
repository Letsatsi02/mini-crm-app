import React from 'react';
import { View, StyleSheet } from 'react-native';
import { TextInput, Button, Text } from 'react-native-paper';
import { Formik } from 'formik';
import * as Yup from 'yup';
import { useDispatch, useSelector } from 'react-redux';
import { register } from '../../features/auth/authSlice';

const RegisterSchema = Yup.object().shape({
  name: Yup.string().required('Required'),
  email: Yup.string().email('Invalid email').required('Required'),
  password: Yup.string().min(3, 'Too short').required('Required'),
});

export default function RegisterScreen({ navigation }) {
  const dispatch = useDispatch();
  const { loading, error } = useSelector(state => state.auth);
  
  return (
    <View style={styles.container}>
      <Formik
        initialValues={{ name: '', email: '', password: '' }}
        validationSchema={RegisterSchema}
        onSubmit={(values) => {
          console.log('Submitting registration:', values);
          dispatch(register(values));
        }}
      >
        {({ handleChange, handleBlur, handleSubmit, values, errors, touched }) => (
          <>
            <TextInput label="Name" value={values.name} onChangeText={handleChange('name')} onBlur={handleBlur('name')} style={styles.input} />
            {touched.name && errors.name && <Text style={styles.err}>{errors.name}</Text>}
            <TextInput label="Email" value={values.email} onChangeText={handleChange('email')} onBlur={handleBlur('email')} autoCapitalize="none" style={styles.input} />
            {touched.email && errors.email && <Text style={styles.err}>{errors.email}</Text>}
            <TextInput label="Password" value={values.password} onChangeText={handleChange('password')} onBlur={handleBlur('password')} secureTextEntry style={styles.input} />
            {touched.password && errors.password && <Text style={styles.err}>{errors.password}</Text>}
            {error && <Text style={styles.err}>{error.error || error.message || 'Registration failed'}</Text>}
            <Button mode="contained" onPress={handleSubmit} loading={loading} disabled={loading}>
              {loading ? 'Creating...' : 'Create account'}
            </Button>
            <Button onPress={() => navigation.goBack()} style={{ marginTop: 8 }}>Back to login</Button>
          </>
        )}
      </Formik>
    </View>
  );
}

const styles = StyleSheet.create({ container: { flex:1, justifyContent:'center', padding:20 }, input:{marginBottom:8}, err:{color:'red'} });
