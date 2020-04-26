const React = require('react');
import ServiceCallsAuthentication from '../store/models/ServiceCallsAuthentication';

class RootStores
{
    constructor() 
    {
        this.serviceAuthentication = new ServiceCallsAuthentication(null, null);
    }
}

// Instantiate the counter store.
const rootStores = new RootStores()
// Create a React Context with the counter store instance.
export const RootStoresContext = React.createContext(rootStores)