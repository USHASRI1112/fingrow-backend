import { Report } from "../src/reportgenerations"
const report = new Report();

describe('Test for report', () => {
  it('Should match the report generated',()=>{
    expect(report.report()).toMatch(`***************** SUMMARY REPORT *************
    Total Income in this month          : 30000
    Total Income from other Sources     : 5000
    Total Savings in this month         : 5000
    Budget Amount on all the categories : 25000
    Total Amount spent on all categories: 10000
    Total Target amount on all savings  : 25000
    Total Amount saved on all savings   : 8000
    90% Target reached savings count    : 1
    90% Target reached savings          : Vacation 
    **********************************************`)
  })
  it('Should not match the report generated',()=>{
    expect(report.report()).not.toMatch(`***************** SUMMARY REPORT *************
    Total Income in this month          : 30000
    Total Income from other Sources     : 5000
    Total Savings in this month         : 5000
    Budget Amount on all the categories : 25000
    Total Amount spent on all categories: 100000
    Total Target amount on all savings  : 25000
    Total Amount saved on all savings   : 8000
    90% Target reached savings count    : 1
    90% Target reached savings          : Vacation 
    **********************************************`)
  })
})
