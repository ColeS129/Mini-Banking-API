const bankAccounts = require("./data");

const root = {
    // Resolver for fetching all bank accounts
    bankAccounts: () => bankAccounts,

    // Resolver for fetching balance for one bank account
    getBalance: ({ id }) => {
        const account = bankAccounts.find(bankAccount => bankAccount.id === id);
        return account.balance;
    },

    // Resolver for fetching transactions for one bank account
    getTransactions: ({ id }) => {
        const account = bankAccounts.find(bankAccount => bankAccount.id === id);
        return account.transactions;
    }
};

module.exports = root;