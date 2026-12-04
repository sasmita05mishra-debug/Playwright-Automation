const{test,expect}=require('@playwright/test');
test("Verify Events list locators and Test assertions", async({page})=>{
    
    const eventTitleName="World Tech Summit";
    const price="$1,500";
    const totalSeats="8 seats left!";
    await page.goto("/login");
    await page.getByLabel("email").fill("TestFlow@gmail.com");
    await page.getByLabel("password").fill("Test@1234");
    await page.getByRole("button",{name:"Sign In"}).click();
    await expect(page.getByRole("link",{name:'Browse Events →'})).toBeVisible();
    await page.getByRole("link",{name:'Browse Events →'}).click();
    

    await expect(page.locator("h1:has-text('Upcoming Events')")).toBeVisible();
    await page.getByPlaceholder("Search events, venues…").fill("World");
    await page.locator("div select").first().selectOption("🎙 Conference");
    await page.locator("div select").last().selectOption("Hyderabad");

    //confirm that only one card matchesfrom the search criteria
    await expect(page.locator("#event-card")).toHaveCount(1);
    await expect(page.getByRole('link',{name:"World Tech Summit"})).toBeVisible();

    //capture the event title, price text, and seats text.
    
     const eventTitle=await page.getByRole('link',{name:"World Tech Summit"}).textContent();
     expect(eventTitle).toEqual(eventTitleName);
     const eventPrice=await page.locator("#event-card div p").textContent();
     expect(eventPrice).toEqual(price);
     const eventSeats=await page.locator("#event-card .justify-between span").textContent();
     expect(eventSeats).toEqual(totalSeats);

    //  Confirm the title is World Tech Summit, the price text contains $, and the available seat count parsed from the seats text is greater than 0

    expect(eventTitle).toEqual(eventTitleName);
    expect(eventPrice).toContain("$");
    const availableSeats=eventSeats.split("")[0];
    expect(parseInt(availableSeats)).toBeGreaterThan(0);    

    //From inside that same card only, open Book Now.

    await page.locator("#event-card").getByRole("link",{name:'Book Now'}).click();

    //Confirm the detail page URL contains /events/, the main heading matches the stored title, and the price section matches the stored price text.

    await expect(page).toHaveURL(/.*\/events\/.*/);
    await expect(page.locator("main nav span").nth(1)).toContainText(eventTitleName);
    await expect(page.getByText('$').nth(1)).toContainText(price);

    //Return to the Events list, clear filters back to all categories and cities, and confirm at least three cards are visible.

    await page.goBack();
    await page.getByRole("button",{name:'Clear filters'}).click();
    await page.locator("#event-card").first().waitFor();
    const count=await page.locator("#event-card").count();
    expect(count).toBeGreaterThanOrEqual(3);

    // Compare the first, second, and last card titles: all must be non-empty, and the first and last titles must differ.

    const firstTitle=await page.locator("#event-card").first().textContent();
    const secondTitle=await page.locator("#event-card").nth(1).textContent();
    const lastTitle=await page.locator("#event-card").last().textContent();

    expect(firstTitle.length).toBeGreaterThan(0);
    expect(secondTitle.length).toBeGreaterThan(0);
    expect(lastTitle.length).toBeGreaterThan(0);
    expect(firstTitle).not.toEqual(lastTitle);




});