#!/usr/bin/env node

const SonoffSwitch = require('../lib/index');

// Configuration - update these with your device details
const config = {
    deviceId: '',
    apiKey: '',
    host: '',
    port: 8081
};

const command = process.argv[2];

if (command === 'on' || command === 'off' || command === 'ping') {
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
} else {
    console.log('Usage: sonoff-switch <on|off|ping>');
    console.log('Examples:');
    console.log('  sonoff-switch on');
    console.log('  sonoff-switch off');
    console.log('  sonoff-switch ping');
    process.exit(1);
}
