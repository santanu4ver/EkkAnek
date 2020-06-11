import React from 'react';
import BasePureComponent from '../../screens/core/BasePureComponent';
import Styles from '../../styles/JoinAppStyles';
import {format, parse, differenceInCalendarDays, differenceInMonths} from 'date-fns';
const { StyleSheet, View, Text } = require('react-native');
import InfoRow from '../../components/details/InfoRow';

import Constants from '../../utils/Constants';
import SimpleLineIcons from 'react-native-vector-icons/SimpleLineIcons';
import FontAwesome from 'react-native-vector-icons/FontAwesome';

const styles = StyleSheet.create({
	imageBackdrop: {
		height: 248,
		backgroundColor: 'black'
    },
    swiper: {
    },
    authorImage: {
        width: 100,
        height: 100,
        borderWidth: 4,
        borderColor: '#ffffff'
    },
    namedRow: {
        paddingLeft: 16,
        flexDirection: 'row',
        justifyContent: 'space-between'
    },
    vLine: {
        width:1.5,
        backgroundColor: "#d3d3d3"
    },
    hLine: {
        height:1,
        backgroundColor: "#d3d3d3"
    },
    dateStyle: {
        backgroundColor: Constants.themeYellowColor, 
        color: '#000', 
        fontWeight: '800', 
        paddingLeft: 6, 
        paddingRight: 6
    }
});

class ListingDetailsMiddle extends BasePureComponent
{
    constructor(props) 
    {
        super(props);
    }

    getRendererDateDiff()
    {
        var daysOrMonthsNumber;
        var lineFirst;
        var lineNext;
        var currentDate = new Date();
        var severity;
        // month specific
        if (this.props.isDateSpecific != null && this.props.isDateSpecific)
        {
            daysOrMonthsNumber = differenceInCalendarDays(this.props.startDate, currentDate);

            if (daysOrMonthsNumber > 30) 
            {
                severity = '#000000';
                lineFirst = "Left More Than";
            }
            else if (daysOrMonthsNumber > 15 && daysOrMonthsNumber <= 30) 
            {
                severity = '#ff6600';
                lineFirst = "Left Only";
            }
            else
            {
                severity = Constants.themeColor;
                lineFirst = "Count Beings For";
            }

            lineNext = daysOrMonthsNumber + " Day(s)";
        }
        else
        {
            daysOrMonthsNumber = differenceInMonths(this.props.startMonth, currentDate);

            if (daysOrMonthsNumber > 2) 
            {
                severity = '#000000';
                lineFirst = "Left More Than";
            }
            else if (daysOrMonthsNumber > 0 && daysOrMonthsNumber < 2) 
            {
                severity = '#ff6600';
                lineFirst = "About to Come in";
            }
            else 
            {
                severity = Constants.themeColor;
                lineFirst = "Less Than A Month";
            }

            lineNext = daysOrMonthsNumber + " Month(s)";
        }
        
        return <View style={{flex:6, alignContent: 'center', alignItems: 'center'}}>
                <Text style={{fontSize: 16, fontWeight: '700', color: severity}}>{lineFirst}</Text>
                <Text style={{fontSize: 24, fontWeight: 'bold', color: severity}}>{lineNext}</Text>
            </View>;
    }

    getRendererDates()
    {
        if (this.props.isDateSpecific != null && this.props.isDateSpecific)
        {
            return <View style={{flex: 4, alignItems: 'center', justifyContent: 'center'}}>
                    <Text style={styles.dateStyle}>{format(parse(this.props.startDate), 'DD/MM/YYYY')}</Text>
                    <Text style={styles.dateStyle}>{format(parse(this.props.endDate), 'DD/MM/YYYY')}</Text>
                </View>;
        }
        else
        {
            return <View style={{flex: 4, alignItems: 'center', justifyContent: 'center'}}>
                    <Text style={styles.dateStyle}>{format(parse(this.props.startMonth), 'MM/YYYY')}</Text>
                </View>;
        }
    }

    getIsLimitedToContact = () =>
    {
        if (this.props.isLimitedToContacts == 'Anyone') return 'Open to join anyone';
        return 'First preference to known one';
    }

    getIconPerField = (fieldName) =>
    {
        switch (fieldName)
        {
            case 'numberInvitees':
                return <SimpleLineIcons name={'people'} size={22} color='#000000'/>;
            case 'costSharing':
                return <SimpleLineIcons name={'wallet'} size={22} color='#000000'/>;
            case 'isLimitedToContacts':
                return <SimpleLineIcons name={'badge'} size={22} color='#000000'/>;
            case 'sex':
                return <FontAwesome name={'venus-mars'} size={22} color='#000000'/>;
            case 'locationOptions':
                return <SimpleLineIcons name={'check'} size={22} color='#000000'/>;
        }
    }

    render()
    {
        return (
            <View>
                <View style={{flexDirection: 'row', marginTop: 6, marginBottom: 16}}>
                    {this.getRendererDateDiff()}
                    <View style={styles.vLine}></View>
                    {this.getRendererDates()}
                </View>
                <View style={styles.hLine}/>
                <InfoRow fieldName='isLimitedToContacts' fieldIconFunc={this.getIconPerField} defaultValue={this.getIsLimitedToContact()}/>
                <InfoRow fieldName="costSharing" fieldIconFunc={this.getIconPerField} defaultValue={this.props.costSharing}/>
                <InfoRow fieldName="numberInvitees" fieldIconFunc={this.getIconPerField} defaultValue={'Require '+ this.props.numberInvitees +' people'}/>
                <InfoRow fieldName="sex" fieldIconFunc={this.getIconPerField} defaultValue={this.props.sex}/>
                <View style={{flexDirection: 'row'}}>
                    <View style={{width: 70, height:40, alignItems: 'center', justifyContent: 'center'}}>
                        {this.getIconPerField('locationOptions')}
                    </View>
                    <View style={{height: 30, width: .5, backgroundColor: '#d3d3d3', marginTop: 5}}/>
                    <View style={{flex:1}}>
                        {this.props.locationOptions.map(i =>
                            <View key={i} style={{flex: 1, borderBottomWidth: .5, borderBottomColor: '#d3d3d3', height: 40}}>
                                <Text style={[Styles.formBigLabel, {textAlignVertical: 'center', height: 40}]}>{i}</Text>
                            </View>)
                        }
                    </View>
                </View>
            </View>
        );
    }
}

export default ListingDetailsMiddle;