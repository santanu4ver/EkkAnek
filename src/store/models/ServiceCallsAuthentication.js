const React = require('react');
import {observable, computed, action, createTransformer} from 'mobx';
import { persist } from 'mobx-persist';
import { AsyncStorage } from "react-native"
import _ from 'lodash';
import Amplify, { Auth } from 'aws-amplify';

export default class ServiceCallsAuthentication
{
    @persist @observable apiKeysStore;
    @persist @observable apiKeysStoreAppSync;
    @observable isLoggedIn = null;
    @observable isRegistrationCodeConfirmed = null;
    @observable isSignupCodeResent = null;
    @observable isForgotPasswordCodeSent = null;
    @observable isForgotPasswordResetDone = null;
    @observable isLoggedInFromLoginInterface = null;
    @observable registrationReturn = null;
    @observable loginError = null;
    @observable registerError = null;
    @observable myListingData = null;
    @observable myListingDataLastKey = null;
    @observable loggedInUser = null;

    constructor(apiStore, appSyncStore)
    {
        this.apiKeysStore = apiStore;
        this.apiKeysStoreAppSync = appSyncStore;
    }

    @action async initializeApp()
    {
        const apiKeyStore = this.getAPIKeyStore();
        Amplify.configure({
            Auth: apiKeyStore, aws_appsync_graphqlEndpoint: this.apiKeysStoreAppSync.aws_appsync_graphqlEndpoint,
            aws_appsync_region: this.apiKeysStoreAppSync.aws_appsync_region,
            aws_appsync_authenticationType: this.apiKeysStoreAppSync.aws_appsync_authenticationType,
            aws_appsync_apiKey: this.apiKeysStoreAppSync.aws_appsync_apiKey});

        this.loadUserFromStorage();
    }

    @action async signInToAWS(email, password, successCallback, failCallback)
    {
        Auth.signIn(email, password)
        .then(user => {
            this.setUserConfirmationFromLoginInterface(user);
            successCallback(user);
        })
        .catch(e => {
            failCallback(e.message);
        });
    }

    @action async signOut(successCallback, failCallback)
    {
        try {
            const currentUser = Auth.userPool.getCurrentUser();
            await currentUser.signOut();
            this.clearLoginFootprint();
            if (successCallback != null) successCallback();
        } catch (err) {
            console.log('error while create user: ', err);
            if (failCallback != null) failCallback(err);
        }
    }

    @action async registerToAWS(email, phone, password, successCallback, failCallback)
    {
        Auth.signUp({
            username: email,
            password: password,
            attributes: {
                email: email,
                phone_number: phone
            }
        })
        .then(serverObject => {
            this.setRegistrationReturn(serverObject);
            successCallback(serverObject);
        })
        .catch(e => {
            failCallback(e.message);
        });
    }

    @action async checkUserAuthState(callback)
    {
        try 
        {
            //this.setUserState(null); //temp to check login
            const user = await Auth.currentAuthenticatedUser();
            if (user) this.setUserConfirmationFromLoginInterface(user);
            else this.setUserConfirmationFromLoginInterface(null);
            if (callback != null) callback(this.loggedInUser);
        }
        catch (err) 
        {
            console.log('error: ', err);
            this.setUserConfirmationFromLoginInterface(null);
            if (callback != null) callback(null);
        }
    }

    @action async forgotPassword(email, successCallback, failCallback)
    {
        Auth.forgotPassword(email)
        .then(() => {
            successCallback();
        })
        .catch(e => {
            failCallback(e.message);
        });
    }

    @action async forgotPasswordSubmit(email, code, password, successCallback, failCallback)
    {
        Auth.forgotPasswordSubmit(email, code, password)
        .then(() => {
            successCallback();
        })
        .catch(e => {
            failCallback(e.message);
        });
    }

    @action async registerToAWS(email, phone, password, successCallback, failCallback)
    {
        Auth.signUp({
            username: email,
            password: password,
            attributes: {
                email: email,
                phone_number: phone
            }
        })
        .then(serverObject => {
            successCallback(serverObject);
        })
        .catch(e => {
            failCallback(e.message);
        });
    }

    @action async confirmSignupCodeToAWS(email, code, successCallback, failCallback)
    {
        Auth.confirmSignUp(email, code)
        .then(value => {
            successCallback(value);
        })
        .catch(e => {
            failCallback(e.message);
        });
    }

    @action async resendSignupCodeToAWS(email, successCallback, failCallback)
    {
        Auth.resendSignUp(email)
        .then(value => {
            successCallback(value);
        })
        .catch(e => {
            failCallback(e.message);
        });
    }

    @computed get isMyListingUpdated()
    {
        return "Hello Gandus!";
    }

    async loadUserFromStorage()
    {
        const savedUser = await AsyncStorage.getItem('@EkkAnekStorage:loggedInUser');
        this.loggedInUser = JSON.parse(savedUser);
    }

    setUserConfirmationFromLoginInterface(user)
    {
        console.log('logged in:', user);
        if (user) this.loggedInUser = user;
        this.isLoggedInFromLoginInterface = true;
    }

    clearLoginFootprint()
    {
        this.isLoggedIn = false;
        this.loggedInUser = null;
        AsyncStorage.setItem('@EkkAnekStorage:loggedInUser', '');
    }

    setRegistrationReturn(data)
    {
        console.log('registration data ', data);
        this.registrationReturn = data;
    }

    setLoginErrorMessage(message)
    {
        this.loginError = message;
    }

    getAPIKeyStore()
    {
        return this.apiKeysStore;
    }
}