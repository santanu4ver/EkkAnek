const React = require('react');

import {Navigation} from 'react-native-navigation';
import { Component } from 'react';
import { View, Text } from 'react-native';
import { observer } from 'mobx-react';
import { autorun } from 'mobx';
import { RootStoresContext } from '../../store/RootStores';
import Loader from '../../components/Loader';
import RootHandlers from '../../store/RootHandler';
import Entypo from 'react-native-vector-icons/Entypo';
import ConstantIcons from '../../utils/ConstantIcons';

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
        this.context.serviceCallsPlayground.loggedInUserDetails = user;
    }

    populateIcons = () =>
    {
        return new Promise(function (resolve, reject) {
        Promise.all(
            [
                Entypo.getImageSource('dots-three-vertical', 18),
                Entypo.getImageSource('heart-outlined', 18),
                Entypo.getImageSource('cycle', 22),
                Entypo.getImageSource('camera', 32),
                Entypo.getImageSource('check', 22)
            ]
        ).then((values) => {
            moreIcon = values[0];
            ConstantIcons.favIcon = values[1];
            ConstantIcons.refreshIcon = values[2];
            ConstantIcons.cameraIcon = values[3];
            ConstantIcons.checkIcon = values[4];
            resolve(true);
        }).catch((error) => {
            console.log(error);
            reject(error);
        }).done();
        });
    };

    async changeBeforeWelcomeView()
    {
        if (!ConstantIcons.favIcon)
        {
            this.populateIcons().then(() => {
                this.changeToWelcomeView();
            }).catch((error) => {
                console.error(error);
            });
        }
        else
        {
            this.changeToWelcomeView();
        }
    }
    
    render()
    {
        autorun(() => 
        {
            if (this.context.serviceAuthentication.isLoggedIn && !isWelcomeCalled && isStartupUserStateChecked)
            {
                isWelcomeCalled = true;
                this.changeBeforeWelcomeView();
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