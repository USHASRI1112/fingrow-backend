import { BudgetModel } from "../Collections/Budget";
import { TransactionModel } from "../Collections/Transactions";
import { UserModel } from "../Collections/User";

export const updateBudgetDetails = async (username: string, details: any) => {
    if (!details.title) {
        return "Please provide necessary details";
    }
    const user = await UserModel.findOne({ name: username });
    if (!user) {
        return "User with the given username is not present";
    }
    const budget = await BudgetModel.findOne({ userId: user._id });
    if (!budget) {
        return "No budget Details found";
    }
    let categories = budget.categories;
    const index = categories.findIndex(
        (category) => category.title === details.title
    );
    let spentTillNow = details.spent
    let budgetAmount = details.target;
    if (!spentTillNow && !budgetAmount) {
        return "Provide neccessary values";
    }
    if (index === -1) {
        return "Category not found";
    } else {
        if (budgetAmount) {
            if (budgetAmount > user.balance) {
                return "Total amount is insufficient to add budget";
            }
        }
        if (budgetAmount && !spentTillNow) {
            if (
                budgetAmount + budget.categories[index].target <
                budget.categories[index].spent
            ) {
                return "Can't update budget Amount as it is less than total spent amount";
            } else {
                budget.categories[index].target += budgetAmount;
                await budget.save();
                return `${budget.categories[index].target}`;
            }
        }
        if (budgetAmount && spentTillNow) {
            if (
                budgetAmount + budget.categories[index].target <
                budget.categories[index].spent + spentTillNow - 1
            ) {
                return "Can't update budget Amount as it is less than total spent amount";
            } else {
                if (spentTillNow > user.balance) {
                    return "Can't update spent as insufficient balance"
                } else {
                    const transaction = await TransactionModel.create({
                        category: details.title,
                        amount: details.spent,
                        date: new Date("2024-10-01"),
                        type: spentTillNow>0 ? "debit" : "credit",
                    });
                    await transaction.save();

                    budget.categories[index].target += budgetAmount;
                    budget.categories[index].spent += spentTillNow;
                    budget.categories[index].transactions.push(transaction._id)
                    user.balance -= spentTillNow;

                    await budget.save();
                    await user.save();
                    return `${budget.categories[index].target},${budget.categories[index].spent}`;
                }
            }
        }
        if (spentTillNow && !budgetAmount) {
            if (
                budget.categories[index].spent + spentTillNow >
                budget.categories[index].target
            ) {
                return "Can't update spent amount as summing up will be breater than budget Amount";
            } else {
                if(spentTillNow>user.balance){
                    return "Can't update spent as insufficient balance"
                }else{
                    const transaction = await TransactionModel.create({
                        category: details.title,
                        amount: details.spent,
                        date: new Date("2024-10-01"),
                        type: spentTillNow>0 ? "debit" : "credit",
                    });
                    await transaction.save();

                    budget.categories[index].spent += spentTillNow;
                    budget.categories[index].transactions.push(transaction._id)
                    user.balance-=spentTillNow;
                    await budget.save();
                    await user.save();
                    return `${budget.categories[index].spent}`;
                }
                
            }
        }
    }
};

export const addBudget = async (username: string, categorydetails: any) => {
    const user = await UserModel.findOne({ name: username });
    if (!user) {
        return "User with the given username is not present";
    }
    let budget = await BudgetModel.findOne({ userId: user._id });
    if (!budget) {
        budget = new BudgetModel({
            userId: user._id,
            categories: [],
        });
    }
    for (const details of categorydetails) {
        if (!details.title || !details.target) {
            return "Please provide necessary details";
        }

        const target = details.target;
        const spent = details.spent ? details.spent : 0;
        if (target > user.balance) {
            return "Total amount in account is not sufficient to add budget";
        }
        if (spent > target) {
            return "Budget amount for this category is less than spent: Adding budget not possible";
        }
        const categoryExists = budget.categories.some(
            (category) => category.title === details.title
        );
        if (categoryExists) {
            return `Category "${details.title}" already exists. Can't add.`;
        }
        let type = "debit";
        if (spent < 0) {
            type = "credit";
        }
        if (spent > 0 || spent < 0) {
            const transaction = await TransactionModel.create({
                category: details.title,
                amount: details.spent,
                date: new Date("2024-10-01"),
                type: type,
            });
            await transaction.save();
            budget.categories.push({
                title: details.title,
                target: target,
                spent: spent,
                transactions: [transaction._id],
            });
            user.balance -= spent;
        } else {
            budget.categories.push({
                title: details.title,
                target: target,
                spent: spent,
            });
            user.balance -= spent;
        }
        await budget.save();
        await user.save();
    }

    return budget.categories;
};
