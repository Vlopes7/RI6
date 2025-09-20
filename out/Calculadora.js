"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
    return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (g && (g = 0, op[0] && (_ = 0)), _) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
Object.defineProperty(exports, "__esModule", { value: true });
var Divisao_1 = require("./Divisao");
var Soma_1 = require("./Soma");
var Substra__o_1 = require("./Substra\u00E7\u00E3o");
var Multiplicacao_1 = require("./Multiplicacao");
var Potencia_1 = require("./Potencia");
var bhaskara_1 = require("./bhaskara");
var readline = __importStar(require("readline"));
var rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});
function perguntar(pergunta) {
    return new Promise(function (resolve) {
        rl.question(pergunta, function (resposta) {
            resolve(resposta);
        });
    });
}
function main() {
    return __awaiter(this, void 0, void 0, function () {
        var num1, num2, operacao, numero1, numero2, _a, a, b, c, coefA, coefB, coefC, bhaskara;
        return __generator(this, function (_b) {
            switch (_b.label) {
                case 0: return [4 /*yield*/, perguntar('Digite o primeiro número: ')];
                case 1:
                    num1 = _b.sent();
                    return [4 /*yield*/, perguntar('Digite o segundo número: ')];
                case 2:
                    num2 = _b.sent();
                    return [4 /*yield*/, perguntar('Digite a operação: ')];
                case 3:
                    operacao = _b.sent();
                    numero1 = Number(num1);
                    numero2 = Number(num2);
                    if (!(isNaN(numero1) || isNaN(numero2))) return [3 /*break*/, 4];
                    console.log('Por favor, digite números válidos.');
                    return [3 /*break*/, 15];
                case 4:
                    _a = operacao.toLowerCase();
                    switch (_a) {
                        case 'soma': return [3 /*break*/, 5];
                        case 'subtracao': return [3 /*break*/, 6];
                        case 'multiplicacao': return [3 /*break*/, 7];
                        case 'divisao': return [3 /*break*/, 8];
                        case 'potencia': return [3 /*break*/, 9];
                        case 'bhaskara': return [3 /*break*/, 10];
                    }
                    return [3 /*break*/, 14];
                case 5:
                    console.log("A soma dos n\u00FAmeros ".concat(num1, " e ").concat(num2, " \u00E9: ").concat(new Soma_1.Soma().calcular(numero1, numero2)));
                    return [3 /*break*/, 15];
                case 6:
                    console.log("A subtra\u00E7\u00E3o dos n\u00FAmeros ".concat(num1, " e ").concat(num2, " \u00E9: ").concat(new Substra__o_1.Subtracao().calcular(numero1, numero2)));
                    return [3 /*break*/, 15];
                case 7:
                    console.log("A multiplica\u00E7\u00E3o dos n\u00FAmeros ".concat(num1, " e ").concat(num2, " \u00E9: ").concat(new Multiplicacao_1.Multiplicacao().calcular(numero1, numero2)));
                    return [3 /*break*/, 15];
                case 8:
                    console.log("A divis\u00E3o dos n\u00FAmeros ".concat(num1, " e ").concat(num2, " \u00E9: ").concat(new Divisao_1.Divisao().calcular(numero1, numero2)));
                    return [3 /*break*/, 15];
                case 9:
                    console.log("A pot\u00EAncia dos n\u00FAmeros ".concat(num1, " e ").concat(num2, " \u00E9: ").concat(new Potencia_1.Potencia().calcular(numero1, numero2)));
                    return [3 /*break*/, 15];
                case 10: return [4 /*yield*/, perguntar('Digite o coeficiente A: ')];
                case 11:
                    a = _b.sent();
                    return [4 /*yield*/, perguntar('Digite o coeficiente B: ')];
                case 12:
                    b = _b.sent();
                    return [4 /*yield*/, perguntar('Digite o coeficiente C: ')];
                case 13:
                    c = _b.sent();
                    coefA = Number(a);
                    coefB = Number(b);
                    coefC = Number(c);
                    if (isNaN(coefA) || isNaN(coefB) || isNaN(coefC)) {
                        console.log('Por favor, digite coeficientes válidos.');
                    }
                    else {
                        bhaskara = new bhaskara_1.Bhaskara();
                        console.log(bhaskara.calcular(coefA, coefB, coefC));
                    }
                    return [3 /*break*/, 15];
                case 14:
                    console.log('Operação inválida! Por favor, escolha uma operação válida.');
                    _b.label = 15;
                case 15:
                    rl.close();
                    return [2 /*return*/];
            }
        });
    });
}
main();
