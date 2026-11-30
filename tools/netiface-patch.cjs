// Песочница VPS не отдаёт список сетевых интерфейсов (getifaddrs → errno 97).
// Vite вызывает os.networkInterfaces() при старте и падает. Патч делает вызов
// безопасным: при ошибке возвращаем пустой объект — сервер всё равно слушает.
const os = require('node:os');

const original = os.networkInterfaces.bind(os);

os.networkInterfaces = () => {
  try {
    return original();
  } catch {
    return {};
  }
};
