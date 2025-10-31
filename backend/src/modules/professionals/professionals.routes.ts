import { Router } from 'express';
import { authenticateToken } from '../../middlewares/auth';
import { requireRole } from '../../middlewares/rbac';
import {
  listProfessionals,
  getProfessionalById,
  createProfessional,
  updateProfessional,
  deleteProfessional,
  assignProfessions,
} from './professionals.controller';

const router = Router();

/**
 * @swagger
 * /api/professionals:
 *   get:
 *     summary: Listar profesionales
 *     tags: [Professionals]
 *     parameters:
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *         description: Número de página
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *         description: Elementos por página
 *       - in: query
 *         name: search
 *         schema:
 *           type: string
 *         description: Búsqueda por nombre, empresa, email
 *       - in: query
 *         name: province
 *         schema:
 *           type: string
 *         description: Filtrar por provincia
 *       - in: query
 *         name: active
 *         schema:
 *           type: boolean
 *         description: Filtrar por estado activo
 *       - in: query
 *         name: professionId
 *         schema:
 *           type: string
 *         description: Filtrar por ID de profesión
 *     responses:
 *       200:
 *         description: Lista de profesionales
 */
router.get('/', listProfessionals);

/**
 * @swagger
 * /api/professionals/{id}:
 *   get:
 *     summary: Obtener un profesional por ID
 *     tags: [Professionals]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID del profesional
 *     responses:
 *       200:
 *         description: Profesional encontrado
 *       404:
 *         description: Profesional no encontrado
 */
router.get('/:id', getProfessionalById);

/**
 * @swagger
 * /api/professionals:
 *   post:
 *     summary: Crear un nuevo profesional
 *     tags: [Professionals]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - displayName
 *             properties:
 *               userId:
 *                 type: string
 *               displayName:
 *                 type: string
 *               company:
 *                 type: string
 *               description:
 *                 type: string
 *               email:
 *                 type: string
 *               phone:
 *                 type: string
 *               address:
 *                 type: string
 *               city:
 *                 type: string
 *               province:
 *                 type: string
 *               postalCode:
 *                 type: string
 *               hourlyRate:
 *                 type: number
 *               active:
 *                 type: boolean
 *     responses:
 *       201:
 *         description: Profesional creado
 *       400:
 *         description: Datos inválidos
 *       401:
 *         description: No autenticado
 *       409:
 *         description: Email ya en uso
 */
router.post('/', authenticateToken, requireRole('admin'), createProfessional);

/**
 * @swagger
 * /api/professionals/{id}:
 *   put:
 *     summary: Actualizar un profesional
 *     tags: [Professionals]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID del profesional
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               userId:
 *                 type: string
 *               displayName:
 *                 type: string
 *               company:
 *                 type: string
 *               description:
 *                 type: string
 *               email:
 *                 type: string
 *               phone:
 *                 type: string
 *               address:
 *                 type: string
 *               city:
 *                 type: string
 *               province:
 *                 type: string
 *               postalCode:
 *                 type: string
 *               hourlyRate:
 *                 type: number
 *               active:
 *                 type: boolean
 *     responses:
 *       200:
 *         description: Profesional actualizado
 *       400:
 *         description: Datos inválidos
 *       404:
 *         description: Profesional no encontrado
 */
router.put('/:id', authenticateToken, requireRole('admin'), updateProfessional);

/**
 * @swagger
 * /api/professionals/{id}:
 *   delete:
 *     summary: Eliminar un profesional
 *     tags: [Professionals]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID del profesional
 *     responses:
 *       204:
 *         description: Profesional eliminado
 *       404:
 *         description: Profesional no encontrado
 */
router.delete('/:id', authenticateToken, requireRole('admin'), deleteProfessional);

/**
 * @swagger
 * /api/professionals/{id}/professions:
 *   post:
 *     summary: Asignar profesiones a un profesional
 *     tags: [Professionals]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID del profesional
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - professions
 *             properties:
 *               professions:
 *                 type: array
 *                 items:
 *                   type: object
 *                   required:
 *                     - professionId
 *                   properties:
 *                     professionId:
 *                       type: string
 *                     experienceYears:
 *                       type: integer
 *                     certificates:
 *                       type: string
 *     responses:
 *       200:
 *         description: Profesiones asignadas
 *       404:
 *         description: Profesional no encontrado
 */
router.post('/:id/professions', authenticateToken, requireRole('admin'), assignProfessions);

export default router;
