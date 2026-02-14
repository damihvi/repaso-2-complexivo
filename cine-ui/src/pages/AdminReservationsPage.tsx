import { useEffect, useState } from "react";
import {
  Container, Paper, Typography, TextField, Button, Stack,
  Table, TableHead, TableRow, TableCell, TableBody, IconButton, Alert,
  FormControl, InputLabel, Select, MenuItem
} from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";



import { type show, listshowsApi } from "../api/shows.api";
import { type reservations, listreservationssAdminApi, createreservationsApi, updatereservationsApi, deletereservationsApi } from "../api/reservations.api";

export default function AdminreservationssPage() {
  const [items, setItems] = useState<reservations[]>([]);
  const [shows, setshows] = useState<show[]>([]);
  const [error, setError] = useState("");

  const [editId, setEditId] = useState<number | null>(null);
  const [show, setshow] = useState<number>(0);
  const [customer_name, setcustomer_name] = useState("");
  const [seats, setseats] = useState(0);
  const [status, setstatus] = useState("");
  const [created_at, setcreated_at] = useState("");

  const load = async () => {
    try {
      setError("");
      const data = await listreservationssAdminApi();
      setItems(data.results); // DRF paginado
    } catch {
      setError("No se pudo cargar reservaciones. ¿Login? ¿Token admin?");
    }
  };

  const loadshows = async () => {
    try {
      const data = await listshowsApi();
      setshows(data.results); // DRF paginado
      if (!show && data.results.length > 0) setshow(data.results[0].id);
    } catch {
      // si falla, no bloquea la pantalla
    }
  };

  useEffect(() => { load(); loadshows(); }, []);

  const save = async () => {
    try {
      setError("");
      if (!show) return setError("Seleccione una show");
      if (!customer_name.trim() || !status.trim()) return setError("customer_name y status son requeridos");

      const payload = {
        show: Number(show),
        customer_name: customer_name.trim(),
        seats: Number(seats),
        status: status.trim(),
        created_at: created_at.trim(),
      };

      if (editId) await updatereservationsApi(editId, payload);
      else await createreservationsApi(payload as any);

      setEditId(null);
      setcustomer_name("");
      setstatus("");
      setcreated_at("");
      await load();
    } catch {
      setError("No se pudo guardar vehículo. ¿Token admin?");
    }
  };

  const startEdit = (v: reservations) => {
    setEditId(v.id);
    setshow(v.show);
    setcustomer_name(v.customer_name);
    setseats(v.seats);
    setstatus(v.status);
    setcreated_at(v.created_at || "");
  };

  const remove = async (id: number) => {
    try {
      setError("");
      await deletereservationsApi(id);
      await load();
    } catch {
      setError("No se pudo eliminar la reservacion. ¿Token admin?");
    }
  };

  return (
    <Container sx={{ mt: 3 }}>
      <Paper sx={{ p: 3 }}>
        <Typography variant="h5" sx={{ mb: 2 }}>Admin reservaciones (Privado)</Typography>

        {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

        <Stack spacing={2} sx={{ mb: 2 }}>
          <Stack direction={{ xs: "column", md: "row" }} spacing={2}>

            <FormControl sx={{ width: 260 }}>
              <InputLabel id="show-label">show</InputLabel>
              <Select
                labelId="show-label"
                label="show"
                value={show}
                onChange={(e) => setshow(Number(e.target.value))}
              >
                {shows.map((m) => (
                  <MenuItem key={m.id} value={m.id}>
                    {m.movie_title} (#{m.id})
                  </MenuItem>
                ))}
              </Select>
            </FormControl>

            <TextField label="customer_name" value={customer_name} onChange={(e) => setcustomer_name(e.target.value)} fullWidth />
            <TextField label="asientos" type="number" value={seats} onChange={(e) => setseats(Number(e.target.value))} sx={{ width: 160 }} />
          </Stack>

          <Stack direction={{ xs: "column", md: "row" }} spacing={2}>
                <FormControl sx={{ width: 260 }}>
                <InputLabel id="show-label">status</InputLabel>
                <Select
                    labelId="status-label"
                    label="status"
                    value={status}
                    onChange={(e) => setstatus(String(e.target.value))}
                >
                    <MenuItem value="RESERVED">reservado</MenuItem>
                    <MenuItem value="CONFIRMED">confirmado</MenuItem>
                    <MenuItem value="CANCELLED">cancelado</MenuItem>
                    ))
                </Select>
                </FormControl>
            <TextField label="created_at" value={created_at} onChange={(e) => setcreated_at(e.target.value)} sx={{ width: 220 }} />

            <Button variant="contained" onClick={save}>{editId ? "Actualizar" : "Crear"}</Button>
            <Button variant="outlined" onClick={() => { setEditId(null); setcustomer_name(""); setstatus(""); setcreated_at(""); }}>Limpiar</Button>
            <Button variant="outlined" onClick={() => { load(); loadshows(); }}>Refrescar</Button>
          </Stack>
        </Stack>

        <Table size="small">
          <TableHead>
            <TableRow>
              <TableCell>ID</TableCell>
              <TableCell>show</TableCell>
              <TableCell>nombre</TableCell>
              <TableCell>asientos</TableCell>
              <TableCell>status</TableCell>
              <TableCell align="right">Acciones</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {items.map((v) => (
              <TableRow key={v.id}>
                <TableCell>{v.id}</TableCell>
                <TableCell>{v.movie_title ?? v.show}</TableCell>
                <TableCell>{v.customer_name}</TableCell>
                <TableCell>{v.seats}</TableCell>
                <TableCell>{v.status || "-"}</TableCell>
                <TableCell align="right">
                  <IconButton onClick={() => startEdit(v)}><EditIcon /></IconButton>
                  <IconButton onClick={() => remove(v.id)}><DeleteIcon /></IconButton>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Paper>
    </Container>
  );
}