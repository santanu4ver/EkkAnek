import React from 'react';
import BasePureComponent from '../../screens/core/BasePureComponent';
import PropTypes from 'prop-types';
import {StyleSheet, View, Text} from 'react-native';
import {Calendar, DayType} from 'react-native-calendario';
import Styles from '../../styles/JoinAppStyles';
import Constants from '../../utils/Constants';
import {format} from 'date-fns';

const THEME = {
  weekColumnTextStyle: {
    color: '#b6c1cd',
    fontSize: 13,
  },
  weekColumnStyle: {
    paddingVertical: 10,
  },
  weekColumnsContainerStyle: {
  },
  monthTitleTextStyle: {
    color: '#2d4150',
    fontWeight: '300',
    fontSize: 16,
  },
  emptyMonthTextStyle: {
    fontWeight: '200',
  },
  nonTouchableDayTextStyle: {
    color: 'white',
  },
  dayContainerStyle: {
    marginVertical: 3,
  },
  dayTextStyle: {
    color: '#2d4150',
    fontWeight: '200',
    fontSize: 15,
  },
  activeDayContainerStyle: {
    backgroundColor: '#6d95da',
  },
  activeDayTextStyle: {
    color: 'white',
  },
};

class FormCalendar extends BasePureComponent
{
  static navigatorStyle = {
    navBarBackgroundColor: Constants.themeColor,
    navBarButtonColor: Constants.themeYellowColor
  };

  static propTypes = {
    updateFunc: PropTypes.func.isRequired,
    startDate: PropTypes.instanceOf(Date),
    endDate: PropTypes.instanceOf(Date)
  };

  constructor(props) 
  {
    super(props);
  }
  
  renderDayContent = (item) => {
    const { isActive, date } = item;
    return (
      <Text
        style={[
          { color: isActive ? 'green' : 'grey' },
          THEME.dayTextStyle,
          isActive ? THEME.activeDayTextStyle : {},
        ]}>
        {date.getDate()}
      </Text>
    );
  }

  formattedDateString(dateValue)
  {
      return format(dateValue, 'YYYY-MM-DD');
  }

  render() {
    return (
      <View style={styles.container}>
        <Text style={Styles.formHeader}>Select Date or Date Range</Text>
        <Calendar
              monthHeight={370}
              startingMonth="2018-08-01"
              startDate={this.props.startDate ? this.formattedDateString(this.props.startDate) : ''}
              endDate={this.props.endDate ? this.formattedDateString(this.props.endDate) : ''}
              numberOfMonths={100}
              initialListSize={6}
              onChange={dates => this.props.updateFunc(dates)}
              theme={THEME}
              renderDayContent={this.renderDayContent}/>
      </View>
    );
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5fcff'
  },
  button: {
    marginTop: 16
  }
});

module.exports = FormCalendar;