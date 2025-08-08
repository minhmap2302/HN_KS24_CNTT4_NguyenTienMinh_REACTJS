function greetingWithWeather(name, weather) {
  let message;
  if (weather === "sunny") {
    message = `Chao ${name} Hôm nay troi nang tuyet voi`;
  } else if (weather === "rainy") {
    message = `Chao ${name} Hôm nay troi mua hay mang theo o`;
  } else {
    message = `Chao ${name} Hôm nay thoi tiet khong xac dinh`;
  }
  return message;
}

console.log(greetingWithWeather("Minh", "sunny"));
console.log(greetingWithWeather("Lan", "rainy"));
console.log(greetingWithWeather("Hieu", "cloudy"));
