const { Image } = require('react-native');

import Constants from '../utils/Constants';
import ConstantIcons from '../utils/ConstantIcons';

class Utils
{
    static MESSAGE_TYPE_ERROR = 'error';
    static MESSAGE_TYPE_SUCCESS = 'success';
    static MESSAGE_TYPE_WARNING = 'warning';
    static MESSAGE_TYPE_INFO = 'info';

    static hasChar(value)
    {
        if (!(typeof(value) === 'string') || !value) return -1;
        return value.trim().length;
    }

    static isNonEmpty(value)
    {
        if (!(typeof(value) === 'string')) return false;
        if (!value) return false;
        return (value.trim().length > 0);
    }

    static showUserMessage(navigator, message, title, type, onClose)
    {
        navigator.showLightBox({
          screen: "example.Types.UserMessageBox",
          passProps: {
            title: title,
            content: message,
            type: type,
            onClose: () => {
                navigator.dismissLightBox();
                if (onClose != null) onClose();
            },
          },
          style: {
            backgroundBlur: 'dark',
            backgroundColor: 'rgba(0, 0, 0, 0.7)',
            tapBackgroundToDismiss: true
          }
        });
    }

    static getEpochDate(byDayEnd, byCurrentDate, byDate, byDateString)
    {
        let currentDate;
        if (byCurrentDate)
        {
            currentDate = new Date();
            if (byDayEnd) currentDate.setHours(23, 59, 59);
            else currentDate.setHours(0, 0, 0);
            return (currentDate.getTime() / 1000).toFixed(0);
        }
        if (byDate)
        {
            if (byDayEnd) byDate.setHours(23, 59, 59);
            else byDate.setHours(0, 0, 0);
            return (byDate.getTime() / 1000).toFixed(0);
        }
        if (!byDateString) return null;

        currentDate = new Date(byDateString);
        if (byDayEnd) currentDate.setHours(23, 59, 59);
        else currentDate.setHours(0, 0, 0);
        return (currentDate.getTime / 1000).toFixed(0);
    }

    static openProfileView(navigator)
    {
      navigator.showModal({
          screen: 'com.ekkanek.UserProfile',
          title: 'Profile',
          passProps: {
              
          },
          navigatorStyle: {
              navBarBackgroundColor: Constants.themeColor,
              navBarTextColor: Constants.themeYellowColor,
              navBarButtonColor: Constants.themeYellowColor,
              navBarTextFontSize: 22
          },
          navigatorButtons: {
            rightButtons: [{
              id: 'submit_profile',
              icon: ConstantIcons.checkIcon,
              buttonColor: Constants.themeYellowColor
            }]
          }
      });
    }

    static viewAuthor(navigator, id, name, image)
    {
      navigator.showModal({
        stack: {
            children: [{
              component: {
                name: 'com.ekkanek.ProfileViewLightBox',
                passProps: {
                  authorImage: image,
                  authorName: name,
                  authorId: id
                },
                options: {
                    overlay: {
                      interceptTouchOutside: true
                    }
                }
              }
            }]
          }
      });
    }

    static getRandomProfileImage()
    {
        const randomIndex = Math.floor(Math.random() * (4 - 1) + 1);
        return 'https://res.cloudinary.com/ekkanek/image/upload/v1546421844/core/_ekkAnekAvatar'+ randomIndex.toString() +'.png';
    }
}

export default Utils;