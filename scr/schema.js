const { buildSchema } = require("graphql");

module.exports = buildSchema(`
    # A transaction has an id, a small descirption for what it was for, and the amount transferred
    type Transaction {
        id: ID!
        for: String!
        amount: Float!
    }
    
    # A bank account has an id, name, balance, and a list of transactions
    type BankAccount {
        id: ID!
        name: String!
        balance: Float!
        transactions: [Transaction!]!
    }

    type Query {
        # Get all bank accounts
        bankAccounts: [BankAccount!]!

        # Get a balance from an account
        getBalance(id: ID!): Float!

        # Get a list of transactions from an account
        getTransactions(id: ID!): [Transaction!]!
    }
`);