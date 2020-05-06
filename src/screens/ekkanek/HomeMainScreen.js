const React = require('react');

import { observer } from 'mobx-react';
import { Component } from 'react';
import { TabView } from 'react-native-tab-view';
import { Dimensions, Image } from 'react-native';

import EventsScreen from './EventsScreen';
import EventAddScreen from './EventAddScreen';

const icoEkkAnek = require('./../../images/icoEkkAnek.png');

let {width} = Dimensions.get('window');

@observer
class HomeMainScreen extends Component
{
    constructor(props) 
    {
      super(props);

      this.state = {
        index: 1,
        routes: [
          { key: 'add', title: 'Add'},
          { key: 'events', title: 'Events' },
          { key: 'zone', title: 'Zone' },
          { key: 'mine', title: 'My Items' },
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

    renderIcon = ({ route }) => {
      switch (route.key) {
        case 'add':
          return <Image source={icoEkkAnek}/>;
        default:
          return null;
      }
    };

    render()
    {
      return (
        <TabView
          renderIcon={this.renderIcon}
          onIndexChange={this.handleIndexChange}
          navigationState={this.state}
          renderScene={this.renderScene}
          initialLayout={{width: width}}/>
        );
    }

    handleIndexChange = (index) => 
    {
      this.setState({ index });
    }
}

module.exports = HomeMainScreen;