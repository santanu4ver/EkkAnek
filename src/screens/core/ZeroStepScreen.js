const React = require('react');

import {Navigation} from 'react-native-navigation';
import { Component } from 'react';
import { View, Text } from 'react-native';
import { autorun } from 'mobx';
import { observer, inject } from 'mobx-react';
import { RootStoresContext } from '../../store/RootStores';
import Loader from '../../components/Loader';

let isWelcomeCalled = false;
let isLoginCalled = false;

var moreIcon;

@observer
class ZeroStepScreen extends Component
{
    static contextType = RootStoresContext;
    constructor(props) 
    {
        super(props);
    }

    async componentDidMount()
    {
        try
        {
            await this.context.serviceAuthentication.initializeApp();
            await this.context.serviceAuthentication.checkUserAuthState();
        }
        catch(e)
        {
            console.log(e);
        }
    }

    renderLoaded()
    {
        if (!isWelcomeCalled && !isLoginCalled)
        {
            return <Loader size="large"/>;
        }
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
        autorun(() => 
        {
            if (this.context.serviceAuthentication.isLoggedIn)
            {
                console.log('logged in user');
                this.changeToWelcomeView();
            }
            else
            {
                this.changeToLoginView();
            }
        })

        return (
        <View style={styles.root}>
            {this.renderLoaded()}
        </View>
        );
    }
}

module.exports = ZeroStepScreen;

const styles = 
{
    root: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: '#e8e8e8',
    },
    bar: {
      flex: 1,
      flexDirection: 'column',
      backgroundColor: '#e8e8e8',
      justifyContent: 'space-between'
    },
    h1: {
      fontSize: 24,
      textAlign: 'center',
      margin: 30
    },
    footer: {
      fontSize: 10,
      color: '#888',
      marginTop: 10
    }
 };