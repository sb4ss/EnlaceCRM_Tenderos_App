import React, { createContext, useContext, useState } from 'react';
import type { Invoice, Movement } from '../types/finance';

export interface CreditContextProps {
  cupoDisponible: number;
  setCupoDisponible: React.Dispatch<React.SetStateAction<number>>;
  cupoUsado: number;
  setCupoUsado: React.Dispatch<React.SetStateAction<number>>;
  cupoTotal: number;

  carrierPhone: string;
  setCarrierPhone: React.Dispatch<React.SetStateAction<string>>;
  userPhone: string;
  setUserPhone: React.Dispatch<React.SetStateAction<string>>;

  invoices: Invoice[];
  setInvoices: React.Dispatch<React.SetStateAction<Invoice[]>>;

  movements: Movement[];
  setMovements: React.Dispatch<React.SetStateAction<Movement[]>>;

  lastPaymentAmount: number;
  setLastPaymentAmount: React.Dispatch<React.SetStateAction<number>>;
}

const CreditContext = createContext<CreditContextProps | undefined>(undefined);

export const CreditProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cupoDisponible, setCupoDisponible] = useState<number>(1430000);
  const [cupoUsado, setCupoUsado] = useState<number>(520000);
  const cupoTotal = 2000000;

  const [carrierPhone, setCarrierPhone] = useState<string>(localStorage.getItem('telefonoTransportista') || '321 456 7890');
  const [userPhone, setUserPhone] = useState<string>(localStorage.getItem('telefonoUsuario') || '300 321 4567');

  const [invoices, setInvoices] = useState<Invoice[]>([
    { id: '1', factura: '3383', valor: 58040, pagado: 0, faltante: 58040, placa: 'WXZ-789', planilla: 'PL-9821', nombre_ruta: 'Ruta Cali Norte', fecha: '2026-07-10' },
    { id: '2', factura: '3384', valor: 85500, pagado: 0, faltante: 85500, placa: 'XYZ-123', planilla: 'PL-9822', nombre_ruta: 'Ruta Cali Centro', fecha: '2026-07-12' },
    { id: '3', factura: '3385', valor: 70033, pagado: 0, faltante: 70033, placa: 'ABC-456', planilla: 'PL-9823', nombre_ruta: 'Ruta Cali Sur', fecha: '2026-07-13' },
  ]);

  const [movements, setMovements] = useState<Movement[]>([
    {
      id: 'm1',
      idTipoMovimiento: 2,
      fechaHora: '2025-12-16T10:00:00Z',
      descripcion: 'pago de crédito',
      nroFacturaAlpina: '3383',
      monto: 58040,
      intereses: 0,
      fees: 40,
    }
  ]);

  const [lastPaymentAmount, setLastPaymentAmount] = useState<number>(0);

  return (
    <CreditContext.Provider value={{
      cupoDisponible, setCupoDisponible,
      cupoUsado, setCupoUsado,
      cupoTotal,
      carrierPhone, setCarrierPhone,
      userPhone, setUserPhone,
      invoices, setInvoices,
      movements, setMovements,
      lastPaymentAmount, setLastPaymentAmount
    }}>
      {children}
    </CreditContext.Provider>
  );
};

export const useCreditData = () => {
  const context = useContext(CreditContext);
  if (!context) {
    throw new Error('useCreditData must be used within a CreditProvider');
  }
  return context;
};

// Alias para compatibilidad hacia atrás si algún componente lo requiere
export const DashboardProvider = CreditProvider;
export const useDashboardData = useCreditData;
