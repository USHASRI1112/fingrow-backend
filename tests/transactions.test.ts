import { add, transaction } from "../src/transaction"
describe('Test for Transaction',()=>{
    it('Should check credit transfer',()=>{
        expect(transaction("credit",2000)).toBe("Current balance is: 27000")
    })
    it('Should check debit transfer',()=>{
        expect(transaction("debit",27000)).toMatch("Current balance is: 0");
    })
    it('Should check debit transfer when total income is zero',()=>{
        expect(transaction("debit", 1000)).toBe("Unable to debit as balance is 0")
    })
    it('Should check credit transfer',()=>{
        expect(transaction("credit",2000)).toBe("Current balance is: 2000")
    })
    it('Should check debit transfer when total income is less the debit amount',()=>{
        expect(transaction("debit", 3000)).toBe("Unable to debit since totalIncome is less than the provided amount")
    })
})


