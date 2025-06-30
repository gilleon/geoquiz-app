import { Platform, ToastAndroid } from 'react-native';
import Toast from 'react-native-toast-message';

const showAndroidToast = (message: string, duration: number) => {
  ToastAndroid.show(message, duration);
};

const showIOSToast = (type: 'success' | 'error' | 'info', text1: string, text2: string, duration: number) => {
  Toast.show({ type, text1, text2, visibilityTime: duration, position: 'top', topOffset: 50 });
};

export const showToast = (message: string, duration: 'SHORT' | 'LONG' = 'LONG') => {
  const androidDuration = duration === 'SHORT' ? ToastAndroid.SHORT : ToastAndroid.LONG;
  const iosDuration = duration === 'SHORT' ? 2000 : 4000;

  if (Platform.OS === 'android') {
    showAndroidToast(message, androidDuration);
  } else {
    showIOSToast('info', 'Quiz Info', message, iosDuration);
  }
};

export const showSuccessToast = (message: string, explanation?: string) => {
  const fullMessage = explanation ? `${message}\n${explanation}` : message;
  
  if (Platform.OS === 'android') {
    showAndroidToast(fullMessage, ToastAndroid.LONG);
  } else {
    showIOSToast('success', message, explanation || '', 4000);
  }
};

export const showErrorToast = (message: string, explanation?: string) => {
  const fullMessage = explanation ? `${message}\n${explanation}` : message;
  
  if (Platform.OS === 'android') {
    showAndroidToast(fullMessage, ToastAndroid.LONG);
  } else {
    showIOSToast('error', message, explanation || '', 4000);
  }
};

export const showInfoToast = (message: string) => {
  if (Platform.OS === 'android') {
    showAndroidToast(message, ToastAndroid.SHORT);
  } else {
    showIOSToast('info', 'Info', message, 2000);
  }
};