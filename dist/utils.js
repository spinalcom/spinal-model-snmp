"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.convertToBase64 = convertToBase64;
exports.getPathData = getPathData;
exports.waitModelReady = waitModelReady;
const axios_1 = require("axios");
const axios_retry_1 = require("axios-retry");
const spinalCore = require("spinal-core-connectorjs_type");
function convertToBase64(tree) {
    return Buffer.from(JSON.stringify(tree)).toString("base64");
}
/**
 * The session of the connection for a file read (X-Spinal-Session), for the hubs that ask for it (SpinalHub 4.3.0 and
 * later with --files-need-session): given by pathFileRequest of spinal-core-connectorjs 2.6.0 and later. With an older
 * connector, or no connection yet, no header: the request is the same as before.
 */
function hubFileHeaders(serverId) {
    const pathFileRequest = spinalCore.pathFileRequest;
    if (typeof pathFileRequest !== "function" || serverId === undefined)
        return {};
    try {
        return pathFileRequest(serverId).headers || {};
    }
    catch (e) {
        return {};
    }
}
function getPathData(dynamicId, hubUrl = "") {
    const path = `${hubUrl}/sceen/_?u=${dynamicId}`;
    const client = axios_1.default.create({ baseURL: hubUrl });
    (0, axios_retry_1.default)(client, { retries: 3, retryDelay: axios_retry_1.default.exponentialDelay });
    return client.get(path, { responseType: 'arraybuffer', headers: hubFileHeaders(dynamicId) }).then((response) => {
        // return Buffer.from(response.data);
        return new Uint8Array(response.data);
    });
}
function waitModelReady(path) {
    return new Promise((resolve, reject) => {
        //     model.load((path) => {
        // if (!path) return resolve(true);
        const delay = 3000;
        const intervalTime = 300;
        let time = 0;
        const wait = () => {
            setTimeout(() => {
                var _a;
                const remaining = (_a = path === null || path === void 0 ? void 0 : path.remaining) === null || _a === void 0 ? void 0 : _a.get();
                if (remaining == 0 || time >= delay) {
                    resolve(true);
                }
                else {
                    time += intervalTime;
                    wait();
                }
            }, intervalTime);
        };
        wait();
        // });
    });
}
//# sourceMappingURL=utils.js.map