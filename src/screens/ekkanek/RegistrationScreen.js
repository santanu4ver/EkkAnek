const React = require('react');
import { autorun, trace } from "mobx";
import { observer } from 'mobx-react';
import { Navigation } from 'react-native-navigation';
import JoinAppStyles from '../../styles/JoinAppStyles';
import Constants from '../../utils/Constants';
import Loader from '../../components/Loader';
import CheckBox from '@react-native-community/checkbox';

const { Component } = require('react');
const { View, TextInput, TouchableOpacity, Text, Image, Dimensions, Alert } = require('react-native');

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
class RegistrationScreen extends Component 
{
    constructor(props) 
    {
        super(props);
        this.rootStores = this.props.rootStores;

        this.onClickRegister = this.onClickRegister.bind(this);
        //this.onConfirmationReceived = this.onConfirmationReceived.bind(this);
        this.onClickCancel = this.onClickCancel.bind(this);
        //this.onPrivacyPolicy = this.onPrivacyPolicy.bind(this);

        this.state = {
            email: null,
            phone: null,
            password: null,
            isPrivacyAgreed: true,
            isConnecting: false
        };
    }

    render() 
    {
        return (
            <View style={styles.root}>
                <View style={styles.root}>
                <TextInput style={[JoinAppStyles.formInputTransparent, {width: width * .8, marginBottom: 20}]} placeholder="Email"
                    onChangeText={email => this.setState({email})}
                    keyboardType='email-address'/>
                <TextInput style={[JoinAppStyles.formInputTransparent, {width: width * .8, marginBottom: 20}]} placeholder="Mobile (+919876598765)"
                    onChangeText={phone => this.setState({phone})}
                    keyboardType='numeric'/>
                <TextInput style={[JoinAppStyles.formInputTransparent, {width: width * .8, marginBottom: 20}]} placeholder="Password"
                    onChangeText={password => this.setState({password})} 
                    secureTextEntry={true}/>
                <TouchableOpacity style={[JoinAppStyles.loginRoundShapedButton, {width:width * .8, borderRadius: 30, marginBottom: 40, backgroundColor: Constants.themeYellowColor}]}
                    onPress={this.onClickRegister}>
                    <Text style={{fontSize: 17, fontWeight: '600', color: '#333333'}}>REGISTER</Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={this.onPrivacyPolicy}>
                    <View style={{flexDirection: 'row', alignItems: 'center'}}>
                    <CheckBox disabled={true} value={this.state.isPrivacyAgreed} style={{borderColor: '#999999'}}/>
                    <Text style={{marginLeft: 20, fontSize: 14, fontWeight: '500'}}>
                        {this.state.isPrivacyAgreed ? 'I AGREE TO PRIVACY POLICY': 'READ PRIVACY POLICY'}
                    </Text>
                    </View>
                </TouchableOpacity>
                </View>
                <Image style={{position: 'absolute', left: 0, bottom: 10, width: 110, height: 170}} 
                source={require('../../images/redMascotScreenHalf.png')} resizeMode={'contain'}/>
                <Image style={{position: 'absolute', right: 0, top: 20, width: 90, height: 160}} 
                source={require('../../images/yellowMascotScreenHalf.png')} resizeMode={'contain'}/>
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

    async onClickRegister()
    {
        const {email, password, phone} = this.state;
        if (!email || !password || !phone) return;

        if (!this.state.isPrivacyAgreed)
        {
            Alert.alert('Wait!', 'You need to read and agree to the Privacy Policy.');
            return;
        }
        
        try
        {
            this.setState({isConnecting: true});
            await this.rootStores.serviceAuthentication.registerToAWS(
                email, phone, password, this.onConfirmationReceived, this.onAgentRequestFail
                );
        }
        catch(e)
        {
            console.log(e);
        }
    }

    onPrivacyPolicy()
    {

    }

    onConfirmationReceived = (confirmationData) =>
    {
        Navigation.push(this.props.componentId, {
            component: {
                name: 'com.ekkanek.RegistrationConfirmationScreen',
                passProps: {
                    rootStores: this.rootStores,
                    email: this.state.email,
                    phone: this.state.phone
                }
            }
        });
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

module.exports = RegistrationScreen;