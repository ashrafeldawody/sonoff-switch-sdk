# Sonoff Switch SDK

A Node.js SDK for controlling Sonoff switches via local API.

## Installation

```bash
npm install sonoff-switch-sdk
```

## Usage

### As a Library

```javascript
const SonoffSwitch = require('sonoff-switch-sdk');

const switch1 = new SonoffSwitch({
    deviceId: '10025a82b3',
    apiKey: 'your-api-key',
    host: '192.168.1.12',
    port: 8081 // optional, defaults to 8081
});

// Turn on
await switch1.turnOn();

// Turn off
await switch1.turnOff();
```

### As a CLI

```bash
# Install globally
npm install -g sonoff-switch-sdk

# Use the CLI
sonoff-switch on
sonoff-switch off
```

**Note:** To use the CLI, you need to configure your device details in the `bin/cli.js` file or pass them as environment variables.

## Configuration

The SDK requires the following configuration:

- `deviceId`: Your Sonoff device ID
- `apiKey`: Your device API key (also called selfApikey)
- `host`: IP address of your Sonoff device
- `port`: Port number (optional, defaults to 8081)

## API

### `new SonoffSwitch(config)`

Creates a new SonoffSwitch instance.

**Parameters:**
- `config.deviceId` (string): Device ID
- `config.apiKey` (string): API key
- `config.host` (string): Device IP address
- `config.port` (number): Port number (optional)

### `turnOn()`

Turns the switch on. Returns a Promise.

### `turnOff()`

Turns the switch off. Returns a Promise.

### `setSwitch(state)`

Sets the switch to a specific state.

**Parameters:**
- `state` (string): Either 'on' or 'off'

Returns a Promise with the device response.

## License

MIT
