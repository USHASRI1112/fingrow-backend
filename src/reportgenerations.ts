import { data } from "./data";

export const report = () => {
    
    const totalIncome = data[0].totalIncome;
    const savingsAmount = data[0].otherSavings;
    const savings = data[0].savings
    const otherIncome = data[0].otherIncome;
    const categories = data[0].categories

    const categorySum = categories.reduce((s,category)=>category.budgetAmount+s,0);
    const categorySpent = categories.reduce((s,category)=>category.spentTillNow+s,0);

    const savingsSum = savings.reduce((s,saving)=>s+saving.target,0);
    const savingsSaved = savings.reduce((s,saving)=>s+saving.current,0);

    const savings90Count = savings.reduce((s,saving)=>s + `${saving.current >= 0.90*saving.target}` ? 1 : 0 ,0)
    const savings90 = savings.reduce((s,saving)=>s + `${saving.current >= 0.90*saving.target}` ? `${saving.title} ` : `` ,'')

    return `
    ***************** SUMMARY REPORT *************
    Total Income in this month          : ${totalIncome}
    Total Income from other Sources     : ${otherIncome}
    Total Savings in this month         : ${savingsAmount}
    Budget Amount on all the categories : ${categorySum}
    Total Amount spent on all categories: ${categorySpent}
    Total Target amount on all savings  : ${savingsSum}
    Total Amount saved on all savings   : ${savingsSaved}
    90% Target reached savings count    : ${savings90Count}
    90% Target reached savings          : ${savings90}
    **********************************************
    `

}

console.log(report())