const React = require('react');

import { observer } from 'mobx-react';
import { Component } from 'react';
import { TabView } from 'react-native-tab-view';
import { View, Dimensions, StatusBar } from 'react-native';

import EventsScreen from './EventsScreen';
import EventAddScreen from './EventAddScreen';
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
      marginTop: StatusBar.currentHeight
    }
}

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
        index: 1,
        routes: [
          { key: 'add', title: 'Add' },
          { key: 'events', title: 'Events' },
        ]
      };
    }

    renderScene = ({ route }) => {
      switch (route.key) {
        case 'add':
          return <EventAddScreen {...this.props}/>;
        case 'events':
          return <EventsScreen {...this.props}/>;
        default:
          return null;
      }
    };

    render()
    {
      return (
        <TabView
          onIndexChange={this.handleIndexChange}
          navigationState={this.state}
          renderScene={this.renderScene}
          initialLayout={{width: width}}
          style={styles.container}/>
        );
    }

    handleIndexChange = (index) => 
    {
      this.setState({ index });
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