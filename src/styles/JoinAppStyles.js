import { StyleSheet } from 'react-native';
import Constants from '../utils/Constants';

export default StyleSheet.create({
    formHeader: {
        fontSize: 14,
        marginLeft: 15,
        fontWeight: 'bold',
        color: Constants.themeColor,
        marginTop: 18
    },
    formItem: {
        marginLeft: 0,
        marginTop: 14,
        borderBottomWidth :1
    },
    formLabel: {
        fontSize: 17, 
        color: '#000000', 
        marginLeft: 15
    },
    formInput: {
        fontSize: 15, 
        paddingLeft: 14, 
        height: 40, 
        color: '#666666'
    },
    formInputTransparent: {
        fontSize: 17, 
        paddingLeft: 14,
        height: 40, 
        color: '#000',
        borderBottomWidth: 1,
        borderBottomColor: '#d3d3d3'
    },
    formMessage: {
        fontSize: 15, 
        padding: 14,
        color: '#666666'
    },
    formCalendar: {
        fontSize: 15, 
        paddingLeft: 14,
        marginTop: 3,
        height: 40, 
        color: '#666666'
    },
    formSmallLabel: {
        fontSize: 15, 
        paddingLeft: 16,
        marginTop: 3,
        color: '#666666'
    },
    formBigLabel: {
        fontSize: 17, 
        color: '#000000', 
        marginLeft: 16,
        height: 40
    },
    formTextArea: {
        fontSize: 15, 
        paddingLeft: 14,
        color: '#666666',
        textAlignVertical: 'top'
    },
    loginRoundShapedButton: {
        borderWidth: 1,
        borderColor: '#DDBC44',
        padding: 12,
        marginTop: 15,
        alignItems:'center'
    }
});