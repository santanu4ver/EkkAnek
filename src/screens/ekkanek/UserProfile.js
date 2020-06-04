const _ = require('lodash');

const React = require('react');
const { Component } = require('react');

import { observer } from 'mobx-react';
import { Navigation } from 'react-native-navigation';

const { View, ScrollView, Image, TouchableOpacity, NativeModules, Alert } = require('react-native');

import FormInput from '../../components/forms/FormInput';
import FormInformation from '../../components/forms/FormInformation';
import FormButtonRow from '../../components/forms/FormButtonRow';
import Icon from 'react-native-vector-icons/Entypo';
import Constants from "../../utils/Constants";
import Utils from "../../utils/Utils";
import RootHandlers from '../../store/RootHandler';

const ImagePicker = NativeModules.ImageCropPicker;
var isLoggedOut = false;

@observer
class UserProfile extends Component 
{
  constructor(props) 
  {
    super(props);
    this.rootStores = this.props.rootStores;

    this.state = {
      cameraIconTop: 0,
      cameraIconRight: 0,
      currentUserImagePath: this.rootStores.serviceCallsPlayground.loggedInUserDetails.image,
      currentUserImageData: null,
      name: this.rootStores.serviceCallsPlayground.loggedInUserDetails.name
    };

    this.onProfileImageChange = this.onProfileImageChange.bind(this);
    //this.props.navigator.setOnNavigatorEvent(this.onNavigatorEvent.bind(this));
  }
  
  componentDidMount() 
  {
    this.navigationEventListener = Navigation.events().bindComponent(this);
  }
  
  componentWillUnmount() 
  {
    if (this.navigationEventListener) 
    {
      this.navigationEventListener.remove();
    }
  }
  
  componentDidDisappear = () =>
  {
    if (this.isLoggedOut)
    {
      this.rootStores.serviceAuthentication.isLoggedIn = false;
      this.rootStores.serviceCallsPlayground.loggedInUserDetails = null;
      RootHandlers.setRootLogin(this.rootStores);
    }
  }
  
  onNavigatorEvent(event) 
  {
    if (event.type == 'NavBarButtonPress' && event.id == 'submit_profile') 
    {
      if (this.state.name == this.rootStores.serviceCallsPlayground.loggedInUserDetails.name &&
        this.state.currentUserImagePath == this.rootStores.serviceCallsPlayground.loggedInUserDetails.image) return;

      if (Utils.hasChar(this.state.name) < 5) Alert.alert('Wait!', 'Name identity is too short.');
      else this.submitToServices();
    }
  }

  async submitToServices()
  {
    let uData = {
      id: this.rootStores.serviceCallsPlayground.loggedInUserDetails.id,
      name: this.state.name,
      email: this.rootStores.serviceCallsPlayground.loggedInUserDetails.email,
      mobile: this.rootStores.serviceCallsPlayground.loggedInUserDetails.mobile,
      isUpdated: true
    };

    // upload images first
    if (this.rootStores.serviceCallsPlayground.loggedInUserDetails.image != this.state.currentUserImagePath)
    {
      try
      {
        const returnedList = await this.rootStores.serviceCallsPlayground.uploadImages([this.state.currentUserImageData]);
        if (returnedList)
        {
          const imagesArray = returnedList.map(item => {
            const imageData = JSON.parse(item.data);
            return imageData.secure_url;
          });

          // single image here
          uData.image = imagesArray[0];
          this.sendToAws(uData);
        }
        else
        {
          // TODO
          // need to give some notification and terminate process
        }
      }
      catch (e)
      {
        console.log(e);
      }
    }
    else
    {
      uData.image = this.rootStores.serviceCallsPlayground.loggedInUserDetails.image;
      this.sendToAws(uData);
    }
  }

  async sendToAws(uData)
  {
    try
    {
      // send event data to server
      const updatedProfile = await this.rootStores.serviceCallsPlayground.updateUser(uData);
      if (updatedProfile)
      {
        Alert.alert('Great!', 'Your profile is now updated.');
      }
    }
    catch (e)
    {

    }
  }

  showSubmitValidationMessage = (message) => 
  {
    Alert.alert('Oops!', message);
  };

  handleChange = (value, field) =>
  {
    if (value instanceof Array)
    {
      const updatedValue = update(this.state[field], {$set: value});
      this.setState({[field]: updatedValue}, () => {
        //console.log('as an array ', this.state[field]);
      });

      return;
    }

    this.setState({[field] : value});
  }

  onProfileImageChange()
  {
    ImagePicker.openPicker({
      multiple: false,
      waitAnimationEnd: false,
      includeExif: true,
      includeBase64: true,
      cropping: true,
      compressImageMaxWidth: 160,
      compressImageMaxHeight: 160
    }).then(image => {
      this.setState({currentUserImagePath: image.path, currentUserImageData: image});
    }).catch(e => alert(e));
  }

  async onProfileLogoutRequest()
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
    this.isLoggedOut = true;
    Navigation.dismissAllModals();
  }

  render() 
  {
    return (
        <View style={styles.root}>
            <ScrollView style={{flex: 1}}>
                <View style={{height: 160, alignItems: 'center', justifyContent: 'center'}}>
                    <Image ref="_imageProfile" style={styles.image} source={{uri: this.state.currentUserImagePath}}
                      onLayout={event => {
                        const layout = event.nativeEvent.layout;
                        this.setState({cameraIconTop: layout.height-30, cameraIconRight: layout.x+10});
                      }}/>
                      {(this.state.cameraIconTop != 0) ? <TouchableOpacity style={{position: 'absolute', top: this.state.cameraIconTop, right: this.state.cameraIconRight}}
                        onPress={this.onProfileImageChange}>
                      <Icon name={'camera'} size={32} color={Constants.themeColor}/>
                    </TouchableOpacity> : null}
                </View>
                <FormInput fieldName={'name'} fieldLabel={'Name'}
                    defaultValue={this.rootStores.serviceCallsPlayground.loggedInUserDetails ? 
                      this.rootStores.serviceCallsPlayground.loggedInUserDetails.name : ''}
                    fieldPlaceholder={'Name to be shown'}
                    updateFunc={this.handleChange}/>
                <FormInformation defaultValue='This name will be your identity to the Ekk/Anek users, and how they will see it.'/>
                <FormButtonRow fieldName={'costSharing'} fieldLabelStyle={{fontWeight:'bold'}}
                    defaultValue="Log-Out from Ekk/Anek" updateFunc={this.onProfileLogoutRequest.bind(this)}/>
            </ScrollView>
      </View>
    );
  }
}

const styles = {
  root: {
    flexGrow: 1,
    backgroundColor: '#f5fcff'
  },
  image: {
    height: 140,
    width: 140,
    borderRadius: 70,
    borderWidth: 4,
    borderColor: '#CCCCCC'
    }
};

module.exports = UserProfile;