import React from 'react';
import BasePureComponent from '../screens/core/BasePureComponent';
import PropTypes from 'prop-types';
import {
  StyleSheet,
  View,
  TouchableOpacity,
  TouchableWithoutFeedback,
  Text,
  Image
} from 'react-native';
import Constants from '../utils/Constants';
import Icon from 'react-native-vector-icons/Ionicons';

class PostingDetailsNavbar extends BasePureComponent 
{
    static defaultProps = {
        authorImage: '',
        authorName: ''
    };

    static propTypes = {
        authorImage: PropTypes.string.isRequired,
        authorName: PropTypes.string.isRequired,
        onAuthorClick: PropTypes.func
    };

    constructor(props) 
    {
        super(props);
        this.state = {};

        this._bind(
            'onClose'
        );
    }

    onClose = () =>
    {
        this.props.navigator.pop();
    }

    render() {
        return (
            <View style={styles.container}>
                <TouchableWithoutFeedback onPress={this.onClose.bind(this)}>
                    <Icon name={'md-arrow-back'} size={30} color={Constants.themeYellowColor} style={{marginRight: 20}}/>
                </TouchableWithoutFeedback>
                {<TouchableOpacity onPress={this.props.onAuthorClick.bind(this)} activeOpacity={0.8}>
                    <Image style={styles.image} source={{uri: this.props.authorImage}}/>
                </TouchableOpacity>}
                <Text style={styles.text}>{this.props.authorName}</Text>
            </View>
        );
    }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center'
  },
  button: {
    alignSelf: 'center',
    // backgroundColor: 'green'
  },
  text: {
    color: Constants.themeYellowColor,
    fontSize: 18,
    fontWeight: '700', 
    marginLeft: 10
  },
  image: {
    height: 40,
    width: 40,
    borderRadius: 26,
    borderWidth: 2,
    borderColor: Constants.themeYellowColor
}
});

export default PostingDetailsNavbar;