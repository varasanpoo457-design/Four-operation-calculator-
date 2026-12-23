function add(a,b){return a+b;}
function subtract(a,b){return a-b;}
function multiply(a,b){return a*b;}
function divide(a,b){return a/b;}

function calculate(op,a,b){
  switch(op){
    case '+':return add(a,b);
    case '-':return subtract(a,b);
    case '*':return multiply(a,b);
    case '/':return divide(a,b);
  }
}

document.getElementById('operations').onclick=e=>{
  const op=e.target.dataset.op;
  if(!op)return;
  const a=document.getElementById('a').value,b=document.getElementById('b').value;
  const resultEl=document.getElementById('result');

  // A number input gives an empty string for blank or invalid text
  if(a.trim()===''||b.trim()===''||!Number.isFinite(Number(a))||!Number.isFinite(Number(b))){
    resultEl.textContent='Enter a valid number in both fields.';
    return;
  }
  const x=Number(a),y=Number(b);
  if(op==='/'&&y===0){
    resultEl.textContent='Cannot divide by zero. Change the second number.';
    return;
  }
  const result=calculate(op,x,y);
  resultEl.textContent=Number.isFinite(result)?`Result: ${result}`:'The result is too large to show.';
};
