import { data } from "./data";

export class Savings {
    addSavings = (title: string, targetAmount: number, current?: number) => {
        const index = data[0].savings.findIndex(
            (saving) => saving.title === title
        );
        if (index != -1) {
            return "Savings already exist with this title";
        } else {
            if (!current) {
                current = 0;
            }
            if (current >= 0.9 * targetAmount) {
                console.log("Hurray You have saved 90% of the target amount");
            }
            data[0].savings.push({
                title: title,
                target: targetAmount,
                current: current,
            });
            return data[0].savings;
        }
    };

    updateSavings = (title: string, targetAmount: number, current?: number) => {
        const index = data[0].savings.findIndex(
            (saving) => saving.title === title
        );
        if (index === -1) {
            return "No savings already exist with this title";
        }
        if (current) {
            if (current > data[0].otherSavings) {
                return "Can't save as savings are not sufficient";
            } else {
                if (
                    data[0].savings[index].target + targetAmount <
                    data[0].savings[index].current + current
                ) {
                    return "Can't save as target Amount is becoming less that current";
                } else {
                    data[0].savings[index].target += targetAmount;
                    data[0].savings[index].current += current;
                    data[0].otherSavings = data[0].otherSavings - current;
                    if (
                        data[0].savings[index].current >=
                        0.9 * data[0].savings[index].target
                    ) {
                        console.log(
                            "Hurray You have saved 90% of the target amount"
                        );
                    }
                    return `${data[0].savings[index].target},${data[0].savings[index].current}`;
                }
            }
        } else {
            if (
                data[0].savings[index].target + targetAmount <
                data[0].savings[index].current
            ) {
                return "Can't update target amount as already amount is saved";
            } else {
                data[0].savings[index].target += targetAmount;
                return data[0].savings[index].target;
            }
        }
    };
}
