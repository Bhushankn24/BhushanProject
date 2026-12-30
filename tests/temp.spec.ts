
import { test, expect } from '@playwright/test';

import { CustomerPage } from '../pages/CustomerPage';
import { UnderwriterPage } from '../pages/UnderwriterPage';
import { ResultPage } from '../pages/ResultPage';

test('E2E - Customer loan application approval workflow',
    async ({ browser }) => {

    // Create separate sessions
    const customerContext = await browser.newContext();
    const underwriterContext = await browser.newContext();
    const resultContext = await browser.newContext();

    const customerBrowser = await customerContext.newPage();
    const underwriterBrowser = await underwriterContext.newPage();
    const resultBrowser = await resultContext.newPage();

    const customer = new CustomerPage(customerBrowser);
    const underwriter = new UnderwriterPage(underwriterBrowser);
    const result = new ResultPage(resultBrowser);

    const customerData = {
        name: 'Bhushan',
        email: 'bhushan@test.com',
        loanAmount: '500000',
        loanPurpose: 'Home'
    };

    try {
        // STEP 1: Customer submits application
        await customer.openApplication();

        const applicationId =
            await customer.submitLoanApplication(customerData);

        expect(applicationId).toBeTruthy();

        console.log('Application ID:', applicationId);

        // STEP 2: Underwriter approves application
        await underwriter.openApplication();

        await underwriter.approveApplication(applicationId!);

        // STEP 3: Verify final result
        await result.openApplication();

        await result.verifyApprovedApplication(
            applicationId!,
            customerData.name
        );

        console.log('E2E workflow completed successfully');

    } finally {
        await customerContext.close();
        await underwriterContext.close();
        await resultContext.close();
    }
});
