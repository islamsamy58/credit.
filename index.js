let balancespan = document.querySelector('.balance');
let input = document.querySelector('input');
let table = document.querySelector('table tbody');
let balance = 5000;

let history = [

];
let showhistory = () => {
    table.innerHTML = '';
    history.forEach((el, index) => {
        let row = ` 
            <tr>
                <th>${index + 1}</th>
                <th>${el.beforebalance}</th>
                <th>${el.amount}</th>
                <th>${el.taype}</th>
                <th>${el.afterbalance}</th>
            </tr>
`;
        table.innerHTML += row;

    });

}


let showbalance = () => {
    balancespan.innerText = balance;
};

let deposit = () => {
    let amount = +input.value;
    let newrecord = {
        beforebalance: balance,
        amount: amount,
        taype: 'deposit',
        afterbalance: balance + amount,
    };
    history.push(newrecord);
    balance = balance + amount;
    showhistory();
    showbalance();
    input.value = '';
};
  
let withdraw = () => {
    let amount = +input.value;
    if (amount <= balance) {
        let newrecord = {
            beforebalance: balance,
            amount: amount,
            taype: 'withdraw',
            afterbalance: balance - amount,
        }; 
        history.push(newrecord);
        showhistory();
        balance = balance - amount;
        input.value = '';
        showbalance();
    } else {
        alert('لا يوجد رصيد كافي')
    }

};