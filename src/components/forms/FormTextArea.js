import React from 'react';
import PropTypes from 'prop-types';
const { View, Text, TextInput } = require('react-native');
import Styles from '../../styles/JoinAppStyles';

class FormInput extends React.PureComponent
{
    static propTypes = {
        updateFunc: PropTypes.func.isRequired,
        fieldName: PropTypes.string.isRequired,
        fieldLabel: PropTypes.string.isRequired,
        fieldPlaceholder: PropTypes.string,
        defaultValue: PropTypes.string,
        numLines: PropTypes.number,
        textHeight: PropTypes.number
    };

    render() 
    {
        return (
            <View style={Styles.formItem}>
                <Text style={Styles.formLabel}>{this.props.fieldLabel}</Text>
                <TextInput multiline={true} numberOfLines={this.props.numLines ? this.props.numLines : 7} style={[Styles.formTextArea, {height: this.props.textHeight ? this.props.textHeight : null}]}
                    onChangeText={value => this.props.updateFunc(value, this.props.fieldName)}
                    placeholder={this.props.fieldPlaceholder} defaultValue={this.props.defaultValue}/>
          </View>
        );
    }
}

export default FormInput;