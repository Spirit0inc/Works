const { spawn, exec } = require('child_process');
const path = require('path');

console.log('🚀 Запуск DigitalCORP React App...\n');

// Запуск API сервера
console.log('🌐 Запуск API сервера...');
const api = spawn('node', ['api.js'], { 
    stdio: ['inherit', 'pipe', 'pipe'],
    cwd: __dirname
});

api.stdout.on('data', (data) => {
    console.log(`API: ${data}`);
});

api.stderr.on('data', (data) => {
    console.error(`API Error: ${data}`);
});

// Запуск React приложения
setTimeout(() => {
    console.log('⚛️ Запуск React приложения...');
    const react = spawn('npm', ['start'], { 
        stdio: 'inherit',
        cwd: path.join(__dirname, 'react-app'),
        shell: true
    });

    react.on('close', (code) => {
        console.log(`React приложение завершено с кодом ${code}`);
    });

    // Обработка завершения
    process.on('SIGINT', () => {
        console.log('\n🛑 Завершение работы...');
        api.kill();
        react.kill();
        process.exit(0);
    });

}, 2000);

console.log('🎉 Запуск серверов...');
console.log('🌐 API: http://localhost:3001');
console.log('⚛️ React: http://localhost:3000 (откроется автоматически)');
console.log('\nДля остановки нажмите Ctrl+C');

api.on('close', (code) => {
    if (code !== 0) {
        console.log(`API сервер завершен с кодом ${code}`);
    }
});