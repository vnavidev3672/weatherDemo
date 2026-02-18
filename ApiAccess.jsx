import axios from "axios";

export const checkWeather = (weather, city, setWeather) => {
  setWeather({ ...weather, loading: true, error: false });

  const api_key = "2971da1a019a0254dfc005c2df80db1a"; // keep it without quotes below
  const url = "https://api.openweathermap.org/data/2.5/weather";

  axios
    .get(url, {
      params: {
        q: city,
        units: "metric",
        appid: api_key, // ✅ FIXED
      },
    })
    .then((res) => {
      setWeather({
        loading: false,
        data: res.data,
        error: false,
      });
    })
    .catch((err) => {
      console.error(err);
      setWeather({
        loading: false,
        data: null,
        error: true,
      });
    });
};
