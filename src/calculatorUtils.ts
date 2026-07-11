//function to take 2 string numbers & an operation symbol, and turns them into real numbers and calculates them
export function evaluate(prev: string, current: string, operation: string): string {
  const prevNum = parseFloat(prev);
  const currentNum = parseFloat(current);
  
  if (isNaN(prevNum) || isNaN(currentNum)) return "";

  switch (operation) {
    case "+": 
      return (prevNum + currentNum).toString();
    case "-": 
      return (prevNum - currentNum).toString();
    case "*": 
      return (prevNum * currentNum).toString();
    case "/": 
      return currentNum === 0 ? "Error" : (prevNum / currentNum).toString();
    default: 
      return "";
  }
}