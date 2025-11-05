const BASE_URL = 'https://69089fe72d902d0651b11bb1.mockapi.io/api/despesas/transactions'; // substituir com sua URL do MockAPI

export const getDespesas = async () => {
  const res = await fetch(BASE_URL);
  return res.json();
};

export const createDespesa = async (data) => {
  const res = await fetch(BASE_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  return res.json();
};

export const updateDespesa = async (id, data) => {
  const res = await fetch(`${BASE_URL}/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  return res.json();
};

export const deleteDespesa = async (id) => {
  console.log("teste")
  const res = await fetch(`${BASE_URL}/${id}`, { method: 'DELETE' });

  if (!res.ok) {
    let text = await res.text().catch(() => '');
    throw new Error(`Erro ao excluir (status ${res.status}) ${text}`);
  }

  if (res.status === 204) return { success: true };

  try {
    return await res.json();
  } catch {
    return { success: true };
  }
};
