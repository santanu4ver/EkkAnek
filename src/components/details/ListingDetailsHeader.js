import React from 'react';
import BasePureComponent from '../../screens/core/BasePureComponent';
import PropTypes from 'prop-types';
import Swiper from 'react-native-swiper';
const { StyleSheet, TouchableOpacity, Dimensions, View, Image, Text } = require('react-native');

import Icon from 'react-native-vector-icons/SimpleLineIcons';
import Constants from '../../utils/Constants';
import ConstantIcons from '../../utils/ConstantIcons';

let {width} = Dimensions.get('window');

const styles = StyleSheet.create({
	imageBackdrop: {
		height: 248,
		backgroundColor: 'black'
    },
    swiper: {
    },
    authorImage: {
        width: 100,
        height: 100,
        borderWidth: 4,
        borderColor: '#ffffff'
    },
    namedRow: {
        paddingLeft: 16,
        flexDirection: 'row',
        justifyContent: 'space-between'
    }
});

class ListingDetailsHeader extends BasePureComponent
{
    static defaultProps = {
        authorName: '',
        authorImage: '',
        nameActivity: ''
    };
    
    static propTypes = {
        images: PropTypes.array,
        authorName: PropTypes.string.isRequired,
        authorImage: PropTypes.string.isRequired,
        nameActivity: PropTypes.string.isRequired,
        getHeaderHeight:PropTypes.func
    };

    constructor(props) 
    {
        super(props);
        this._bind('handleCommentsTap');
    }

    handleCommentsTap = () =>
    {
        /*
        this.props.navigator.showModal({
            screen: 'com.ekkanek.PostingComments',
            passProps: {
                eventId: this.props.eventId
            },
            navigatorStyle: {
                navBarBackgroundColor: Constants.themeColor,
                navBarTextColor: Constants.themeYellowColor,
                navBarButtonColor: Constants.themeYellowColor,
                navBarTextFontSize: 22
            },
            navigatorButtons: {
                rightButtons: [{
                  id: 'top-refresh',
                  icon: ConstantIcons.refreshIcon,
                  buttonColor: Constants.themeYellowColor
                }]
            }
        });
        */
    }

    render()
    {
        return (
            <View>
                <View style={{height: 248}}>
                    <Swiper loadMinimal loadMinimalSize={1}
                        loop={false} style={styles.swiper}
                        height={248} dotColor={Constants.themeYellowColor} activeDotColor={Constants.themeColor}>
                        {
                            this.props.images.map((item, index) => (
                                <View key={index}>
                                    <Image source={{ uri: item }} style={styles.imageBackdrop} />
                                </View>
                            ))
                        }
                    </Swiper>
                </View>
                <View style={styles.namedRow}>
                    <Text style={{fontSize: 22, color: '#000', width: width - 94, paddingTop: 10}}>{this.props.nameActivity}</Text>
                    <TouchableOpacity activeOpacity={0.8} onPress={this.handleCommentsTap.bind(this)}>
                        <View style={{width: 80, height: 80, backgroundColor:Constants.themeColor, justifyContent: 'center'}}>
                            <Icon name={'bubble'} size={42} color={Constants.themeWhiteColor}
                                style={{alignSelf:'center'}}/>
                        </View>
                    </TouchableOpacity>
                </View>
            </View>
        );
    }
}

export default ListingDetailsHeader;