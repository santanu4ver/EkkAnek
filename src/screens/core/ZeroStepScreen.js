const React = require('react');

import {Navigation} from 'react-native-navigation';
import { Component } from 'react';
import { View, Text } from 'react-native';
import { observer } from 'mobx-react';
import { autorun } from 'mobx';
import { RootStoresContext } from '../../store/RootStores';
import Loader from '../../components/Loader';
import RootHandlers from '../../store/RootHandler';

let isWelcomeCalled = false;
let isLoginCalled = false;
let isStartupUserStateChecked = false;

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
            await this.context.serviceAuthentication.checkUserAuthState(this.onUserLoginStateChecked);
        }
        catch(e)
        {
            console.log(e);
        }
    }

    renderLoaded()
    {
        console.log("render loaded");
        if (!isWelcomeCalled && !isLoginCalled)
        {
            return <Loader size="large"/>;
        }
    }

    changeToLoginView()
    {
        RootHandlers.setRootLogin(this.context);
    }

    changeToWelcomeView()
    {
        RootHandlers.setRootMain(this.context);
    }

    onUserLoginStateChecked = (user) =>
    {
        isStartupUserStateChecked = true;
        this.context.serviceAuthentication.isLoggedIn = user ? true : false;
    }
    
    render()
    {
        autorun(() => 
        {
            if (this.context.serviceAuthentication.isLoggedIn && !isWelcomeCalled && isStartupUserStateChecked)
            {
                isWelcomeCalled = true;
                this.changeToWelcomeView();
            }
            else if (!this.context.serviceAuthentication.isLoggedIn && !isLoginCalled && isStartupUserStateChecked)
            {
                isLoginCalled = true;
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