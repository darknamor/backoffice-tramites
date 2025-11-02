const tramitesMock = [
  {
    id: "TRM001",
    rut: "12345678-9",
    nombre: "Juan Pérez",
    estado: "En curso",
    etapa: "Ingreso",
    asignadoA: "Registro Civil",
    fechaCreacion: "2025-10-01",
    fechaCambio: "2025-10-05",
  },
  {
    id: "TRM002",
    rut: "12345678-9", // Duplicado de Juan Pérez
    nombre: "Juan Pérez",
    estado: "En curso",
    etapa: "En revisión",
    asignadoA: "Registro Civil",
    fechaCreacion: "2025-10-03",
    fechaCambio: "2025-10-06",
  },
  {
    id: "TRM003",
    rut: "98765432-1",
    nombre: "Ana López",
    estado: "Completado",
    etapa: "En calificación",
    asignadoA: "Ministerio de Transporte",
    fechaCreacion: "2025-09-10",
    fechaCambio: "2025-09-20",
  },
  {
    id: "TRM004",
    rut: "55667788-0",
    nombre: "Carlos Soto",
    estado: "En curso",
    etapa: "En corrección",
    asignadoA: "Subsecretaría de Salud",
    fechaCreacion: "2025-11-01",
    fechaCambio: "2025-11-02",
  },
  {
    id: "TRM005",
    rut: "99887766-5",
    nombre: "Fernanda Rojas",
    estado: "En curso",
    etapa: "En espera de derivación",
    asignadoA: "Dirección General",
    fechaCreacion: "2025-10-15",
    fechaCambio: "2025-10-18",
  },
];

export default tramitesMock;
