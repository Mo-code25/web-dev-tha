import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAdminAuth } from '../context/AdminAuthContext';

const AdminBasicAuth = ({ children }) => {
  const { auth, loading } = useAdminAuth();

  if (loading) {
    return <div>Loading...</div>; // oder Spinner-Komponente
  }

  if (!auth) {
    return <Navigate to="/admin-login" replace />;
  }

  return <>{children}</>;
};

export default AdminBasicAuth;
