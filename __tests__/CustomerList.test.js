import React from 'react';
import { render } from '@testing-library/react-native';
import CustomerListScreen from '../src/screens/Customers/CustomerListScreen';
import { Provider } from 'react-redux';
import configureStore from 'redux-mock-store';

const mockStore = configureStore([]);

test('renders customer list', () => {
  const store = mockStore({ customers: { items: [{ id:1, name:'Acme', email:'a@a.com' }], loading:false, page:1, total:1 }, auth: { token: 'fake' } });
  const tree = render(
    <Provider store={store}>
      <CustomerListScreen />
    </Provider>
  );
  expect(tree.getByText('Acme')).toBeTruthy();
});
