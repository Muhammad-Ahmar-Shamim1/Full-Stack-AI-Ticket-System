import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import AuthCheck from './components/AuthCheck.jsx';
import Tickets from './Pages/tickets.jsx';
import TicketDetailsPage from './Pages/ticket.jsx';
import Login from './Pages/login.jsx';
import Signup from './Pages/signup.jsx';
import Admin from './Pages/admin.jsx';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={
            <AuthCheck protectedRoute={true}>
              <Tickets />
            </AuthCheck>
          }
        />

        <Route
          path="/ticket/:id"
          element={
            <AuthCheck protectedRoute={true}>
              <TicketDetailsPage />
            </AuthCheck>
          }
        />

        <Route
          path="/login"
          element={
            <AuthCheck protectedRoute={false}>
              <Login />
            </AuthCheck>
          }
        />

        <Route
          path="/signup"
          element={
            <AuthCheck protectedRoute={false}>
              <Signup />
            </AuthCheck>
          }
        />

        <Route
          path="/admin"
          element={
            <AuthCheck protectedRoute={true} adminRequired={true}>
              <Admin />
            </AuthCheck>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}
