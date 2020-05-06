const React = require('react');
import ServiceCallsAuthentication from '../store/models/ServiceCallsAuthentication';
import ServiceCallsPlayground from '../store/models/ServiceCallsPlayground';
import AWSConfig from './models/AWSConfig';
import AWSAppSyncConfig from './models/AWSAppSyncConfig';

class RootStores
{
    constructor() 
    {
        this.serviceAuthentication = new ServiceCallsAuthentication(AWSConfig, AWSAppSyncConfig);
        this.serviceCallsPlayground = new ServiceCallsPlayground(AWSAppSyncConfig)
    }
}

// Instantiate the counter store.
const rootStores = new RootStores()
// Create a React Context with the counter store instance.
export const RootStoresContext = React.createContext(rootStores)