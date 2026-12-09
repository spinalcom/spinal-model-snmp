"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SpinalSNMPNetwork = void 0;
const spinal_core_connectorjs_1 = require("spinal-core-connectorjs");
const utils_1 = require("./utils");
const uuid_1 = require("uuid");
class SpinalSNMPNetwork extends spinal_core_connectorjs_1.Model {
    constructor(network) {
        super();
        if (!network)
            return;
        this.add_attr({
            id: network.id || (0, uuid_1.v4)(),
            address: network.address,
            name: network.name || network.address,
            ...(network.mibFile && { mibFile: this._convertFileToSpinalFile(network.mibFile) })
        });
    }
    async getMibData(hubUrl = "") {
        if (!this.mibFile)
            return undefined;
        await (0, utils_1.waitModelReady)(this.mibFile);
        const pathData = await (0, utils_1.getPathData)(this.mibFile._server_id, hubUrl);
        return pathData;
    }
    _convertFileToSpinalFile(mibFile) {
        const file = new spinal_core_connectorjs_1.Path(mibFile);
        return file;
    }
}
exports.SpinalSNMPNetwork = SpinalSNMPNetwork;
spinal_core_connectorjs_1.spinalCore.register_models([SpinalSNMPNetwork]);
exports.default = SpinalSNMPNetwork;
//# sourceMappingURL=SpinalSNMPNetwork.js.map