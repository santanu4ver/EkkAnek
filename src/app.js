const {Navigation} = require('react-native-navigation');
const {registerScreens} = require('./screens');

import Constants from './utils/Constants';

function start()
{
    registerScreens();
    Navigation.events().registerAppLaunchedListener(async () => 
    {
    	Navigation.setDefaultOptions({
	    	topBar:
	    	{
                visible: false,
    		    background: 
		        {
        		    color: Constants.themeColor
		        }
		    }
		});

        Navigation.dismissAllModals();
        setRoot();
    });
}

function setRoot()
{
    Navigation.setRoot({
        root: {
            stack: {
                children: [
                    {
                        component: {
                            name: 'com.ekkanek.ZeroStepScreen'
                        }
                    }
                ]
            }
        }
    });
}

module.exports = 
{
    start
};