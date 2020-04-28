const React = require('react');
const { Navigation } = require('react-native-navigation');

function registerScreens() 
{
    Navigation.registerComponent('com.ekkanek.ZeroStepScreen', () => require('./core/ZeroStepScreen'));
    Navigation.registerComponent('com.ekkanek.LoginScreen', () => require('./ekkanek/LoginScreen'));
    Navigation.registerComponent('com.ekkanek.EventsScreen', () => require('./ekkanek/EventsScreen'));
    Navigation.registerComponent('com.ekkanek.ForgotPasswordScreen', () => require('./ekkanek/ForgotPasswordScreen'));
    Navigation.registerComponent('com.ekkanek.RegistrationScreen', () => require('./ekkanek/RegistrationScreen'));
    Navigation.registerComponent('com.ekkanek.RegistrationConfirmationScreen', () => require('./ekkanek/RegistrationConfirmationScreen'));
}

module.exports = 
{
    registerScreens
};