import React from 'react';
import BasePureComponent from '../../screens/core/BasePureComponent';
import PropTypes from 'prop-types';
import {StyleSheet, View, Text} from 'react-native';
import Styles from '../../styles/JoinAppStyles';
import Constants from '../../utils/Constants';
import MultiPicker from '../multiPicker/MultiPicker';

class FormMultiPicker extends BasePureComponent 
{
  static navigatorStyle = {
    navBarBackgroundColor: Constants.themeColor,
    navBarButtonColor: Constants.themeYellowColor
  };

  static defaultProps = {
    fieldName: '',
    fieldLabel: ''
  };

  static propTypes = {
    updateFunc: PropTypes.func.isRequired,
    fieldLabel: PropTypes.string.isRequired,
    fieldName: PropTypes.string.isRequired,
    data: PropTypes.array.isRequired,
    label: PropTypes.array.isRequired,
    initValue: PropTypes.array,
    defaultValue: PropTypes.any
  };

  constructor(props) 
  {
    super(props);
  }

  render() 
  {
    return (
        <View style={styles.container}>
            <Text style={Styles.formHeader}>{this.props.fieldLabel}</Text>
            <MultiPicker data={this.props.data} label={this.props.label} initValue={this.props.initValue}
                onChange={(option) => {
                  this.props.updateFunc(option)
                    }}/>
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

module.exports = FormMultiPicker;