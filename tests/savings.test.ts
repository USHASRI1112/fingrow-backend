import { Savings } from "../src/saving";
const savings = new Savings();

describe('test for add savings', () => {
  it('Should not add savings as already present',()=>{
    expect(savings.addSavings("Emergency",1500)).toMatch('Savings already exist with this title')
  })
  it('Should add savings ',()=>{
    expect(savings.addSavings("Education",3000)).toHaveLength(3)
  })
  it("Should console hurray message",()=>{
    expect(savings.addSavings("Dummy",200)).toHaveLength(4);
  })
  

})

describe('Test for savings updation', () => {
  it("Should not update as savings not present",()=>{
    expect(savings.updateSavings("Foo",2000)).toMatch('No savings already exist with this title')
  });
  it('Should Not update current as savings are not sufficient',()=>{
    expect(savings.updateSavings("Education",8000,7000)).toMatch("Can't save as savings are not sufficient");
  });
  it('Should not update as already saved',()=>{
    expect(savings.updateSavings("Emergency",-3000)).toMatch("Can't update target amount as already amount is saved");
  });
  it('Should Not update target as becoming less than current',()=>{
    expect(savings.updateSavings("Emergency",-9000,1000)).toMatch("Can't save as target Amount is becoming less that current");
  });
  it("should update target amount",()=>{
    expect(savings.updateSavings("Vacation", 3000)).toBe(18000)
  })
  it("should update target amount and current",()=>{
    expect(savings.updateSavings("Vacation", 3000,2000)).toMatch("21000,2000")
  })
  it("Should console hurray message",()=>{
    expect(savings.updateSavings("Dummy",0,185)).toMatch("200,185")
  })
})
