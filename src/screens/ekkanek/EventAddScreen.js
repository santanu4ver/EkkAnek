const React = require('react');

import { Navigation } from 'react-native-navigation';
import { observer } from 'mobx-react';
import { Component } from 'react';
import { lastDayOfMonth } from 'date-fns';
const { View, Text, ScrollView, RefreshControl, TouchableOpacity, Dimensions } = require('react-native');
import update from 'immutability-helper';

import StepA from '../../components/newJoinSteps/StepA';
import StepB from '../../components/newJoinSteps/StepB';
import StepC from '../../components/newJoinSteps/StepC';
import FormInformation from '../../components/forms/FormInformation';
import ConstantIcons from "../../utils/ConstantIcons";
import Loader from '../../components/Loader';
import Utils from '../../utils/Utils';
import Constants from '../../utils/Constants';

const styles = 
{
    root: {
      flex: 1,
      backgroundColor: '#f5fcff'
    },
    buttonRow: {
      flexDirection: 'row',
      width: null,
      justifyContent: 'space-around',
      margin:10
    },
    nameChangeMessageRow: {
      height: 50,
      backgroundColor: '#ccffff',
      borderBottomWidth: 1,
      borderBottomColor: '#d3d3d3'
    }
}

let {width} = Dimensions.get('window');

@observer
class EventAddScreen extends Component
{
    constructor(props) 
    {
      super(props);
      this.rootStores = this.props.rootStores;

      this.handleChange = this.handleChange.bind(this);
      this.onSubmit = this.onSubmit.bind(this);

      this.state = {
        step: 0,
        refreshing: false,
        nameActivity: null,
        description: null,
        images: null,
        isDateSpecific: null,
        startMonth: null,
        startDate: null,
        endDate: null,
        numberInvitees: null,
        costSharing: null,
        sex: 'Unisex',
        type: 'Wish',
        isLimitedToContacts: 'Anyone',
        locationbase: [{label: 'West Bengal (All)', key: 'West Bengal'}],
        isConnecting: false
      };
    }

    async submitToService()
    {
      this.setState({isConnecting: true});

      const locations = this.state.locationbase.map(item => {
        return item.key;
      });

      let monthLastDate;
      let lastEventDate;
      if (this.state.isDateSpecific)
      {
        lastEventDate = this.state.endDate ? this.state.endDate : this.state.startDate;
      }
      else
      {
        monthLastDate = lastDayOfMonth(this.state.startMonth);
      }

      // this is an ultra-shame that
      // dynamoDb do not accept blank string
      // as value
      let data = {
        authorId: this.rootStores.serviceCallsPlayground.loggedInUserDetails.id,
        authorName: this.rootStores.serviceCallsPlayground.loggedInUserDetails.name,
        authorImage: this.rootStores.serviceCallsPlayground.loggedInUserDetails.image,
        createdOn: new Date(),
        expiresOn: this.state.isDateSpecific ? Utils.getEpochDate(true, false, lastEventDate) : Utils.getEpochDate(true, false, monthLastDate),
        isDateSpecific: this.state.isDateSpecific,
        nameActivity: this.state.nameActivity,
        numberInvitees: this.state.numberInvitees ? this.state.numberInvitees : 'null',
        costSharing: this.state.costSharing,
        sex: this.state.sex,
        type: this.state.type,
        isLimitedToContacts: this.state.isLimitedToContacts,
        description: this.state.description,
        startMonth: this.state.startMonth ? this.state.startMonth : 'null',
        startDate: this.state.startDate ? this.state.startDate : 'null',
        endDate: this.state.endDate ? this.state.endDate : 'null',
        locationOptions: locations
      };
      
      try
      {
        // upload images first
        const returnedList = await this.rootStores.serviceCallsPlayground.uploadImages(this.state.images);
        if (returnedList)
        {
          const imagesArray = returnedList.map(item => {
            const imageData = JSON.parse(item.data);
            return imageData.secure_url;
          });

          data.images = imagesArray;

          // send event data to server
          const newEvent = await this.rootStores.serviceCallsPlayground.createNewEvent(data);
          if (newEvent)
          {
            this.onRefresh();
            this.setState({step: 0});
            this.refs._scrollView.scrollTo({y: 0, animated: false});
            //Utils.showUserMessage(this.props.navigator, "Your post is now published!", "!Success", Utils.MESSAGE_TYPE_SUCCESS, null);
          }
          this.releaseBusyState();
        }
      }
      catch(e)
      {
        console.log(e);
        this.releaseBusyState();
      }
    }

    releaseBusyState()
    {
      if (this.state.isConnecting) 
      {
        this.setState({isConnecting: false});
      }
    }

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

    changeStep = (direction) =>
    {
      if (direction == 'next' && this.state.step < 2)
      {
        this.setState({step: this.state.step + 1});
      }
      else if (direction == 'prev' && this.state.step >= 0)
      {
        this.setState({step: this.state.step - 1});
      }

      this.refs._scrollView.scrollTo({y: 0, animated: false});
    }

    onSubmit()
    {
      var invalidFields = [];
      if (!this.state.images) invalidFields.push('Provide at least 1 image');
      if (Utils.hasChar(this.state.nameActivity) < 5) invalidFields.push('Activity name is too small');
      if (this.state.isDateSpecific == null) invalidFields.push('No month or dates given');
      if (this.state.isDateSpecific && this.state.startDate == null) invalidFields.push('Event date is unknown');
      if (this.state.isDateSpecific == false && this.state.startMonth == null) invalidFields.push('Event month is unknown');
      if (this.state.numberInvitees == null) invalidFields.push('Provide maximum head number');
      if (this.state.locationbase.length == 0) invalidFields.push('Provide at least one region');
      if (this.state.description == null) invalidFields.push('Provide some description');

      if (invalidFields.length > 0) this.showSubmitValidationMessage(invalidFields.join('\n- '));
      else this.submitToService();
    }

    showSubmitValidationMessage = (message) => {
      this.props.navigator.showLightBox({
        screen: "example.Types.LightBox",
        passProps: {
          title: 'Oops! Slightly more?',
          content: '- ' + message,
          onClose: this.dismissLightBox,
        },
        style: {
          backgroundBlur: 'dark',
          backgroundColor: 'rgba(0, 0, 0, 0.7)',
          tapBackgroundToDismiss: true
        }
      });
    };

    dismissLightBox = () => 
    {
        this.props.navigator.dismissLightBox();
    };

    renderStepsUI()
    {
      switch (this.state.step)
      {
          case 0:
            return <StepA updateFunc={this.handleChange.bind(this)} 
              nameActivity={this.state.nameActivity} isDateSpecific={this.state.isDateSpecific} 
              startMonth={this.state.startMonth} startDate={this.state.startDate}
              endDate={this.state.endDate} images={this.state.images} type={this.state.type}
              navigator={this.props.navigator}/>;
          case 1:
            return <StepB updateFunc={this.handleChange.bind(this)}
              numberInvitees={this.state.numberInvitees} costSharing={this.state.costSharing} sex={this.state.sex}
              isLimitedToContacts={this.state.isLimitedToContacts} locationbase={this.state.locationbase}
              navigator={this.props.navigator}/>;
          case 2:
            return <StepC updateFunc={this.handleChange.bind(this)}/>;
      }
    }

    renderButtonsUI()
    {
      switch (this.state.step)
      {
          case 0:
            return <TouchableOpacity style={{width: null, flex: 1, backgroundColor:Constants.themeYellowColor}}
            onPress={() => this.changeStep('next')}><Text style={{fontWeight:'bold'}}>Next</Text></TouchableOpacity>;
          case 1:
            return <View style={{flex: 1, flexDirection:'row'}}><TouchableOpacity style={{width: null, flex: 1, marginRight: 4, backgroundColor:Constants.themeYellowColor}}
            onPress={() => this.changeStep('prev')}><Text style={{fontWeight:'bold'}}>Previous</Text></TouchableOpacity><TouchableOpacity style={{width: null, flex: 1, marginLeft: 4, backgroundColor:Constants.themeYellowColor}}
            onPress={() => this.changeStep('next')}><Text style={{fontWeight:'bold'}}>Next</Text></TouchableOpacity></View>;
          case 2:
            return <View style={{flex: 1, flexDirection:'row'}}><TouchableOpacity style={{width: null, flex: 1, marginRight: 4, backgroundColor:Constants.themeYellowColor}}
            onPress={() => this.changeStep('prev')}><Text style={{fontWeight:'bold'}}>Previous</Text></TouchableOpacity><TouchableOpacity style={{width: null, flex: 1, marginLeft: 4, backgroundColor:Constants.themeColor}}
            onPress={this.onSubmit}><Text style={{color:Constants.themeYellowColor, fontWeight:'bold'}}>Finish</Text></TouchableOpacity></View>;
      }
    }

    renderNameChangeMessageUI = () =>
    {
      if (this.rootStores.serviceCallsPlayground.loggedInUserDetails && 
        !this.rootStores.serviceCallsPlayground.loggedInUserDetails.isUpdated)
      {
        return <View style={styles.nameChangeMessageRow}>
                <TouchableOpacity style={{flex: 1, alignItems: 'center', justifyContent: 'center', flexDirection: 'row'}} onPress={this.onUpdateProfileLink}>
                  <Text style={{fontSize: 15, color: '#333333', paddingRight: 6, fontWeight: '600'}}>Welcome {this.rootStores.serviceCallsPlayground.loggedInUserDetails.name} :</Text>
                  <Text style={{fontSize: 15, color: '#000000', textDecorationLine: 'underline'}}>Update Profile</Text>
                </TouchableOpacity>
              </View>;
      }
    }

    onUpdateProfileLink = () =>
    {
      Navigation.showModal({
        stack: {
            children: [{
              component: {
                name: 'com.ekkanek.UserProfile',
                title: 'Profile',
                passProps: {
                  rootStores: this.rootStores
                },
                options: {
                    overlay: {
                      interceptTouchOutside: true
                    }
                }
              }
            }]
          }
      });
        /*this.props.navigator.showModal({
            screen: 'com.ekkanek.UserProfile',
            title: 'Profile',
            passProps: {
                
            },
            navigatorStyle: {
                navBarBackgroundColor: Constants.themeColor,
                navBarTextColor: Constants.themeYellowColor,
                navBarButtonColor: Constants.themeYellowColor,
                navBarTextFontSize: 22
            },
            navigatorButtons: {
              rightButtons: [{
                id: 'submit_profile',
                icon: ConstantIcons.checkIcon,
                buttonColor: Constants.themeYellowColor
              }]
            }
        });*/
    }

    onRefresh = () =>
    {
      this.setState({
        nameActivity: null,
        description: null,
        images: null,
        isDateSpecific: null,
        startMonth: null,
        startDate: null,
        endDate: null,
        numberInvitees: null,
        costSharing: null,
        sex: 'Unisex',
        type: 'Wish',
        isLimitedToContacts: 'Anyone',
        locationbase: [{label: 'West Bengal (All)', key: 'West Bengal'}]
      })
    }

    render()
    {
      return (
        <View style={styles.root}>
          {this.renderNameChangeMessageUI()}
          <ScrollView ref='_scrollView' style={{flex: 1}}
            refreshControl={
              <RefreshControl refreshing={this.state.refreshing} onRefresh={this.onRefresh}/>
            }>
            {this.renderStepsUI()}
            <FormInformation defaultValue='To reset or to start fresh, pull-down the form to reset all its fields.'/>
          </ScrollView>
          <View style={styles.buttonRow}>
            {this.renderButtonsUI()}
          </View>
          {this.state.isConnecting ? 
            <Loader size="large"/> : null
          }
        </View>
      );
    }
}

module.exports = EventAddScreen;