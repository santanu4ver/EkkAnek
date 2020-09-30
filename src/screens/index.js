const React = require('react');
const { Navigation } = require('react-native-navigation');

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
    Navigation.registerComponent('com.ekkanek.PostingDetails', () => require('./ekkanek/PostingDetails'));
    Navigation.registerComponent('com.ekkanek.PostingDetailsNavbar', () => require('../components/PostingDetailsNavbar'));
    Navigation.registerComponent('com.ekkanek.ProfileViewLightBox', () => require('../components/dialogs/ProfileViewLightBox'));
}

module.exports = 
{
    registerScreens
};