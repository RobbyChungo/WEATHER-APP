const API_KEY = "96ab7de4750824aad58394e98aa9bf76";

export const fetchWeather = async (city) => {
  try {
    const res = await fetch(
      `https://api.openweathermap.org/data/2.5/forecast?q=${city}&units=metric&appid=${API_KEY}`
    );

    const data = await res.json();

    return {
      current: {
        city: data.city.name,
        temp: data.list[0].main.temp,
        condition: data.list[0].weather[0].main,
      },
      forecast: data.list,
    };
  } catch (err) {
    console.error(err);
    return null;
  }
};

export const processForecast = (list) => {
  return list.slice(0, 7).map((item, index) => ({
    day: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"][index],
    temp: item.main.temp,
  }));
};