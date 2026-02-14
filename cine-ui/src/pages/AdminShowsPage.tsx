import { useEffect, useState } from "react";
import {
  Container, Paper, Typography, TextField, Button, Stack,
  Table, TableHead, TableRow, TableCell, TableBody, IconButton, Alert
} from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";

import { type show, listshowsApi, createshowApi, updateshowApi, deleteshowApi } from "../api/shows.api";

export default function AdminShowsPage() {
  const [items, setItems] = useState<show[]>([]);
  const [movie_title, setmovie_title] = useState("");
  const [room, setroom] = useState("");
  const [available_seats, setavailable_seats] = useState<number>(0);
  const [price, setprice] = useState<number>(0);
  const [editId, setEditId] = useState<number | null>(null);
  const [error, setError] = useState("");

  const load = async () => {
    try {
      setError("");
      const data = await listshowsApi();
      setItems(data.results); // DRF paginado
    } catch {
      setError("No se pudo cargar shows. ¿Login? ¿Token admin?");
    }
  };

  useEffect(() => { load(); }, []);

  const save = async () => {
    try {
      setError("");
      if (!movie_title.trim()) return setError("Nombre requerido");
      if (!room.trim()) return setError("room requerida");
      if (!Number.isFinite(price) || price <= 0) return setError("precio requerido");
      if (!Number.isFinite(available_seats) || available_seats <= 0) return setError("asientos disponibles requeridos");

      const payload = {
        movie_title: movie_title.trim(),
        room: room.trim(),
        price: Number(price),
        available_seats: Number(available_seats),
      };

      if (editId !== null) await updateshowApi(editId, payload);
      else await createshowApi(payload as any);

      setmovie_title("");
      setroom("");
      setprice(0);
      setavailable_seats(0);
      setEditId(null);
      await load();
    } catch {
      setError("No se pudo guardar show. ¿Token admin?");
    }
  };

  const startEdit = (m: show) => {
    setEditId(m.id);
    setmovie_title(m.movie_title);
    setroom(m.room);
    setprice(Number(m.price));
    setavailable_seats(Number(m.available_seats));
  };

  const remove = async (id: number) => {
    try {
      setError("");
      await deleteshowApi(id);
      await load();
    } catch {
      setError("No se pudo eliminar show. ¿room asociada? ¿Token admin?");
    }
  };

  return (
    <Container sx={{ mt: 3 }}>
      <Paper sx={{ p: 3 }}>
        <Typography variant="h5" sx={{ mb: 2 }}>Admin shows (Privado)</Typography>

        {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

        <Stack direction={{ xs: "column", sm: "row" }} spacing={2} sx={{ mb: 2 }}>
          <TextField label="titulo pelicula" value={movie_title} onChange={(e) => setmovie_title(e.target.value)} fullWidth />
          <TextField label="room" value={room} onChange={(e) => setroom(e.target.value)} fullWidth />
            
          <TextField label="precio" type="number" value={price} onChange={(e) => setprice(Number(e.target.value))} sx={{ width: 200 }} />
          <TextField label="asientos disponibles" type="number" value={available_seats} onChange={(e) => setavailable_seats(Number(e.target.value))} sx={{ width: 200 }} />

          <Button variant="contained" onClick={save}>{editId ? "Actualizar" : "Crear"}</Button>
          <Button
            variant="outlined"
            onClick={() => {
              setmovie_title("");
              setroom("");
              setprice(0);
              setavailable_seats(0);
              setEditId(null);
            }}
          >
            Limpiar
          </Button>
          <Button variant="outlined" onClick={load}>Refrescar</Button>
        </Stack>

        <Table size="small">
          <TableHead>
            <TableRow>
              <TableCell>ID</TableCell>
              <TableCell>Titulo</TableCell>
              <TableCell>room</TableCell>
              <TableCell>price</TableCell>
              <TableCell>available_seats disponibles</TableCell>
              <TableCell align="right">Acciones</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {items.map((m) => (
              <TableRow key={m.id}>
                <TableCell>{m.id}</TableCell>
                <TableCell>{m.movie_title}</TableCell>
                <TableCell>{m.room}</TableCell>
                <TableCell>{String(m.price)}</TableCell>
                <TableCell>{String(m.available_seats)}</TableCell>
                <TableCell align="right">
                  <IconButton onClick={() => startEdit(m)}><EditIcon /></IconButton>
                  <IconButton onClick={() => remove(m.id)}><DeleteIcon /></IconButton>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Paper>
    </Container>
  );
}