import '@testing-library/jest-native/extend-expect';
import 'whatwg-fetch';
import './src/tests/msw/server';

// Silence analytics in tests by default
jest.spyOn(console, 'log').mockImplementation(() => {});


