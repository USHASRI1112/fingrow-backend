import { SavingsModel } from "../Collections/Savings";
import { TransactionModel } from "../Collections/Transactions";
import { UserModel } from "../Collections/User";

export const updateSavings = async (username: string, details: any) => {
    if (!details.title || (!details.target && !details.current)) {
       return("Provide necesary details");
    }
    const user = await UserModel.findOne({ name: username });
    if (!user) {
        return "User with the given username is not present";
    }
    const savings = await SavingsModel.findOne({ userId: user._id });
    if (!savings) {
        return "No Saving Details found for provided user";
    }

    const index = savings.savings.findIndex(
        (saving) => saving.title === details.title
    );
    if (index===-1) {
        return "No saving present with the given name";
    }
    let current = details.current;
    let targetAmount = details.target;

    if(targetAmount && !current){
        if(savings.savings[index].target + targetAmount < savings.savings[index].current){
            return "Can't update as target Amount is becoming less that current";
        }
        else{
            savings.savings[index].target += targetAmount;
            await savings.save();
        }
        return `Updated the target amount to ${savings.savings[index].target}`
    }
    else if (current && targetAmount ) {
        if (current > user.balance) {
            return "Can't save current as balance are not sufficient";
        } else {
            if (
                savings.savings[index].target + targetAmount <
                savings.savings[index].current + current
            ) {
                return "Can't save as target Amount is becoming less that current";
            } else {
                const transaction = await TransactionModel.create({
                    category: details.title,
                    amount: details.current,
                    date: new Date("2024-10-01"),
                    type: current>0 ? "debit" : "credit",
                });
                await transaction.save();
                savings.savings[index].target += targetAmount;
                savings.savings[index].current += current;
                savings.savings[index].transactions.push(transaction._id)
                user.balance = user.balance - current;
                await savings.save();
                await user.save();
               
                return `${savings.savings[index].target},${savings.savings[index].current}`;
            }
        }
    } else if(current && !targetAmount){
        if (
            savings.savings[index].target <
            savings.savings[index].current +current
        ) {
            return "Can't update target amount as already amount is saved";
        } else {
            const transaction = await TransactionModel.create({
                category: details.title,
                amount: details.current,
                date: new Date("2024-10-01"),
                type: current>0 ? "debit" : "credit",
            });
            await transaction.save();
            savings.savings[index].current += current;
            savings.savings[index].transactions.push(transaction._id)
            await savings.save();
            user.balance = user.balance - current;
            return `${savings.savings[index].target}`;
        }
    }
    if (
        savings.savings[index].current >=
        0.9 * savings.savings[index].target
    ) {
        console.log(
            "Hurray You have saved 90% of the target amount"
        );
    }
};

export const addSavings = async (username: string, savingDetails: any) => {
    const user = await UserModel.findOne({ name: username });
    if (!user) {
        return "User with the given username is not present";
    }
    let savings = await SavingsModel.findOne({ userId: user._id });
    if(!savings){
        savings = new SavingsModel({
            userId:user._id,
            savings:[],
        })
    }
    for(const details of savingDetails.savings){
        console.log("HI")
        if(!details.title ||  !details.target){
            return "Please provide necessary details";
        }

        const target = details.target;
        const current = details.current? details.current : 0;

        if(current>target){
            return "Can't add savings goal with this current as it exceed the target amount";
        }

        const existingSaving = savings.savings.find((saving)=>saving.title===details.title)
        if(existingSaving){
            return 'Saving already present with this name';
        }
        if(current>=0.90*target){
            console.log("Hurray You have saved 90% of the target amount")
        }
        savings.savings.push({
            title:details.title,
            target:target,
            current:current,
            transactions:[]
        })
        console.log("Savings trying")
        await savings.save();
    }
    return `All savings added`
}

