const React = require('react');
import ServiceCallsAuthentication from '../store/models/ServiceCallsAuthentication';
import AWSConfig from './models/AWSConfig';
import AWSAppSyncConfig from './models/AWSAppSyncConfig';

class RootStores
{
    constructor() 
    {
        this.serviceAuthentication = new ServiceCallsAuthentication(AWSConfig, AWSAppSyncConfig);
    }
}

// Instantiate the counter store.
const rootStores = new RootStores()
// Create a React Context with the counter store instance.
export const RootStoresContext = React.createContext(rootStores)