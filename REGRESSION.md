# api-vault regression checks

See [README.md](./README.md) for project context. Use a local test environment and disposable data. These manual scenarios describe expected behavior. Record any mismatch with the revision and the smallest input that reproduces it.

## Opening the API list

Start on Home and activate Explore Web APIs by keyboard. Check that the sidebar becomes visible and its contents can be reached without a mouse.

## Slow provider list

Delay the API list response in a local mock. Check for a loading indicator until the response arrives and confirm that it clears afterward.

## Provider selection

Return two distinct providers. Select the second and verify that the detail view belongs to that provider. Use Back and reopen the list.

## Failed API request

Make the mock return HTTP 500. Verify that the page leaves the loading state and shows a readable error without exposing request credentials.

## Repeat navigation

Open and close the sidebar three times with the same mock data. Expect a single panel and one entry per provider on the final open.
