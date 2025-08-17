import { Router } from 'express';
import { getMatches, createMatch, getMatch, updateMatch, deleteMatch } from '../controllers/matchController.js';

const router = Router();

router.route('/').get(getMatches).post(createMatch);
router.route('/:id').get(getMatch).put(updateMatch).delete(deleteMatch);

export default router;
