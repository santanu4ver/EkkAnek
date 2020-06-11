import React from 'react';
import PropTypes from 'prop-types';
import Styles from '../../styles/JoinAppStyles';
const { View, Text } = require('react-native');

class InfoRow extends React.PureComponent
{
    static defaultProps = {
        fieldLabel: ''
    };
    
    static propTypes = {
        fieldLabel: PropTypes.string.isRequired,
        fieldIconFunc: PropTypes.func,
        fieldName: PropTypes.string,
        defaultValue: PropTypes.any
    };

    render()
    {
        return (
            <View style={{height: 40, flexDirection: 'row', alignItems: 'center'}}>
                <View style={{width: 70, height:40, alignItems: 'center', justifyContent: 'center'}}>
                    {this.props.fieldIconFunc(this.props.fieldName)}
                </View>
                <View style={{height: 30, width: .5, backgroundColor: '#d3d3d3'}}/>
                <View style={{flex: 1, borderBottomWidth: .5, borderBottomColor: '#d3d3d3'}}>
                    <Text style={[Styles.formBigLabel, {textAlignVertical: 'center', height: 40}]}>{this.props.defaultValue}</Text>
                </View>
          </View>
        );
    }
}

export default InfoRow;