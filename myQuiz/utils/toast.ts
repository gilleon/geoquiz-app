import { Platform, ToastAndroid } from 'react-native';
import Toast from 'react-native-toast-message';

export const showToast = (message: string, duration: 'SHORT' | 'LONG' = 'LONG') => {
  if (Platform.OS === 'android') {
    const toastDuration = duration === 'SHORT' ? ToastAndroid.SHORT : ToastAndroid.LONG;
    ToastAndroid.show(message, toastDuration);
  } else {
    // For iOS, use react-native-toast-message
    Toast.show({
      type: 'info',
      text1: 'Quiz Info',
      text2: message,
      visibilityTime: duration === 'SHORT' ? 2000 : 4000,
      position: 'top',
    });
  }
};

export const showSuccessToast = (message: string, explanation?: string) => {
  const fullMessage = explanation ? `${message}\n${explanation}` : message;
  
  if (Platform.OS === 'android') {
    ToastAndroid.show(fullMessage, ToastAndroid.LONG);
  } else {
    // For iOS, use react-native-toast-message with success styling
    Toast.show({
      type: 'success',
      text1: message,
      text2: explanation || '',
      visibilityTime: 4000,
      position: 'top',
    });
  }
};

export const showErrorToast = (message: string, explanation?: string) => {
  const fullMessage = explanation ? `${message}\n${explanation}` : message;
  
  if (Platform.OS === 'android') {
    ToastAndroid.show(fullMessage, ToastAndroid.LONG);
  } else {
    // For iOS, use react-native-toast-message with error styling
    Toast.show({
      type: 'error',
      text1: message,
      text2: explanation || '',
      visibilityTime: 4000,
      position: 'top',
    });
  }
};

export const showInfoToast = (message: string) => {
  if (Platform.OS === 'android') {
    ToastAndroid.show(message, ToastAndroid.SHORT);
  } else {
    Toast.show({
      type: 'info',
      text1: 'Info',
      text2: message,
      visibilityTime: 2000,
      position: 'bottom',
    });
  }
};