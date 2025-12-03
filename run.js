const { spawn, exec } = require('child_process');
const path = require('path');

console.log('🚀 Запуск DigitalCORP...\n');

// Запуск API сервера
const api = spawn('node', ['api.js'], { stdio: 'inherit' });

// Открытие браузера через 3 секунды
setTimeout(() => {
    const indexPath = path.join(__dirname, 'index.html');
    exec(`start "${indexPath}"`, (error) => {
        if (!error) {
            console.log('🌐 Браузер открыт автоматически');
        }
    });
}, 3000);

console.log('🎉 DigitalCORP запущен!');
console.log('🌐 API: http://localhost:3001');
console.log('📱 Сайт откроется автоматически...\n');

// Обработка завершения
process.on('SIGINT', () => {
    console.log('\n🛑 Завершение работы...');
    api.kill();
    process.exit(0);
});

api.on('close', (code) => {
    console.log(`Сервер завершен с кодом ${code}`);
    process.exit(code);
});