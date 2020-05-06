import React from 'react';
import PropTypes from 'prop-types';
import Styles from '../../styles/JoinAppStyles';
const { TouchableOpacity, Dimensions, View, Text } = require('react-native');

import Icon from 'react-native-vector-icons/EvilIcons';

let {width} = Dimensions.get('window');

class FormButtonRow extends React.PureComponent
{
    static defaultProps = {
        fieldName: '',
        fieldLabel: ''
    };
    
    static propTypes = {
        updateFunc: PropTypes.func.isRequired,
        fieldName: PropTypes.string.isRequired,
        fieldLabel: PropTypes.string.isRequired,
        fieldPlaceholder: PropTypes.string,
        fieldLabelStyle: PropTypes.object,
        defaultValue: PropTypes.any,
        isRequired: PropTypes.bool
    };

    render()
    {
        return (
            <View style={[Styles.formItem, this.props.isRequired ? {backgroundColor: '#ffe0e0'} : null]}>
                <Text style={Styles.formLabel}>{this.props.fieldLabel}</Text>
                <TouchableOpacity style={{width: width, flexDirection: 'row', alignItems:'center', justifyContent: 'space-between'}}
                    onPress={() => this.props.updateFunc()}>
                    <Text style={this.props.fieldLabelStyle ? [Styles.formCalendar, this.props.fieldLabelStyle] : Styles.formCalendar}>{this.props.defaultValue ? this.props.defaultValue : this.props.fieldPlaceholder}</Text>
                    <Icon name={'chevron-right'} size={40}/>
                </TouchableOpacity>
          </View>
        );
    }
}

export default FormButtonRow;