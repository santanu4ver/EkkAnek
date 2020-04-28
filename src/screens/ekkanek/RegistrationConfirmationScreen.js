const React = require('react');
import { autorun } from "mobx";
import { observer } from 'mobx-react';
import { Navigation } from 'react-native-navigation';

const { Component } = require('react');
const { View, TextInput, TouchableOpacity, Text, Keyboard, Dimensions, Alert } = require('react-native');
import JoinAppStyles from '../../styles/JoinAppStyles';
import Constants from '../../utils/Constants';
import Utils from "../../utils/Utils";

let {width} = Dimensions.get('window');

const styles = 
{
    root: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: '#dfe5e8'
    }
}

@observer
class RegistrationConfirmationScreen extends Component 
{
    constructor(props) 
    {
        super(props);
        this.rootStores = this.props.rootStores;

        this.onClickConfirm = this.onClickConfirm.bind(this);
        this.onClickResendCode = this.onClickResendCode.bind(this);
        this.onClickCancel = this.onClickCancel.bind(this);
        //this.onCodeConfirmed = this.onCodeConfirmed.bind(this);
        //this.onUserMessageClose = this.onUserMessageClose.bind(this);

        this.state = 
        {
            confirmationCode: null,
            isConnecting: false
        };
    }

    render() 
    {
        return (
            <View style={styles.root}>
                <View style={styles.root}>
                <TextInput style={[JoinAppStyles.formInputTransparent, {width: width * .8}]} placeholder="Enter Confirmation Code Here"
                    onChangeText={confirmationCode => this.setState({confirmationCode})} keyboardType='numeric'/>
                <Text style={{fontStyle:'italic', marginBottom: 20}}>{'* Confirmation code have sent to your email address'}</Text>
                <TouchableOpacity style={[JoinAppStyles.loginRoundShapedButton, {width:width * .8, borderRadius: 30, backgroundColor: Constants.themeYellowColor}]}
                    onPress={this.onClickConfirm}>
                    <Text style={{fontSize: 17, fontWeight: '600', color: '#333333'}}>CONFIRM</Text>
                </TouchableOpacity>
                <TouchableOpacity style={[JoinAppStyles.loginRoundShapedButton, {width:width * .8, marginBottom:20, borderRadius: 30, backgroundColor: '#d3d3d3'}]}
                    onPress={this.onClickResendCode}>
                    <Text style={{fontSize: 17}}>RESEND ME THE CODE</Text>
                </TouchableOpacity>
                </View>
                <TouchableOpacity style={{width:width * .8, padding: 12, alignItems:'center', marginBottom: 20}}
                    onPress={this.onClickCancel}>
                <Text style={{fontSize: 17, fontWeight: '600'}}>Return to Registration</Text>
                </TouchableOpacity>
            </View>
        );
    }

    onClickCancel()
    {
        Navigation.pop(this.props.componentId);
    }

    async onClickConfirm()
    {
        if (!this.state.confirmationCode) return;

        try
        {
            // for some reason if keyboard shows
            // rnn.resetTo does app terminate, thus
            Keyboard.dismiss();
            this.setState({isConnecting: true});

            await this.rootStores.serviceAuthentication.confirmSignupCodeToAWS(
                this.props.email, this.state.confirmationCode, this.onSignupCodeSubmitted, this.onAgentRequestFail
                );
        }
        catch(e)
        {
            console.log(e);
        }
    }

    async onClickResendCode()
    {
        try
        {
            this.setState({isConnecting: true});
            await this.rootStores.serviceAuthentication.resendSignupCodeToAWS(
                this.props.email
                );
        }
        catch(e)
        {
            console.log(e);
        }
    }

    /*async onCodeConfirmed()
    {
        try
        {
            const initialName = this.props.email.substring(0, 4) + this.props.phone.substr(this.props.phone.length-3, this.props.phone.length);

            // add the user to db
            this.isConfirmationShown = false;
            this.props.serviceCallsPlayground.createNewUser(
                initialName, this.props.email, this.props.phone, Utils.getRandomProfileImage(), false
                );
        }
        catch (e)
        {
            console.log(e);
        }
    }*/

    onSignupCodeSubmitted = (value) =>
    {
        this.setState({isConnecting: false});
        if (value && value.toLowerCase() == 'success')
        {
            //this.onCodeConfirmed();
            Navigation.popToRoot(this.props.componentId);
        }
    }

    onSignupCodeResendSuccess = (value) =>
    {
        this.setState({isConnecting: false});
        Alert.alert('Note!', 'Confirmation code have resent to your email.');
    }

    onAgentRequestFail = (message) =>
    {
        this.setState({isConnecting: false});
        if (message)
        {
            Alert.alert('Error!', message);
        }
    }
}

module.exports = RegistrationConfirmationScreen;