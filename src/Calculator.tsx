import { useState } from "react";

const Calculator: React.FC = () => {
    const [firstNumber, setFirstNumber] = useState<null | number>(null);
    const [secondNumber, setSecondNumber] = useState<null | number>(null);
    const [operand, setOperand] = useState<null | string>(null);
    const [result, setResult] = useState<null | number>(null);

    const getOperations = (): string => {
        let operations: string = "";

        if (firstNumber) {
            operations = firstNumber.toString();
        }
        if (operand) {
            operations += operand;
        }
        if (secondNumber) {
            operations += secondNumber.toString();
        }

        return operations;
    };

    const handleNumberInput = (number: string): void => {
        if (!operand) {
            setFirstNumber(+`${firstNumber ? firstNumber : ""}${number}`);
        } else {
            setSecondNumber(+`${secondNumber ? secondNumber : ""}${number}`);
        }
    };

    const handleOperandInput = (operand: string): void => {
        setOperand(operand);
    };

    const calculate = (): void => {
        if (!firstNumber || !secondNumber || !operand) return;

        switch (operand) {
            case "+":
            case "-":
            case "/":
            case "*":
                setResult(eval(`${firstNumber}${operand}${secondNumber}`));
                break;
            case "%":
                setResult((firstNumber / 100) * secondNumber);
        }
    };

    const clear = (): void => {
        setFirstNumber(null);
        setSecondNumber(null);
        setOperand(null);
        setResult(null);
    };

    const backspace = (): void => {
        const displayingNow: string = `${firstNumber}${operand}${secondNumber}`;
        const newDisplay: string = displayingNow.slice(0, -1);

        console.log(newDisplay.split(/\D/))
    };

    return (
        <div className="calculator">
            <div className="screen">
                <div className="operations">{getOperations()}</div>
                {result && (
                    <div className="result">
                        <span>=</span>
                        <span>{result}</span>
                    </div>
                )}
            </div>
            <div className="buttons">
                <div className="buttons-row">
                    <button className="operand" onClick={clear}>
                        C
                    </button>
                    <button className="operand" onClick={() => handleOperandInput("/")}>
                        /
                    </button>
                    <button className="operand" onClick={() => handleOperandInput("%")}>
                        %
                    </button>
                    <button className="operand" onClick={() => handleOperandInput("*")}>
                        *
                    </button>
                </div>
                <div className="buttons-row">
                    <button onClick={() => handleNumberInput("7")}>7</button>
                    <button onClick={() => handleNumberInput("8")}>8</button>
                    <button onClick={() => handleNumberInput("9")}>9</button>
                    <button className="operand" onClick={() => handleOperandInput("+/-")}>
                        +/-
                    </button>
                </div>
                <div className="buttons-row">
                    <button onClick={() => handleNumberInput("4")}>4</button>
                    <button onClick={() => handleNumberInput("5")}>5</button>
                    <button onClick={() => handleNumberInput("6")}>6</button>
                    <button className="operand" onClick={() => handleOperandInput("-")}>
                        -
                    </button>
                </div>
                <div className="buttons-row">
                    <button onClick={() => handleNumberInput("1")}>1</button>
                    <button onClick={() => handleNumberInput("2")}>2</button>
                    <button onClick={() => handleNumberInput("3")}>3</button>
                    <button className="operand" onClick={() => handleOperandInput("+")}>
                        +
                    </button>
                </div>
                <div className="buttons-row">
                    <button onClick={() => handleNumberInput("0")}>.</button>
                    <button onClick={() => handleNumberInput("0")}>0</button>
                    <button className="operand" onClick={backspace}>
                        {"<-"}
                    </button>
                    <button className="operand" onClick={calculate}>
                        =
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Calculator;
