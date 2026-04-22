// @ts-check
const { Client } = require('ssh2');
const { runStep } = require("../report/decorators/ReportActions");

class SshHelper {
    constructor() {
        this.conn = new Client();
        this.isConnected = false;
        this.stdout = '';
        this.stderr = '';
    }

    /**
     * Establish SSH Connection
     * @param {import('ssh2').ConnectConfig} config 
     */
    async openConnection(config) {
        return await runStep('openConnection', async () => {
            return new Promise((resolve, reject) => {
                this.conn
                    .on('ready', () => {
                        console.log('SSH Connection Established');
                        this.isConnected = true;
                        resolve();
                    })
                    .on('error', (err) => {
                        console.error('SSH Connection Error:', err);
                        reject(err);
                    })
                    .connect(config);
            });
        });
    }

    async runCommand(command) {
        return await runStep(`runCommand ${command}`, async () => {
            return new Promise((resolve, reject) => {
                if (!this.isConnected) return reject(new Error('SSH not connected'));

                this.conn.exec(command, (err, stream) => {
                    if (err) return reject(err);

                    let output = '';
                    stream
                        .on('close', (code, signal) => {
                            this.stdout = output;
                            resolve(output);
                        })
                        .on('data', (data) => {
                            output += data.toString();
                        })
                        .stderr.on('data', (data) => {
                            this.stderr += data.toString();
                        });
                });
            });
        });
    }

    closeConnection() {
        if (this.conn && this.isConnected) {
            this.conn.end();
            this.isConnected = false;
        }
    }
}

module.exports = { SshHelper };
