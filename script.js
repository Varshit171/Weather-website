const cityInput = document.getElementById('cityInput');
const searchBtn = document.getElementById('searchBtn');
const weatherCard = document.getElementById('weatherCard');
const loading = document.getElementById('loading');
const weatherContent = document.getElementById('weatherContent');

const cityName = document.getElementById('cityName');
const temperature = document.getElementById('temperature');
const feelsLike = document.getElementById('feelsLike');
const description = document.getElementById('description');
const humidity = document.getElementById('humidity');
const windSpeed = document.getElementById('windSpeed');
const pressure = document.getElementById('pressure');
const weatherIcon = document.getElementById('weatherIcon');

const particlesContainer = document.getElementById('particles');

const mockData = {
  'New York': {
    temp: 22, feels: 20, humidity: 58, wind: 15, pressure: 1012,
    desc: 'Partly Cloudy', icon: '⛅', condition: 'cloudy'
  },
  'London': {
    temp: 14, feels: 12, humidity: 72, wind: 22, pressure: 1008,
    desc: 'Light Rain', icon: '🌦️', condition: 'rainy'
  },
  'Tokyo': {
    temp: 26, feels: 27, humidity: 65, wind: 12, pressure: 1014,
    desc: 'Clear Sky', icon: '☀️', condition: 'sunny'
  },
  'Mumbai': {
    temp: 31, feels: 36, humidity: 78, wind: 8, pressure: 1006,
    desc: 'Humid & Warm', icon: '🌤️', condition: 'sunny'
  },
  'Sydney': {
    temp: 17, feels: 15, humidity: 62, wind: 19, pressure: 1020,
    desc: 'Windy', icon: '💨', condition: 'cloudy'
  },
  'Moscow': {
    temp: -3, feels: -8, humidity: 80, wind: 14, pressure: 1024,
    desc: 'Snow Showers', icon: '❄️', condition: 'snowy'
  },
  'Dubai': {
    temp: 36, feels: 39, humidity: 35, wind: 10, pressure: 1004,
    desc: 'Sunny', icon: '☀️', condition: 'sunny'
  },
  'Paris': {
    temp: 19, feels: 17, humidity: 60, wind: 17, pressure: 1016,
    desc: 'Overcast', icon: '☁️', condition: 'cloudy'
  },
  'Delhi': {
    temp: 34, feels: 38, humidity: 40, wind: 6, pressure: 1005,
    desc: 'Hazy Sunshine', icon: '🌫️', condition: 'misty'
  },
  'Cairo': {
    temp: 29, feels: 28, humidity: 25, wind: 13, pressure: 1010,
    desc: 'Clear', icon: '☀️', condition: 'sunny'
  },
  'Beijing': {
    temp: 12, feels: 10, humidity: 55, wind: 20, pressure: 1018,
    desc: 'Thunderstorms', icon: '⛈️', condition: 'thunder'
  }
};

function getRandomMockData(city) {
  const normalized = city.trim();
  const matchedKey = Object.keys(mockData).find(
    k => k.toLowerCase() === normalized.toLowerCase()
  );
  if (matchedKey) return { city: matchedKey, ...mockData[matchedKey] };
  const conditions = ['sunny', 'cloudy', 'rainy', 'snowy', 'misty', 'thunder'];
  const condition = conditions[Math.floor(Math.random() * conditions.length)];
  const temp = Math.floor(Math.random() * 40 - 5);
  const icons = {
    sunny: '☀️', cloudy: '⛅', rainy: '🌧️', snowy: '❄️', misty: '🌫️', thunder: '⛈️'
  };
  const descs = {
    sunny: 'Sunny', cloudy: 'Cloudy', rainy: 'Rainy', snowy: 'Snowy', misty: 'Misty', thunder: 'Thunderstorms'
  };
  return {
    city: city,
    temp, feels: temp - 2 + Math.floor(Math.random() * 5),
    humidity: Math.floor(Math.random() * 50 + 30),
    wind: Math.floor(Math.random() * 30 + 5),
    pressure: Math.floor(Math.random() * 30 + 1000),
    desc: descs[condition], icon: icons[condition], condition
  };
}

function setBackground(condition) {
  const gradients = {
    sunny:    'linear-gradient(135deg, #1e3a5f, #4a90d9, #f5a623, #1e3a5f)',
    cloudy:   'linear-gradient(135deg, #2c3e50, #4a5568, #718096, #2c3e50)',
    rainy:    'linear-gradient(135deg, #1a1a2e, #16213e, #0f3460, #1a1a2e)',
    snowy:    'linear-gradient(135deg, #1a202c, #2d3748, #4a5568, #1a202c)',
    misty:    'linear-gradient(135deg, #2d3748, #4a5568, #718096, #2d3748)',
    thunder:  'linear-gradient(135deg, #0f0f1a, #1a1a2e, #2d1b1b, #0f0f1a)'
  };
  const cardGradients = {
    sunny:    'rgba(245,166,35,0.12)',
    cloudy:   'rgba(113,128,150,0.12)',
    rainy:    'rgba(106,176,255,0.10)',
    snowy:    'rgba(255,255,255,0.12)',
    misty:    'rgba(160,174,192,0.10)',
    thunder:  'rgba(255,235,59,0.08)'
  };
  document.body.style.background = gradients[condition] || gradients.sunny;
  weatherCard.style.background = cardGradients[condition] || cardGradients.sunny;
}

function spawnParticles(condition, count = 30) {
  particlesContainer.innerHTML = '';
  let type, className;
  switch (condition) {
    case 'sunny':   type = 'sun';     className = 'sun';     break;
    case 'cloudy':  type = 'cloud';   className = 'cloud';   break;
    case 'rainy':   type = 'rain';    className = 'rain';    break;
    case 'snowy':   type = 'snow';    className = 'snow';    break;
    case 'misty':   type = 'mist';    className = 'mist';    break;
    case 'thunder': type = 'thunder'; className = 'thunder'; break;
    default:        type = 'sun';     className = 'sun';
  }

  for (let i = 0; i < count; i++) {
    const el = document.createElement('div');
    el.classList.add('particle', className);

    if (type === 'cloud' || type === 'mist') {
      el.style.top = Math.random() * 70 + '%';
      el.style.animationDuration = (15 + Math.random() * 20) + 's';
      el.style.animationDelay = (Math.random() * 10) + 's';
      if (type === 'mist') el.style.width = (60 + Math.random() * 80) + 'px';
    } else if (type === 'rain' || type === 'thunder') {
      el.style.left = Math.random() * 100 + '%';
      el.style.animationDuration = (0.6 + Math.random() * 0.8) + 's';
      el.style.animationDelay = (Math.random() * 2) + 's';
      el.style.height = (10 + Math.random() * 12) + 'px';
    } else if (type === 'snow') {
      el.style.left = Math.random() * 100 + '%';
      el.style.animationDuration = (4 + Math.random() * 4) + 's';
      el.style.animationDelay = (Math.random() * 4) + 's';
    } else if (type === 'sun') {
      el.style.left = Math.random() * 100 + '%';
      el.style.top = Math.random() * 60 + '%';
      el.style.animationDuration = (4 + Math.random() * 4) + 's';
      el.style.animationDelay = (Math.random() * 4) + 's';
    }

    particlesContainer.appendChild(el);
  }
}

function updateWeather(data) {
  cityName.textContent = data.city;
  temperature.textContent = data.temp + '°C';
  feelsLike.textContent = 'Feels like ' + data.feels + '°C';
  description.textContent = data.desc;
  humidity.textContent = data.humidity + '%';
  windSpeed.textContent = data.wind + ' km/h';
  pressure.textContent = data.pressure + ' hPa';
  weatherIcon.src = '';
  weatherIcon.alt = data.icon;
  weatherIcon.src = getIconUrl(data.icon);

  setBackground(data.condition);
  spawnParticles(data.condition);
}

function getIconUrl(emoji) {
  const map = {
    '☀️': 'https://openweathermap.org/img/wn/01d@2x.png',
    '🌤️': 'https://openweathermap.org/img/wn/02d@2x.png',
    '⛅': 'https://openweathermap.org/img/wn/02d@2x.png',
    '☁️': 'https://openweathermap.org/img/wn/03d@2x.png',
    '🌦️': 'https://openweathermap.org/img/wn/10d@2x.png',
    '🌧️': 'https://openweathermap.org/img/wn/09d@2x.png',
    '⛈️': 'https://openweathermap.org/img/wn/11d@2x.png',
    '❄️': 'https://openweathermap.org/img/wn/13d@2x.png',
    '🌫️': 'https://openweathermap.org/img/wn/50d@2x.png',
    '💨': 'https://openweathermap.org/img/wn/50d@2x.png'
  };
  return map[emoji] || 'https://openweathermap.org/img/wn/01d@2x.png';
}

function showError(msg) {
  weatherContent.classList.remove('active');
  loading.classList.remove('active');
  const errDiv = document.createElement('div');
  errDiv.style.cssText = 'color:#f87171;font-size:1rem;padding:20px;';
  errDiv.textContent = msg;
  const existing = weatherCard.querySelector('.error-msg');
  if (existing) existing.remove();
  errDiv.classList.add('error-msg');
  weatherCard.appendChild(errDiv);
  weatherCard.classList.add('error-shake');
  setTimeout(() => weatherCard.classList.remove('error-shake'), 500);
}

function fetchWeather(city) {
  if (!city.trim()) return;
  const existing = weatherCard.querySelector('.error-msg');
  if (existing) existing.remove();
  loading.classList.add('active');
  weatherContent.classList.remove('active');

  setTimeout(() => {
    const data = getRandomMockData(city);
    if (!data) {
      showError('Could not find weather for "' + city + '"');
      return;
    }
    loading.classList.remove('active');
    updateWeather(data);
    weatherContent.classList.add('active');
  }, 1000);
}

cityInput.addEventListener('keydown', e => {
  if (e.key === 'Enter') searchBtn.click();
});

searchBtn.addEventListener('click', () => {
  const city = cityInput.value.trim();
  if (!city) {
    cityInput.focus();
    cityInput.style.borderColor = '#f87171';
    setTimeout(() => cityInput.style.borderColor = '', 600);
    return;
  }
  fetchWeather(city);
});

fetchWeather('New York');
