# Mini-Banking-API
A practice project using GraphQL API to build a simple banking API that will perform basic functions  

## Basic Functions
This API has been made with three simple functions: get all bank accounts, get a balance from one bank account, and get a list of transactions from one bank account.  

## Example Queries
*Getting all bank accounts*
```graphql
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
```
  
*Getting the balance for bank account with ID: 1*
```graphql
{
    getBalance(id: "1")
}
```

*Getting the transactions for bank account with ID: 1*
```graphql
{
    getTransactions(id: "1") {
        id
        for
        amount
    }
}
```