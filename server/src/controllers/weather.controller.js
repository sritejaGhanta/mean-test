import { ok, fail } from "../utils/response.js";
import axios from "axios";
class weatherController {
  constructor() { }

  async getWeather(req, res) {
    try {
      const { city } = req.query;

      if (!city || typeof city !== 'string' || !city.trim()) {
        return res.status(400).json({
          success: false,
          message: 'City parameter is required',
          data: null
        });
      }
    const result = await axios.get(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${process.env.WEATHER_API_KEY}&units=metric`
    );

    return ok(res, result.data, "details found")

    
    } catch (error) {
      // Handle specific errors
      console.error('Weather API Error:', error.message);

      const statusCode = error.message.includes('not found') ? 404 : 500;
      const message = error.message || 'Failed to fetch weather data';
      return fail(res, message, statusCode)
    }
  }

}

export default new weatherController();
