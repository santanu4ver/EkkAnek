import React from 'react';
import BasePureComponent from '../../screens/core/BasePureComponent';
import PropTypes from 'prop-types';
import Styles from '../../styles/JoinAppStyles';
import FormInput from '../forms/FormInput';
import ImageStrip from '../ImageStrip';
import FormRadio from '../forms/FormRadio';
import FormButtonRow from '../forms/FormButtonRow';
import Constants from '../../utils/Constants';
import {format} from 'date-fns';
import { Navigation } from 'react-native-navigation';

const { View, Text } = require('react-native');

class StepA extends BasePureComponent
{
    static propTypes = {
        updateFunc: PropTypes.func.isRequired,
        nameActivity: PropTypes.string,
        description: PropTypes.string,
        images: PropTypes.array,
        isDateSpecific: PropTypes.bool,
        startMonth: PropTypes.instanceOf(Date),
        startDate: PropTypes.instanceOf(Date),
        endDate: PropTypes.instanceOf(Date),
        type: PropTypes.string
    };

    constructor(props) 
    {
        super(props);

        this._bind(
            'handleCalendarTap',
            'onDateRangeUpdate',
            'handleMonthOnlyTap',
            'handleDatesOrMonthClick',
            'onMonthUpdate',
            'handleTypeTap'
        );
    }

    handleCalendarTap = () =>
    {
        Navigation.showModal({
            stack: {
                children: [{
                  component: {
                    name: 'com.ekkanek.FormCalendar',
                    passProps: {
                        updateFunc: this.onDateRangeUpdate.bind(this),
                        startDate: this.props.startDate,
                        endDate: this.props.endDate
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
    }

    handleMonthOnlyTap = () =>
    {
        var initValue = [];
        if (this.props.isDateSpecific != null && !this.props.isDateSpecific && this.props.startMonth)
        {
            var fullYear = this.props.startMonth.getFullYear();
            var yearIndex = Constants.getYears().findIndex(function(item) {
                return item.label === fullYear;
            });

            initValue = [yearIndex.toString(), this.props.startMonth.getMonth().toString()];
        }

        Navigation.showModal({
            stack: {
                children: [{
                  component: {
                    name: 'com.ekkanek.FormMultiPicker',
                    passProps: {
                        updateFunc: this.onMonthUpdate.bind(this),
                        fieldLabel: 'Select Desginated Year/Month',
                        data: [Constants.getYears(), Constants.getMonths()],
                        label: ['Year', 'Month'], 
                        initValue: initValue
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
    }

    onDateRangeUpdate = (dates) =>
    {
        // reset any existing month value
        if (this.props.startMonth) this.props.updateFunc(null, 'startMonth');

        // set new date values
        this.props.updateFunc(dates.startDate, 'startDate');
        if (dates.endDate) this.props.updateFunc(dates.endDate, 'endDate');
    }

    onMonthUpdate = (monthValue) =>
    {
        if (monthValue.length < 2) return;
        
        // reset any existing date reange
        if (this.props.startDate)
        {
            this.props.updateFunc(null, 'startDate');
            this.props.updateFunc(null, 'endDate');
        }

        // update only when we have both year and month selected
        if (typeof(monthValue[0]) === 'string')
        {
            // generate a new date by month
            var tmpDate = new Date();
            tmpDate.setFullYear(Number(Constants.getYears()[monthValue[0]].label), monthValue[1], 1);
            // set month field
            this.props.updateFunc(tmpDate, 'startMonth');
        }
    }

    getDateOptionCollection = () =>
    {
        var tmpCollection = [...Constants.dateOptions];
        if (this.props.isDateSpecific != null)
        {
            tmpCollection[this.props.isDateSpecific ? 1 : 0].isSelected = true;
        }
        else
        {
            tmpCollection.map(item => {
                item.isSelected = false;
            });
        }
        
        return tmpCollection;
    }

    onDateSpecificUpdates = (value, field) =>
    {
        this.props.updateFunc((value == 'Somewhere in a month' ? false : true), 'isDateSpecific');
    }

    getDefaultLabelForDatesOrMonth = () =>
    {
        if (this.props.isDateSpecific == null) return 'Select from the above options to enter'
        else if (this.props.isDateSpecific && this.props.startDate)
        {
            var dateRange = format(this.props.startDate, 'dd/MM/yyyy');
            if (this.props.endDate) dateRange += ' - ' + format(this.props.endDate, 'dd/MM/yyyy');
            return dateRange;
        }
        else if (this.props.isDateSpecific) return 'Enter a date or date range';
        else if (this.props.startMonth) return format(this.props.startMonth, 'MM/yyyy');
        else return 'Enter a month';
    }

    handleDatesOrMonthClick = () =>
    {
        if (this.props.isDateSpecific == null) return;
        if (this.props.isDateSpecific) this.handleCalendarTap();
        else this.handleMonthOnlyTap();
    }

    handleTypeTap = () =>
    {
        this.openLightBox({
            collection: Constants.types,
            onClose: this.dismissLightBox,
            defaultValue: this.props.type,
            fieldLabel: 'Type',
            fieldName: 'type'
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

    render() 
    {
        return (
            <View>
                <Text style={Styles.formHeader}>Suit a Name to Your Event and Date</Text>
                <ImageStrip updateFunc={this.props.updateFunc} 
                            images={this.props.images}
                            maxImageCount={3}/>
                <FormInput fieldName={'nameActivity'} fieldLabel={'Name your activity'}
                    defaultValue={this.props.nameActivity}
                    fieldPlaceholder={'Place to visit or an activity'}
                    updateFunc={this.props.updateFunc}
                    isRequired={true}/>
                <FormRadio fieldName={'isDateSpecific'} fieldLabel={'Event date'}
                    collection={this.getDateOptionCollection()}
                    updateFunc={this.onDateSpecificUpdates}/>
                <FormButtonRow fieldLabel={'Select dates or month'}
                    defaultValue={this.getDefaultLabelForDatesOrMonth()}
                    updateFunc={this.handleDatesOrMonthClick.bind(this)}
                    isRequired={true}/>
                <FormButtonRow fieldName={'type'} fieldLabel={'Best describe by a type'}
                    defaultValue={this.props.type}
                    updateFunc={this.handleTypeTap.bind(this)}/>
            </View>
        );
    }
}

export default StepA;