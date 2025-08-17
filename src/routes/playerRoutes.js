import { Router } from 'express';
import { getPlayers, createPlayer, getPlayer, updatePlayer, deletePlayer, playerStats } from '../controllers/playerController.js';

const router = Router();

router.route('/').get(getPlayers).post(createPlayer);
router.route('/:id').get(getPlayer).put(updatePlayer).delete(deletePlayer);
router.get('/:id/stats', playerStats);

export default router;
