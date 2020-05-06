import React from 'react';
import PropTypes from 'prop-types';
const { View, Text, TouchableOpacity } = require('react-native');
import Styles from '../../styles/JoinAppStyles';
const { Dimensions } = require('react-native');

let {width} = Dimensions.get('window');

class FormRadio extends React.PureComponent
{
    static defaultProps = {
        fieldName: '',
        fieldLabel: '',
        defaultValue: ''
    };
    
    static propTypes = {
        updateFunc: PropTypes.func.isRequired,
        fieldName: PropTypes.string.isRequired,
        fieldLabel: PropTypes.string.isRequired,
        collection: PropTypes.array,
        defaultValue: PropTypes.string
    };

    constructor(props) 
    {
        super(props);

        this.state = {
            collection: this.props.collection
        }
    }

    toggleRadioToSelected = (atLabel) =>
    {
        const collection = [...this.state.collection];
        collection.forEach(element => {
            if (atLabel === element.label)
            {
                element.isSelected = true;
                this.props.updateFunc(element.label, this.props.fieldName);
            }
            else
            {
                element.isSelected = false;
            }
        });

        this.setState({collection});
    }

    render()
    {
        return (
            <View style={Styles.formItem}>
                <Text style={Styles.formLabel}>{this.props.fieldLabel}</Text>
                {this.state.collection ? this.state.collection.map((i, index) => 
                    <TouchableOpacity key={index} onPress={() => this.toggleRadioToSelected(i.label)}
                        style={[{width: width-16, height: 50}, (index == this.state.collection.length - 1) ? {borderBottomWidth :0} : null]}>
                        <Text style={{fontSize: 15, color: '#666666'}}>{i.label}</Text>
                    </TouchableOpacity>
                ) : null}
          </View>
        );
    }
}

export default FormRadio;