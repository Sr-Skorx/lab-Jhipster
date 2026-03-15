import React from 'react';
import { Route } from 'react-router-dom';

import ErrorBoundaryRoutes from 'app/shared/error/error-boundary-routes';

import Contrato from './contrato';
import Departamento from './departamento';
import Direccion from './direccion';
import Empleado from './empleado';
import Pais from './pais';
import Region from './region';
import Tarea from './tarea';
import Trabajo from './trabajo';
import Pasajero from './pasajero';
import Reserva from './reserva';
import Vuelo from './vuelo';
import Asiento from './asiento';
/* jhipster-needle-add-route-import - JHipster will add routes here */

export default () => {
  return (
    <div>
      <ErrorBoundaryRoutes>
        {/* prettier-ignore */}
        <Route path="contrato/*" element={<Contrato />} />
        <Route path="departamento/*" element={<Departamento />} />
        <Route path="direccion/*" element={<Direccion />} />
        <Route path="empleado/*" element={<Empleado />} />
        <Route path="pais/*" element={<Pais />} />
        <Route path="region/*" element={<Region />} />
        <Route path="tarea/*" element={<Tarea />} />
        <Route path="trabajo/*" element={<Trabajo />} />
        <Route path="pasajero/*" element={<Pasajero />} />
        <Route path="reserva/*" element={<Reserva />} />
        <Route path="vuelo/*" element={<Vuelo />} />
        <Route path="asiento/*" element={<Asiento />} />
        {/* jhipster-needle-add-route-path - JHipster will add routes here */}
      </ErrorBoundaryRoutes>
    </div>
  );
};
