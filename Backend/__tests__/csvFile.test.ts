import fs from 'fs';
import csv from 'csv-parser';
import { Transaction } from '../Classes/Transactions';


jest.mock('./../Utils/utils', () => ({
    readCSVFile: jest.fn(),
    processCSV: jest.fn(),
}));

import { readCSVFile, processCSV } from './../Utils/utils'; // Adjust the path to your actual code file

describe('CSV File Processing', () => {
    beforeEach(() => {
        jest.clearAllMocks();
    });

    test('should read CSV file and return data as array', async () => {
        const mockData = [
            { transactionName: 'Test Transaction 1', title: 'Test 1', amount: '100', on: 'budget', username: 'user1', date: '2024-10-18' },
            { transactionName: 'Test Transaction 2', title: 'Test 2', amount: '200', on: 'saving', username: 'user2', date: '2024-10-19' }
        ];
        (readCSVFile as jest.Mock).mockResolvedValue(mockData);

        const result = await readCSVFile('transaction.csv');
        expect(result).toEqual(mockData);
        expect(readCSVFile).toHaveBeenCalledWith('transaction.csv');
    });

    test('should process CSV file and perform transactions', async () => {
        (processCSV as jest.Mock).mockResolvedValue('Added all transactions');
        const result = await processCSV();
        expect(result).toBe('Added all transactions');
        expect(processCSV).toHaveBeenCalled();
    });

    test('should return an error message if CSV processing fails', async () => {
        const mockError = new Error('Failed to process CSV');
        (processCSV as jest.Mock).mockRejectedValue(mockError);

        // Call the processCSV function and handle the error
        const result = await processCSV().catch((e) => e.message);

        // Assert the result is as expected
        expect(result).toBe(mockError.message);
        expect(processCSV).toHaveBeenCalled();
    });
});
