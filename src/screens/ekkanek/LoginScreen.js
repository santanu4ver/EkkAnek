const React = require('react');
import JoinAppStyles from '../../styles/JoinAppStyles';
import Constants from '../../utils/Constants';
import Utils from "../../utils/Utils";
import { observer } from 'mobx-react';
import Loader from '../../components/Loader';
import { Navigation } from 'react-native-navigation';
import RootHandlers from '../../store/RootHandler';

const { Component } = require('react');
const { View, TextInput, TouchableOpacity, Text, Alert, Dimensions, Keyboard } = require('react-native');

let isErrorAlertShown = false;
let {width} = Dimensions.get('window');

const styles = 
{
    root: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: '#dfe5e8'
    },
    subRoot: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      marginTop: 160
    },
    indicator: {
      position: 'absolute',
      left: 0,
      right: 0,
      top: 0,
      bottom: 0,
      alignItems: 'center',
      justifyContent: 'center'
    }
}

@observer
class LoginScreen extends Component 
{
    constructor(props) 
    {
      super(props);
      this.rootStores = this.props.rootStores;

      this.onClickForgotPassScreen = this.onClickForgotPassScreen.bind(this);
      this.onClickRegister = this.onClickRegister.bind(this);
      this.onClickLogin = this.onClickLogin.bind(this);

      this.state = {
        userid: null,
        password: null,
        isConnecting: false
      };
    }

    render() 
    {
      return (
        <View style={styles.root}>
          <View style={styles.subRoot}>
            <TextInput style={[JoinAppStyles.formInputTransparent, {width: width * .8, marginBottom: 20}]} placeholder="Email"
              onChangeText={userid => this.setState({userid})}
              keyboardType='email-address'/>
            <TextInput style={[JoinAppStyles.formInputTransparent, {width: width * .8}]} placeholder="Password"
              onChangeText={password => this.setState({password})} 
              secureTextEntry={true}/>
            <TouchableOpacity style={[JoinAppStyles.loginRoundShapedButton, {width:width * .8, borderRadius: 30, backgroundColor: Constants.themeYellowColor}]}
              onPress={this.onClickLogin}>
              <Text style={{fontSize: 17, fontWeight: '600', color: '#333333'}}>SIGN IN</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[JoinAppStyles.loginRoundShapedButton, {width:width * .8, marginBottom:20, borderRadius: 30, backgroundColor: '#d3d3d3'}]}
              onPress={this.onClickForgotPassScreen}>
              <Text style={{fontSize: 17}}>FORGOT PASSWORD</Text>
            </TouchableOpacity>
          </View>
          <Text style={{position: 'absolute', top: 90, fontSize: 40, fontWeight: '400', color: '#333333'}}>Ekk/Anek</Text>
          <TouchableOpacity style={{width:width * .8, padding: 12, alignItems:'center', marginBottom: 20}}
              onPress={this.onClickRegister}>
            <Text style={{fontSize: 17, fontWeight: '600'}}>Create New Account</Text>
          </TouchableOpacity>
          {this.state.isConnecting ? 
            <Loader size="large"/> : null
          }
        </View>
      );
    }

    clearAlertFields()
    {
    }

    onForgotPasswordSuccess = () =>
    {
    }

    onClickRegister = () =>
    {
      Navigation.push(this.props.componentId, {
        component: {
          name: 'com.ekkanek.RegistrationScreen',
          passProps: {
            rootStores: this.rootStores
          }
        }
      });
    }

    onClickForgotPassScreen = () => 
    {
      Navigation.push(this.props.componentId, {
        component: {
          name: 'com.ekkanek.ForgotPasswordScreen',
          passProps: {
            rootStores: this.rootStores
          }
        }
      });
    }

    async onClickLogin() 
    {
      const {userid, password} = this.state;
      if (!userid || !password) return;
      
      try
      {
        // for some reason if keyboard shows
        // rnn.resetTo does app terminate, thus
        Keyboard.dismiss();
        this.setState({isConnecting: true});

        await this.rootStores.serviceAuthentication.signInToAWS(
          userid, password, this.onLoginSuccess, this.onLoginError
          );
      }
      catch(e)
      {
        console.log(e);
      }
    }

    onLoginSuccess = (user) =>
    {
      this.setState({isConnecting: false});
      this.rootStores.serviceAuthentication.isLoggedIn = true;
      this.rootStores.serviceCallsPlayground.loggedInUserDetails = user;
      this.rootStores.serviceCallsPlayground.getUserByEmail(this.state.userid);
      RootHandlers.setRootMain(this.rootStores);
    }

    onLoginError = (message) =>
    {
      this.setState({isConnecting: false});
      if (message)
      {
        Alert.alert('Error!', message);
      }
    }
}

module.exports = LoginScreen;