# shift-rota

Fills the week's shifts from the staff list and prints the rota for the wall.

## Run

    node src/main.js data/week.json

The input has `staff` (name, days they can't work, maximum shifts) and `shifts`
(day, label, start, end, how many people).

Shifts are handed to whoever has had the fewest so far. Nobody gets two shifts
on one day. Under the rota come the total hours covered, then each person's
hours for the week (everyone on the staff list, including anyone with none;
a night shift counts in full, even past midnight); anyone over 40 hours is
marked "(over 40)". Any shift we can't fill is listed after that.

Anyone left with less than 11 hours between shifts is listed so you can swap them.

## Test

    npm test
