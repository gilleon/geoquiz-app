import { Platform, ToastAndroid, Alert } from 'react-native';

export const showToast = (message: string, duration: 'SHORT' | 'LONG' = 'LONG') => {
  if (Platform.OS === 'android') {
    const toastDuration = duration === 'SHORT' ? ToastAndroid.SHORT : ToastAndroid.LONG;
    ToastAndroid.show(message, toastDuration);
  } else {
    // For iOS, use Alert as fallback
    Alert.alert('Info', message);
  }
};

export const showSuccessToast = (message: string, explanation?: string) => {
  const fullMessage = explanation ? `${message}\n${explanation}` : message;
  showToast(fullMessage, 'LONG');
};

export const showErrorToast = (message: string, explanation?: string) => {
  const fullMessage = explanation ? `${message}\n${explanation}` : message;
  showToast(fullMessage, 'LONG');
};