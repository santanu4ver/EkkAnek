import React from 'react';
import PropTypes from 'prop-types';
import Styles from '../../styles/JoinAppStyles';
import Icon from 'react-native-vector-icons/MaterialIcons';
import IconEI from 'react-native-vector-icons/EvilIcons';
const { Dimensions, TouchableOpacity, View, Text } = require('react-native');

let {width} = Dimensions.get('window');

class FormList extends React.PureComponent
{
    static defaultProps = {
        fieldName: '',
        fieldLabel: ''
    };
    
    static propTypes = {
        updateFunc: PropTypes.func.isRequired,
        fieldName: PropTypes.string.isRequired,
        fieldLabel: PropTypes.string.isRequired,
        collection: PropTypes.array,
        itemAdditionFunc: PropTypes.func,
        fieldPlaceholder: PropTypes.string
    };

    constructor(props) 
    {
        super(props);

        this.state = {
            collection: this.props.collection
        }
    }

    componentWillReceiveProps(props)
    {
        this.setState({collection: props.collection});
    }

    toggleRadioToSelected = (atLabel) =>
    {
        const collection = [...this.state.collection];
        collection.some((element, index) => {
            if (atLabel === element.label)
            {
                collection.splice(index, 1);
                return true;
            }
            return false;
        });

        this.props.updateFunc(collection, this.props.fieldName);
        this.setState({collection});
    }

    render()
    {
        return (
            <View style={Styles.formItem}>
                <Text style={Styles.formLabel}>{this.props.fieldLabel}</Text>
                {this.state.collection ? this.state.collection.map((i, index) => 
                    <TouchableOpacity key={index} onPress={() => this.toggleRadioToSelected(i.label)}
                        style={{width: width-12, height: 50}}>
                        <Text style={{fontSize: 15, color: '#666666'}}>{i.label}</Text>
                        <Icon name={'close'} size={20} onPress={() => this.toggleRadioToSelected(i.label)}/>
                    </TouchableOpacity>
                ) : null}
                <TouchableOpacity style={{width: width, flexDirection: 'row', alignItems:'center', height:50, justifyContent: 'space-between'}}
                    onPress={() => this.props.itemAdditionFunc()}>
                    <Text style={[Styles.formCalendar, {height: 50, paddingTop: 12, marginLeft: 1}]}>
                        {this.props.fieldPlaceholder ? this.props.fieldPlaceholder : 'Add new item'}
                    </Text>
                    <IconEI name={'chevron-right'} size={40}/>
                </TouchableOpacity>
          </View>
        );
    }
}

export default FormList;