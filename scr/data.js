const bankAccounts = [
    { 
        id: "1",
        name: "Alice",
        balance: 100.00,
        transactions: [
            {
                id: "1",
                for: "Wendy's",
                amount: 20.00
            },
            {
                id: "2",
                for: "Transfer to Eve",
                amount: 32.21
            },
            {
                id: "3",
                for: "Car Insurance",
                amount: 213.62
            }
        ]
    },
    { 
        id: "2",
        name: "Bob",
        balance: 598.26,
        transactions: [
            {
                id: "4",
                for: "Macdonald's",
                amount: 56.21
            },
            {
                id: "5",
                for: "Transfer to Alice",
                amount: 5.32
            },
            {
                id: "6",
                for: "Crunchyroll Subscription",
                amount: 12.99
            }
        ]
    },
    { 
        id: "3",
        name: "Eve",
        balance: 12483.97,
        transactions: [
            {
                id: "7",
                for: "Sephora",
                amount: 143.89
            },
            {
                id: "8",
                for: "Transfer to Bob",
                amount: 30.23
            },
            {
                id: "9",
                for: "Crunchyroll Subscription",
                amount: 12.99
            }
        ]
    }
];

module.exports = bankAccounts;