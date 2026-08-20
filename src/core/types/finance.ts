export interface Invoice {
  id: string;
  factura: string;
  valor: number;
  pagado: number;
  faltante: number;
  placa: string;
  planilla: string;
  nombre_ruta: string;
  fecha: string;
}

export interface Movement {
  id: string;
  idTipoMovimiento: 1 | 2; // 1 = Utilización (Pago factura Alpina), 2 = Abono (Pago cuota)
  fechaHora: string;
  descripcion: string;
  fechaPagoProgramado?: string;
  nroFacturaAlpina?: string;
  telefonoTransportista?: string;
  monto: number;
  intereses?: number;
  fees?: number;
}
