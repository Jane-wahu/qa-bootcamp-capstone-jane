
import { test, expect } from '@playwright/test';
import { SearchPage } from '../pages/SearchPage';

type Product = {
  name: string;
};

type CatalogueResponse = {
  current_page: number;
  last_page: number;
  data: Product[];
};

test('S02 - Partial search returns all matching product names', async ({
  page,
  request,
}) => {
  const searchPage = new SearchPage(page);
  const query = 'pli';

  const apiURL =
    process.env.TOOLSHOP_API_URL ??
    'https://api.practicesoftwaretesting.com';

  // Expected result source: Product owner clarification.
  // Partial search matches anywhere in the product name,
  // regardless of capitalisation.

  // Retrieve the complete catalogue dynamically.
  const catalogue: Product[] = [];
  let currentPage = 1;
  let lastPage = 1;

  do {
    const response = await request.get(`${apiURL}/products`, {
      params: { page: currentPage },
    });

    expect(response.status()).toBe(200);

    const body: CatalogueResponse = await response.json();

    expect(body.current_page).toBe(currentPage);
    expect(Array.isArray(body.data)).toBe(true);

    catalogue.push(...body.data);
    lastPage = body.last_page;
    currentPage++;
  } while (currentPage <= lastPage);

  // Identify expected matching products from the catalogue.
  const expectedNames = catalogue
    .map(product => product.name.trim())
    .filter(name =>
      name.toLowerCase().includes(query.toLowerCase())
    )
    .sort();

  expect(expectedNames.length).toBeGreaterThan(0);

  // Perform the search through the UI.
  await searchPage.open();
  await searchPage.search(query);

  await expect(searchPage.searchHeading).toHaveText(
    `Searched for: ${query}`
  );

  await expect(searchPage.productNames.first()).toBeVisible();

  // Compare displayed names with expected catalogue matches.
  await expect.poll(async () => {
    const names = await searchPage.productNames.allTextContents();

    return names.map(name => name.trim()).sort();
  }).toEqual(expectedNames);

  const actualNames = (
    await searchPage.productNames.allTextContents()
  ).map(name => name.trim()).sort();

  console.log(`Search term: ${query}`);
  console.log(`Catalogue pages checked: ${lastPage}`);
  console.log(`Catalogue products checked: ${catalogue.length}`);
  console.log(`Expected matching products: ${expectedNames.length}`);
  console.log(`Actual matching products: ${actualNames.length}`);
  console.log('Expected products:', expectedNames);
  console.log('Actual products:', actualNames);
});
