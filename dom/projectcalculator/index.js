let input =document.querySelector("input")
function addvalue(elementval){
input.value+=elementval
}
function clearval(){
input.value=""
}
function deletechar(){
    input.value= input.value.slice(0,input.value.length-1)
}
function evaluateVal(){
    let expr = input.value;

    // handle "num1 + num2%" or "num1 - num2%" as percentage of num1
    expr = expr.replace(/(\d+(\.\d+)?)([+\-])(\d+(\.\d+)?)%/g, (match, n1, _, op, n2) => {
        let percentVal = (n1 * n2) / 100;
        return `${n1}${op}${percentVal}`;
    });

    // handle any remaining standalone %, e.g. "50%" alone -> 0.5
    expr = expr.replace(/(\d+(\.\d+)?)%/g, "($1/100)");

    input.value = eval(expr);
}