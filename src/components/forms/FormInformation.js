import React from 'react';
import PropTypes from 'prop-types';
import BasePureComponent from '../../screens/core/BasePureComponent';
import {View, Text} from 'react-native';
import Styles from '../../styles/JoinAppStyles';

class FormInformation extends BasePureComponent
{
    static defaultProps = {
        defaultValue: ''
    };
    
    static propTypes = {
        defaultValue: PropTypes.string.isRequired
    };

    render() 
    {
        return (
            <View style={{backgroundColor: '#E8E8E8'}}>
                <Text style={Styles.formMessage}>{this.props.defaultValue}</Text>
            </View>
        );
    }
}

export default FormInformation;