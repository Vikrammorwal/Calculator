let last = null; 

function restart() {
    window.location = "index.html";
}

function addDigitOrOperator(d, type) {
    let prev = document.getElementById('inp').value;

    if (last === 'op' && type === 'op') {
        alert("Two operators together are not allowed");
    } else {
        if (prev === '') {
            if (type === 'op') {
                alert("Please start with a digit");
            } else {
                document.getElementById('inp').value = prev + d;
                last = type;
            }
        } else {
            document.getElementById('inp').value = prev + d;
            last = type;
        }
    }
}

function calculate() {
    let str = document.getElementById('inp').value;

    try {
        let result = eval(str);
        document.getElementById('inp').value = result;
    }
    catch {
        alert("Invalid expression. Please check your input.");
        window.location = "index.html";
    }
}

function deleteLast() {
    let prev = document.getElementById('inp').value;
    document.getElementById('inp').value = prev.slice(0, prev.length - 1);
}
