const React = require('react');

import { Navigation } from 'react-native-navigation';
import { observer } from 'mobx-react';
import { Component } from 'react';
import { View, Text, TouchableOpacity, Dimensions } from 'react-native';
import RootHandlers from '../../store/RootHandler';
import { RootStoresContext } from '../../store/RootStores';

const styles = 
{
    root: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: '#dfe5e8'
    }
}

let {width} = Dimensions.get('window');

@observer
class EventsScreen extends Component
{
    constructor(props) 
    {
      super(props);
      this.rootStores = this.props.rootStores;

      this.onClickLogout = this.onClickLogout.bind(this);

      this.state = {
        userid: null
      };
    }

    render()
    {
        return (
            <View style={styles.root}>
                <TouchableOpacity style={{width:width * .8, padding: 12, alignItems:'center', marginBottom: 20}}
                    onPress={this.onClickLogout}>
                    <Text style={{fontSize: 17, fontWeight: '600'}}>LOGOUT</Text>
                </TouchableOpacity>
            </View>
        );
    }

    async onClickLogout() 
    {
      try
      {
        await this.rootStores.serviceAuthentication.signOut(this.onLogoutSuccess);
      }
      catch(e)
      {
        console.log(e);
      }
    }

    onLogoutSuccess = () =>
    {
      this.rootStores.serviceAuthentication.isLoggedIn = false;
      this.rootStores.serviceCallsPlayground.loggedInUserDetails = null;
      RootHandlers.setRootLogin(this.rootStores);
    }
}

module.exports = EventsScreen;