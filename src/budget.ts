import { data } from "./data";

export class budgetHandler {
 budget = (
    name: string,
    budgetAmount?: number,
    spentTillNow?: number
) => {
    const index = data[0].categories.findIndex((item) => item.title === name);
    if (!spentTillNow && !budgetAmount) {
        return "Provide neccessary values";
    }
    if (index === -1) {
        return "Category not found";
    } else {
        if (budgetAmount) {
            if(budgetAmount>data[0].otherSavings){
                return "Total amount in account in accurate error"
            }
        }
        if(budgetAmount && !spentTillNow){
            if (
                budgetAmount + data[0].categories[index].budgetAmount <
                data[0].categories[index].spentTillNow 
            ) {
                return "Can't update budget Amount as it is less than total spent amount";
            } else {
                data[0].categories[index].budgetAmount += budgetAmount;
                data[0].otherSavings-=budgetAmount;
                return data[0].categories[index].budgetAmount
            }
        }
        if(budgetAmount && spentTillNow) {
            if (
                budgetAmount + data[0].categories[index].budgetAmount <
                data[0].categories[index].spentTillNow + spentTillNow-1
            ) {
                return "Can't update budget Amount as it is less than total spent amount";
            } else {
                data[0].categories[index].budgetAmount += budgetAmount;
                data[0].categories[index].spentTillNow += spentTillNow;
                data[0].otherSavings-=budgetAmount;
                return `${data[0].categories[index].budgetAmount},${data[0].categories[index].spentTillNow}`
            }
            
        }
        if(spentTillNow && !budgetAmount) {
            if(data[0].categories[index].spentTillNow+spentTillNow>data[0].categories[index].budgetAmount){
                return "Can't update spent amount as summing up will be breater than budget Amount";
            }
            else{
                data[0].categories[index].spentTillNow+= spentTillNow;
                return data[0].categories[index].spentTillNow;
            }
        }
    }
};

 addBudget = (
    name: string,
    budgetAmount?: number,
    spentTillNow?: number
) => {
    const index = data[0].categories.findIndex((item) => item.title === name);
    if (index != -1) {
        return "Category already present";
    } else {
        if (!budgetAmount) {
            return "Provide necessary details to add";
        }
        if (!spentTillNow) {
            spentTillNow = 0;
        }
        if (data[0].otherSavings < budgetAmount) {
            return "Total amount in account in accurate error";
        } else {
            if (budgetAmount < spentTillNow) {
                return "Budget Amount for this category is less that Spent: Updating not possible";
            }
            data[0].categories.push({
                title: name,
                budgetAmount: budgetAmount,
                spentTillNow: spentTillNow,
            });
            data[0].otherSavings = data[0].otherSavings - budgetAmount;
            data[0].totalIncome =
                data[0].income + data[0].otherIncome + data[0].otherSavings;
            return data[0].categories;
        }
    }
};

}