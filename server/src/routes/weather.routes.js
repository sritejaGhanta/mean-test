import { Router } from 'express';
import weatherController from '../controllers/weather.controller.js';

const router = Router();

/**
 * GET /weather
 * Fetch weather data for a city
 * Query params: city (required)
 */
router.get('/', weatherController.getWeather);


export default router;
