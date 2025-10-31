import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Layout from '../../components/Layout';
import DataTable from '../../components/DataTable';
import api from '../../services/api';

interface Professional {
  id: string;
  name: string;
  email: string;
  phone: string;
  city: string;
  availability: string;
  experienceYears: number;
  hourlyRate: number;
  profession: {
    name: string;
  };
}

export default function ProfessionalsListPage() {
  const [professionals, setProfessionals] = useState<Professional[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  useEffect(() => {
    loadProfessionals();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [search]);

  const loadProfessionals = async () => {
    try {
      setLoading(true);
      const response = await api.get('/professionals', {
        params: { search },
      });
      setProfessionals(response.data.data.professionals);
    } catch (error) {
      console.error('Error al cargar profesionales:', error);
    } finally {
      setLoading(false);
    }
  };

  const columns = [
    { header: 'Nombre', accessor: 'name' as keyof Professional },
    { header: 'Profesión', accessor: (row: Professional) => row.profession.name },
    { header: 'Ciudad', accessor: 'city' as keyof Professional },
    { header: 'Experiencia', accessor: (row: Professional) => `${row.experienceYears} años` },
    { header: 'Tarifa/h', accessor: (row: Professional) => row.hourlyRate ? `${row.hourlyRate}€` : 'N/A' },
    {
      header: 'Disponibilidad',
      accessor: 'availability' as keyof Professional,
      cell: (value: unknown) => {
        const statusMap: Record<string, { label: string; color: string }> = {
          available: { label: 'Disponible', color: 'green' },
          busy: { label: 'Ocupado', color: 'yellow' },
          unavailable: { label: 'No disponible', color: 'red' },
        };
        const status = statusMap[value as string] || { label: value as string, color: 'gray' };
        return (
          <span className={`px-2 py-1 text-xs font-medium rounded-full bg-${status.color}-100 text-${status.color}-800`}>
            {status.label}
          </span>
        );
      },
    },
    {
      header: 'Acciones',
      accessor: (row: Professional) => (
        <Link
          to={`/professionals/${row.id}`}
          className="text-indigo-600 hover:text-indigo-900 font-medium"
        >
          Ver detalles
        </Link>
      ),
    },
  ];

  return (
    <Layout>
      <div className="px-4 sm:px-6 lg:px-8">
        <div className="sm:flex sm:items-center">
          <div className="sm:flex-auto">
            <h1 className="text-2xl font-semibold text-gray-900">Profesionales</h1>
            <p className="mt-2 text-sm text-gray-700">
              Lista de todos los profesionales registrados en el sistema
            </p>
          </div>
        </div>

        <div className="mt-4">
          <input
            type="text"
            placeholder="Buscar por nombre, ciudad..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="shadow-sm focus:ring-indigo-500 focus:border-indigo-500 block w-full sm:text-sm border-gray-300 rounded-md"
          />
        </div>

        <div className="mt-8 flex flex-col">
          <div className="-my-2 -mx-4 overflow-x-auto sm:-mx-6 lg:-mx-8">
            <div className="inline-block min-w-full py-2 align-middle md:px-6 lg:px-8">
              <div className="overflow-hidden shadow ring-1 ring-black ring-opacity-5 md:rounded-lg">
                <DataTable
                  data={professionals as unknown as Record<string, unknown>[]}
                  columns={columns as never}
                  loading={loading}
                  emptyMessage="No se encontraron profesionales"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
