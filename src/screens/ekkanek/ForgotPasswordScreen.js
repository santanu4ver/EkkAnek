const React = require('react');
import { autorun } from "mobx";
import { observer } from 'mobx-react';
import JoinAppStyles from '../../styles/JoinAppStyles';
import Constants from '../../utils/Constants';
import Loader from '../../components/Loader';
import { Navigation } from 'react-native-navigation';

const { Component } = require('react');
const { View, TextInput, TouchableOpacity, Text, Dimensions, Alert } = require('react-native');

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
class ForgotPasswordScreen extends Component 
{
    constructor(props) 
    {
        super(props);
        this.rootStores = this.props.rootStores;
        
        this.onClickRecover = this.onClickRecover.bind(this);
        this.onClickReset = this.onClickReset.bind(this);
        this.onClickCancel = this.onClickCancel.bind(this);

        this.state = {
            email: null,
            resetCode: null,
            newPassword: null,
            codeSent: false,
            isConnecting: false
        };
    }

    getStateWiseBody()
    {
        if (!this.state.codeSent)
        {
            return <View style={styles.root}>
                        <TextInput style={[JoinAppStyles.formInputTransparent, {width: width * .8, marginBottom: 20}]} placeholder="Email"
                        onChangeText={email => this.setState({email})}
                        keyboardType='email-address'/>
                        <TouchableOpacity style={[JoinAppStyles.loginRoundShapedButton, {width:width * .8, borderRadius: 30, backgroundColor: Constants.themeYellowColor}]}
                            onPress={this.onClickRecover}>
                        <Text style={{fontSize: 17, fontWeight: '600', color: '#333333'}}>RECOVER</Text>
                    </TouchableOpacity>
                    </View>;
        }
        else
        {
            return <View style={styles.root}>
                        <TextInput style={[JoinAppStyles.formInputTransparent, {width: width * .8, marginBottom: 20}]} placeholder="Reset Code"
                        onChangeText={resetCode => this.setState({resetCode})}
                        keyboardType='numeric'/>
                        <TextInput style={[JoinAppStyles.formInputTransparent, {width: width * .8, marginBottom: 20}]} placeholder="New Password"
                        onChangeText={newPassword => this.setState({newPassword})} secureTextEntry={true}/>
                        <TouchableOpacity style={[JoinAppStyles.loginRoundShapedButton, {width:width * .8, borderRadius: 30, backgroundColor: Constants.themeYellowColor}]}
                            onPress={this.onClickReset}>
                        <Text style={{fontSize: 17, fontWeight: '600', color: '#333333'}}>RESET</Text>
                    </TouchableOpacity>
                    </View>;
        }
    }

    render() 
    {
        return (
        <View style={styles.root}>
            {this.getStateWiseBody()}
            <TouchableOpacity style={{width:width * .8, padding: 12, alignItems:'center', marginBottom: 20}}
                onPress={this.onClickCancel}>
            <Text style={{fontSize: 17, fontWeight: '600'}}>Return to Login</Text>
            </TouchableOpacity>
            {this.state.isConnecting ? 
            <Loader size="large"/> : null
            }
        </View>
        );
    }

    onClickCancel()
    {
        Navigation.pop(this.props.componentId);
    }

    async onClickRecover()
    {
        const {email} = this.state;
        if (!email) return;
        
        try
        {
            this.setState({isConnecting: true});
            await this.rootStores.serviceAuthentication.forgotPassword(
                email, this.onForgotPasswordCodeSent, this.onAgentRequestFail
                );
        }
        catch(e)
        {
            console.log(e);
        }
    }

    async onClickReset()
    {
        const {email, resetCode, newPassword} = this.state;
        if (!resetCode || !newPassword) return;
        
        try
        {
            this.setState({isConnecting: true});
            await this.rootStores.serviceAuthentication.forgotPasswordSubmit(
                email, resetCode, newPassword, this.onVerificationCodeSuccess, this.onAgentRequestFail
                );
        }
        catch(e)
        {
            console.log(e);
        }
    }

    onForgotPasswordCodeSent = () =>
    {
        this.setState({isConnecting: false, codeSent: true});
        Alert.alert('Note!', 'Verification code has been sent to your registered email. Enter the code along with your new password.');
    }
    
    onAgentRequestFail = (message) =>
    {
        this.setState({isConnecting: false});
        if (message)
        {
            Alert.alert('Error!', message);
        }
    }

    onVerificationCodeSuccess = () =>
    {
        this.setState({isConnecting: false});
        Alert.alert('Success!', 'Password reset successfully! Try to login with new password.');
        this.onClickCancel();
    }
}

module.exports = ForgotPasswordScreen;