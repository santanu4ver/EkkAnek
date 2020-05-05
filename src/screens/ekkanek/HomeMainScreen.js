const React = require('react');

import { Navigation } from 'react-native-navigation';
import { observer } from 'mobx-react';
import { Component } from 'react';
import { TabView, TabBar, SceneMap } from 'react-native-tab-view';
import { View, Text, TouchableOpacity, Dimensions, StatusBar } from 'react-native';

import EventsScreen from './EventsScreen';

import RootHandlers from '../../store/RootHandler';

const styles = 
{
    root: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: '#dfe5e8'
    },
    container: {
        marginTop: StatusBar.currentHeight,
      }
}

  
  const SecondRoute = () => (
    <View style={[styles.root, { backgroundColor: '#673ab7' }]} />
  );

let {width} = Dimensions.get('window');

@observer
class HomeMainScreen extends Component
{
    constructor(props) 
    {
      super(props);
      this.rootStores = this.props.rootStores;

      this.onClickLogout = this.onClickLogout.bind(this);

      this.state = {
        index: 0,
        routes: [
          { key: 'first', title: 'First' },
          { key: 'second', title: 'Second' },
        ]
      };
    }

    

    _handleIndexChange = index => this.setState({ index });

    renderScene = ({ route }) => {
      switch (route.key) {
        case 'first':
          return <EventsScreen {...this.props}/>;
        case 'second':
          return <SecondRoute />;
        default:
          return null;
      }
    };

    render()
    {
      console.log('HOME MAIN SCREEN LOADED');
        return (
                <TabView
                    onIndexChange={this._handleIndexChange}
                    navigationState={this.state}
                    renderScene={this.renderScene}
                    initialLayout={{width: width}}
                    style={styles.container}
                />
            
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
      RootHandlers.setRootLogin(this.rootStores);
    }
}

module.exports = HomeMainScreen;