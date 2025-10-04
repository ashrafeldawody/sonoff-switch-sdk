const crypto = require('crypto');
const axios = require('axios');

function pad(dataTopad, blockSize) {
    const paddingLen = blockSize - (dataTopad.length % blockSize);
    const padding = Buffer.alloc(paddingLen, paddingLen);
    return Buffer.concat([dataTopad, padding]);
}

function unpad(paddedData, blockSize) {
    const paddingLen = paddedData[paddedData.length - 1];
    return paddedData.slice(0, -paddingLen);
}

function encrypt(payload, devicekey) {
    const hash = crypto.createHash('md5');
    hash.update(devicekey);
    const key = hash.digest();

    const iv = crypto.randomBytes(16);
    const plaintext = Buffer.from(JSON.stringify(payload.data), 'utf-8');

    const cipher = crypto.createCipheriv('aes-128-cbc', key, iv);
    cipher.setAutoPadding(false);

    const padded = pad(plaintext, 16);
    const ciphertext = Buffer.concat([cipher.update(padded), cipher.final()]);

    payload.encrypt = true;
    payload.data = ciphertext.toString('base64');
    payload.iv = iv.toString('base64');

    return payload;
}

class SonoffSwitch {
    constructor(config) {
        this.deviceId = config.deviceId;
        this.apiKey = config.apiKey;
        this.host = config.host;
        this.port = config.port || 8081;
    }

    async turnOn() {
        return this.setSwitch('on');
    }

    async turnOff() {
        return this.setSwitch('off');
    }

    async ping() {
        const url = `http://${this.host}:${this.port}/zeroconf/info`;

        try {
            const response = await axios.post(url, {
                deviceid: this.deviceId,
                data: {}
            }, {
                headers: { 'Connection': 'close' }
            });
            return response.data;
        } catch (error) {
            throw new Error(`Failed to ping device: ${error.message}`);
        }
    }

    async setSwitch(state) {
        if (state !== 'on' && state !== 'off') {
            throw new Error('State must be "on" or "off"');
        }

        let payload = {
            sequence: "1",
            deviceid: this.deviceId,
            selfApikey: this.apiKey,
            data: { switch: state }
        };

        payload = encrypt(payload, this.apiKey);

        const url = `http://${this.host}:${this.port}/zeroconf/switch`;

        try {
            const response = await axios.post(url, payload, {
                headers: { 'Connection': 'close' }
            });
            return response.data;
        } catch (error) {
            throw new Error(`Failed to control switch: ${error.message}`);
        }
    }
}

module.exports = SonoffSwitch;
