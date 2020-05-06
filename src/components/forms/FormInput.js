import React from 'react';
import PropTypes from 'prop-types';
import BasePureComponent from '../../screens/core/BasePureComponent';
const { View, Text, TextInput } = require('react-native');
import Styles from '../../styles/JoinAppStyles';

class FormInput extends BasePureComponent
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
        defaultValue: PropTypes.string,
        isRequired: PropTypes.bool
    };

    render() 
    {
        return (
            <View style={[Styles.formItem, this.props.isRequired ? {backgroundColor: '#ffe0e0'} : null]}>
                <Text style={Styles.formLabel}>{this.props.fieldLabel}</Text>
                <TextInput style={Styles.formInput}
                    onChangeText={value => this.props.updateFunc(value, this.props.fieldName)}
                    placeholder={this.props.fieldPlaceholder}
                    defaultValue={this.props.defaultValue}/>
          </View>
        );
    }
}

export default FormInput;