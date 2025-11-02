import React, { useState } from "react";
import {
  Container,
  Typography,
  TextField,
  Button,
  MenuItem,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Grid,
  Chip,
  Tooltip,
  IconButton,
} from "@mui/material";
import VisibilityIcon from "@mui/icons-material/Visibility";

// ✅ Importar los trámites mock desde archivo externo
import tramitesMock from "../mocks/tramites";

const Seguimiento = () => {
  // Filtros
  const [rut, setRut] = useState("");
  const [nombre, setNombre] = useState("");
  const [estado, setEstado] = useState("");
  const [etapa, setEtapa] = useState("");
  const [asignadoA, setAsignadoA] = useState("");
  const [fechaDesde, setFechaDesde] = useState("");
  const [fechaHasta, setFechaHasta] = useState("");

  const limpiarFiltros = () => {
    setRut("");
    setNombre("");
    setEstado("");
    setEtapa("");
    setAsignadoA("");
    setFechaDesde("");
    setFechaHasta("");
  };

  const renderEstadoChip = (estado) => {
    const color = estado === "En curso" ? "warning" : "success";
    return <Chip label={estado} color={color} variant="outlined" />;
  };

  const filtrarTramites = () => {
    return tramitesMock.filter((t) => {
      const cumpleRut = rut === "" || t.rut.includes(rut);
      const cumpleNombre =
        nombre === "" || t.nombre.toLowerCase().includes(nombre.toLowerCase());
      const cumpleEstado = estado === "" || t.estado === estado;
      const cumpleEtapa = etapa === "" || t.etapa === etapa;
      const cumpleAsignado =
        asignadoA === "" ||
        t.asignadoA.toLowerCase().includes(asignadoA.toLowerCase());
      const cumpleDesde =
        fechaDesde === "" || new Date(t.fechaCreacion) >= new Date(fechaDesde);
      const cumpleHasta =
        fechaHasta === "" || new Date(t.fechaCreacion) <= new Date(fechaHasta);
      return (
        cumpleRut &&
        cumpleNombre &&
        cumpleEstado &&
        cumpleEtapa &&
        cumpleAsignado &&
        cumpleDesde &&
        cumpleHasta
      );
    });
  };

  return (
    <Container maxWidth="xl" sx={{ mt: 4 }}>
      <Paper sx={{ p: 3, borderRadius: 3, boxShadow: 3 }}>
        <Typography variant="h4" gutterBottom>
          Seguimiento de Trámites
        </Typography>
        <Typography variant="body2" gutterBottom>
          Por defecto, los resultados se limitan a una semana…
        </Typography>

        {/* Filtros */}
        <Grid container spacing={2} sx={{ mb: 2 }}>
          <Grid item xs={12} sm={6} md={3}>
            <TextField
              label="RUT"
              value={rut}
              onChange={(e) => setRut(e.target.value)}
              fullWidth
            />
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <TextField
              label="Nombre"
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
              fullWidth
            />
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <TextField
              select
              label="Estado"
              value={estado}
              onChange={(e) => setEstado(e.target.value)}
              fullWidth
            >
              <MenuItem value="">Cualquiera</MenuItem>
              <MenuItem value="En curso">En curso</MenuItem>
              <MenuItem value="Completado">Completado</MenuItem>
            </TextField>
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <TextField
              select
              label="Etapa"
              value={etapa}
              onChange={(e) => setEtapa(e.target.value)}
              fullWidth
            >
              <MenuItem value="">Cualquiera</MenuItem>
              <MenuItem value="Revisión">Revisión</MenuItem>
              <MenuItem value="Firma">Firma</MenuItem>
              <MenuItem value="Corrección">Corrección</MenuItem>
            </TextField>
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <TextField
              label="Asignado a"
              value={asignadoA}
              onChange={(e) => setAsignadoA(e.target.value)}
              fullWidth
            />
          </Grid>
          <Grid item xs={6} md={3}>
            <TextField
              label="Desde"
              type="date"
              value={fechaDesde}
              onChange={(e) => setFechaDesde(e.target.value)}
              InputLabelProps={{ shrink: true }}
              fullWidth
            />
          </Grid>
          <Grid item xs={6} md={3}>
            <TextField
              label="Hasta"
              type="date"
              value={fechaHasta}
              onChange={(e) => setFechaHasta(e.target.value)}
              InputLabelProps={{ shrink: true }}
              fullWidth
            />
          </Grid>
          <Grid item xs={6} md={3}>
            <Button variant="outlined" fullWidth onClick={limpiarFiltros}>
              Limpiar
            </Button>
          </Grid>
          <Grid item xs={6} md={3}>
            <Button variant="contained" fullWidth>
              Buscar
            </Button>
          </Grid>
        </Grid>

        {/* Tabla */}
        <TableContainer component={Paper} sx={{ borderRadius: 2 }}>
          <Table>
            <TableHead sx={{ backgroundColor: "#f5f5f5" }}>
              <TableRow>
                <TableCell>ID</TableCell>
                <TableCell sx={{ display: { xs: "none", sm: "table-cell" } }}>
                  RUT
                </TableCell>
                <TableCell>Nombre</TableCell>
                <TableCell>Estado</TableCell>
                <TableCell sx={{ display: { xs: "none", md: "table-cell" } }}>
                  Etapa
                </TableCell>
                <TableCell sx={{ display: { xs: "none", md: "table-cell" } }}>
                  Asignado a
                </TableCell>
                <TableCell sx={{ display: { xs: "none", md: "table-cell" } }}>
                  Creación
                </TableCell>
                <TableCell>Acciones</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {filtrarTramites().map((t) => (
                <TableRow key={t.id}>
                  <TableCell>{t.id}</TableCell>
                  <TableCell sx={{ display: { xs: "none", sm: "table-cell" } }}>
                    {t.rut}
                  </TableCell>
                  <TableCell>{t.nombre}</TableCell>
                  <TableCell>{renderEstadoChip(t.estado)}</TableCell>
                  <TableCell sx={{ display: { xs: "none", md: "table-cell" } }}>
                    {t.etapa}
                  </TableCell>
                  <TableCell sx={{ display: { xs: "none", md: "table-cell" } }}>
                    {t.asignadoA}
                  </TableCell>
                  <TableCell sx={{ display: { xs: "none", md: "table-cell" } }}>
                    {t.fechaCreacion}
                  </TableCell>
                  <TableCell>
                    <Tooltip title="Ver detalle">
                      <IconButton size="small">
                        <VisibilityIcon fontSize="small" />
                      </IconButton>
                    </Tooltip>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>
    </Container>
  );
};

export default Seguimiento;
