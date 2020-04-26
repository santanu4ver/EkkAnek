const React = require('react');

import {Navigation} from 'react-native-navigation';
import { Component } from 'react';
import { View, Text } from 'react-native';
import { observer, inject } from 'mobx-react';
import { RootStoresContext } from '../../store/RootStores';

@observer
class ZeroStepScreen extends Component
{
    static contextType = RootStoresContext;
    constructor(props) 
    {
        super(props);
    }

    renderLoaded()
    {
        /*if (!isWelcomeCalled && !isLoginCalled)
        {
            return <Loader size="large"/>;
        }*/
        this.changeToLoginView();
    }

    changeToLoginView()
    {
        Navigation.setRoot({
            root: {
                stack: {
                    children: [
                        {
                            component: {
                                name: 'com.ekkanek.LoginScreen',
                                passProps:
                                {
                                    rootStores: this.context
                                }
                            }
                        }
                    ]
                }
            }
        });
    }

    changeToWelcomeView()
    {
        Navigation.setRoot({
            root: {
                stack: {
                    children: [
                        {
                            component: {
                                name: 'com.ekkanek.EventsScreen',
                                options: { // Optional options object to configure the screen
                                    topBar: {
                                        visible: true
                                    }
                                },
                                passProps: 
                                {
                                    rootStores: this.context
                                }
                            }
                        }
                    ]
                }
            }
        });
    }

    render()
    {
        return (
        <View>{this.renderLoaded()}</View>
        );
    }
}

module.exports = ZeroStepScreen;