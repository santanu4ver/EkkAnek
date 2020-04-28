import { Navigation } from 'react-native-navigation';

export default class RootHandlers
{
    static setRootLogin(rootStores)
    {
        Navigation.setRoot({
            root: {
                stack: {
                    children: [
                        {
                            component: {
                                name: 'com.ekkanek.LoginScreen',
                                passProps:
                                {
                                    rootStores: rootStores
                                }
                            }
                        }
                    ]
                }
            }
        });
    }

    static setRootMain(rootStores)
    {
        Navigation.setRoot({
            root: {
                stack: {
                    children: [
                        {
                            component: {
                                name: 'com.ekkanek.EventsScreen',
                                options: { // Optional options object to configure the screen
                                    topBar: {
                                        visible: true
                                    }
                                },
                                passProps: 
                                {
                                    rootStores: rootStores
                                }
                            }
                        }
                    ]
                }
            }
        });
    }
}