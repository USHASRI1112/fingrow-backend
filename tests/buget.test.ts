import { addBudget, budget } from "../src/budget";

describe("Test for budget additions", () => {
    it("Should check whether necessary parameters are passed to add budget", () => {
        expect(addBudget("Some Other")).toMatch(
            "Provide necessary details to add"
        );
    });
    it("Should add category as savings are sufficient", () => {
        expect(addBudget("Shopping",3000,0)).toHaveLength(
            6
        );
    });
    it("Should not add category as income is not sufficient", () => {
        expect(addBudget("Shopping2",3000,0)).toMatch(
            "Total amount in account in accurate error"
        );
    }); 
    it("Should not add category as budget less than spent amount", () => {
        expect(addBudget("Shopping2",1000,3000)).toMatch(
            "Budget Amount for this category is less that Spent: Updating not possible"
        );
    });
})

describe("Test for budget modifications", ()=>{
    it("Should handle no necessary providing of details", () => {
        expect(budget("Food")).toMatch("Provide neccessary values");
    });
    it("Should respond appropriately with unknown category", () => {
        expect(budget("Foo", 7000, 4000)).toMatch("Category not found");
    });
    it("Should give amount inaccurate", () => {
        expect(budget("Food", 7000)).toMatch("Total amount in account in accurate error");
    });
    it("Should handle budget less than spent amount", () => {
        expect(budget("Food",-4000)).toMatch("Can't update budget Amount as it is less than total spent amount");
    });
    it("Should change budget", () => {
        expect(budget("Food",1000)).toBe(9000);
    });
    it("Should change budget and Spent Amount", () => {
        expect(budget("Food",1000,200)).toMatch("10000,5200");
    });
    it("Should change budget and Spent Amount", () => {
        expect(budget("Food",1000,200)).toMatch("Total amount in account in accurate error");
    });
    it("Should change Spent Amount", () => {
        expect(budget("Food",undefined,200)).toBe(5400);
    });
    it("Should not change Spent Amount", () => {
        expect(budget("Food",undefined,6000)).toMatch("Can't update spent amount as summing up will be breater than budget Amount");
    });

});



