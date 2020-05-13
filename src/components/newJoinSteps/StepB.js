import React from 'react';
import BasePureComponent from '../../screens/core/BasePureComponent';
import PropTypes from 'prop-types';
import Styles from '../../styles/JoinAppStyles';
import FormRadio from '../forms/FormRadio';
import FormButtonRow from '../forms/FormButtonRow';
import FormList from '../forms/FormList';
import Constants from '../../utils/Constants';
import { Navigation } from 'react-native-navigation';

const { View, Text } = require('react-native');

class StepB extends BasePureComponent
{
    static propTypes = {
        updateFunc: PropTypes.func.isRequired,
        numberInvitees: PropTypes.string,
        costSharing: PropTypes.string,
        sex: PropTypes.string,
        isLimitedToContacts: PropTypes.string,
        locationbase: PropTypes.array
    };

    constructor(props) 
    {
        super(props);

        this._bind(
            'handleNumberInviteesTap',
            'handleGenderTap',
            'handleCostSharingTap',
            'handleRegionTap'
        );
    }

    handleNumberInviteesTap = () =>
    {
        this.openLightBox({
            collection: Constants.numberInvitees,
            onClose: this.dismissLightBox,
            defaultValue: this.props.numberInvitees,
            fieldLabel: 'Maximum Heads',
            fieldName: 'numberInvitees'
        });
    }

    handleGenderTap = () =>
    {
        this.openLightBox({
            collection: Constants.genderOptions,
            onClose: this.dismissLightBox,
            defaultValue: this.props.sex,
            fieldLabel: 'Opened To',
            fieldName: 'sex'
        });
    }

    handleCostSharingTap = () =>
    {   
        this.openLightBox({
            collection: Constants.sharingOptions,
            onClose: this.dismissLightBox,
            defaultValue: this.props.costSharing,
            fieldLabel: 'Cost Sharing',
            fieldName: 'costSharing'
        });
    }

    openLightBox = (propslocal) =>
    {
        Navigation.showModal({
            stack: {
                children: [{
                  component: {
                    name: 'com.ekkanek.PickerLightBox',
                    passProps: propslocal,
                    options: {
                        overlay: {
                          interceptTouchOutside: true
                        }
                    }
                  }
                }]
              }
        });
    }

    dismissLightBox = (value, field) => 
    {
        Navigation.dismissAllModals();
        if (value) this.props.updateFunc(value, field);
    };

    handleRegionTap = () =>
    {
        Navigation.showModal({
            stack: {
                children: [{
                  component: {
                    name: 'com.ekkanek.FormAutoCompletionList',
                    passProps: {
                        updateFunc: this.props.updateFunc,
                        fieldName: 'locationbase',
                        suggestions: Constants.locationOptions,
                        tagsSelected: this.props.locationbase,
                        placeholder: 'Search a region'
                    }
                  }
                }]
              }
        });
    }

    getIsLimitedToContactsCollection = () =>
    {
        var limitedCollection = [...Constants.restrictOptions];
        const result = limitedCollection.find(element => element.label === this.props.isLimitedToContacts);
        if (result) result.isSelected = true;

        return limitedCollection;
    }

    render() 
    {
        return (
            <View>
                <Text style={Styles.formHeader}>Describe the Ways You Want It</Text>
                <FormButtonRow fieldName={'numberInvitees'} fieldLabel={'Max head requirement'}
                    defaultValue={this.props.numberInvitees}
                    fieldPlaceholder={'How many people you need for this event'}
                    updateFunc={this.handleNumberInviteesTap.bind(this)}
                    isRequired={true}/>
                <FormRadio fieldName={'isLimitedToContacts'} fieldLabel={'Who can request to join'}
                    defaultValue={this.props.isLimitedToContacts}
                    collection={this.getIsLimitedToContactsCollection()}
                    updateFunc={this.props.updateFunc}/>
                <FormButtonRow fieldName={'sex'} fieldLabel={'Opened to'}
                    defaultValue={this.props.sex}
                    updateFunc={this.handleGenderTap.bind(this)}/>
                <FormButtonRow fieldName={'costSharing'} fieldLabel={'Cost sharing'}
                    defaultValue={this.props.costSharing}
                    fieldPlaceholder='How you plan the expenses'
                    updateFunc={this.handleCostSharingTap.bind(this)}
                    isRequired={true}/>
                <FormList fieldName={'locationbase'} fieldLabel={'Accepted region'}
                    collection={this.props.locationbase} fieldPlaceholder='Add more region who can participate'
                    updateFunc={this.props.updateFunc} itemAdditionFunc={this.handleRegionTap.bind(this)}/>
            </View>
        );
    }
}

export default StepB;