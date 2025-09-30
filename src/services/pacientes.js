import api from "../lib/api";

export const listarPacientes = async (search="") => {
  const url = search ? `/patients.php?search=${encodeURIComponent(search)}` : `/patients.php`;
  const { data } = await api.get(url); return data;
};

export const crearPaciente = async (payload) => {
  // payload DEBE mapear tus campos reales del SQL
  const { data } = await api.post(`/patients.php`, payload);
  return data;
};

export const actualizarPaciente = async (id, payload) => {
  const { data } = await api.put(`/patients.php?id=${id}`, payload);
  return data;
};

export const eliminarPaciente = async (id) => {
  const { data } = await api.delete(`/patients.php?id=${id}`);
  return data;
};
