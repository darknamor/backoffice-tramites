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
  Box,
} from "@mui/material";
import VisibilityIcon from "@mui/icons-material/Visibility";
import WarningAmberIcon from "@mui/icons-material/WarningAmber";
import { useNavigate } from "react-router-dom";

import tramitesMock from "../mocks/tramites";
import { ESTADOS_TRAMITE, ETAPAS_TRAMITE } from "../constants/tramiteOptions";

const Seguimiento = () => {
  const [rut, setRut] = useState("");
  const [nombre, setNombre] = useState("");
  const [estado, setEstado] = useState("");
  const [etapa, setEtapa] = useState("");
  const [asignadoA, setAsignadoA] = useState("");
  const [fechaDesde, setFechaDesde] = useState("");
  const [fechaHasta, setFechaHasta] = useState("");

  const navigate = useNavigate();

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

  const tramitesFiltrados = filtrarTramites();

  const obtenerDuplicados = () => {
    const mapa = {};
    tramitesFiltrados.forEach((t) => {
      if (!mapa[t.rut]) mapa[t.rut] = [];
      mapa[t.rut].push(t.id);
    });
    return Object.entries(mapa).reduce((acc, [rut, ids]) => {
      if (ids.length > 1) {
        ids.forEach((id) => {
          acc[id] = ids.filter((otroId) => otroId !== id);
        });
      }
      return acc;
    }, {});
  };

  const duplicadosPorId = obtenerDuplicados();

  return (
    <Container maxWidth="xl" sx={{ mt: 4 }}>
      <Paper sx={{ p: 3, borderRadius: 3, boxShadow: 3 }}>
        <Typography variant="h4" gutterBottom>
          Seguimiento de Trámites
        </Typography>
        <Typography variant="body2" gutterBottom>
          Por defecto, los resultados se limitan a una semana…
        </Typography>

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
              {ESTADOS_TRAMITE.map((opt) => (
                <MenuItem key={opt.value} value={opt.value}>
                  {opt.label}
                </MenuItem>
              ))}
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
              {ETAPAS_TRAMITE.map((opt) => (
                <MenuItem key={opt.value} value={opt.value}>
                  {opt.label}
                </MenuItem>
              ))}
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

        <TableContainer component={Paper} sx={{ borderRadius: 2 }}>
          <Table>
            <TableHead sx={{ backgroundColor: "#f5f5f5" }}>
              <TableRow>
                <TableCell>ID</TableCell>
                <TableCell>RUT</TableCell>
                <TableCell>Nombre</TableCell>
                <TableCell>Estado</TableCell>
                <TableCell>Etapa</TableCell>
                <TableCell>Asignado a</TableCell>
                <TableCell>Creación</TableCell>
                <TableCell>Acciones</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {tramitesFiltrados.map((t) => {
                const duplicado = duplicadosPorId[t.id];
                return (
                  <TableRow
                    key={t.id}
                    sx={duplicado ? { backgroundColor: "#fff3cd" } : {}}
                  >
                    <TableCell>{t.id}</TableCell>
                    <TableCell>
                      <Box sx={{ display: "flex", alignItems: "center" }}>
                        {t.rut}
                        {duplicado && (
                          <Tooltip
                            title={`Duplicado con ID ${duplicado.join(", ")}`}
                          >
                            <WarningAmberIcon
                              sx={{ color: "#f57c00", ml: 1 }}
                              fontSize="small"
                            />
                          </Tooltip>
                        )}
                      </Box>
                    </TableCell>
                    <TableCell>{t.nombre}</TableCell>
                    <TableCell>{renderEstadoChip(t.estado)}</TableCell>
                    <TableCell>{t.etapa}</TableCell>
                    <TableCell>{t.asignadoA}</TableCell>
                    <TableCell>{t.fechaCreacion}</TableCell>
                    <TableCell>
                      <Tooltip title="Ver detalle">
                        <IconButton
                          size="small"
                          onClick={() => navigate(`/seguimiento/${t.id}`)}
                        >
                          <VisibilityIcon fontSize="small" />
                        </IconButton>
                      </Tooltip>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>
    </Container>
  );
};

export default Seguimiento;
