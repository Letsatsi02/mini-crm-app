import React from 'react';
import { View, StyleSheet } from 'react-native';
import { TextInput, Button, Text } from 'react-native-paper';
import { Formik } from 'formik';
import * as Yup from 'yup';
import { useDispatch, useSelector } from 'react-redux';
import { login } from '../../features/auth/authSlice';

const LoginSchema = Yup.object().shape({
  email: Yup.string().email('Invalid email').required('Required'),
  password: Yup.string().min(3, 'Too short').required('Required'),
});

export default function LoginScreen({ navigation }) {
  const dispatch = useDispatch();
  const auth = useSelector(s => s.auth);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Mini CRM</Text>
      <Formik
        initialValues={{ email: '', password: '' }}
        validationSchema={LoginSchema}
        onSubmit={(values) => dispatch(login(values))}
      >
        {({ handleChange, handleBlur, handleSubmit, values, errors, touched }) => (
          <>
            <TextInput label="Email" value={values.email} onChangeText={handleChange('email')} onBlur={handleBlur('email')} autoCapitalize="none" style={styles.input} />
            {touched.email && errors.email && <Text style={styles.err}>{errors.email}</Text>}
            <TextInput label="Password" value={values.password} onChangeText={handleChange('password')} onBlur={handleBlur('password')} secureTextEntry style={styles.input} />
            {touched.password && errors.password && <Text style={styles.err}>{errors.password}</Text>}
            <Button mode="contained" onPress={handleSubmit} loading={auth.loading} style={{ marginTop: 12 }}>Login</Button>
            <Button onPress={() => navigation.navigate('Register')} style={{ marginTop: 8 }}>Create account</Button>
            {auth.error && <Text style={styles.err}>{auth.error.message || auth.error}</Text>}
          </>
        )}
      </Formik>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 20 },
  title: { fontSize: 28, textAlign: 'center', marginBottom: 20 },
  input: { marginBottom: 8 },
  err: { color: 'red' }
});
