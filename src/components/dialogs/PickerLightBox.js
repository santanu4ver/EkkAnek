import React from 'react';
import BasePureComponent from '../../screens/core/BasePureComponent';
import PropTypes from 'prop-types';
import {StyleSheet, View, Text, Dimensions, TouchableOpacity, FlatList} from 'react-native';
import Constants from '../../utils/Constants';

class PickerLightBox extends BasePureComponent
{
    static propTypes = {
        onClose: PropTypes.func.isRequired,
        defaultValue: PropTypes.string,
        collection: PropTypes.array,
        fieldLabel: PropTypes.string.isRequired,
        fieldName: PropTypes.string.isRequired
    };

    constructor(props) 
    {
        super(props);

        this._bind(
            'updateValue',
            'onCloseButtonClicked'
        );
        
        this.state = {
            selectedValue: null
        };
    }

    onCloseButtonClicked = () => 
    {
        if (this.props.onClose != undefined)
        {
            this.props.onClose(this.state.selectedValue, this.props.fieldName);
        }
    }

    updateValue = (selectedValue) => 
    {
        this.setState(selectedValue);
    }

    renderListRenderer(item)
    {
      return <TouchableOpacity onPress={() => this.props.onClose(item.value, this.props.fieldName)}><Text style={{color: '#666666', fontSize: 15}}>{item.label}</Text></TouchableOpacity>;
    }

    render() {
        return (
          <View style={styles.container}>
              <Text style={styles.title}>{this.props.fieldLabel}</Text>
              <FlatList style={{flex: 1}}
                data={this.props.collection}
                renderItem={({item}) => {
                  return this.renderListRenderer(item)
                }}
                keyExtractor={(item, index) => index.toString()}/>
              <TouchableOpacity 
                  onPress={this.onCloseButtonClicked.bind(this)}
                  style={{alignSelf:'flex-end', marginTop: 6}}>
                  <Text style={{fontWeight: 'bold', color: Constants.themeColor}}>Cancel</Text>
              </TouchableOpacity>
          </View>
        );
    }
}

const styles = StyleSheet.create({
  container: {
    width: Dimensions.get('window').width * 0.8,
    height: Dimensions.get('window').height * 0.5,
    backgroundColor: '#ffffff',
    borderRadius: 2,
    padding: 16,
    flexDirection: 'column',
  },
  title: {
    fontSize: 19,
    fontWeight: '700',
    marginBottom: 16,
    textAlign: 'left',
    alignSelf: 'stretch',
    color: '#333333'
  },
  content: {
    marginTop: 8,
  },
});

module.exports = PickerLightBox;