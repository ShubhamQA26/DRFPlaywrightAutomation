import { test, expect } from '@playwright/test';

// Helper to generate future date
function futureDateValue(days = 1) {
  const date = new Date();
  date.setDate(date.getDate() + days);

  const yyyy = date.getFullYear();
  const mm = String(date.getMonth() + 1).padStart(2, '0');
  const dd = String(date.getDate()).padStart(2, '0');
  const hh = String(date.getHours()).padStart(2, '0');
  const min = String(date.getMinutes()).padStart(2, '0');

  return `${yyyy}-${mm}-${dd}T${hh}:${min}`;
}

test('Create event and capture seat count', async ({ page }) => {

  // Login
  await page.goto('https://eventhub.rahulshettyacademy.com/login');

  await page.getByRole('textbox', { name: 'Email' }).fill('shubhamtest26@demo.com');
  await page.getByRole('textbox', { name: 'Password' }).fill('@Welcome1');
  await page.getByRole('button', { name: 'Sign In' }).click();

  await expect(page.getByRole('link', { name: 'Browse Events →' })).toBeVisible();

  // Navigate to Admin Events
  await page.getByRole('button', { name: 'Admin' }).click();
  await page.getByTestId('nav-events').click();

  // Add New Event
  await page.getByRole('button', { name: 'Add New Event' }).click();

  await page.getByTestId('event-title-input').fill('Breeders Cup Event');
  await page.getByRole('textbox', { name: 'Describe the event…' })
            .fill('Breeders Cup Is A Horse Racing Event');

  await page.getByRole('textbox', { name: 'City*' }).fill('Pune');
  await page.getByRole('textbox', { name: 'Venue*' }).fill('Charles Town Race Track');

  await page.locator('input[id="event-date-&-time"]').fill(futureDateValue(2));

  await page.getByRole('spinbutton', { name: 'Price ($)*' }).fill('10000');
  await page.getByRole('spinbutton', { name: 'Total Seats*' }).fill('125');

  await page.getByRole('textbox', { name: 'Image URL (optional)' })
            .fill('https://www.drf.com');

  await page.getByTestId('add-event-btn').click();

  await expect(page.getByText('Event created!')).toBeVisible();

  // Go back to events list
  await page.getByTestId('nav-events').click();

  const expectedEvent = "Breeders Cup Event";

// Find event card containing the heading
const eventCard = page.locator('article').filter({
  has: page.getByRole('heading', { name: expectedEvent })
}).first();

await expect(eventCard).toBeVisible();

// get seat text (example: "125 seats available")
const seatText = await eventCard.locator('text=/seats available/').innerText();

// extract number
const seatsBeforeBooking = parseInt(seatText);

console.log(`Seats Before Booking: ${seatsBeforeBooking}`);

expect(seatsBeforeBooking).toBeGreaterThan(0);

  expect(seatsBeforeBooking).not.toBeNull();

  await page.pause();
});