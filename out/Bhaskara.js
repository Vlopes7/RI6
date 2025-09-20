"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Bhaskara = void 0;
var Bhaskara = /** @class */ (function () {
    function Bhaskara() {
    }
    Bhaskara.prototype.calcular = function (a, b, c) {
        var delta = b * b - 4 * a * c;
        if (delta > 0) {
            var x1 = (-b + Math.sqrt(delta)) / (2 * a);
            var x2 = (-b - Math.sqrt(delta)) / (2 * a);
            return "As ra\u00EDzes reais s\u00E3o: x1 = ".concat(x1, " e x2 = ").concat(x2);
        }
        else if (delta === 0) {
            var x = -b / (2 * a);
            return "A \u00FAnica raiz real \u00E9: x = ".concat(x);
        }
        else {
            var parteReal = -b / (2 * a);
            var parteImaginaria = Math.sqrt(-delta) / (2 * a);
            return "As ra\u00EDzes s\u00E3o complexas: x1 = ".concat(parteReal, " + ").concat(parteImaginaria, "i e x2 = ").concat(parteReal, " - ").concat(parteImaginaria, "i");
        }
    };
    return Bhaskara;
}());
exports.Bhaskara = Bhaskara;
