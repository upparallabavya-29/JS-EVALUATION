/**
 * Q1. Create a Bank Account (Using Closures for Private State)
 * It should return an object with:
 * a. deposit(amount)
 * b. withdraw(amount)
 * c. getBalance()
 * d. getTransactionHistory()
 *
 * Requirements:
 * a. Balance must be private (not directly accessible)
 * b. Prevent negative deposits
 * c. Maintain transaction history array
 * d. Return error messages instead of crashing.
 */

function createBankAccount(initialBalance = 0) {
    let balance = initialBalance;
    const transactionHistory = [];

    function addTransaction(type, amount) {
        transactionHistory.push({
            type,
            amount,
            date: new Date().toLocaleString(),
            remainingBalance: balance
        });
    }


    if (initialBalance > 0) {
        addTransaction('Initial Deposit', initialBalance);
    }

    return {
        deposit(amount) {
            if (typeof amount !== 'number' || amount <= 0) {
                return "Error: Deposit amount must be a positive number.";
            }
            balance += amount;
            addTransaction('Deposit', amount);
            return `Successfully deposited ${amount}. New balance: ${balance}`;
        },

        withdraw(amount) {
            if (typeof amount !== 'number' || amount <= 0) {
                return "Error: Withdrawal amount must be a positive number.";
            }
            if (amount > balance) {
                return "Error: Insufficient funds.";
            }
            balance -= amount;
            addTransaction('Withdrawal', amount);
            return `Successfully withdrew ${amount}. New balance: ${balance}`;
        },

        getBalance() {
            return balance;
        },

        getTransactionHistory() {
            
            return [...transactionHistory];
        }
    };
}

console.log("--- Q1: Bank Account Tests ---");
const myAccount = createBankAccount(100);
console.log("Initial Balance:", myAccount.getBalance()); 

console.log(myAccount.deposit(50));  
console.log(myAccount.deposit(-10)); 
console.log(myAccount.withdraw(30)); 
console.log(myAccount.withdraw(200));

console.log("Final Balance:", myAccount.getBalance()); 
console.log("Transaction History:", myAccount.getTransactionHistory());
