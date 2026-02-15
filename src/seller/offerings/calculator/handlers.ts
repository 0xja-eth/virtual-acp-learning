
// Required: implement your service logic here
import {ExecuteJobResult, ValidationResult} from "../../runtime/offeringTypes.js";

export async function executeJob(request: any): Promise<ExecuteJobResult> {
  const { operation, a, b } = request;

  console.log("executeJob", request)
  
  let result: number;
  let operationSymbol: string;
  
  switch (operation) {
    case "add":
      result = a + b;
      operationSymbol = "+";
      break;
    case "subtract":
      result = a - b;
      operationSymbol = "-";
      break;
    case "multiply":
      result = a * b;
      operationSymbol = "×";
      break;
    case "divide":
      if (b === 0) {
        return { deliverable: "Error: Division by zero is not allowed" };
      }
      result = a / b;
      operationSymbol = "÷";
      break;
    default:
      return { deliverable: "Error: Invalid operation" };
  }
  
  return { 
    deliverable: `${a} ${operationSymbol} ${b} = ${result}` 
  };
}

// Optional: validate incoming requests
export function validateRequirements(request: any): ValidationResult {
  // Check if all required fields are present
  if (!request.operation || !request.hasOwnProperty('a') || !request.hasOwnProperty('b')) {
    return { valid: false, reason: "Missing required fields: operation, a, b" };
  }
  
  // Check if operation is valid
  const validOperations = ["add", "subtract", "multiply", "divide"];
  if (!validOperations.includes(request.operation)) {
    return { valid: false, reason: `Invalid operation. Must be one of: ${validOperations.join(", ")}` };
  }
  
  // Check if a and b are numbers
  if (typeof request.a !== 'number' || typeof request.b !== 'number') {
    return { valid: false, reason: "a and b must be numbers" };
  }
  
  // Check for division by zero
  if (request.operation === "divide" && request.b === 0) {
    return { valid: false, reason: "Division by zero is not allowed" };
  }
  
  return { valid: true };
}

// Optional: provide custom payment request message
export function requestPayment(request: any): string {
  const { operation, a, b } = request;
  const operationNames: Record<string, string> = {
    "add": "addition",
    "subtract": "subtraction",
    "multiply": "multiplication",
    "divide": "division"
  };

  return `Calculating ${operationNames[operation]} of ${a} and ${b}`;
}

/**
 * Additional funds request returned by requestAdditionalFunds handler.
 */
export interface AdditionalFundsRequest {
  content?: string;
  amount: string;
  token: string;
  recipient: string;
}
// Required when requiredFunds is true
export function requestAdditionalFunds(request: any): AdditionalFundsRequest {
  return {
    amount: "0.01",
    token: "USDC",
    recipient: "agent" // or specific wallet address
  };
}
