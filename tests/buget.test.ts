import { budgetHandler } from "../src/budget";

const budgetInstance = new budgetHandler()

describe("Test for budget additions", () => { 
    it("Should check budget already present",()=>{
        expect(budgetInstance.addBudget("Food")).toMatch("Category already present")
    })
    it("Should check whether necessary parameters are passed to add budget", () => {
        expect(budgetInstance.addBudget("Some Other")).toMatch(
            "Provide necessary details to add"
        );
    });
    it("Should add category as savings are sufficient", () => {
        expect(budgetInstance.addBudget("Shopping",3000,0)).toHaveLength(
            6
        );
    });
    it("Should not add category as income is not sufficient", () => {
        expect(budgetInstance.addBudget("Shopping2",3000,0)).toMatch(
            "Total amount in account in accurate error"
        );
    }); 
    it("Should not add category as budget less than spent amount", () => {
        expect(budgetInstance.addBudget("Shopping2",1000,3000)).toMatch(
            "Budget Amount for this category is less that Spent: Updating not possible"
        );
    });
})

describe("Test for budget modifications", ()=>{
    it("Should handle no necessary providing of details", () => {
        expect(budgetInstance.budget("Food")).toMatch("Provide neccessary values");
    });
    it("Should respond appropriately with unknown category", () => {
        expect(budgetInstance.budget("Foo", 7000, 4000)).toMatch("Category not found");
    });
    it("Should give amount inaccurate", () => {
        expect(budgetInstance.budget("Food", 7000)).toMatch("Total amount in account in accurate error");
    });
    it("Should handle budget less than spent amount", () => {
        expect(budgetInstance.budget("Food",-4000)).toMatch("Can't update budget Amount as it is less than total spent amount");
    });
    it("Should change budget", () => {
        expect(budgetInstance.budget("Food",1000)).toBe(9000);
    });
    it("Should change budget and Spent Amount", () => {
        expect(budgetInstance.budget("Food",1000,200)).toMatch("10000,5200");
    });
    it("Should change budget and Spent Amount", () => {
        expect(budgetInstance.budget("Food",1000,200)).toMatch("Total amount in account in accurate error");
    });
    it("Should change Spent Amount", () => {
        expect(budgetInstance.budget("Food",undefined,200)).toBe(5400);
    });
    it("Should not change Spent Amount", () => {
        expect(budgetInstance.budget("Food",undefined,6000)).toMatch("Can't update spent amount as summing up will be breater than budget Amount");
    });
    // it("Should not change budget and Spent Amount as budget less than spent", () => {
    //     expect(budgetInstance.budget("Food",1000,2000)).toMatch("Can't update budget Amount as it is less than total spent amount");
    // });

});



