import AsyncStorage from '@react-native-async-storage/async-storage';

const TOKEN_KEY = 'mini_crm_token';
const USER_KEY = 'mini_crm_user';

export const saveToken = async (token) => {
  try { await AsyncStorage.setItem(TOKEN_KEY, token); }
  catch(e){ console.error('saveToken', e); }
};

export const getToken = async () => {
  try { return await AsyncStorage.getItem(TOKEN_KEY); }
  catch(e){ console.error('getToken', e); return null; }
};

export const removeToken = async () => {
  try { await AsyncStorage.removeItem(TOKEN_KEY); }
  catch(e){ console.error('removeToken', e); }
};

export const saveUser = async (user) => {
  try { await AsyncStorage.setItem(USER_KEY, JSON.stringify(user)); }
  catch(e){ console.error('saveUser', e); }
};
export const getUser = async () => {
  try { const v = await AsyncStorage.getItem(USER_KEY); return v ? JSON.parse(v) : null; }
  catch(e){ console.error('getUser', e); return null; }
};
export const removeUser = async () => {
  try { await AsyncStorage.removeItem(USER_KEY); }
  catch(e){ console.error('removeUser', e); }
};
