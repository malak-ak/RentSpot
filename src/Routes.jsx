import React from "react";
import { BrowserRouter, Routes as RouterRoutes, Route } from "react-router-dom";
import ScrollToTop from "components/ScrollToTop";
import ErrorBoundary from "components/ErrorBoundary";
import NotFound from "Pages/NotFound";
import BasketballReservation from './Pages/basketball-reservation';
import PaymentReceiptSystem from './Pages/payement-receipt-systeme';
import Homepage from './Pages/homepage';
import VolleyballReservation from './Pages/volleyball-reservation';
import PadelReservation from './Pages/padel-reservation';
import FootballReservation from './Pages/football-reservation';

const Routes = () => {
  return (
    <BrowserRouter>
      <ErrorBoundary>
      <ScrollToTop />
      <RouterRoutes>
        {/* Define your route here */}
        <Route path="/" element={<BasketballReservation />} />
        <Route path="/basketball-reservation" element={<BasketballReservation />} />
        <Route path="/payment-receipt-system" element={<PaymentReceiptSystem />} />
        <Route path="/homepage" element={<Homepage />} />
        <Route path="/volleyball-reservation" element={<VolleyballReservation />} />
        <Route path="/padel-reservation" element={<PadelReservation />} />
        <Route path="/football-reservation" element={<FootballReservation />} />
        <Route path="*" element={<NotFound />} />
      </RouterRoutes>
      </ErrorBoundary>
    </BrowserRouter>
  );
};

export default Routes;
