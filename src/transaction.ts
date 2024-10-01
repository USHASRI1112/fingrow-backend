import { data } from "./data";

export class TransactionHanlding {
    transaction = (type: string, amount: number) => {
        if (type === "debit") {
            if (!data[0].totalIncome) {
                return "Unable to debit as balance is 0";
            } else if (data[0].totalIncome < amount) {
                return "Unable to debit since totalIncome is less than the provided amount";
            } else {
                if (data[0].otherIncome >= amount) {
                    data[0].otherIncome = data[0].otherIncome - amount;
                    data[0].totalIncome =
                        data[0].income +
                        data[0].otherIncome +
                        data[0].otherSavings;
                } else if (data[0].income >= amount) {
                    data[0].income = data[0].income - amount;
                    data[0].totalIncome =
                        data[0].income +
                        data[0].otherIncome +
                        data[0].otherSavings;
                } else {
                    const amt1 = data[0].otherIncome;
                    const amt2 = amount - amt1;
                    data[0].otherIncome = data[0].otherIncome - amt1;
                    data[0].income = data[0].income - amt2;
                    data[0].totalIncome =
                        data[0].income +
                        data[0].otherIncome +
                        data[0].otherSavings;
                }
                return `Current balance is: ${data[0].totalIncome}`;
            }
        } else if (type === "credit") {
            data[0].otherIncome = data[0].otherIncome + amount;
            data[0].totalIncome =
                data[0].income + data[0].otherIncome + data[0].otherSavings;
            return `Current balance is: ${data[0].totalIncome}`;
        } else {
            return "No Transaction";
        }
    };
}
