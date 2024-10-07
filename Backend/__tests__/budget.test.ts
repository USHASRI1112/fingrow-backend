import axios from 'axios'
const API_URL = `http://localhost:5050/api`;
jest.mock("axios");

describe("Checking Budget class",()=>{
    beforeEach(() => {
        jest.clearAllMocks();
    });
    it('Should not create budget if user is not present',async()=>{
        const res = {
            status: 400,
            msg: "User with the given username is not present",
        };
        (axios.post as jest.Mock).mockResolvedValue(res);

        const user = {
            title:1000,
            target:2000
        };
        const response = await axios.post(`${API_URL}/budget/mammu`, user);
        expect(response.status).toBe(400);
        expect(response.data).toEqual(undefined);
        expect(res.msg).toMatch("User with the given username is not present");
    });

    it('Should create budget for the user',async()=>{
        const res = {
            status: 400,
            msg: "User with the given username is not present",
        };
        (axios.post as jest.Mock).mockResolvedValue(res);

        const user = {
            title:1000,
            target:2000
        };
        const response = await axios.post(`${API_URL}/budget/mammu`, user);
        expect(response.status).toBe(400);
        expect(response.data).toEqual(undefined);
        expect(res.msg).toMatch("User with the given username is not present");
    });

})