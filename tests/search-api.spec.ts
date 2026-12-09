
import { test, expect } from '@playwright/test';

type Product = {
  name: string;
  price: number;
};

type ProductResponse = {
  current_page: number;
  last_page: number;
  total: number;
  data: Product[];
};

test('S03 - API search returns all matching products and valid prices', async ({
  request,
}) => {
  const query = 'pliers';

  const apiURL =
    process.env.TOOLSHOP_API_URL ??
    'https://api.practicesoftwaretesting.com';

  // Expected result source:
  // Product owner clarification and Toolshop API documentation.

  // Retrieve all catalogue products.
  const catalogue: Product[] = [];
  let cataloguePage = 1;
  let catalogueLastPage = 1;

  do {
    const response = await request.get(`${apiURL}/products`, {
      params: { page: cataloguePage },
    });

    expect(response.status()).toBe(200);

    const body: ProductResponse = await response.json();

    expect(body.current_page).toBe(cataloguePage);
    expect(Array.isArray(body.data)).toBe(true);
    expect(body.last_page).toBeGreaterThanOrEqual(cataloguePage);

    catalogue.push(...body.data);
    catalogueLastPage = body.last_page;
    cataloguePage++;
  } while (cataloguePage <= catalogueLastPage);

  // Determine expected matching products dynamically.
  const expectedProducts = catalogue.filter(product =>
    product.name.toLowerCase().includes(query.toLowerCase())
  );

  expect(expectedProducts.length).toBeGreaterThan(0);

  // Execute the search API request across all result pages.
  const actualProducts: Product[] = [];
  let searchPage = 1;
  let searchLastPage = 1;
  let reportedTotal = 0;

  do {
    const response = await request.get(
      `${apiURL}/products/search`,
      {
        params: {
          q: query,
          page: searchPage,
        },
      }
    );

    // Verify HTTP status and response format.
    expect(response.status()).toBe(200);
    expect(response.headers()['content-type']).toContain(
      'application/json'
    );

    const body: ProductResponse = await response.json();

    expect(body.current_page).toBe(searchPage);
    expect(Array.isArray(body.data)).toBe(true);
    expect(body.last_page).toBeGreaterThanOrEqual(searchPage);

    actualProducts.push(...body.data);
    searchLastPage = body.last_page;
    reportedTotal = body.total;
    searchPage++;
  } while (searchPage <= searchLastPage);

  // Prevent an empty response from passing.
  expect(actualProducts.length).toBeGreaterThan(0);

  // Verify product names and prices.
  for (const product of actualProducts) {
    expect(typeof product.name).toBe('string');
    expect(product.name.toLowerCase()).toContain(
      query.toLowerCase()
    );

    expect(typeof product.price).toBe('number');
    expect(Number.isFinite(product.price)).toBe(true);
    expect(product.price).toBeGreaterThanOrEqual(0);
  }

  // Verify the reported total matches the collected results.
  expect(actualProducts.length).toBe(reportedTotal);

  // Compare product names and prices against the catalogue.
  const normalise = (products: Product[]) =>
    products
      .map(product => `${product.name.trim()} | ${product.price}`)
      .sort();

  expect(normalise(actualProducts)).toEqual(
    normalise(expectedProducts)
  );

  console.log(`Search term: ${query}`);
  console.log('HTTP status: 200 OK');
  console.log(`Catalogue pages checked: ${catalogueLastPage}`);
  console.log(`Catalogue products checked: ${catalogue.length}`);
  console.log(`Search result pages checked: ${searchLastPage}`);
  console.log(`Expected matches: ${expectedProducts.length}`);
  console.log(`Actual matches: ${actualProducts.length}`);
  console.log(`Reported total: ${reportedTotal}`);

  console.table(
    actualProducts.map(product => ({
      name: product.name,
      price: product.price,
    }))
  );

  console.log('Product names and prices match the catalogue.');
});
