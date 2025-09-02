
import React from 'react';

import LoginButton from '@/components/contests/login-button';
import LogoutButton from '@/components/contests/logout-button';

import { useAuth0 } from '@auth0/auth0-react';

const AuthenticationButton = () => {
  const { isAuthenticated } = useAuth0();

  return isAuthenticated ? <LogoutButton /> : <LoginButton />;
};

export default AuthenticationButton;