import Provider from './utils/MobxRnnProvider';
import Stores from './store';
import { registerScreens, registerScreenVisibilityListener } from './screens';

const { start } = require('./app');

// screen related book keeping
registerScreens(Stores, Provider);
registerScreenVisibilityListener();

// finally start the s*
start();