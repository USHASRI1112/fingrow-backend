import { TransactionHanlding } from "../src/transaction"
const transaction = new TransactionHanlding();

describe('Test for Transaction',()=>{
    it('Should check credit transfer',()=>{
        expect(transaction.transaction("credit",2000)).toBe("Current balance is: 32000")
    })
    it('Should check debit transfer',()=>{
        expect(transaction.transaction("debit",32000)).toMatch("Current balance is: 0");
    })
    it('Should check debit transfer when total income is zero',()=>{
        expect(transaction.transaction("debit", 1000)).toBe("Unable to debit as balance is 0")
    })
    it('Should check credit transfer',()=>{
        expect(transaction.transaction("credit",2000)).toBe("Current balance is: 2000")
    })
    it('Should check debit transfer when total income is less the debit amount',()=>{
        expect(transaction.transaction("debit", 3000)).toBe("Unable to debit since totalIncome is less than the provided amount")
    })
})


