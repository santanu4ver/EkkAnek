const React = require('react');
import {observable, computed, action, createTransformer} from 'mobx';
import { persist } from 'mobx-persist';
import { AsyncStorage } from "react-native"

export default class ServiceCallsAuthentication
{
    @persist @observable apiKeysStore;
    @persist @observable apiKeysStoreAppSync;
    @observable isLoggedIn = "gandu";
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

    @computed get isMyListingUpdated()
    {
        return "Hello Gandus!";
    }
}