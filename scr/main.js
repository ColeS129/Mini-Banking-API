const schema = require("./schema");
const root = require("./resolvers");
const { graphql } = require("graphql")


const queryBankAccounts = `
{ 
    bankAccounts {
        id
        name
        balance
        transactions {
            id
            for
            amount
        }
    }
}
`;

const queryBankAccountBalance = `
{
    getBalance(id: "1")
}
`

const queryBankAccountTransactions = `
{
    getTransactions(id: "1") {
        id
        for
        amount
    }
}
`
const queryBankAccountBalanceAndTransactions = `
{
    getBalance(id: "2")
    getTransactions(id: "2") {
        id
        for
        amount
    }
}
`


graphql({ schema, source: queryBankAccounts, rootValue: root }).then((response) => {
    console.log(response.data);
});

graphql({ schema, source: queryBankAccountBalance, rootValue: root }).then((response) => {
    console.log(response.data);
});

graphql({ schema, source: queryBankAccountTransactions, rootValue: root }).then((response) => {
    console.log(response.data);
});

graphql({ schema, source: queryBankAccountBalanceAndTransactions, rootValue: root }).then((response) => {
    console.log(response.data);
});