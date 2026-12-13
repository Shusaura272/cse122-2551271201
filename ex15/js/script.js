"use strict";

document.addEventListener("DOMContentLoaded", () => {
    const expressionEl = document.getElementById("expression");
    const resultEl = document.getElementById("result");
    const keypadEl = document.getElementById("keypad");

    const BINARY_OPERATORS = new Set(["+", "−", "×", "÷"]);

    let rawExpression = "";
    let justEvaluated = false;

    /**
     * Tokenizes a sanitized arithmetic expression string (without eval).
     * @param {string} expr
     * @returns {Array<{type: string, value: string}>}
     */
    function tokenize(expr) {
        const normalized = expr
            .replace(/×/g, "*")
            .replace(/÷/g, "/")
            .replace(/−/g, "-")
            .replace(/\s+/g, "");

        const tokens = [];
        let index = 0;

        while (index < normalized.length) {
            const ch = normalized[index];

            if ((ch >= "0" && ch <= "9") || ch === ".") {
                let numStr = "";
                let dotCount = 0;
                while (
                    index < normalized.length &&
                    ((normalized[index] >= "0" && normalized[index] <= "9") || normalized[index] === ".")
                ) {
                    if (normalized[index] === ".") {
                        dotCount += 1;
                        if (dotCount > 1) {
                            throw new Error("SYNTAX_ERROR");
                        }
                    }
                    numStr += normalized[index];
                    index += 1;
                }
                if (numStr === ".") {
                    throw new Error("SYNTAX_ERROR");
                }
                tokens.push({ type: "number", value: numStr });
                continue;
            }

            if (ch === "+" || ch === "-" || ch === "*" || ch === "/") {
                tokens.push({ type: "operator", value: ch });
                index += 1;
                continue;
            }

            if (ch === "%") {
                tokens.push({ type: "percent", value: ch });
                index += 1;
                continue;
            }

            if (ch === "(" || ch === ")") {
                tokens.push({ type: "paren", value: ch });
                index += 1;
                continue;
            }

            throw new Error("SYNTAX_ERROR");
        }

        // Insert implicit multiplication where appropriate, e.g. 2(3+4) or (2+3)(4)
        const withImplicitMul = [];
        for (let i = 0; i < tokens.length; i += 1) {
            const current = tokens[i];
            const prev = withImplicitMul[withImplicitMul.length - 1];
            const needsMultiply =
                prev &&
                ((prev.type === "number" || prev.type === "percent" || prev.value === ")") &&
                    (current.value === "(" || current.type === "number"));

            if (needsMultiply) {
                withImplicitMul.push({ type: "operator", value: "*" });
            }
            withImplicitMul.push(current);
        }

        return withImplicitMul;
    }

    /**
     * Safely evaluates a mathematical expression using a recursive-descent parser.
     * Supports +, -, *, /, %, parentheses, and unary signs with proper precedence.
     * @param {string} expr
     * @returns {number}
     */
    function evaluateExpression(expr) {
        const tokens = tokenize(expr);
        if (tokens.length === 0) {
            return 0;
        }

        let cursor = 0;

        function peek() {
            return tokens[cursor] || null;
        }

        function consume() {
            const token = tokens[cursor];
            cursor += 1;
            return token;
        }

        function parseExpression() {
            let value = parseTerm();
            while (peek() && peek().type === "operator" && (peek().value === "+" || peek().value === "-")) {
                const op = consume().value;
                const right = parseTerm();
                value = op === "+" ? value + right : value - right;
            }
            return value;
        }

        function parseTerm() {
            let value = parseUnary();
            while (peek() && peek().type === "operator" && (peek().value === "*" || peek().value === "/")) {
                const op = consume().value;
                const right = parseUnary();
                if (op === "/") {
                    if (right === 0) {
                        throw new Error("DIV_BY_ZERO");
                    }
                    value /= right;
                } else {
                    value *= right;
                }
            }
            return value;
        }

        function parseUnary() {
            if (peek() && peek().type === "operator" && (peek().value === "+" || peek().value === "-")) {
                const op = consume().value;
                const operand = parseUnary();
                return op === "-" ? -operand : operand;
            }
            return parsePostfix();
        }

        function parsePostfix() {
            let value = parsePrimary();
            while (peek() && peek().type === "percent") {
                consume();
                value /= 100;
            }
            return value;
        }

        function parsePrimary() {
            const token = peek();
            if (!token) {
                throw new Error("SYNTAX_ERROR");
            }

            if (token.type === "number") {
                consume();
                return Number(token.value);
            }

            if (token.type === "paren" && token.value === "(") {
                consume();
                const innerValue = parseExpression();
                const closing = consume();
                if (!closing || closing.type !== "paren" || closing.value !== ")") {
                    throw new Error("SYNTAX_ERROR");
                }
                return innerValue;
            }

            throw new Error("SYNTAX_ERROR");
        }

        const finalValue = parseExpression();
        if (cursor !== tokens.length || !Number.isFinite(finalValue)) {
            throw new Error("SYNTAX_ERROR");
        }

        return finalValue;
    }

    /**
     * Formats numeric results cleanly without floating-point artifacts.
     * @param {number} value
     * @returns {string}
     */
    function formatNumber(value) {
        if (Object.is(value, -0)) {
            return "0";
        }
        const cleaned = Number(value.toPrecision(12));
        return String(cleaned);
    }

    /**
     * Formats expression with readable spacing around binary operators.
     * @param {string} expr
     * @returns {string}
     */
    function formatDisplayExpression(expr) {
        return expr.replace(/([+−×÷])/g, " $1 ").replace(/\s+/g, " ").trim();
    }

    /**
     * Updates the LCD display lines and error styling.
     * @param {string} resultText
     * @param {boolean} isError
     */
    function renderScreen(resultText, isError = false) {
        expressionEl.textContent = formatDisplayExpression(rawExpression);
        resultEl.textContent = resultText;
        resultEl.classList.toggle("is-error", isError);
    }

    /**
     * Clears the calculator state completely.
     */
    function handleClear() {
        rawExpression = "";
        justEvaluated = false;
        renderScreen("0", false);
    }

    /**
     * Deletes the last character of the current expression (Backspace).
     */
    function handleBackspace() {
        if (justEvaluated) {
            handleClear();
            return;
        }
        rawExpression = rawExpression.slice(0, -1);
        renderScreen(rawExpression ? formatDisplayExpression(rawExpression) : "0", false);
    }

    /**
     * Appends a digit (0-9) to the expression.
     * @param {string} digit
     */
    function handleDigit(digit) {
        if (justEvaluated) {
            rawExpression = "";
            justEvaluated = false;
        }
        rawExpression += digit;
        renderScreen(formatDisplayExpression(rawExpression), false);
    }

    /**
     * Appends a decimal point if the current number segment does not already have one.
     */
    function handleDecimal() {
        if (justEvaluated) {
            rawExpression = "0";
            justEvaluated = false;
        }
        const lastNumberSegment = rawExpression.split(/[+−×÷()%]/).pop() || "";
        if (lastNumberSegment.includes(".")) {
            return;
        }
        const lastChar = rawExpression.slice(-1);
        if (!rawExpression || BINARY_OPERATORS.has(lastChar) || lastChar === "(") {
            rawExpression += "0.";
        } else if (lastChar !== ")" && lastChar !== "%") {
            rawExpression += ".";
        }
        renderScreen(formatDisplayExpression(rawExpression), false);
    }

    /**
     * Appends or replaces an arithmetic operator (+, −, ×, ÷).
     * @param {string} operator
     */
    function handleOperator(operator) {
        if (justEvaluated) {
            justEvaluated = false;
        }
        if (!rawExpression) {
            if (operator === "−") {
                rawExpression = "−";
                renderScreen(formatDisplayExpression(rawExpression), false);
            }
            return;
        }

        const lastChar = rawExpression.slice(-1);
        if (BINARY_OPERATORS.has(lastChar)) {
            rawExpression = rawExpression.slice(0, -1) + operator;
        } else if (lastChar === "(" && operator !== "−") {
            return;
        } else {
            rawExpression += operator;
        }
        renderScreen(formatDisplayExpression(rawExpression), false);
    }

    /**
     * Smartly inserts an opening or closing parenthesis based on current context.
     */
    function handleParenthesis() {
        if (justEvaluated) {
            rawExpression = "";
            justEvaluated = false;
        }
        const openCount = (rawExpression.match(/\(/g) || []).length;
        const closeCount = (rawExpression.match(/\)/g) || []).length;
        const lastChar = rawExpression.slice(-1);

        const canClose =
            openCount > closeCount &&
            rawExpression.length > 0 &&
            !BINARY_OPERATORS.has(lastChar) &&
            lastChar !== "(";

        rawExpression += canClose ? ")" : "(";
        renderScreen(formatDisplayExpression(rawExpression), false);
    }

    /**
     * Appends the percentage operator (%) after a number or closing parenthesis.
     */
    function handlePercent() {
        if (justEvaluated) {
            justEvaluated = false;
        }
        const lastChar = rawExpression.slice(-1);
        if (!rawExpression || BINARY_OPERATORS.has(lastChar) || lastChar === "(") {
            return;
        }
        rawExpression += "%";
        renderScreen(formatDisplayExpression(rawExpression), false);
    }

    /**
     * Evaluates the current expression and displays the result or error message.
     */
    function handleEquals() {
        if (!rawExpression) {
            return;
        }

        try {
            const calculated = evaluateExpression(rawExpression);
            const formatted = formatNumber(calculated);
            renderScreen(formatted, false);
            rawExpression = formatted;
            justEvaluated = true;
        } catch (error) {
            const message =
                error.message === "DIV_BY_ZERO" ? "Không thể chia 0" : "Biểu thức lỗi";
            renderScreen(message, true);
            rawExpression = "";
            justEvaluated = true;
        }
    }

    /**
     * Handles keypad button clicks via event delegation.
     * @param {MouseEvent} event
     */
    function handleKeypadClick(event) {
        const button = event.target.closest("button.key");
        if (!button) {
            return;
        }

        const { action, value } = button.dataset;
        switch (action) {
            case "digit":
                handleDigit(value);
                break;
            case "decimal":
                handleDecimal();
                break;
            case "operator":
                handleOperator(value);
                break;
            case "parenthesis":
                handleParenthesis();
                break;
            case "percent":
                handlePercent();
                break;
            case "clear":
                handleClear();
                break;
            case "equals":
                handleEquals();
                break;
            default:
                break;
        }
    }

    /**
     * Supports full physical keyboard input for desktop usability.
     * @param {KeyboardEvent} event
     */
    function handleKeyboardInput(event) {
        const key = event.key;

        if (key >= "0" && key <= "9") {
            handleDigit(key);
        } else if (key === ".") {
            handleDecimal();
        } else if (key === "+") {
            handleOperator("+");
        } else if (key === "-") {
            handleOperator("−");
        } else if (key === "*") {
            handleOperator("×");
        } else if (key === "/") {
            event.preventDefault();
            handleOperator("÷");
        } else if (key === "%") {
            handlePercent();
        } else if (key === "(" || key === ")") {
            if (justEvaluated) {
                rawExpression = "";
                justEvaluated = false;
            }
            rawExpression += key;
            renderScreen(formatDisplayExpression(rawExpression), false);
        } else if (key === "Enter" || key === "=") {
            event.preventDefault();
            handleEquals();
        } else if (key === "Backspace") {
            handleBackspace();
        } else if (key === "Escape" || key === "Delete") {
            handleClear();
        }
    }

    keypadEl.addEventListener("click", handleKeypadClick);
    document.addEventListener("keydown", handleKeyboardInput);
    renderScreen("0", false);
});
