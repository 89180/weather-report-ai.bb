import './style.css';

const $ = (s) => document.querySelector(s);
const state = { place: 'Kolkata', weather: null, units: 'celsius', busy: false };

const icons = {
  clear: '☀️', partly: '🌤️', cloudy: '☁️', fog: '🌫️', drizzle: '🌦️',
  rain: '🌧️', snow: '❄️', storm: '⛈️'
};
function weatherKind(code) {
  if (code === 0) return 'clear';
  if ([1,2].includes(code)) return 'partly';
  if (code === 3) return 'cloudy';
  if ([45,48].includes(code)) return 'fog';
  if ([51,53,55,56,57].includes(code)) return 'drizzle';
  if ([61,63,65,66,67,80,81,82].includes(code)) return 'rain';
  if ([71,73,75,77,85,86].includes(code)) return 'snow';
  if ([95,96,99].includes(code)) return 'storm';
  return 'partly';
}
function description(code) {
  return ({0:'Clear sky',1:'Mainly clear',2:'Partly cloudy',3:'Overcast',45:'Fog',48:'Depositing rime fog',
    51:'Light drizzle',53:'Drizzle',55:'Dense drizzle',56:'Freezing drizzle',57:'Freezing drizzle',
    61:'Slight rain',63:'Moderate rain',65:'Heavy rain',66:'Freezing rain',67:'Heavy freezing rain',
    71:'Slight snow',73:'Moderate snow',75:'Heavy snow',77:'Snow grains',80:'Rain showers',
    81:'Moderate showers',82:'Violent showers',85:'Snow showers',86:'Heavy snow showers',
    95:'Thunderstorm',96:'Thunderstorm with hail',99:'Thunderstorm with heavy hail'})[code] || 'Current conditions';
}
const temp = n => `${Math.round(n)}°`;
function displayTemp(n) { return state.units === 'celsius' ? temp(n) : `${Math.round(n * 9/5 + 32)}°`; }
function dayName(date, index) { return index === 0 ? 'Today' : new Date(date+'T12:00:00').toLocaleDateString('en',{weekday:'short'}); }
function dateLabel() { return new Date().toLocaleDateString('en',{weekday:'long',month:'long',day:'numeric'}); }

$('#app').innerHTML = `
<div class="shell">
  <aside class="sidebar">
    <a class="brand" href="#"><span class="brand-icon">✦</span><span>weather<span class="brand-light">agent</span><small>AI WEATHER COMPANION</small></span></a>
    <div class="side-label">WORKSPACE</div>
    <button class="nav active"><span>◉</span> Overview</button>
    <button class="nav" id="forecastNav"><span>▦</span> Forecast</button>
    <button class="nav" id="agentNav"><span>✧</span> AI Assistant</button>
    <div class="side-card"><div class="spark">✦</div><b>Weather-aware decisions</b><p>Your personal assistant turns live forecast data into simple daily plans.</p><button id="sideAsk">Ask the agent <span>→</span></button></div>
    <div class="side-bottom"><div class="avatar">WA</div><div><b>Weather Agent</b><small>Free workspace</small></div><span class="online"></span></div>
  </aside>
  <main class="main">
    <nav class="top-navbar">
      <a class="top-brand" href="#"><span>✦</span> WeatherAgent</a>
      <div class="top-nav-links"><a href="#forecastSection">Forecast</a><a href="#agentSection">AI Assistant</a></div>
      <button class="nav-cta" id="navSearch">Check weather <span>→</span></button>
    </nav>
    <div class="ad-banner"><span class="ad-label">ADVERTISEMENT</span><span class="ad-copy">Your space for useful updates and offers</span><span class="ad-placeholder">AD SPACE</span></div>
    <section class="welcome-hero">
      <div class="hero-copy"><div class="eyebrow">SMARTER DAYS START HERE</div><h2>Weather that works<br/><span>around you.</span></h2><p>Real-time conditions, clear forecasts, and a helpful AI companion to make every day easier to plan.</p><a href="#forecastSection">Explore forecast <span>↗</span></a></div>
      <div class="hero-art"><div class="hero-orbit orbit-one"></div><div class="hero-orbit orbit-two"></div><div class="hero-sun">☀️</div><div class="hero-cloud">☁️</div><div class="hero-float">✦ &nbsp; LIVE WEATHER</div></div>
    </section>
    <header class="topbar"><div><div class="eyebrow">YOUR PERSONAL WEATHER INTELLIGENCE</div><h1>Good morning <span>✦</span></h1><p class="muted">${dateLabel()} <span class="dot">•</span> Plan your day with confidence.</p></div>
      <div class="top-actions"><button class="unit-toggle" id="unitToggle">°C <span>/</span> °F</button><button class="icon-btn" id="refresh" title="Refresh">↻</button><div class="profile">J</div></div>
    </header>
    <section class="search-row"><div class="searchbox"><span>⌕</span><input id="placeInput" value="Kolkata" placeholder="Search city or town..." /><button id="searchBtn">Search</button></div><button class="location-btn" id="locate">◎ <span>Use my location</span></button></section>
    <div id="status" class="status">Connecting to live weather…</div>
    <section class="body-section" id="weatherBody">
    <div class="content-kicker"><span class="eyebrow">YOUR WEATHER DASHBOARD</span><span class="content-line"></span></div>
    <section class="hero-grid">
      <article class="weather-card">
        <div class="weather-top"><div><div class="eyebrow pale">CURRENT WEATHER</div><h2 id="cityName">Kolkata, India</h2><p id="localDate">Live local conditions</p></div><span class="live-pill"><i></i> LIVE</span></div>
        <div class="current"><div><div class="big-temp" id="currentTemp">--°</div><div class="condition" id="condition">Loading weather</div><div class="feels" id="feels">Feels like --°</div></div><div class="big-weather" id="weatherIcon">🌤️</div></div>
        <div class="weather-stats"><div><span>💧</span><small>Humidity</small><b id="humidity">--%</b></div><div><span>💨</span><small>Wind</small><b id="wind">-- km/h</b></div><div><span>☀️</span><small>UV index</small><b id="uv">--</b></div><div><span>🌧️</span><small>Rain chance</small><b id="rain">--%</b></div></div>
      </article>
      <article class="insight-card"><div class="card-heading"><div><span class="mini-icon">✧</span><span class="eyebrow">AI WEATHER INSIGHT</span></div><span class="sparkle">✦</span></div><h3 id="insightTitle">Your day, decoded.</h3><p id="insightText">Your weather assistant is checking the latest conditions and preparing useful recommendations.</p><div class="insight-tip" id="insightTip">✦ <span>Personalized suggestions update with your forecast.</span></div><button class="text-btn" id="openAgent">Chat with your agent <span>→</span></button></article>
    </section>
    <section class="section-block" id="forecastSection"><div class="section-head"><div><div class="eyebrow">THE WEEK AHEAD</div><h2>7-day forecast</h2></div><span class="subtle">Daily outlook</span></div><div class="forecast-grid" id="forecastGrid"><div class="loading-line">Loading forecast…</div></div></section>
    <section class="section-block agent-section" id="agentSection"><div class="section-head"><div><div class="eyebrow">YOUR WEATHER COPILOT</div><h2>Ask your AI agent</h2></div><span class="agent-status"><i></i> Weather data connected</span></div>
      <div class="chat-card"><div class="chat-head"><div class="bot-avatar">✦</div><div><b>Weather Agent</b><small>Knows your current forecast</small></div><span class="powered">AI ASSISTANT</span></div><div class="chat-messages" id="messages"><div class="message bot"><b>Hi! I'm your Weather Agent.</b><br/>Ask me whether it's a good time to go outside, what to wear, or how to plan your day. I'll use the latest weather data for your selected city.</div></div><div class="suggestions"><button class="suggestion">☂️ Should I carry an umbrella?</button><button class="suggestion">👕 What should I wear?</button><button class="suggestion">🏃 Is it good for outdoor activity?</button></div><form id="chatForm" class="chat-input"><input id="chatInput" placeholder="Ask anything about your weather..." autocomplete="off"/><button type="submit">↑</button></form></div>
    </section>
    </section>
    <footer class="site-footer"><div class="footer-brand">✦ WeatherAgent</div><p>Your everyday weather intelligence companion.</p><div class="footer-links"><a href="#">Home</a><a href="#forecastSection">Forecast</a><a href="#agentSection">AI Assistant</a></div><small>© ${new Date().getFullYear()} Weather Agent AI <span>•</span> Live weather data by Open-Meteo</small></footer>
  </main>
</div>`;

function setStatus(msg, error=false) { const el=$('#status'); el.textContent=msg; el.className='status'+(error?' error':''); }
async function geocode(name) {
  const r=await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(name)}&count=1&language=en&format=json`);
  if(!r.ok) throw new Error('Could not search for that location.');
  const d=await r.json(); if(!d.results?.length) throw new Error('Location not found. Try another city name.');
  return d.results[0];
}
async function loadWeather(place) {
  if(state.busy) return; state.busy=true; setStatus('Fetching live forecast…');
  try {
    let p=place;
    if(typeof place==='string') p=await geocode(place);
    const url=`https://api.open-meteo.com/v1/forecast?latitude=${p.latitude}&longitude=${p.longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,weather_code,wind_speed_10m&hourly=precipitation_probability,uv_index&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,uv_index_max,sunrise,sunset&timezone=auto&forecast_days=7`;
    const r=await fetch(url); if(!r.ok) throw new Error('Weather service is temporarily unavailable.');
    const data=await r.json(); state.weather=data; state.place=p.name+(p.admin1?`, ${p.admin1}`:'')+(p.country?`, ${p.country}`:'');
    renderWeather(p,data); setStatus(`Updated just now · ${state.place}`);
  } catch(e) { setStatus(e.message || 'Something went wrong.',true); }
  finally { state.busy=false; }
}
function renderWeather(place,d) {
  const c=d.current, kind=weatherKind(c.weather_code);
  $('#cityName').textContent=state.place; $('#localDate').textContent=new Date().toLocaleString('en',{weekday:'long',hour:'numeric',minute:'2-digit'});
  $('#currentTemp').textContent=displayTemp(c.temperature_2m); $('#condition').textContent=description(c.weather_code);
  $('#feels').textContent=`Feels like ${displayTemp(c.apparent_temperature)}`; $('#weatherIcon').textContent=icons[kind];
  $('#humidity').textContent=`${c.relative_humidity_2m}%`; $('#wind').textContent=`${Math.round(c.wind_speed_10m)} km/h`;
  $('#uv').textContent=d.daily.uv_index_max[0]?.toFixed(1) ?? '--';
  const hourIndex=Math.max(0,d.hourly.time.findIndex(t=>t>=c.time));
  $('#rain').textContent=`${d.hourly.precipitation_probability[hourIndex] ?? d.daily.precipitation_probability_max[0]}%`;
  $('#forecastGrid').innerHTML=d.daily.time.map((date,i)=>`<div class="day-card"><span>${dayName(date,i)}</span><div class="day-icon">${icons[weatherKind(d.daily.weather_code[i])]}</div><small>${description(d.daily.weather_code[i])}</small><div class="temps"><b>${displayTemp(d.daily.temperature_2m_max[i])}</b><span>${displayTemp(d.daily.temperature_2m_min[i])}</span></div><div class="rain-chance">💧 ${d.daily.precipitation_probability_max[i]}%</div></div>`).join('');
  makeInsight(d);
}
function makeInsight(d) {
  const c=d.current, rain=d.daily.precipitation_probability_max[0], max=d.daily.temperature_2m_max[0], min=d.daily.temperature_2m_min[0], code=c.weather_code;
  let title='A good day to get things done.', text=`Expect ${description(code).toLowerCase()} conditions, with temperatures from ${displayTemp(min)} to ${displayTemp(max)}.`, tip='Check the forecast again before heading out.';
  if(rain>=55 || [61,63,65,80,81,82,95,96,99].includes(code)){title='Keep rain protection close.';text=`There is a ${rain}% chance of precipitation today. Plan outdoor activities with flexibility and keep an umbrella handy.`;tip='A light waterproof layer and covered footwear may help.';}
  else if(max>=34){title='Make heat-smart plans.';text=`It may reach ${displayTemp(max)} today. Try to schedule strenuous outdoor activities for cooler morning or evening hours.`;tip='Carry water, seek shade, and use sun protection.';}
  else if(min<=10){title='A cooler day is ahead.';text=`Temperatures may start around ${displayTemp(min)}. A warm layer will make early starts more comfortable.`;tip='Layer up so you can adjust as the day warms.';}
  else if([0,1,2].includes(code) && rain<25){title='Looks good for getting outside.';text=`The outlook is ${description(code).toLowerCase()} with only a ${rain}% rain chance. It could be a nice window for a walk or outdoor plans.`;tip='Sunglasses and sunscreen are still a smart idea.';}
  $('#insightTitle').textContent=title;$('#insightText').textContent=text;$('#insightTip').innerHTML=`✦ <span>${tip}</span>`;
}
function answerQuestion(q) {
  if(!state.weather) return 'I am still loading your weather. Please try again in a moment.';
  const d=state.weather,c=d.current,low=q.toLowerCase(),rain=d.daily.precipitation_probability_max[0],max=d.daily.temperature_2m_max[0],min=d.daily.temperature_2m_min[0];
  if(/umbrella|rain|wet/.test(low)) return rain>=40||[51,53,55,61,63,65,80,81,82,95,96,99].includes(c.weather_code)?`Yes, I'd take an umbrella. Today's precipitation chance is ${rain}%, and the current condition is ${description(c.weather_code).toLowerCase()}.`:`An umbrella probably isn't essential right now: today's rain chance is ${rain}%. It's still worth checking again before a long trip.`;
  if(/wear|clothes|dress|outfit/.test(low)) return `Today is around ${displayTemp(min)}–${displayTemp(max)} with ${description(c.weather_code).toLowerCase()} conditions. ${max>=30?'Choose breathable, light clothing.':min<=14?'Wear layers and bring a light jacket.':'Comfortable everyday clothing should work well.'} ${rain>=40?'A rain layer or umbrella is a good idea.':''}`;
  if(/outdoor|outside|walk|run|exercise|activity/.test(low)) return rain>=50||max>=35||c.wind_speed_10m>=35?`I'd be cautious with outdoor plans. Rain chance is ${rain}%, the high may reach ${displayTemp(max)}, and wind is ${Math.round(c.wind_speed_10m)} km/h. Consider a flexible plan and avoid the hottest part of the day.`:`It looks reasonably suitable for outdoor activity: ${description(c.weather_code).toLowerCase()}, ${displayTemp(c.temperature_2m)} now, and a ${rain}% rain chance. Bring water and check conditions again before you leave.`;
  if(/temperature|hot|cold/.test(low)) return `It's ${displayTemp(c.temperature_2m)} now and feels like ${displayTemp(c.apparent_temperature)}. Today's expected range is ${displayTemp(min)} to ${displayTemp(max)}.`;
  if(/forecast|tomorrow|week/.test(low)) return `Here's the 7-day outlook shown above. Today: ${description(d.daily.weather_code[0])}, ${displayTemp(d.daily.temperature_2m_min[0])}–${displayTemp(d.daily.temperature_2m_max[0])}. Tomorrow: ${description(d.daily.weather_code[1])}, ${displayTemp(d.daily.temperature_2m_min[1])}–${displayTemp(d.daily.temperature_2m_max[1])}.`;
  return `For ${state.place}, it's ${displayTemp(c.temperature_2m)} and ${description(c.weather_code).toLowerCase()} right now, with ${Math.round(c.relative_humidity_2m)}% humidity and ${Math.round(c.wind_speed_10m)} km/h wind. Today's high/low is ${displayTemp(max)}/${displayTemp(min)}, with a ${rain}% rain chance. Ask me about clothing, rain, temperature, or outdoor plans.`;
}
function addMessage(content,who) { const el=document.createElement('div');el.className=`message ${who}`;el.textContent=content;$('#messages').append(el);$('#messages').scrollTop=$('#messages').scrollHeight; }
function ask(q) { if(!q.trim())return;addMessage(q,'user');setTimeout(()=>addMessage(answerQuestion(q),'bot'),250); }
$('#searchBtn').onclick=()=>{const v=$('#placeInput').value.trim();if(v)loadWeather(v)};
$('#placeInput').addEventListener('keydown',e=>{if(e.key==='Enter')$('#searchBtn').click()});
$('#refresh').onclick=()=>loadWeather(state.place.split(',')[0]);
$('#locate').onclick=()=>{if(!navigator.geolocation){setStatus('Location is not supported by this browser.',true);return;}setStatus('Finding your location…');navigator.geolocation.getCurrentPosition(pos=>loadWeather({latitude:pos.coords.latitude,longitude:pos.coords.longitude,name:'Your location',country:''}),()=>setStatus('Location permission was not granted. Search for a city instead.',true));};
$('#unitToggle').onclick=()=>{state.units=state.units==='celsius'?'fahrenheit':'celsius';$('#unitToggle').innerHTML=state.units==='celsius'?'°C <span>/</span> °F':'°F <span>/</span> °C';if(state.weather)renderWeather(null,state.weather);};
$('#chatForm').onsubmit=e=>{e.preventDefault();const q=$('#chatInput').value;$('#chatInput').value='';ask(q)};
document.querySelectorAll('.suggestion').forEach(b=>b.onclick=()=>ask(b.textContent.replace(/^\\S+\\s*/,'')));
function go(id){document.querySelector(id).scrollIntoView({behavior:'smooth',block:'start'});}
$('#navSearch').onclick=()=>go('.search-row');
$('#forecastNav').onclick=()=>go('#forecastSection');$('#agentNav').onclick=()=>go('#agentSection');$('#openAgent').onclick=()=>go('#agentSection');$('#sideAsk').onclick=()=>go('#agentSection');
loadWeather('Kolkata');
