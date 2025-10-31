/**
 * Convertir valores BigInt a string para JSON
 */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const serializeBigInt = (obj: any): any => {
  if (obj === null || obj === undefined) {
    return obj;
  }

  if (typeof obj === 'bigint') {
    return obj.toString();
  }

  if (Array.isArray(obj)) {
    return obj.map(serializeBigInt);
  }

  if (typeof obj === 'object') {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const serialized: Record<string, any> = {};
    for (const key in obj) {
      if (Object.prototype.hasOwnProperty.call(obj, key)) {
        serialized[key] = serializeBigInt(obj[key]);
      }
    }
    return serialized;
  }

  return obj;
};

/**
 * Omitir campos sensibles de un objeto
 */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const omitFields = <T extends Record<string, any>>(
  obj: T,
  fields: string[]
): Partial<T> => {
  const result = { ...obj } as Partial<T>;
  fields.forEach((field) => {
    delete result[field as keyof T];
  });
  return result;
};

/**
 * Estructura de respuesta exitosa
 */
export const successResponse = <T>(data: T, message?: string) => {
  return {
    success: true,
    ...(message && { message }),
    data: serializeBigInt(data),
  };
};

/**
 * Estructura de respuesta paginada
 */
export const paginatedResponse = <T>(
  data: T[],
  page: number,
  perPage: number,
  total: number
) => {
  return {
    success: true,
    data: serializeBigInt(data),
    pagination: {
      page,
      perPage,
      total,
      totalPages: Math.ceil(total / perPage),
    },
  };
};
