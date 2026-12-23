import { render, screen } from '@testing-library/react';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import App from './App';
import assetsReducer from './reducers/assets';
import authReducer from './reducers/auth';

test('renders the login page', () => {
  const store = configureStore({
    reducer: { assets: assetsReducer, auth: authReducer },
  });
  render(
    <Provider store={store}>
      <App />
    </Provider>
  );
  expect(screen.getByRole('heading', { name: 'WealthTrack' })).toBeInTheDocument();
  expect(screen.getByPlaceholderText('username')).toBeInTheDocument();
});
