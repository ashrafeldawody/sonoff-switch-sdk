#!/usr/bin/env node

const SonoffSwitch = require('../lib/index');

function parseArgs() {
    const args = process.argv.slice(2);
    const config = {
        deviceId: process.env.SONOFF_DEVICE_ID || '',
        apiKey: process.env.SONOFF_API_KEY || '',
        host: process.env.SONOFF_HOST || '',
        port: parseInt(process.env.SONOFF_PORT || '8081')
    };

    let command = null;

    for (let i = 0; i < args.length; i++) {
        const arg = args[i];

        if (arg === '-d' || arg === '--device-id') {
            config.deviceId = args[++i];
        } else if (arg === '-a' || arg === '--api-key') {
            config.apiKey = args[++i];
        } else if (arg === '-h' || arg === '--host') {
            config.host = args[++i];
        } else if (arg === '-p' || arg === '--port') {
            config.port = parseInt(args[++i]);
        } else if (arg === '--help') {
            showHelp();
            process.exit(0);
        } else if (!command && (arg === 'on' || arg === 'off' || arg === 'ping')) {
            command = arg;
        } else {
            console.error(`Unknown argument: ${arg}`);
            showHelp();
            process.exit(1);
        }
    }

    return { config, command };
}

function showHelp() {
    console.log('Usage: sonoff-switch [options] <command>');
    console.log('');
    console.log('Commands:');
    console.log('  on          Turn the switch on');
    console.log('  off         Turn the switch off');
    console.log('  ping        Get device info');
    console.log('');
    console.log('Options:');
    console.log('  -d, --device-id <id>     Device ID');
    console.log('  -a, --api-key <key>      API key');
    console.log('  -h, --host <host>        Device IP address');
    console.log('  -p, --port <port>        Port number (default: 8081)');
    console.log('  --help                   Show this help message');
    console.log('');
    console.log('Environment Variables:');
    console.log('  SONOFF_DEVICE_ID         Device ID');
    console.log('  SONOFF_API_KEY           API key');
    console.log('  SONOFF_HOST              Device IP address');
    console.log('  SONOFF_PORT              Port number');
    console.log('');
    console.log('Examples:');
    console.log('  sonoff-switch -d 10025a82b3 -a your-api-key -h 192.168.1.12 on');
    console.log('  sonoff-switch --device-id 10025a82b3 --host 192.168.1.12 ping');
    console.log('  SONOFF_DEVICE_ID=10025a82b3 SONOFF_HOST=192.168.1.12 sonoff-switch on');
}

const { config, command } = parseArgs();

if (!command) {
    console.error('Error: No command specified');
    showHelp();
    process.exit(1);
}

if (!config.deviceId || !config.host) {
    console.error('Error: Device ID and host are required');
    console.error('Use --device-id and --host options or set environment variables');
    console.error('');
    showHelp();
    process.exit(1);
}

if ((command === 'on' || command === 'off') && !config.apiKey) {
    console.error('Error: API key is required for on/off commands');
    console.error('Use --api-key option or set SONOFF_API_KEY environment variable');
    process.exit(1);
}

const sonoffSwitch = new SonoffSwitch(config);

let action;
if (command === 'on') {
    action = sonoffSwitch.turnOn();
} else if (command === 'off') {
    action = sonoffSwitch.turnOff();
} else if (command === 'ping') {
    action = sonoffSwitch.ping();
}

action
    .then(response => {
        if (command === 'ping') {
            console.log('Device info:', response);
        } else {
            console.log(`Switch turned ${command}`);
            console.log('Response:', response);
        }
    })
    .catch(error => {
        console.error('Error:', error.message);
        process.exit(1);
    });
