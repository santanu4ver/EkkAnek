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
        post: {}
    };

    static propTypes = {
        post: PropTypes.object.isRequired,
        onAuthorClick: PropTypes.func
    };

    constructor(props) 
    {
        super(props);
        this.state = {};

        this._bind(
            'onClose',
            'onProfileImageClick'
        );
    }

    onClose = () =>
    {
        this.props.navigator.pop();
    }

    onProfileImageClick = () =>
    {
        this.props.onAuthorClick(this.props.post);
    }

    render() {
        return (
            <View style={styles.container}>
                <Text style={styles.text}>{this.props.post.authorName}</Text>
                <TouchableOpacity onPress={this.onProfileImageClick.bind(this)} activeOpacity={0.8}>
                    <Image style={styles.image} source={{uri: this.props.post.authorImage}}/>
                </TouchableOpacity>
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
  text: {
    color: Constants.themeYellowColor,
    fontSize: 18,
    fontWeight: '700', 
    marginRight: 10
  },
  image: {
    height: 40,
    width: 40,
    borderRadius: 26,
    borderWidth: 2,
    borderColor: Constants.themeYellowColor
    }
});

module.exports = PostingDetailsNavbar;