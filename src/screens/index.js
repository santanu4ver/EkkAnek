const React = require('react');
import { gestureHandlerRootHOC } from 'react-native-gesture-handler';
const { Navigation } = require('react-native-navigation');

import EventsScreen from './ekkanek/EventsScreen';
import EventAddScreen from './ekkanek/EventAddScreen';

function registerScreens() 
{
    Navigation.registerComponent('com.ekkanek.ZeroStepScreen', () => require('./core/ZeroStepScreen'));
    Navigation.registerComponent('com.ekkanek.LoginScreen', () => require('./ekkanek/LoginScreen'));
    Navigation.registerComponent('com.ekkanek.HomeMainScreen', () => require('./ekkanek/HomeMainScreen'));
    Navigation.registerComponent('com.ekkanek.ForgotPasswordScreen', () => require('./ekkanek/ForgotPasswordScreen'));
    Navigation.registerComponent('com.ekkanek.RegistrationScreen', () => require('./ekkanek/RegistrationScreen'));
    Navigation.registerComponent('com.ekkanek.RegistrationConfirmationScreen', () => require('./ekkanek/RegistrationConfirmationScreen'));
    Navigation.registerComponent('com.ekkanek.PickerLightBox', () => require('../components/dialogs/PickerLightBox'));
    Navigation.registerComponent('com.ekkanek.FormCalendar', () => require('../components/dialogs/FormCalendar'));
    Navigation.registerComponent('com.ekkanek.FormMultiPicker', () => require('../components/dialogs/FormMultiPicker'));
    Navigation.registerComponent('com.ekkanek.FormAutoCompletionList', () => require('../components/dialogs/FormAutoCompletionList'));
    Navigation.registerComponent('com.ekkanek.UserProfile', () => require('./ekkanek/UserProfile'));
    
    //Navigation.registerComponent('com.ekkanek.EventsScreen', () => gestureHandlerRootHOC(EventsScreen));
    //Navigation.registerComponent('com.ekkanek.EventAddScreen', () => gestureHandlerRootHOC(EventAddScreen));
}

module.exports = 
{
    registerScreens
};