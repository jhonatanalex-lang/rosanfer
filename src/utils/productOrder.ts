import { Product } from '../types';

/**
 * Función comparadora para el orden híbrido de la tienda Rosanfer:
 * 1. Productos con `pinned: true` (fijados al inicio) van siempre primero.
 * 2. Entre fijados (o entre no fijados):
 *    - Si tienen `displayOrder` numérico, se ordenan de menor a mayor (1, 2, 3...).
 *    - Si no tienen `displayOrder` explícito, se ordenan por fecha de creación `createdAt` (o timestamp de ID) los más nuevos primero.
 * 3. Como desempate, productos marcados con `featured: true` preceden al resto.
 */
export function compareProductsHybrid(a: Product, b: Product): number {
  // 1. Fijados arriba de todos
  const aPinned = Boolean(a.pinned);
  const bPinned = Boolean(b.pinned);
  if (aPinned !== bPinned) {
    return aPinned ? -1 : 1;
  }

  // 2. Orden numérico manual explícito (1 = tope, 2 = siguiente, etc.)
  const aOrder = typeof a.displayOrder === 'number' && !isNaN(a.displayOrder) ? a.displayOrder : null;
  const bOrder = typeof b.displayOrder === 'number' && !isNaN(b.displayOrder) ? b.displayOrder : null;

  if (aOrder !== null && bOrder !== null) {
    if (aOrder !== bOrder) return aOrder - bOrder;
  } else if (aOrder !== null) {
    return -1; // Quien tiene orden asignado va antes de quien no tiene
  } else if (bOrder !== null) {
    return 1;
  }

  // 3. Nuevos ingresos automáticamente arriba (por fecha de creación)
  const aTime = a.createdAt
    ? new Date(a.createdAt).getTime()
    : a.id.startsWith('prod-')
    ? Number(a.id.replace('prod-', '')) || 0
    : 0;

  const bTime = b.createdAt
    ? new Date(b.createdAt).getTime()
    : b.id.startsWith('prod-')
    ? Number(b.id.replace('prod-', '')) || 0
    : 0;

  if (aTime && bTime && aTime !== bTime) {
    return bTime - aTime; // Más reciente primero
  }

  // 4. Desempate por destacados
  const aFeat = Boolean(a.featured);
  const bFeat = Boolean(b.featured);
  if (aFeat !== bFeat) {
    return aFeat ? -1 : 1;
  }

  // 5. Orden alfabético final
  return a.name.localeCompare(b.name);
}

/**
 * Devuelve la lista de productos ordenada según la lógica de la tienda
 */
export function sortProductsHybrid(products: Product[]): Product[] {
  return [...products].sort(compareProductsHybrid);
}
