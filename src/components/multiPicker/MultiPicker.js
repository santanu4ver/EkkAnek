import React from 'react';
import PropTypes from 'prop-types';
import BasePureComponent from '../../screens/core/BasePureComponent';

import {
    View,
    Dimensions,
    Text,
    TouchableWithoutFeedback
} from 'react-native';
import PickerCategory from'./PickerCategory';

const {width} = Dimensions.get('window');

class MultiPicker extends BasePureComponent 
{
    static propTypes = {
        data: PropTypes.array,
        onChange: PropTypes.func,
        initValue: PropTypes.array,
        label: PropTypes.array,
        height: PropTypes.number
    };
    
    static defaultProps = {
        data: [],
        onChange: () => {
        },
        initValue: [],
        style: {},
        selectStyle: {},
        cancelStyle: {},
        label: [],
        height: 1
    };

    constructor(props) 
    {
        super(props);

        this._bind(
            'onChange',
            'close',
            'accept'
        );
        this.state = {
            animationType: 'fade',
            transparent: false,
            selected: 'please select',
            selection: [new Array(this.props.data.length)],
        };
    }

    onChange = (item, catId) => {
        const selection = this.state.selection;
        selection[catId] = item;
        this.setState(selection);
        this.props.onChange(this.state.selection);
    };

    close() {
        if (this.props.initValue) {
            const initValue = this.props.initValue;
            this.setState({selection: initValue})
        }
    }

    accept() {
        const {selection} = this.state;
        this.props.onChange(selection);
    }


    renderOptionList(catItem, catId, catNum) {
        let borderLeft = catId === 0 ? 0 : 20;
        let borderRight = catId === catNum - 1 ? 0 : 20;

        return (
            <View key={catId} style={{width: width * 0.8 / this.props.data.length}}>
                <View style={{
                    paddingVertical: 8,
                    width: '100%',
                    alignItems: 'center'
                }}>
                    <Text style={{color: '#b6c1cd', fontSize: 13}}>{this.props.label[catId]}</Text>
                </View>
                <PickerCategory key={catId}
                                initValue={this.props.initValue}
                                catId={catId}
                                catNum={catNum}
                                data={catItem}
                                onPress={this.onChange}
                />
            </View>
        );
    }


    renderCategory() 
    {
        const catNum = this.props.data.length;
        let catId = -1;
        let catShow = this.props.data.map((catItem) => {
            catId++;
            return this.renderOptionList(catItem, catId, catNum);
        });

        let pickerHeight = 88;
        let propsHeight = this.props.height;

        if (propsHeight * 1) {
            propsHeight = propsHeight < 0 ? 0 : propsHeight;
            propsHeight = propsHeight > 1 ? 1 : propsHeight;

            pickerHeight = 88 * propsHeight;
        }

        return (
            <View style={{flex: 1, flexDirection: 'row', justifyContent: 'space-between',}}>
                {catShow}
            </View>
        );
    };

    render() {
        return (
            <View style={{flex:1}}>
                <TouchableWithoutFeedback onPress={this.close}>
                    {this.renderCategory()}
                </TouchableWithoutFeedback>
            </View>
        );
    }
}

export default MultiPicker;