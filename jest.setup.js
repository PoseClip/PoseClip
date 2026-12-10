// Reanimated 4 runs its web build under Jest via the resolver in jest.config.js.
require('react-native-reanimated').setUpTests();
jest.mock('react-native-keyboard-controller', () => require('react-native-keyboard-controller/jest'));
